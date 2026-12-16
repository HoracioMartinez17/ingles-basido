// CONTROLLER: "Tu sesión de hoy". Combina repasos pendientes, la siguiente misión
// y un ejercicio de producción escrita en una sola sesión diaria guiada.
//
// Las fuentes de contenido entran por parámetros (por defecto, el temario A1→B1):
//   phrases:  [{ id, english, spanish, pronunciation?, audio?, tip?, unit? }]
//   missions: [{ id, title, emoji?, situation, goal?, level?, unitId?, canDo?: [{ id, text }],
//                dialogue?: [{ speaker, en, es, isLearner }],
//                lines: [{ label?, english, spanish, pronunciation? }] }]
// El progreso (repaso SM-2 y errores) se lee y escribe en ProgressContext.
import { useCallback, useEffect, useMemo, useState } from "react";
import defaultPhrases from "../data/phrases";
import conversationCourse from "../data/conversationCourse";
import { units } from "../data/curriculum";
import { checkAnswer } from "../lib/answerCheck";
import { useProgress } from "../context/ProgressContext";
import { getTalkPieces } from "../lib/talkStore";
import { getSongPieces } from "../lib/songStore";

const SESSION_KEY = "english-waiter-daily-session-v1";
export const MISSIONS_DONE_KEY = "english-waiter-missions-done-v1";

export const SESSION_STEPS = [
  {
    id: "review",
    title: "Recupera lo aprendido",
    minutes: 5,
    description: "Repasa lo que toca hoy según tu memoria.",
  },
  {
    id: "mission",
    title: "Misión del día",
    minutes: 10,
    description: "Una situación real con las piezas para resolverla.",
  },
  {
    id: "production",
    title: "Escríbelo en inglés",
    minutes: 10,
    description: "Sin opciones: construye tú la frase.",
  },
];

// Misiones provisionales a partir del mini curso de conversación
export const courseMissions = conversationCourse.map((block) => ({
  id: `course-${block.id}`,
  title: block.title,
  emoji: block.emoji,
  situation: block.description,
  goal: block.useCase,
  lines: block.blocks,
}));

// Roles que interpreta el alumno en los diálogos del temario
const LEARNER_SPEAKERS = ["Waiter", "You"];

// Misiones del temario, en orden A1 → A2 → B1
export const curriculumMissions = units.flatMap((unit) =>
  unit.missions.map((mission) => {
    const dialogue = (mission.listen?.dialogue || []).map((line) => ({
      ...line,
      isLearner: LEARNER_SPEAKERS.includes(line.speaker),
    }));
    const lines = [
      ...dialogue
        .filter((line) => line.isLearner)
        .map((line) => ({ label: "Tu parte del diálogo", english: line.en, spanish: line.es, speaker: line.speaker })),
      ...(mission.structure?.examples || []).map((example) => ({
        label: mission.structure.pattern,
        english: example.en,
        spanish: example.es,
      })),
    ];
    const seen = new Set();
    return {
      id: mission.id,
      title: mission.title,
      situation: mission.situation,
      goal: mission.structure?.explanation || null,
      level: unit.level,
      unitId: unit.id,
      canDo: unit.canDo.map((text, index) => ({ id: `${unit.id}-cd${index + 1}`, text })),
      dialogue,
      lines: lines.filter((line) => !seen.has(line.english) && seen.add(line.english)),
    };
  }),
);

// Piezas de las misiones como tarjetas de repaso propias (id "m:<misión>:<n>"), para que
// sus fallos y aciertos entren en el repaso espaciado igual que las frases.
export const missionPieceId = (missionId, index) => `m:${missionId}:${index}`;

export const missionPieces = curriculumMissions.flatMap((mission) =>
  mission.lines.map((line, index) => ({
    id: missionPieceId(mission.id, index),
    english: line.english,
    spanish: line.spanish,
    pronunciation: line.pronunciation || null,
    speaker: line.speaker || null,
    unit: mission.unitId,
    missionId: mission.id,
  })),
);

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Almacenamiento lleno o bloqueado: la sesión sigue sin guardarse.
  }
}

const storage = { readJson, writeJson };

