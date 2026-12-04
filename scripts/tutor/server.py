#!/usr/bin/env python3
"""
Servidor local del tutor de conversación. Une en un solo sitio, en tu ordenador:

  • Ollama  → el compañero de conversación (tus modelos locales)
  • Whisper → entiende lo que dices por el micrófono (faster-whisper)
  • Kokoro  → pone voz a las respuestas del tutor (la misma voz que el resto de la app)

    pip install -r scripts/tutor/requirements.txt
    npm run tutor                 # o: python scripts/tutor/server.py

Escucha solo en 127.0.0.1:8765 (nadie de fuera de tu ordenador puede usarlo).
La app (en local o publicada) lo encuentra sola en http://localhost:8765.

Opciones (variables de entorno o argumentos):
  --port 8765               TUTOR_PORT
  --ollama http://127.0.0.1:11434   OLLAMA_URL
  --whisper small           WHISPER_MODEL  (tiny, base, small, medium, large-v3, distil-large-v3…)
  --origins https://mi-app.pages.dev   TUTOR_ORIGINS (webs extra que pueden usarlo, separadas por comas)

Whisper y Kokoro son opcionales: si no están instalados, el servidor sigue funcionando y la app
usa el reconocimiento y la voz del navegador.
"""

from __future__ import annotations

import argparse
import http.client
import io
import json
import os
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import wave
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
KOKORO_DIR = ROOT / "scripts" / "audio" / "models"
KOKORO_BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
KOKORO_FILES = ["kokoro-v1.0.onnx", "voices-v1.0.bin"]

# Webs que pueden hablar con este servidor además de localhost.
# Las de Cloudflare Pages del proyecto (incluidas las vistas previas de cada rama).
DEFAULT_ORIGIN_SUFFIXES = ["ingles-basido-2zt.pages.dev", "ingles-basido.pages.dev"]

MAX_UPLOAD = 25 * 1024 * 1024  # 25 MB de audio como mucho


def log(msg: str) -> None:
    print(time.strftime("%H:%M:%S"), msg, flush=True)


# ───────────────────────────── Whisper ─────────────────────────────


class Whisper:
    def __init__(self, model_name: str):
        self.model_name = model_name
        self.model = None
        self.error = None
        self.lock = threading.Lock()
        try:
            import faster_whisper  # noqa: F401

            self.available = True
        except ImportError:
            self.available = False
            self.error = "faster-whisper no está instalado"

    def load(self):
        if self.model is not None:
            return self.model
        with self.lock:
            if self.model is not None:
                return self.model
            from faster_whisper import WhisperModel

            log(f"Cargando Whisper «{self.model_name}» (la primera vez se descarga)…")
            try:
                self.model = WhisperModel(self.model_name, device="cuda", compute_type="float16")
                log("Whisper en la tarjeta gráfica.")
            except Exception as exc:  # sin CUDA: CPU
                log(f"Whisper en CPU ({exc.__class__.__name__}).")
                self.model = WhisperModel(self.model_name, device="cpu", compute_type="int8")
            return self.model

    def transcribe(self, audio: bytes, suffix: str) -> dict:
        model = self.load()
        with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
            tmp.write(audio)
            path = tmp.name
        try:
            segments, info = model.transcribe(
                path,
                language="en",
                beam_size=5,
                vad_filter=True,
                # Pista para que no "arregle" lo que dices: queremos oír tus errores
                initial_prompt="Transcribe exactly what the speaker says, including grammar mistakes.",
            )
            text = " ".join(s.text.strip() for s in segments).strip()
            return {"text": text, "duration": round(info.duration, 2)}
        finally:
            try:
                os.unlink(path)
            except OSError:
                pass


# ───────────────────────────── Kokoro ─────────────────────────────


