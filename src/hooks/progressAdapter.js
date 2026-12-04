// ADAPTER: Puente entre la sesión diaria y el progreso de repetición espaciada.
//
// Hoy lee y escribe el mismo formato que useSpacedRepetition (localStorage por mazo).
// Cuando exista el ProgressContext global, basta con reimplementar estas funciones
// (getCard, gradeItem, recordError) apoyándose en él: useDailySession no cambia.

const SRS_PREFIX = "english-waiter-srs-v1:";
const ERRORS_KEY = "english-waiter-errors-v1";
const ONE_DAY = 24 * 60 * 60 * 1000;
const RETRY_DELAY = 10 * 60 * 1000;

function hasStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readJson(key, fallback) {
  if (!hasStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Almacenamiento lleno o bloqueado: la sesión sigue funcionando sin guardar.
  }
}

// Mismo criterio que Study.jsx para decidir en qué mazo vive cada frase
export function scopeForPhrase(phrase) {
  if (!phrase.deck) return "basics";
  if (phrase.deck === "advanced") {
    const subdeck = phrase.subdeck || "general";
    return `advanced:${subdeck}`;
  }
  return phrase.deck;
}

export function getCard(phrase) {
  const progress = readJson(SRS_PREFIX + scopeForPhrase(phrase), {});
  return progress[phrase.id] || null;
}

/** Fecha de repaso de una frase; las nunca vistas devuelven null. */
export function getDueAt(phrase) {
  return getCard(phrase)?.dueAt ?? null;
}

/**
 * Registra el resultado de un repaso o ejercicio.
 * grade: 1 (fallo) … 5 (perfecto), igual que en useSpacedRepetition.
 */
export function gradeItem(phrase, grade) {
  const key = SRS_PREFIX + scopeForPhrase(phrase);
  const progress = readJson(key, {});
  const now = Date.now();
  const card = progress[phrase.id] || {
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5,
    dueAt: now,
    lastReviewedAt: null,
    lastGrade: null,
  };
  const next = { ...card, lastReviewedAt: now, lastGrade: grade };

  if (grade < 3) {
    next.repetitions = 0;
    next.interval = 0;
    next.dueAt = now + RETRY_DELAY;
    next.easeFactor = Math.max(1.3, card.easeFactor - 0.2);
  } else {
    next.easeFactor = Math.max(
      1.3,
      card.easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)),
    );
    if (card.repetitions === 0) next.interval = 1;
    else if (card.repetitions === 1) next.interval = 6;
    else next.interval = Math.max(1, Math.round(card.interval * next.easeFactor));
    next.repetitions = card.repetitions + 1;
    next.dueAt = now + next.interval * ONE_DAY;
  }

  writeJson(key, { ...progress, [phrase.id]: next });
  return next;
}

/** Guarda un error para que alimente los repasos de las próximas sesiones. */
export function recordError({ phraseId, prompt, expected, given, source }) {
  const errors = readJson(ERRORS_KEY, []);
  errors.push({ phraseId, prompt, expected, given, source, at: Date.now() });
  writeJson(ERRORS_KEY, errors.slice(-200));
}

export function getRecentErrors(limit = 50) {
  return readJson(ERRORS_KEY, []).slice(-limit);
}

export const storage = { readJson, writeJson };
