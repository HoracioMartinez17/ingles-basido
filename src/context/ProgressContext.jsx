// MODEL: Progreso global del alumno (repaso SRS, errores y dominio) con persistencia en localStorage
//
// Una sola fuente de verdad para todo lo que el alumno ha practicado:
//   items[id].srs     -> tarjeta SM-2 (cuándo toca repasar)
//   items[id].stats   -> intentos, aciertos, fallos y racha en cualquier modo
//   items[id].errors  -> últimos errores (qué respondió y dónde) para alimentar repasos
//   canDo[id]         -> intentos y éxitos por capacidad ("Puedo...") del currículo
//
// Cualquier pantalla (estudio, examen, misiones, sesión del día) lee y escribe aquí.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "ingles-basido-progress-v1";
const LEGACY_SRS_PREFIX = "english-waiter-srs-v1:";

const ONE_DAY = 24 * 60 * 60 * 1000;
const RELEARN_DELAY = 10 * 60 * 1000;
const MAX_ERRORS_PER_ITEM = 10;
const MASTERED_INTERVAL_DAYS = 21;
const MASTERED_CANDO_SUCCESSES = 3;

const ProgressContext = createContext(null);

// ---------- Helpers puros (exportados para tests y otros hooks) ----------

export function createDefaultCard(now = Date.now()) {
  return {
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5,
    dueAt: now,
    lastReviewedAt: null,
    lastGrade: null,
  };
}

// SM-2: grade 0-5. Por debajo de 3 la tarjeta vuelve a aprenderse en 10 minutos.
export function scheduleCard(card, grade, now = Date.now()) {
  const next = { ...card, lastReviewedAt: now, lastGrade: grade };

  if (grade < 3) {
    next.repetitions = 0;
    next.interval = 0;
    next.dueAt = now + RELEARN_DELAY;
    next.easeFactor = Math.max(1.3, next.easeFactor - 0.2);
    return next;
  }

  next.easeFactor = Math.max(
    1.3,
    next.easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)),
  );

  if (next.repetitions === 0) next.interval = 1;
  else if (next.repetitions === 1) next.interval = 6;
  else next.interval = Math.max(1, Math.round(next.interval * next.easeFactor));

  next.repetitions += 1;
  next.dueAt = now + next.interval * ONE_DAY;
  return next;
}

function createDefaultStats() {
  return { attempts: 0, correct: 0, wrong: 0, streak: 0, lastSeenAt: null };
}

function createDefaultItem() {
  return { srs: null, stats: createDefaultStats(), errors: [] };
}

function emptyState() {
  return { version: 1, items: {}, canDo: {} };
}

// new -> nunca visto; learning -> fallos recientes o intervalos cortos;
// reviewing -> lo recuerda pero aún no es estable; mastered -> intervalo largo y racha buena.
export function getItemMastery(item) {
  if (!item || (!item.srs && item.stats.attempts === 0)) return "new";
  const interval = item.srs?.interval ?? 0;
  if (item.stats.streak === 0 || interval < 1) return "learning";
  if (interval >= MASTERED_INTERVAL_DAYS && item.stats.streak >= 3) return "mastered";
  return "reviewing";
}

function withStats(stats, isCorrect, now) {
  return {
    attempts: stats.attempts + 1,
    correct: stats.correct + (isCorrect ? 1 : 0),
    wrong: stats.wrong + (isCorrect ? 0 : 1),
    streak: isCorrect ? stats.streak + 1 : 0,
    lastSeenAt: now,
  };
}

function withError(errors, error) {
  return [error, ...errors].slice(0, MAX_ERRORS_PER_ITEM);
}

// ---------- Persistencia ----------

function readStorage(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Importa el progreso SRS antiguo (guardado por mazo) al almacén global.
// Si una frase aparece en varios mazos se queda la revisión más reciente.
function migrateLegacySrs() {
  const state = emptyState();
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key?.startsWith(LEGACY_SRS_PREFIX)) continue;
      const deck = readStorage(key) || {};
      Object.entries(deck).forEach(([id, card]) => {
        const current = state.items[id]?.srs;
        if (!current || (card.lastReviewedAt ?? 0) > (current.lastReviewedAt ?? 0)) {
          state.items[id] = { ...createDefaultItem(), srs: card };
        }
      });
    }
  } catch {
    // localStorage no disponible: empezamos de cero
  }
  return state;
}

function loadState() {
  if (typeof window === "undefined") return emptyState();
  const stored = readStorage(STORAGE_KEY);
  if (stored?.version === 1) {
    return { ...emptyState(), ...stored };
  }
  return migrateLegacySrs();
}

// ---------- Provider ----------

