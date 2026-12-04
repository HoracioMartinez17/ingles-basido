#!/usr/bin/env python3
"""
Genera en local, gratis y sin conexión, la voz de todos los textos en inglés de la app.

Usa Kokoro-82M (licencia Apache 2.0) a través de kokoro-onnx. Funciona en CPU y,
si instalas onnxruntime-gpu, en la tarjeta gráfica (NVIDIA).

    pip install -r scripts/audio/requirements.txt
    python scripts/audio/generate_kokoro.py          # genera solo lo que falta
    python scripts/audio/generate_kokoro.py --dry-run
    python scripts/audio/generate_kokoro.py --only am_michael --limit 5

La primera vez descarga el modelo (~350 MB) en scripts/audio/models/.
Necesita Node (para leer los textos de src/data) y ffmpeg (para pasar a MP3).
Si no tienes ffmpeg en el PATH, instala `imageio-ffmpeg` y lo usa automáticamente.

Resultado:
    public/audio/tts/<voz>/<id>.mp3   un archivo por texto y voz
    src/data/audioManifest.json       ids disponibles (lo lee la app)
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MODELS_DIR = ROOT / "scripts" / "audio" / "models"
OUT_DIR = ROOT / "public" / "audio" / "tts"
MANIFEST = ROOT / "src" / "data" / "audioManifest.json"

MODEL_BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
MODEL_FILES = ["kokoro-v1.0.onnx", "voices-v1.0.bin"]

# Velocidad de locución: algo más lenta que la natural para estudiar.
# La app deja además cambiar la velocidad al reproducir.
SPEED = 0.95
BITRATE = "48k"  # voz mono a 24 kHz: suficiente y ligero (~6 KB por segundo)


def log(msg: str) -> None:
    print(msg, flush=True)


def download_models() -> None:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    for name in MODEL_FILES:
        target = MODELS_DIR / name
        if target.exists() and target.stat().st_size > 0:
            continue
        log(f"Descargando {name}…")
        tmp = target.with_suffix(target.suffix + ".part")
        urllib.request.urlretrieve(MODEL_BASE + name, tmp)
        tmp.replace(target)


def collect_items() -> list[dict]:
    node = shutil.which("node")
    if not node:
        sys.exit("No encuentro Node. Instálalo desde https://nodejs.org")
    result = subprocess.run(
        [node, str(ROOT / "scripts" / "audio" / "collect.js")],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if result.stderr:
        sys.stderr.write(result.stderr)
    if result.returncode != 0:
        sys.exit("No se pudieron leer los textos de la app.")
    return json.loads(result.stdout)


def find_ffmpeg() -> str:
    path = shutil.which("ffmpeg")
    if path:
        return path
    try:
        import imageio_ffmpeg  # type: ignore

        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        sys.exit("Necesito ffmpeg: instálalo o ejecuta `pip install imageio-ffmpeg`.")


def to_mp3(ffmpeg: str, samples, sample_rate: int, target: Path) -> None:
    import numpy as np

    pcm = (np.clip(samples, -1.0, 1.0) * 32767).astype("<i2").tobytes()
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp = target.with_name(target.stem + ".part.mp3")
    subprocess.run(
        [
            ffmpeg, "-y", "-loglevel", "error",
            "-f", "s16le", "-ar", str(sample_rate), "-ac", "1", "-i", "pipe:0",
            # silencio inicial y final recortado, con un pequeño margen
            "-af", "silenceremove=start_periods=1:start_threshold=-50dB,"
                   "areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                   "adelay=80,apad=pad_dur=0.15",
            "-codec:a", "libmp3lame", "-b:a", BITRATE,
            str(tmp),
        ],
        input=pcm,
        check=True,
    )
    tmp.replace(target)


def write_manifest() -> int:
    ids = sorted(
        f"{p.parent.name}/{p.stem}"
        for p in OUT_DIR.glob("*/*.mp3")
        if not p.stem.endswith(".part")
    )
    MANIFEST.write_text(json.dumps(ids, indent=0) + "\n", encoding="utf-8")
    return len(ids)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--dry-run", action="store_true", help="solo dice qué falta")
    parser.add_argument("--force", action="store_true", help="regenera también los que ya existen")
    parser.add_argument("--only", help="solo esta voz (p. ej. af_heart)")
    parser.add_argument("--limit", type=int, help="como mucho N audios (para probar)")
    parser.add_argument("--prune", action="store_true", help="borra audios que ya no usa ningún texto")
    args = parser.parse_args()

    items = collect_items()
    wanted = {item["id"] for item in items}
    if args.only:
        items = [i for i in items if i["voice"] == args.only]
    pending = [i for i in items if args.force or not (OUT_DIR / f"{i['id']}.mp3").exists()]
    if args.limit:
        pending = pending[: args.limit]

    log(f"{len(wanted)} textos con voz · {len(pending)} por generar")

    if args.prune:
        unused = [p for p in OUT_DIR.glob("*/*.mp3") if f"{p.parent.name}/{p.stem}" not in wanted]
        if args.dry_run:
            log(f"Se borrarían {len(unused)} audios sin uso")
        else:
            for p in unused:
                p.unlink()
            log(f"Borrados {len(unused)} audios sin uso")

    if args.dry_run:
        for item in pending[:30]:
            log(f"  {item['voice']:<12} {item['text']}")
        return

    if pending:
        download_models()
        from kokoro_onnx import Kokoro
        import onnxruntime as ort

        providers = ort.get_available_providers()
        log(f"onnxruntime: {', '.join(providers)}")
        if "CUDAExecutionProvider" in providers:
            os.environ.setdefault("ONNX_PROVIDER", "CUDAExecutionProvider")
        kokoro = Kokoro(str(MODELS_DIR / MODEL_FILES[0]), str(MODELS_DIR / MODEL_FILES[1]))
        ffmpeg = find_ffmpeg()

        start = time.time()
        for n, item in enumerate(pending, 1):
            lang = "en-gb" if item["voice"].startswith("b") else "en-us"
            samples, sample_rate = kokoro.create(item["text"], voice=item["voice"], speed=SPEED, lang=lang)
            to_mp3(ffmpeg, samples, sample_rate, OUT_DIR / f"{item['id']}.mp3")
            if n % 25 == 0 or n == len(pending):
                rate = n / (time.time() - start)
                log(f"  {n}/{len(pending)} · {rate:.1f} audios/s · {item['text'][:60]}")

    total = write_manifest()
    log(f"Listo: {total} audios en el manifiesto ({MANIFEST.relative_to(ROOT)})")


if __name__ == "__main__":
    main()
