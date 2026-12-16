// LIB: Canciones del alumno ("Aprender con canciones").
//
// Las letras las pega el alumno y se quedan SOLO en su navegador (localStorage):
// el repositorio y la web publicada no contienen ninguna letra con derechos de autor.
//
// Una canción:
//   { id, title, artist, youtubeId, createdAt,
//     lines: [{ en, es?, t?, section? }],      // t = segundo en que empieza la línea en el vídeo
//     expressions: [{ id, english, spanish, note?, example?, line? }],
//     grammar: [{ line, song, standard, explanation }],   // gramática que la canción "dobla"
//     days: { "2026-12-16": { listen, lyrics, gaps, sing, write } } }
//
// Cada expresión es también una tarjeta de repaso (id "s:<hash>") en ProgressContext,
// así que entra en los repasos de "Tu sesión de hoy" como las correcciones de "Hablar".
const STORAGE_KEY = "ingles-basido-songs-v1";

export const METHOD_STEPS = [
  { id: "listen", title: "Escucha sin letra", text: "Solo el oído: ¿qué palabras reconoces?" },
  { id: "lyrics", title: "Letra en inglés", text: "Léela mientras suena. Traducción solo si la pides." },
  { id: "gaps", title: "Completa los huecos", text: "Escribe las palabras que faltan mientras escuchas." },
  { id: "sing", title: "Canta con ella", text: "Repite una línea en bucle hasta que te salga." },
  { id: "write", title: "Hazla tuya", text: "Una frase propia con cada expresión." },
];

export const GAP_LEVELS = [
  { id: "easy", label: "Fácil", share: 0.1 },
  { id: "medium", label: "Medio", share: 0.25 },
  { id: "hard", label: "Difícil", share: 0.5 },
  { id: "expert", label: "Experto", share: 1 },
];

// ───────────── Almacenamiento ─────────────

function readAll() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : null;
    return Array.isArray(data?.songs) ? data.songs : [];
  } catch {
    return [];
  }
}

function writeAll(songs) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, songs }));
    return true;
  } catch {
    return false;
  }
}

export function listSongs() {
  if (typeof window === "undefined") return [];
  return readAll();
}

export function getSong(id) {
  return listSongs().find((s) => s.id === id) || null;
}

export function saveSong(song) {
  const songs = readAll();
  const index = songs.findIndex((s) => s.id === song.id);
  if (index >= 0) songs[index] = song;
  else songs.unshift(song);
  return writeAll(songs);
}

export function deleteSong(id) {
  writeAll(readAll().filter((s) => s.id !== id));
}

// ───────────── Utilidades ─────────────

function hash(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

export const songPieceId = (english) => `s:${hash(String(english).trim().toLowerCase())}`;

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function newSongId() {
  return `song-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

// Acepta enlaces de YouTube (watch, youtu.be, shorts, embed, music) o el id a secas.
export function parseYouTubeId(input) {
  const text = String(input || "").trim();
  if (!text) return null;
  if (/^[\w-]{11}$/.test(text)) return text;
  try {
    const url = new URL(text.startsWith("http") ? text : `https://${text}`);
    const host = url.hostname.replace(/^www\.|^m\.|^music\./, "");
    if (host === "youtu.be") return url.pathname.slice(1, 12) || null;
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v) return v.slice(0, 11);
      const match = url.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (match) return match[1];
    }
  } catch {
    // no es una URL
  }
  return null;
}

// ───────────── Letra ─────────────

const UNTRANSLATED = "—";
const LRC_TIME = /\[(\d{1,2}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g;
const SECTION = /^[[(](?:verse|chorus|pre-chorus|bridge|intro|outro|hook|refrain|estribillo|verso|puente)[^\])]*[\])]$/i;

