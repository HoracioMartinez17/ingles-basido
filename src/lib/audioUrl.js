// LIB (solo navegador): busca el MP3 de un texto en el manifiesto de audios generados.
import manifest from "../data/audioManifest.json";
import { audioId, audioPath, voiceFor, DEFAULT_VOICE } from "./audio";

const available = new Set(manifest);

// URL del audio de `text` dicho por `speaker` (o la voz `voice`). Si ese personaje
// no tiene audio propio, prueba con la voz por defecto. null si no hay archivo.
export function getAudioUrl(text, { speaker, voice } = {}) {
  if (!text) return null;
  const candidates = [voice || voiceFor(speaker), DEFAULT_VOICE];
  for (const v of candidates) {
    const id = audioId(text, v);
    if (available.has(id)) return audioPath(id);
  }
  return null;
}

// Voz del navegador como respaldo para textos que aún no tienen MP3
export function speakWithBrowser(text, { rate = 0.9, onEnd } = {}) {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
  if (!synth || !text) {
    onEnd?.();
    return null;
  }
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  const english = synth.getVoices().find((v) => v.lang?.startsWith("en"));
  if (english) utterance.voice = english;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  synth.speak(utterance);
  return utterance;
}

export const canUseBrowserVoice = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;
