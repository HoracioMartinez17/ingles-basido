// LIB (solo navegador): conexión con el tutor de conversación local.
//
// Dos formas de llegar a la IA, por orden de preferencia:
//   1. "server": el servidor local del proyecto (scripts/tutor/server.py, `npm run tutor`)
//      en http://localhost:8765. Pasa los mensajes a Ollama y además ofrece Whisper (/stt)
//      para entender tu voz y Kokoro (/tts) para la voz del tutor.
//   2. "direct": Ollama directamente en http://localhost:11434. Solo texto; desde la web
//      publicada necesita OLLAMA_ORIGINS (ver TUTOR_SETUP.md).
// Si no hay ninguno, la pantalla explica cómo ponerlo en marcha.
import { play, stop as stopPlayer } from "./player";

const SETTINGS_KEY = "ingles-basido-tutor-v1";

export const DEFAULT_SETTINGS = {
  serverUrl: "http://localhost:8765",
  ollamaUrl: "http://localhost:11434",
  model: "",
  level: "A2",
  voiceInput: "auto", // auto | whisper | browser | off
  voiceOutput: true,
  explain: true, // explicar cada respuesta del tutor (traducción + truco)
  partnerVoice: "af_heart",
};

export function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    return { ...DEFAULT_SETTINGS, ...(raw ? JSON.parse(raw) : {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // sin almacenamiento: vale para esta visita
  }
}

const trimUrl = (url) => String(url || "").trim().replace(/\/+$/, "");

async function fetchWithTimeout(url, options = {}, ms = 3000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// Busca el servidor local y, si no está, Ollama directamente.
export async function detectTutor(settings) {
  const serverUrl = trimUrl(settings.serverUrl);
  const ollamaUrl = trimUrl(settings.ollamaUrl);
  try {
    const res = await fetchWithTimeout(`${serverUrl}/health`);
    if (res.ok) {
      const health = await res.json();
      return {
        mode: "server",
        base: serverUrl,
        ollama: Boolean(health.ollama),
        ollamaError: health.ollamaError || null,
        models: health.models || [],
        stt: Boolean(health.stt),
        sttError: health.sttError || null,
        tts: Boolean(health.tts),
        ttsError: health.ttsError || null,
      };
    }
  } catch {
    // no hay servidor local: probamos Ollama a pelo
  }
  try {
    const res = await fetchWithTimeout(`${ollamaUrl}/api/tags`);
    if (res.ok) {
      const data = await res.json();
      return {
        mode: "direct",
        base: ollamaUrl,
        ollama: true,
        models: (data.models || []).map((m) => m.name),
        stt: false,
        tts: false,
      };
    }
  } catch {
    // tampoco
  }
  return { mode: "none", ollama: false, models: [], stt: false, tts: false };
}

// Modelos que no sirven para conversar (embeddings, solo visión, etc.)
const NOT_FOR_CHAT = /embed|bge|minilm|nomic|rerank|whisper|clip|llava|vl:|vision/i;

// Preferencias para conversar en inglés con buen JSON. Se usa la primera que exista.
// gemma3:12b va primero: responde rápido, corrige bien en español y cabe en casi cualquier GPU.
const PREFERRED = [
  /^gemma3:12b/i,
  /^gemma3:27b/i,
  /^mistral-small3\.2/i,
  /^qwen3:(14b|30b|32b)/i,
  /^mistral-small/i,
  /^qwen3:8b/i,
  /^qwen2\.5:(14b|32b)/i,
  /^llama3\.1:8b/i,
  /^gemma3/i,
  /^qwen3/i,
  /^qwen2\.5/i,
  /^llama3/i,
  /^mistral-nemo/i,
  /^mistral/i,
  /^phi4/i,
  /^gemma2/i,
];

export function chatModels(models) {
  return models.filter((name) => !NOT_FOR_CHAT.test(name));
}

export function pickModel(models, preferred) {
  const usable = chatModels(models);
  if (preferred && usable.includes(preferred)) return preferred;
  for (const pattern of PREFERRED) {
    const found = usable.find((name) => pattern.test(name));
    if (found) return found;
  }
  return usable[0] || "";
}

// Algunos modelos "piensan" en voz alta entre <think>…</think>: eso no se muestra.
export function cleanReply(text) {
  return String(text || "")
    .replace(/<think>[\s\S]*?(<\/think>|$)/g, "")
    .replace(/\*\*/g, "")
    .trim();
}

async function readError(res) {
  try {
    const data = await res.json();
    return data.error || res.statusText;
  } catch {
    return res.statusText;
  }
}

// Conversación con respuesta palabra a palabra. Devuelve el texto completo.
export async function chatStream({ base, model, messages, signal, onToken, temperature = 0.8 }) {
  const res = await fetch(`${base}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      model,
      messages,
      stream: true,
      think: false,
      keep_alive: "30m",
      options: { temperature, num_ctx: 8192 },
    }),
  });
  if (!res.ok) throw new Error(await readError(res));

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      if (!line.trim()) continue;
      const data = JSON.parse(line);
      if (data.error) throw new Error(data.error);
      const piece = data.message?.content || "";
      if (piece) {
        text += piece;
        onToken?.(cleanReply(text));
      }
    }
  }
  return cleanReply(text);
}

function parseJson(text) {
  const clean = cleanReply(text).replace(/^```(?:json)?|```$/g, "").trim();
  try {
    return JSON.parse(clean);
  } catch {
    const start = clean.indexOf("{");
    const end = clean.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(clean.slice(start, end + 1));
    throw new Error("La IA no devolvió un resultado válido. Prueba otra vez u otro modelo.");
  }
}

// Respuesta estructurada (correcciones, pistas): Ollama la ajusta al esquema JSON.
export async function chatJson({ base, model, messages, schema, signal, temperature = 0.2 }) {
  const res = await fetch(`${base}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      model,
      messages,
      stream: false,
      think: false,
      keep_alive: "30m",
      format: schema || "json",
      options: { temperature, num_ctx: 8192 },
    }),
  });
  if (!res.ok) throw new Error(await readError(res));
  const data = await res.json();
  return parseJson(data.message?.content);
}