// Convierte la letra pegada en líneas. Admite formato LRC ([01:23.45] texto) y quita las
// marcas de sección ([Chorus]…) guardándolas como etiqueta de la línea siguiente.
export function parseLyrics(englishText, spanishText = "") {
  const lines = [];
  let section = null;
  let stanza = true;
  let repeated = false;
  String(englishText || "")
    .replace(/\r/g, "")
    .split("\n")
    .forEach((raw) => {
      const trimmed = raw.trim();
      if (!trimmed) {
        stanza = true;
        return;
      }
      const times = [...trimmed.matchAll(LRC_TIME)].map(
        (m) => Number(m[1]) * 60 + Number(m[2].replace(":", ".")),
      );
      const text = trimmed.replace(LRC_TIME, "").trim();
      if (/^\[(ar|ti|al|by|offset|length|re|ve):/i.test(trimmed)) return; // metadatos LRC
      if (!text) {
        stanza = true;
        return;
      }
      if (SECTION.test(text)) {
        section = text.replace(/^[[(]|[\])]$/g, "");
        stanza = true;
        return;
      }
      const line = { en: text };
      if (section) line.section = section;
      else if (stanza && lines.length) line.stanza = true;
      section = null;
      stanza = false;
      if (times.length > 1) repeated = true;
      // En LRC una línea puede llevar varios tiempos (estribillo repetido): una línea por cada vez
      (times.length ? times : [null]).forEach((t, k) => {
        const copy = k === 0 ? { ...line } : { en: text };
        if (t != null) copy.t = Math.round(t * 100) / 100;
        lines.push(copy);
      });
    });
  if (repeated) lines.sort((a, b) => (a.t ?? Infinity) - (b.t ?? Infinity));

  // "—" marca una línea sin traducir (así se conserva el orden al editar)
  const spanish = String(spanishText || "")
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => l.replace(LRC_TIME, "").trim())
    .filter((l) => l && !SECTION.test(l));
  if (spanish.length) lines.forEach((line, i) => spanish[i] && spanish[i] !== UNTRANSLATED && (line.es = spanish[i]));
  return { lines, spanishMismatch: spanish.length > 0 && spanish.length !== lines.length };
}

export function lyricsToText(lines) {
  return lines
    .map((l) => {
      const prefix = l.section ? `\n[${l.section}]\n` : l.stanza ? "\n" : "";
      return `${prefix}${l.t != null ? `${formatLrc(l.t)} ` : ""}${l.en}`;
    })
    .join("\n")
    .trim();
}

export function translationToText(lines) {
  return lines.some((l) => l.es) ? lines.map((l) => l.es || UNTRANSLATED).join("\n") : "";
}

function formatLrc(seconds) {
  const m = Math.floor(seconds / 60);
  const s = (seconds - m * 60).toFixed(2).padStart(5, "0");
  return `[${String(m).padStart(2, "0")}:${s}]`;
}