class Kokoro:
    def __init__(self):
        self.engine = None
        self.error = None
        self.lock = threading.Lock()
        try:
            import kokoro_onnx  # noqa: F401
            import numpy  # noqa: F401

            self.available = True
        except ImportError:
            self.available = False
            self.error = "kokoro-onnx no está instalado"

    def load(self):
        if self.engine is not None:
            return self.engine
        with self.lock:
            if self.engine is not None:
                return self.engine
            KOKORO_DIR.mkdir(parents=True, exist_ok=True)
            for name in KOKORO_FILES:
                target = KOKORO_DIR / name
                if not target.exists() or target.stat().st_size == 0:
                    log(f"Descargando {name}…")
                    tmp = target.with_suffix(target.suffix + ".part")
                    urllib.request.urlretrieve(KOKORO_BASE + name, tmp)
                    tmp.replace(target)
            from kokoro_onnx import Kokoro as KokoroEngine

            self.engine = KokoroEngine(str(KOKORO_DIR / KOKORO_FILES[0]), str(KOKORO_DIR / KOKORO_FILES[1]))
            log("Kokoro listo.")
            return self.engine

    def speak(self, text: str, voice: str, speed: float) -> bytes:
        import numpy as np

        engine = self.load()
        lang = "en-gb" if voice.startswith("b") else "en-us"
        with self.lock:  # onnxruntime: una síntesis cada vez
            samples, rate = engine.create(text, voice=voice, speed=speed, lang=lang)
        pcm = (np.clip(samples, -1.0, 1.0) * 32767).astype("<i2").tobytes()
        buf = io.BytesIO()
        with wave.open(buf, "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(rate)
            wav.writeframes(pcm)
        return buf.getvalue()


# ───────────────────────────── HTTP ─────────────────────────────


def origin_allowed(origin: str, extra: list[str]) -> bool:
    if not origin:
        return False
    if origin in extra:
        return True
    parsed = urllib.parse.urlparse(origin)
    host = parsed.hostname or ""
    if host in ("localhost", "127.0.0.1", "[::1]", "::1"):
        return True
    if parsed.scheme == "https":
        return any(host == s or host.endswith("." + s) for s in DEFAULT_ORIGIN_SUFFIXES)
    return False


def make_handler(cfg, whisper: Whisper, kokoro: Kokoro):
    ollama = urllib.parse.urlparse(cfg.ollama)

    class Handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"
        server_version = "RutaB1Tutor/1.0"

        def log_message(self, fmt, *args):  # silencio: solo nuestros mensajes
            pass

        # ---- utilidades ----
        def cors(self):
            origin = self.headers.get("Origin", "")
            if origin_allowed(origin, cfg.origins):
                self.send_header("Access-Control-Allow-Origin", origin)
                self.send_header("Vary", "Origin")
                self.send_header("Access-Control-Allow-Headers", "Content-Type")
                self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
                # Chrome: permitir que una web pública hable con localhost
                self.send_header("Access-Control-Allow-Private-Network", "true")
                self.send_header("Access-Control-Max-Age", "600")

        def forbidden_origin(self) -> bool:
            origin = self.headers.get("Origin")
            if origin and not origin_allowed(origin, cfg.origins):
                log(f"Rechazada petición desde {origin}. Añádela con --origins si es tuya.")
                self.send_json(403, {"error": f"Origen no permitido: {origin}"})
                return True
            return False

        def send_json(self, status: int, data) -> None:
            body = json.dumps(data, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.cors()
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def read_body(self) -> bytes:
            length = int(self.headers.get("Content-Length") or 0)
            if length > MAX_UPLOAD:
                raise ValueError("Archivo demasiado grande")
            return self.rfile.read(length) if length else b""

        # ---- rutas ----
        def do_OPTIONS(self):
            self.send_response(204)
            self.cors()
            self.send_header("Content-Length", "0")
            self.end_headers()

        def do_GET(self):
            if self.forbidden_origin():
                return
            path = urllib.parse.urlparse(self.path).path
            if path == "/health":
                return self.health()
            if path.startswith("/api/"):
                return self.proxy_ollama(b"")
            self.send_json(404, {"error": "No existe"})

        def do_POST(self):
            if self.forbidden_origin():
                return
            path = urllib.parse.urlparse(self.path).path
            try:
                body = self.read_body()
            except ValueError as exc:
                return self.send_json(413, {"error": str(exc)})
            if path.startswith("/api/"):
                return self.proxy_ollama(body)
            if path == "/stt":
                return self.stt(body)
            if path == "/tts":
                return self.tts(body)
            self.send_json(404, {"error": "No existe"})

        def health(self):
            models, ollama_ok, ollama_error = [], False, None
            try:
                with urllib.request.urlopen(cfg.ollama.rstrip("/") + "/api/tags", timeout=3) as res:
                    data = json.load(res)
                models = [m.get("name") for m in data.get("models", [])]
                ollama_ok = True
            except Exception as exc:
                ollama_error = f"No encuentro Ollama en {cfg.ollama} ({exc.__class__.__name__}). ¿Está abierto?"
            self.send_json(
                200,
                {
                    "ok": True,
                    "ollama": ollama_ok,
                    "ollamaError": ollama_error,
                    "models": models,
                    "stt": whisper.available,
                    "sttModel": whisper.model_name if whisper.available else None,
                    "sttError": whisper.error,
                    "tts": kokoro.available,
                    "ttsError": kokoro.error,
                },
            )

        def proxy_ollama(self, body: bytes):
            conn_cls = http.client.HTTPSConnection if ollama.scheme == "https" else http.client.HTTPConnection
            conn = conn_cls(ollama.hostname, ollama.port or (443 if ollama.scheme == "https" else 80), timeout=600)
            try:
                conn.request(
                    self.command,
                    self.path,
                    body=body or None,
                    headers={"Content-Type": self.headers.get("Content-Type", "application/json")},
                )
                res = conn.getresponse()
            except Exception as exc:
                return self.send_json(502, {"error": f"No puedo hablar con Ollama en {cfg.ollama}: {exc}"})
            try:
                # Respuesta en trozos: el texto del tutor llega palabra a palabra
                self.send_response(res.status)
                self.cors()
                self.send_header("Content-Type", res.getheader("Content-Type", "application/json"))
                self.send_header("Transfer-Encoding", "chunked")
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                while True:
                    chunk = res.read1(65536) if hasattr(res, "read1") else res.read(4096)
                    if not chunk:
                        break
                    self.wfile.write(b"%x\r\n%s\r\n" % (len(chunk), chunk))
                    self.wfile.flush()
                self.wfile.write(b"0\r\n\r\n")
            except (BrokenPipeError, ConnectionResetError):
                pass  # la app canceló (botón "parar")
            finally:
                conn.close()

        def stt(self, body: bytes):
            if not whisper.available:
                return self.send_json(501, {"error": whisper.error})
            if not body:
                return self.send_json(400, {"error": "No llegó audio"})
            ctype = self.headers.get("Content-Type", "")
            suffix = ".webm"
            if "ogg" in ctype:
                suffix = ".ogg"
            elif "mp4" in ctype or "m4a" in ctype or "aac" in ctype:
                suffix = ".m4a"
            elif "wav" in ctype:
                suffix = ".wav"
            try:
                started = time.time()
                result = whisper.transcribe(body, suffix)
                log(f"Whisper ({time.time() - started:.1f}s): {result['text'][:80]}")
                self.send_json(200, result)
            except Exception as exc:
                log(f"Error de Whisper: {exc}")
                self.send_json(500, {"error": f"Whisper falló: {exc}"})

        def tts(self, body: bytes):
            if not kokoro.available:
                return self.send_json(501, {"error": kokoro.error})
            try:
                data = json.loads(body or b"{}")
                text = str(data.get("text", "")).strip()[:1200]
                voice = str(data.get("voice") or "af_heart")
                speed = float(data.get("speed") or 0.95)
                if not text:
                    return self.send_json(400, {"error": "Falta el texto"})
                wav = kokoro.speak(text, voice, max(0.5, min(1.5, speed)))
            except Exception as exc:
                log(f"Error de Kokoro: {exc}")
                return self.send_json(500, {"error": f"Kokoro falló: {exc}"})
            try:
                self.send_response(200)
                self.cors()
                self.send_header("Content-Type", "audio/wav")
                self.send_header("Content-Length", str(len(wav)))
                self.end_headers()
                self.wfile.write(wav)
            except (BrokenPipeError, ConnectionResetError):
                pass  # la app canceló la voz (grabar, salir…)

    return Handler


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor local del tutor de conversación (Ollama + Whisper + Kokoro)")
    parser.add_argument("--port", type=int, default=int(os.environ.get("TUTOR_PORT", 8765)))
    parser.add_argument("--ollama", default=os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434"))
    parser.add_argument("--whisper", default=os.environ.get("WHISPER_MODEL", "small"))
    parser.add_argument("--origins", default=os.environ.get("TUTOR_ORIGINS", ""))
    parser.add_argument("--preload", action="store_true", help="Carga Whisper y Kokoro al arrancar")
    cfg = parser.parse_args()
    cfg.origins = [o.strip().rstrip("/") for o in cfg.origins.split(",") if o.strip()]

    whisper = Whisper(cfg.whisper)
    kokoro = Kokoro()

    server = ThreadingHTTPServer(("127.0.0.1", cfg.port), make_handler(cfg, whisper, kokoro))
    log(f"Tutor local en http://localhost:{cfg.port}")
    log(f"  Ollama:  {cfg.ollama}")
    log(f"  Whisper: {'sí (' + cfg.whisper + ')' if whisper.available else 'no — ' + whisper.error}")
    log(f"  Kokoro:  {'sí' if kokoro.available else 'no — ' + kokoro.error}")
    log("Abre la app → Hablar. Ctrl+C para parar.")

    if cfg.preload:
        if whisper.available:
            threading.Thread(target=whisper.load, daemon=True).start()
        if kokoro.available:
            threading.Thread(target=kokoro.load, daemon=True).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        log("Hasta luego.")


if __name__ == "__main__":
    sys.exit(main())
