// LIB (solo navegador): un único reproductor para toda la app, así nunca suenan
// dos audios a la vez. Reproduce el MP3 generado y, si no existe, la voz del navegador.
import { getAudioUrl, speakWithBrowser } from "./audioUrl";

let audio = null;
let current = null; // { token, resolve }
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn(current?.token ?? null));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function stop() {
  if (audio) {
    audio.pause();
    audio.onended = null;
    audio.onerror = null;
  }
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
  const prev = current;
  current = null;
  prev?.resolve(false);
  notify();
}

// Reproduce `text`. token identifica quién lo pidió (para pintar el botón activo).
// Devuelve una promesa que se resuelve true al terminar o false si se interrumpe.
export function play(text, { speaker, url, rate = 1, token = text } = {}) {
  stop();
  const src = url || getAudioUrl(text, { speaker });
  return new Promise((resolve) => {
    const finish = (ok) => {
      if (current?.token !== token) return;
      current = null;
      notify();
      resolve(ok);
    };
    current = { token, resolve };
    notify();

    if (!src) {
      speakWithBrowser(text, { rate: 0.9 * rate, onEnd: () => finish(true) });
      return;
    }
    if (!audio) audio = new Audio();
    audio.src = src;
    audio.playbackRate = rate;
    audio.onended = () => finish(true);
    audio.onerror = () => {
      // Archivo no disponible: respaldo con la voz del navegador
      speakWithBrowser(text, { rate: 0.9 * rate, onEnd: () => finish(true) });
    };
    audio.play().catch(() => finish(false));
  });
}