export function formatTime(seconds) {
  if (seconds == null || Number.isNaN(seconds)) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export const isSynced = (song) => song.lines.filter((l) => l.t != null).length >= Math.min(3, song.lines.length);

// Línea que suena en el segundo `time` (la última que ya empezó)
export function activeLineIndex(lines, time) {
  let found = -1;
  lines.forEach((line, i) => {
    if (line.t != null && line.t <= time + 0.05) found = i;
  });
  return found;
}

// Final de la línea i: el inicio de la siguiente línea sincronizada
export function lineEnd(lines, i) {
  for (let j = i + 1; j < lines.length; j++) if (lines[j].t != null) return lines[j].t;
  return null;
}

// ───────────── Huecos (estilo karaoke) ─────────────

const WORD = /[A-Za-z][A-Za-z'’‘]*/g;

export function tokenize(text) {
  const tokens = [];
  let last = 0;
  for (const match of String(text).matchAll(WORD)) {
    if (match.index > last) tokens.push({ text: text.slice(last, match.index) });
    tokens.push({ text: match[0], word: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) tokens.push({ text: text.slice(last) });
  return tokens;
}

export function normalizeWord(word) {
  return String(word || "")
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[^a-z']/g, "")
    .replace(/^'+|'+$/g, "");
}

// Generador pseudoaleatorio con semilla: mismos huecos para la misma ronda
function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Elige qué palabras se ocultan. Prioriza las palabras de las expresiones guardadas y las
// palabras con contenido; las muletillas de canción (oh, yeah…) no cuentan.
const FILLERS = new Set(["oh", "ooh", "ah", "yeah", "la", "na", "hey", "uh", "mm", "whoa", "ha", "da"]);

export function buildGaps(lines, { share, round = 0, focusWords = [] }) {
  const rand = seeded(Number.parseInt(hash(`${lines.length}:${round}`), 36));
  const focus = new Set(focusWords.map(normalizeWord));
  const candidates = [];
  lines.forEach((line, li) => {
    tokenize(line.en).forEach((token, ti) => {
      if (!token.word) return;
      const norm = normalizeWord(token.text);
      if (!norm || FILLERS.has(norm)) return;
      // Peso: palabras de expresiones > palabras largas; el azar cambia cada ronda
      const weight = (focus.has(norm) ? 3 : 0) + (norm.length >= 4 ? 1 : 0) + rand() * 2.5;
      candidates.push({ key: `${li}:${ti}`, weight });
    });
  });
  const total = share >= 1 ? candidates.length : Math.max(1, Math.round(candidates.length * share));
  const picked = candidates
    .sort((a, b) => b.weight - a.weight)
    .slice(0, total)
    .map((c) => c.key);
  return new Set(picked);
}

// ───────────── Expresiones → repaso ─────────────

export function makeExpression({ english, spanish, note = "", example = "", line = null }) {
  const clean = String(english || "").trim().replace(/\s+/g, " ");
  return {
    id: songPieceId(clean),
    english: clean,
    spanish: String(spanish || "").trim(),
    note: String(note || "").trim(),
    example: String(example || "").trim(),
    line,
  };
}

// Tarjetas de repaso de todas las canciones (mismo formato que las frases)
export function getSongPieces() {
  if (typeof window === "undefined") return [];
  const seen = new Set();
  const pieces = [];
  readAll().forEach((song) =>
    (song.expressions || []).forEach((e) => {
      if (seen.has(e.id) || !e.spanish) return;
      seen.add(e.id);
      pieces.push({
        id: e.id,
        english: e.english,
        spanish: e.spanish,
        tip: [e.note, `De «${song.title}»${song.artist ? ` (${song.artist})` : ""}`].filter(Boolean).join(" · "),
        speaker: null,
        source: "song",
      });
    }),
  );
  return pieces;
}

// ───────────── Días de práctica ─────────────

export function markStep(song, stepId, value = true) {
  const key = todayKey();
  const day = song.days?.[key] || {};
  return { ...song, days: { ...(song.days || {}), [key]: { ...day, [stepId]: value } } };
}

export function practiceDays(song) {
  return Object.keys(song.days || {}).sort();
}

// Añade expresiones a la canción sin repetir (si ya existía, se actualiza)
export function withExpressions(song, expressions) {
  const list = [...(song.expressions || [])];
  expressions.forEach((e) => {
    const i = list.findIndex((x) => x.id === e.id);
    if (i >= 0) list[i] = { ...list[i], ...e };
    else list.push(e);
  });
  return { ...song, expressions: list };
}

// Trocea una línea marcando dónde aparecen las expresiones guardadas
export function splitByExpressions(text, expressions = []) {
  const lower = text.toLowerCase();
  const marks = [];
  expressions.forEach((e) => {
    const needle = e.english.toLowerCase();
    if (!needle) return;
    let from = 0;
    for (;;) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      if (!marks.some((m) => at < m.end && at + needle.length > m.start)) {
        marks.push({ start: at, end: at + needle.length, expression: e });
      }
      from = at + needle.length;
    }
  });
  marks.sort((a, b) => a.start - b.start);
  const parts = [];
  let last = 0;
  marks.forEach((m) => {
    if (m.start > last) parts.push({ text: text.slice(last, m.start) });
    parts.push({ text: text.slice(m.start, m.end), expression: m.expression });
    last = m.end;
  });
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
