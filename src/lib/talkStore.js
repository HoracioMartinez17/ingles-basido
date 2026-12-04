// LIB: Historial de conversaciones con el tutor y frases corregidas.
//
// Cada corrección se convierte en una tarjeta de repaso propia (id "t:<hash>") con la
// frase bien dicha en inglés y su traducción. Se registra como fallo en ProgressContext,
// así que entra en los repasos de "Tu sesión de hoy" igual que los errores del examen.
const STORAGE_KEY = "ingles-basido-talk-v1";
const MAX_SESSIONS = 100;
const MAX_CORRECTIONS = 300;

function emptyStore() {
  return { sessions: [], corrections: [] };
}

export function readTalkStore() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : null;
    return { ...emptyStore(), ...(data || {}) };
  } catch {
    return emptyStore();
  }
}

function writeTalkStore(store) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // almacenamiento lleno: el historial no se guarda
  }
}

function hash(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

export const talkPieceId = (english) => `t:${hash(english.trim().toLowerCase())}`;

// Guarda una conversación terminada y sus correcciones. Devuelve las tarjetas creadas.
export function saveTalkSession({ topicId, level, model, turns, seconds, feedback }) {
  const store = readTalkStore();
  const now = Date.now();
  const pieces = (feedback?.corrections || []).map((c) => ({
    id: talkPieceId(c.corrected),
    english: c.corrected,
    spanish: c.spanish || c.corrected,
    tip: c.explanation ? `${c.explanation} (Dijiste: «${c.original}»)` : `Dijiste: «${c.original}»`,
    original: c.original,
    topicId,
    at: now,
  }));
  const fresh = new Map(pieces.map((p) => [p.id, p]));
  store.corrections = [...pieces, ...store.corrections.filter((c) => !fresh.has(c.id))].slice(
    0,
    MAX_CORRECTIONS,
  );
  store.sessions = [
    { at: now, topicId, level, model, turns, seconds, corrections: pieces.length },
    ...store.sessions,
  ].slice(0, MAX_SESSIONS);
  writeTalkStore(store);
  return pieces;
}

// Tarjetas de repaso a partir de las correcciones (mismo formato que las frases)
export function getTalkPieces() {
  if (typeof window === "undefined") return [];
  return readTalkStore().corrections.map((c) => ({
    id: c.id,
    english: c.english,
    spanish: c.spanish,
    tip: c.tip,
    speaker: "You",
    source: "talk",
  }));
}

export function talkStats() {
  const { sessions, corrections } = readTalkStore();
  const seconds = sessions.reduce((sum, s) => sum + (s.seconds || 0), 0);
  return {
    sessions: sessions.length,
    minutes: Math.round(seconds / 60),
    corrections: corrections.length,
    last: sessions[0] || null,
    history: sessions,
  };
}