// Las piezas con huecos ("...") o alternativas ("a / b") no sirven para escribir
function isProducible(line) {
  return line?.english && !line.english.includes("...") && !line.english.includes("/");
}

function buildPlan({ phrases, pieces = [], missions, reviewLimit, productionCount, progress }) {
  const now = Date.now();
  // Repasables: frases del catálogo + piezas de misión ya practicadas
  const reviewable = [...phrases, ...pieces];
  const byId = new Map(reviewable.map((p) => [p.id, p]));
  const getDueAt = (phrase) => progress.items[String(phrase.id)]?.srs?.dueAt ?? null;

  // 1. Repasos: frases vencidas + frases falladas recientemente
  const due = reviewable
    .map((phrase) => ({ phrase, dueAt: getDueAt(phrase) }))
    .filter((item) => item.dueAt != null && item.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt)
    .map((item) => item.phrase.id);

  const idByKey = new Map(reviewable.map((p) => [String(p.id), p.id]));
  const erroredIds = progress.errorItemIds
    .map((key) => idByKey.get(String(key)))
    .filter((id) => id != null)
    // Solo los que aún no se han vuelto a acertar
    .filter((id) => (progress.items[String(id)]?.stats?.streak ?? 0) === 0);

  const reviewIds = [...new Set([...due, ...erroredIds])].slice(0, reviewLimit);

  // 2. Misión: la primera sin completar; si están todas, rota por día
  const doneMissions = storage.readJson(MISSIONS_DONE_KEY, []);
  const pending = missions.filter((m) => !doneMissions.includes(m.id));
  const dayIndex = Math.floor(now / (24 * 60 * 60 * 1000));
  const mission = pending[0] || missions[dayIndex % Math.max(1, missions.length)] || null;

  // 3. Producción: piezas de la misión + frases falladas + frases nuevas
  const production = [];
  const pushPhrase = (phrase) => {
    if (!phrase || production.some((item) => item.phraseId === phrase.id)) return;
    production.push({
      key: `phrase-${phrase.id}`,
      phraseId: phrase.id,
      prompt: phrase.spanish,
      answers: [phrase.english],
      hint: phrase.tip || null,
      audio: phrase.audio || null,
      speaker: phrase.speaker || null,
    });
  };

  // Deja sitio para al menos dos frases falladas o nuevas
  const missionLines = (mission?.lines || [])
    .filter(isProducible)
    .slice(0, Math.max(1, productionCount - 2));
  missionLines.forEach((line, index) => {
    production.push({
      key: `${mission.id}-${index}`,
      phraseId: missionPieceId(mission.id, mission.lines.indexOf(line)),
      missionId: mission.id,
      prompt: line.spanish,
      answers: [line.english],
      hint: line.label || null,
      audio: line.audio || null,
      speaker: line.speaker || null,
    });
  });

  erroredIds.slice(0, 2).forEach((id) => pushPhrase(byId.get(id)));

  // Nuevas: sin tarjeta de repaso ni ningún intento registrado
  const unseen = phrases.filter(
    (p) => getDueAt(p) == null && !(progress.items[String(p.id)]?.stats?.attempts > 0),
  );
  // Primero las frases nuevas de la unidad de la misión
  unseen.sort(
    (a, b) =>
      Number(b.unit === mission?.unitId) - Number(a.unit === mission?.unitId) || a.id - b.id,
  );
  for (const phrase of unseen) {
    if (production.length >= productionCount) break;
    pushPhrase(phrase);
  }
  for (const id of due) {
    if (production.length >= productionCount) break;
    pushPhrase(byId.get(id));
  }

  return {
    date: todayKey(),
    reviewIds,
    missionId: mission?.id ?? null,
    production: production.slice(0, productionCount),
    progress: {
      review: { index: 0, results: [] },
      mission: { done: false, shown: [] },
      production: { index: 0, results: [], pending: null },
    },
  };
}

