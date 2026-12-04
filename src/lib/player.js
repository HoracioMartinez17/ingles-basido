// LIB (solo navegador): un único reproductor para toda la app, así nunca suenan
// dos audios a la vez. Reproduce el MP3 generado y, si no existe o falla, la voz del navegador.
import { getAudioUrl, speakWithBrowser } from "./audioUrl";

let audio = null;
let current = null; // { token, cancelled, finish }
const RATE_KEY = "ingles-basido-audio-rate";
export const SPEED_OPTIONS = [0.75, 0.85, 1, 1.15, 1.25];
const listeners = new Set();
const rateListeners = new Set();

function readRate() {
  try {
    const value = Number(window.localStorage.getItem(RATE_KEY));
    return SPEED_OPTIONS.includes(value) ? value : 1;
  } catch {
    return 1;
  }
}
let currentRate = typeof window !== "undefined" ? readRate() : 1;

function notify() {
  listeners.forEach((fn) => fn(current?.token ?? null));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function silence() {
  if (audio) {
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
  }
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

export function stop() {
  const prev = current;
  current = null;
  silence();
  if (prev) {
    prev.cancelled = true;
    prev.finish?.(false);
  }
  notify();
}

// Velocidad elegida por el alumno: vale para todos los audios y se recuerda.
export function getRate() {
  return currentRate;
}

export function subscribeRate(fn) {
  rateListeners.add(fn);
  return () => rateListeners.delete(fn);
}

// Cambia la velocidad: se aplica al momento al audio que suena y a los siguientes.
export function setRate(rate) {
  currentRate = rate;
  try {
    window.localStorage.setItem(RATE_KEY, String(rate));
  } catch {
    // Sin almacenamiento: la velocidad vale solo para esta visita.
  }
  if (current && audio && !audio.paused) audio.playbackRate = rate;
  rateListeners.forEach((fn) => fn(rate));
}

// Reproduce un texto dentro de la sesión `session`. Resuelve true al terminar, false si se corta.
function playOne(session, text, { speaker, url }) {
  const src = url || getAudioUrl(text, { speaker });
  return new Promise((resolve) => {
    let done = false;
    let fellBack = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      session.finish = null;
      resolve(ok && !session.cancelled);
    };
    session.finish = finish;

    const fallback = () => {
      if (fellBack || done || session.cancelled) return;
      fellBack = true;
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
      }
      speakWithBrowser(text, { rate: 0.9 * currentRate, onEnd: () => finish(true) });
    };

    if (!src) {
      fallback();
      return;
    }
    if (!audio) audio = new Audio();
    audio.src = src;
    audio.playbackRate = currentRate;
    audio.onended = () => finish(true);
    audio.onerror = fallback;
    audio.play().catch((error) => {
      // Cortado por otra reproducción: no hacer nada. Archivo roto o no soportado: voz del navegador.
      if (error?.name === "AbortError" || session.cancelled) return;
      if (error?.name === "NotAllowedError") finish(false);
      else fallback();
    });
  });
}

function startSession(token) {
  stop();
  const session = { token, cancelled: false, finish: null };
  current = session;
  notify();
  return session;
}

function endSession(session) {
  if (current === session) {
    current = null;
    notify();
  }
}

// Reproduce `text`. token identifica quién lo pidió (para pintar el botón activo).
export async function play(text, { speaker, url, token = text } = {}) {
  const session = startSession(token);
  const ok = await playOne(session, text, { speaker, url });
  endSession(session);
  return ok;
}

// Reproduce varias líneas seguidas como una sola reproducción: un solo token,
// y stop() (o cualquier otra reproducción) la corta también en las pausas.
export async function playSequence(lines, { token, gap = 350, onLine } = {}) {
  const session = startSession(token);
  let ok = true;
  for (let i = 0; i < lines.length; i++) {
    if (session.cancelled) {
      ok = false;
      break;
    }
    onLine?.(i);
    ok = await playOne(session, lines[i].text, lines[i]);
    if (!ok) break;
    if (i < lines.length - 1) {
      await new Promise((r) => setTimeout(r, gap));
    }
  }
  onLine?.(null);
  endSession(session);
  return ok && !session.cancelled;
}
