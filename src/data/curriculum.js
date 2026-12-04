// MODEL: Temario por niveles (A1 → A2 → B1) con capacidades "Puedo…", misiones y controles.
//
// Las unidades viven en src/data/curriculum/{a1,a2,b1}.js y los controles de nivel
// en src/data/curriculum/levelChecks.js. Este archivo los reúne y exporta helpers.
//
// Cada unidad:
//   id, level, topic, title, summary
//   canDo       → capacidades "Puedo…" (progreso por capacidades)
//   phraseIds   → frases de phrases.js asociadas
//   vocabulary  → [{ en, es }] vocabulario clave de la unidad
//   missions    → misiones con el formato de "Tu sesión de hoy":
//     listen     → diálogo + preguntas (type "choice": answer = índice; type "true-false": answer = boolean)
//     structure  → pattern, explanation, examples, commonMistakes [{ wrong, right, why }]
//                  (errores típicos de hispanohablantes) y build (frases propias)
//     exercises  → bloques { type, instruction, items }:
//                  "gap-fill" { text con ___, answer, options? }
//                  "reorder" { words, answer }
//                  "transform" { prompt, answer }
//                  "error-correction" { prompt, answer }
//     practice   → conversación guiada. Cada turno: other, goal, hint, sample. La UI retira
//                  ayudas por rondas (1: hint, 2: solo goal, 3: nada). twist = algo cambia.
//     writing    → producción libre: task, checklist y model.
//   skills de cada misión → destrezas que entrena (listening, reading, speaking, writing).
//
// levelChecks → un control por nivel con reading, listening, writing y speaking separados,
// material nuevo y rúbricas (el B1 sigue el formato de Cambridge B1 Preliminary simplificado).

import a1Units from "./curriculum/a1.js";
import a2Units from "./curriculum/a2.js";
import b1Units from "./curriculum/b1.js";
import everydayUnits from "./curriculum/everyday.js";
import levelChecks from "./curriculum/levelChecks.js";

export const levels = [
  {
    id: "A1",
    name: "A1 · Primeros pasos",
    description:
      "Frases muy útiles del día a día y del trabajo. Saludar, pedir y dar información básica.",
    goal: "Puedo atender a un cliente con frases cortas y hablar de mí de forma sencilla.",
  },
  {
    id: "A2",
    name: "A2 · Me defiendo",
    description:
      "Situaciones habituales con más detalle: pedidos completos, pasado, planes y viajes.",
    goal: "Puedo resolver tareas habituales y contar lo que hice o lo que voy a hacer.",
  },
  {
    id: "B1",
    name: "B1 · Me comunico con soltura",
    description:
      "Resolver problemas, contar experiencias, dar opiniones y mantener una conversación sobre temas conocidos.",
    goal: "Puedo manejar imprevistos, explicar un problema, proponer una solución y dar mi opinión.",
  },
];

export const topics = [
  { id: "restaurant", name: "Sala y restaurante", emoji: "🍽️", area: "hospitality" },
  { id: "hotel", name: "Hotel y recepción", emoji: "🛎️", area: "hospitality" },
  { id: "customer-care", name: "Atención y problemas", emoji: "🤝", area: "hospitality" },
  { id: "about-me", name: "Sobre mí", emoji: "🙋", area: "everyday" },
  { id: "daily-life", name: "Vida diaria", emoji: "🏠", area: "everyday" },
  { id: "shopping", name: "Compras y comida", emoji: "🛒", area: "everyday" },
  { id: "travel", name: "Viajes y transporte", emoji: "✈️", area: "everyday" },
  { id: "past", name: "Lo que hice", emoji: "📅", area: "everyday" },
  { id: "plans", name: "Planes y futuro", emoji: "🗓️", area: "everyday" },
  { id: "opinions", name: "Opiniones", emoji: "💬", area: "everyday" },
  { id: "work", name: "Trabajo y aprendizaje", emoji: "💼", area: "everyday" },
  { id: "social", name: "Gente y conversación", emoji: "🗣️", area: "everyday" },
];

export const skills = ["listening", "reading", "speaking", "writing"];

// Cada nivel: unidades base + unidades de vida cotidiana (familia, aficiones, small talk, teléfono…)
export const units = [
  ...a1Units,
  ...everydayUnits.A1,
  ...a2Units,
  ...everydayUnits.A2,
  ...b1Units,
  ...everydayUnits.B1,
];

export { levelChecks };

// ───────────────────────────── Helpers ─────────────────────────────

export const getUnitsByLevel = (levelId) => units.filter((unit) => unit.level === levelId);

export const getUnitById = (unitId) => units.find((unit) => unit.id === unitId);

export const getMissionById = (missionId) => {
  for (const unit of units) {
    const mission = unit.missions.find((m) => m.id === missionId);
    if (mission) return { unit, mission };
  }
  return null;
};

export const getUnitForPhrase = (phraseId) => units.find((unit) => unit.phraseIds.includes(phraseId));

export const allCanDo = units.flatMap((unit) =>
  unit.canDo.map((text, index) => ({ id: `${unit.id}-cd${index + 1}`, unitId: unit.id, level: unit.level, text })),
);

export const getLevelCheck = (levelId) => levelChecks.find((check) => check.level === levelId);

const curriculum = { levels, topics, skills, units, levelChecks };

export default curriculum;