// ───────────── Voz ─────────────

// Whisper en el servidor local: audio grabado → texto
export async function transcribe(base, blob) {
  const res = await fetch(`${base}/stt`, {
    method: "POST",
    headers: { "Content-Type": blob.type || "audio/webm" },
    body: blob,
  });
  if (!res.ok) throw new Error(await readError(res));
  const data = await res.json();
  return String(data.text || "").trim();
}

// Voz del tutor con Kokoro (servidor local) o, si no hay, la del navegador.
// Cada petición tiene un número: cancelSpeech() invalida las que aún se están sintetizando,
// para que una respuesta vieja no suene después de grabar, terminar o salir.
let lastUrl = null;
let speechSeq = 0;
let speechAbort = null;

export function cancelSpeech() {
  speechSeq += 1;
  speechAbort?.abort();
  speechAbort = null;
  stopPlayer();
}

export async function speakReply(text, { base, tts, voice, token }) {
  cancelSpeech();
  const seq = speechSeq;
  let url = null;
  if (base && tts) {
    const controller = new AbortController();
    speechAbort = controller;
    try {
      const res = await fetch(`${base}/tts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice, speed: 0.95 }),
        signal: controller.signal,
      });
      if (res.ok) {
        const blob = await res.blob();
        if (seq !== speechSeq) return false;
        if (lastUrl) URL.revokeObjectURL(lastUrl);
        url = URL.createObjectURL(blob);
        lastUrl = url;
      }
    } catch {
      // cancelada o sin Kokoro: voz del navegador (si no se canceló)
    } finally {
      if (speechAbort === controller) speechAbort = null;
    }
  }
  if (seq !== speechSeq) return false;
  // Sin url (y sin MP3 en el manifiesto) el reproductor usa la voz del navegador.
  return url ? play(text, { url, token }) : play(text, { token });
}

// Reconocimiento de voz del navegador (Chrome/Edge/Safari). Respaldo sin Whisper.
export function browserRecognitionAvailable() {
  return typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function startBrowserRecognition({ onResult, onEnd, onError }) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.continuous = true;
  let finalText = "";
  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) finalText += `${result[0].transcript} `;
      else interim += result[0].transcript;
    }
    onResult?.((finalText + interim).trim());
  };
  recognition.onerror = (event) => onError?.(event.error);
  recognition.onend = () => onEnd?.(finalText.trim());
  recognition.start();
  return recognition;
}

export function recordingSupported() {
  return typeof window !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
}