// Correcciones de "Hablar" aún sin acertar (streak 0) y expresiones de canciones guardadas
// hoy y aún sin repasar, que todavía no están en el plan de hoy
function pendingTalkIds(plan, pieces, progress) {
  const inPlan = new Set(plan.reviewIds.map(String));
  return pieces
    .filter((p) => (p.source === "talk" || p.source === "song") && !inPlan.has(String(p.id)))
    .filter((p) => {
      const item = progress.items[String(p.id)];
      if (p.source === "song") {
        // Recién guardada y sin repasar, o fallada practicando la canción y aún sin acertar
        const failed = item?.errors?.length > 0 && (item.stats?.streak ?? 0) === 0;
        return Boolean(item?.srs) && (item.srs.lastReviewedAt == null || failed);
      }
      return item?.errors?.length > 0 && (item.stats?.streak ?? 0) === 0;
    })
    .map((p) => p.id);
}

function loadPlan(options) {
  const stored = storage.readJson(SESSION_KEY, null);
  if (stored?.date === todayKey() && stored.progress) {
    // Lo corregido hoy en "Hablar" entra en los repasos de hoy, después de lo ya repasado
    const extra = pendingTalkIds(stored, options.pieces, options.progress);
    if (!extra.length) return stored;
    return { ...stored, reviewIds: [...stored.reviewIds, ...extra.slice(0, options.reviewLimit)] };
  }
  return buildPlan(options);
}