export const ProgressProvider = ({ children }) => {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("No se pudo guardar el progreso:", error);
    }
  }, [state]);

  const updateItem = useCallback((id, updater) => {
    setState((prev) => {
      const key = String(id);
      const item = prev.items[key] || createDefaultItem();
      return { ...prev, items: { ...prev.items, [key]: updater(item) } };
    });
  }, []);

  // Repaso tipo Anki: el alumno se autoevalúa (grade 0-5).
  const reviewItem = useCallback(
    (id, grade, { source = "study" } = {}) => {
      const now = Date.now();
      updateItem(id, (item) => {
        const isCorrect = grade >= 3;
        return {
          ...item,
          srs: scheduleCard(item.srs || createDefaultCard(now), grade, now),
          stats: withStats(item.stats, isCorrect, now),
          errors: isCorrect ? item.errors : withError(item.errors, { at: now, source }),
        };
      });
    },
    [updateItem],
  );

  // Respuesta comprobada automáticamente (examen, ejercicios, misiones).
  // Un fallo registra el error, reinicia la tarjeta y la deja pendiente de repaso ya.
  const recordAnswer = useCallback(
    (id, { isCorrect, source = "exam", given = null, expected = null }) => {
      const now = Date.now();
      updateItem(id, (item) => {
        const next = { ...item, stats: withStats(item.stats, isCorrect, now) };
        if (!isCorrect) {
          next.errors = withError(item.errors, { at: now, source, given, expected });
          next.srs = { ...scheduleCard(item.srs || createDefaultCard(now), 1, now), dueAt: now };
        } else if (!item.srs) {
          // Acierto a la primera: entra en el repaso espaciado como "bien" (vuelve en unos días)
          next.srs = scheduleCard(createDefaultCard(now), 4, now);
        }
        return next;
      });
    },
    [updateItem],
  );

  // Añade una tarjeta nueva al repaso espaciado (vence ya) sin contarla como acierto ni fallo.
  // Si ya existía, no se toca: no se pierde lo que ya se había repasado.
  const addToReview = useCallback(
    (id) => {
      const now = Date.now();
      updateItem(id, (item) => (item.srs ? item : { ...item, srs: createDefaultCard(now) }));
    },
    [updateItem],
  );

  // Capacidades "Puedo..." del currículo (p. ej. "explain-problem-offer-solution").
  const recordCanDo = useCallback((canDoId, success) => {
    const now = Date.now();
    setState((prev) => {
      const current = prev.canDo[canDoId] || { attempts: 0, successes: 0, lastAt: null };
      return {
        ...prev,
        canDo: {
          ...prev.canDo,
          [canDoId]: {
            attempts: current.attempts + 1,
            successes: current.successes + (success ? 1 : 0),
            lastAt: now,
          },
        },
      };
    });
  }, []);

  // Borra el progreso de unas frases concretas (un mazo) o de todo si no se pasan ids.
  const resetProgress = useCallback((ids) => {
    if (!ids) {
      setState(emptyState());
      return;
    }
    setState((prev) => {
      const items = { ...prev.items };
      ids.forEach((id) => delete items[String(id)]);
      return { ...prev, items };
    });
  }, []);

  const getItem = useCallback(
    (id) => state.items[String(id)] || createDefaultItem(),
    [state.items],
  );

  const getCard = useCallback(
    (id) => state.items[String(id)]?.srs || createDefaultCard(0),
    [state.items],
  );

  const getMastery = useCallback(
    (id) => getItemMastery(state.items[String(id)]),
    [state.items],
  );

  const getCanDoMastery = useCallback(
    (canDoId) => {
      const entry = state.canDo[canDoId];
      if (!entry) return { attempts: 0, successes: 0, lastAt: null, achieved: false };
      return { ...entry, achieved: entry.successes >= MASTERED_CANDO_SUCCESSES };
    },
    [state.canDo],
  );

  // Ids con errores, del más reciente al más antiguo: base para los repasos de errores.
  const errorItemIds = useMemo(
    () =>
      Object.entries(state.items)
        .filter(([, item]) => item.errors.length > 0)
        .sort(([, a], [, b]) => b.errors[0].at - a.errors[0].at)
        .map(([id]) => id),
    [state.items],
  );

  const value = useMemo(
    () => ({
      items: state.items,
      canDo: state.canDo,
      getItem,
      getCard,
      getMastery,
      getCanDoMastery,
      errorItemIds,
      reviewItem,
      recordAnswer,
      addToReview,
      recordCanDo,
      resetProgress,
    }),
    [
      state,
      getItem,
      getCard,
      getMastery,
      getCanDoMastery,
      errorItemIds,
      reviewItem,
      recordAnswer,
      addToReview,
      recordCanDo,
      resetProgress,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress debe ser usado dentro de ProgressProvider");
  }
  return context;
};