export function useDailySession({
  phrases = defaultPhrases,
  pieces: piecesParam,
  missions = curriculumMissions.length ? curriculumMissions : courseMissions,
  reviewLimit = 8,
  productionCount = 6,
} = {}) {
  const progress = useProgress();
  // Piezas de misión + frases corregidas con el tutor + expresiones de tus canciones
  const pieces = useMemo(() => piecesParam || [...missionPieces, ...getTalkPieces(), ...getSongPieces()], [piecesParam]);
  const [plan, setPlan] = useState(() =>
    loadPlan({ phrases, pieces, missions, reviewLimit, productionCount, progress }),
  );
  const [revealed, setRevealed] = useState(false);

  const [activeStepId, setActiveStepId] = useState(null);

  useEffect(() => {
    storage.writeJson(SESSION_KEY, plan);
  }, [plan]);

  // Si la app sigue abierta al cambiar de día, prepara la sesión nueva
  useEffect(() => {
    const checkDay = () => {
      if (todayKey() === plan.date) return;
      setRevealed(false);
      setActiveStepId(null);
      setPlan(buildPlan({ phrases, pieces, missions, reviewLimit, productionCount, progress }));
    };
    const onVisibility = () => document.visibilityState === "visible" && checkDay();
    window.addEventListener("focus", checkDay);
    document.addEventListener("visibilitychange", onVisibility);
    const timer = window.setInterval(checkDay, 60 * 1000);
    return () => {
      window.removeEventListener("focus", checkDay);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(timer);
    };
  }, [plan.date, phrases, pieces, missions, reviewLimit, productionCount, progress]);

  const phraseById = useMemo(
    () => new Map([...phrases, ...pieces].map((p) => [p.id, p])),
    [phrases, pieces],
  );

  const reviewItems = useMemo(
    () => plan.reviewIds.map((id) => phraseById.get(id)).filter(Boolean),
    [plan.reviewIds, phraseById],
  );
  const mission = useMemo(
    () => missions.find((m) => m.id === plan.missionId) || null,
    [missions, plan.missionId],
  );

  const reviewDone = plan.progress.review.index >= reviewItems.length;
  const missionDone = !mission || plan.progress.mission.done;
  const productionDone = plan.progress.production.index >= plan.production.length;

  const doneById = { review: reviewDone, mission: missionDone, production: productionDone };
  const steps = SESSION_STEPS.map((step) => ({ ...step, done: doneById[step.id] }));
  const firstPending = steps.find((step) => !step.done)?.id ?? null;
  const currentStepId =
    activeStepId && !doneById[activeStepId] ? activeStepId : firstPending;
  const isComplete = !firstPending;

  const updateProgress = useCallback((stepId, updater) => {
    setPlan((prev) => ({
      ...prev,
      progress: { ...prev.progress, [stepId]: updater(prev.progress[stepId]) },
    }));
  }, []);

  // --- Repaso -------------------------------------------------------------
  const currentReview = reviewItems[plan.progress.review.index] || null;

  const gradeReview = (knewIt) => {
    if (!currentReview) return;
    progress.reviewItem(currentReview.id, knewIt ? 4 : 1, { source: "daily-review" });
    setRevealed(false);
    updateProgress("review", (state) => ({
      index: state.index + 1,
      results: [...state.results, { phraseId: currentReview.id, knewIt }],
    }));
  };

  // --- Misión -------------------------------------------------------------
  const shownPieces = plan.progress.mission.shown || [];
  const showPiece = (index) =>
    updateProgress("mission", (state) => ({
      ...state,
      shown: [...new Set([...(state.shown || []), index])],
    }));

  const completeMission = () => {
    if (!mission) return;
    const done = storage.readJson(MISSIONS_DONE_KEY, []);
    if (!done.includes(mission.id)) {
      storage.writeJson(MISSIONS_DONE_KEY, [...done, mission.id]);
    }
    updateProgress("mission", (state) => ({ ...state, done: true }));
  };

  // --- Producción ---------------------------------------------------------
  const currentProduction = plan.production[plan.progress.production.index] || null;
  // La respuesta ya comprobada se guarda en el plan: recargar no permite repetir el intento
  const lastCheck = plan.progress.production.pending || null;

  const submitProduction = (text) => {
    if (!currentProduction || lastCheck) return lastCheck;
    const result = checkAnswer(text, currentProduction.answers);
    // Un fallo guarda el error y deja la frase pendiente de repaso ya
    if (currentProduction.phraseId != null) {
      progress.recordAnswer(currentProduction.phraseId, {
        isCorrect: result.verdict !== "wrong",
        source: "daily-production",
        given: text,
        expected: result.expected,
      });
    }
    updateProgress("production", (state) => ({
      ...state,
      pending: { ...result, given: text },
    }));
    return result;
  };

  const nextProduction = () => {
    if (!currentProduction || !lastCheck) return;
    const entry = {
      key: currentProduction.key,
      missionId: currentProduction.missionId ?? null,
      verdict: lastCheck.verdict,
      given: lastCheck.given,
    };

    // Al cerrar la producción, la misión cuenta como evidencia de sus «Puedo…»:
    // éxito si escribió bien al menos el 70 % de sus piezas.
    const isLast = plan.progress.production.index + 1 >= plan.production.length;
    if (isLast && mission?.canDo?.length) {
      const missionResults = [...plan.progress.production.results, entry].filter(
        (r) => r.missionId === mission.id,
      );
      if (missionResults.length) {
        const ok = missionResults.filter((r) => r.verdict !== "wrong").length;
        const success = ok / missionResults.length >= 0.7;
        mission.canDo.forEach((item) => progress.recordCanDo(item.id, success));
      }
    }
    updateProgress("production", (state) => ({
      index: state.index + 1,
      results: [...state.results, entry],
      pending: null,
    }));
  };

  // --- Resumen ------------------------------------------------------------
  const reviewResults = plan.progress.review.results;
  const productionResults = plan.progress.production.results;
  const summary = {
    reviewed: reviewResults.length,
    reviewKnown: reviewResults.filter((r) => r.knewIt).length,
    produced: productionResults.length,
    productionCorrect: productionResults.filter((r) => r.verdict !== "wrong").length,
    missionTitle: mission?.title ?? null,
    totalMinutes: SESSION_STEPS.reduce((sum, step) => sum + step.minutes, 0),
  };

  const restartToday = () => {
    setRevealed(false);
    setActiveStepId(null);
    setPlan(buildPlan({ phrases, pieces, missions, reviewLimit, productionCount, progress }));
  };

  return {
    date: plan.date,
    steps,
    currentStepId,
    goToStep: setActiveStepId,
    isComplete,
    summary,
    restartToday,
    review: {
      items: reviewItems,
      index: plan.progress.review.index,
      current: currentReview,
      revealed,
      reveal: () => setRevealed(true),
      grade: gradeReview,
      done: reviewDone,
    },
    mission: {
      mission,
      shown: shownPieces,
      showPiece,
      complete: completeMission,
      done: missionDone,
    },
    production: {
      items: plan.production,
      index: plan.progress.production.index,
      current: currentProduction,
      lastCheck,
      submit: submitProduction,
      next: nextProduction,
      done: productionDone,
    },
  };
}

export default useDailySession;
