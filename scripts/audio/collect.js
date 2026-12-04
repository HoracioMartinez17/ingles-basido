#!/usr/bin/env node
// Recopila todos los textos en inglés de la app que necesitan voz y los imprime como JSON:
//   [{ id, voice, text, source }]
// Lo usa scripts/audio/generate_kokoro.py; también sirve para ver qué falta:
//   node scripts/audio/collect.js --summary
import phrases from "../../src/data/phrases.js";
import conversationCourse from "../../src/data/conversationCourse.js";
import tricks from "../../src/data/tricks.js";
import { units, levelChecks } from "../../src/data/curriculum.js";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_VOICE,
  OTHER_VOICE,
  LEARNER_VOICE,
  audioId,
  speechText,
  voiceFor,
} from "../../src/lib/audio.js";

const items = new Map();
const warnings = [];

function add(text, voice, source) {
  const spoken = speechText(text);
  // Huecos de ejercicios o textos sin letras no se locutan
  if (!spoken || spoken.includes("___") || !/[a-z]/i.test(spoken)) return;
  const id = audioId(text, voice);
  if (!items.has(id)) items.set(id, { id, voice, text: spoken, source });
}

function addDialogue(lines, source) {
  const voices = new Map();
  for (const line of lines || []) {
    const voice = voiceFor(line.speaker);
    const owner = voices.get(voice);
    if (owner && owner !== line.speaker && !sameLearner(owner, line.speaker)) {
      warnings.push(`${source}: "${owner}" y "${line.speaker}" comparten la voz ${voice}`);
    }
    voices.set(voice, line.speaker);
    add(line.en, voice, source);
  }
}

const LEARNER = ["Waiter", "You", "Horacio"];
const sameLearner = (a, b) => LEARNER.includes(a) && LEARNER.includes(b);

// 1. Frases (las que ya tienen MP3 de ElevenLabs se quedan con el suyo)
for (const phrase of phrases) {
  if (!phrase.audio) add(phrase.english, DEFAULT_VOICE, `phrase-${phrase.id}`);
}

// 2. Mini curso de conversación y trucos
for (const lesson of conversationCourse) {
  const src = `course-${lesson.id}`;
  for (const piece of lesson.blocks || []) add(piece.english, DEFAULT_VOICE, src);
  addDialogue(lesson.dialogue, `${src}/dialogue`);
  for (const task of lesson.practice || []) add(task.sample, LEARNER_VOICE, `${src}/practice`);
}
// Trucos cuyas respuestas de práctica son pronunciación figurada o deletreo: no se locutan
const TRICKS_WITHOUT_SPOKEN_ANSWERS = [12, 23];
for (const trick of tricks) {
  const src = `trick-${trick.id}`;
  for (const example of trick.examples || []) add(example.english, DEFAULT_VOICE, src);
  for (const mistake of trick.commonMistakes || []) add(mistake.right, DEFAULT_VOICE, `${src}/mistakes`);
  if (!TRICKS_WITHOUT_SPOKEN_ANSWERS.includes(trick.id)) {
    for (const task of trick.practice || []) add(task.answer, DEFAULT_VOICE, `${src}/practice`);
  }
}

// 3. Temario
for (const unit of units) {
  for (const word of unit.vocabulary || []) add(word.en, DEFAULT_VOICE, `${unit.id}/vocabulary`);
  for (const mission of unit.missions || []) {
    const src = mission.id;
    addDialogue(mission.listen?.dialogue, `${src}/dialogue`);
    for (const example of mission.structure?.examples || []) add(example.en, DEFAULT_VOICE, `${src}/examples`);
    for (const mistake of mission.structure?.commonMistakes || []) add(mistake.right, DEFAULT_VOICE, `${src}/mistakes`);
    for (const block of mission.exercises || []) {
      for (const item of block.items || []) {
        const answer =
          block.type === "gap-fill" && item.text
            ? item.text.replace(/_{3,}(\s*\([^)]*\))?/, item.answer)
            : item.answer;
        if (typeof answer === "string") add(answer, DEFAULT_VOICE, `${src}/exercises`);
      }
    }
    for (const turn of mission.practice?.turns || []) {
      add(turn.other, OTHER_VOICE, `${src}/practice`);
      add(turn.sample, LEARNER_VOICE, `${src}/practice`);
    }
    if (mission.writing?.model) add(mission.writing.model, DEFAULT_VOICE, `${src}/writing`);
  }
}

// 4. Controles de nivel: audios de comprensión auditiva y preguntas del examinador
for (const check of levelChecks) {
  const src = `check-${check.level}`;
  addDialogue(check.listening?.script, `${src}/listening`);
  for (const part of check.speaking?.parts || []) {
    for (const prompt of part.prompts || []) add(prompt, voiceFor("Examiner"), `${src}/speaking`);
  }
}

const list = [...items.values()];

if (process.argv.includes("--summary")) {
  const byVoice = {};
  for (const item of list) byVoice[item.voice] = (byVoice[item.voice] || 0) + 1;
  const manifestUrl = new URL("../../src/data/audioManifest.json", import.meta.url);
  const ttsDir = fileURLToPath(new URL("../../public/audio/tts/", import.meta.url));
  const listed = new Set(JSON.parse(fs.readFileSync(manifestUrl, "utf8")));
  const missing = list.filter((item) => !fs.existsSync(`${ttsDir}${item.id}.mp3`));
  const unlisted = list.filter((item) => !missing.includes(item) && !listed.has(item.id));
  console.log(`${list.length} textos con voz · ${list.length - missing.length} con MP3 · ${missing.length} sin MP3`);
  console.table(byVoice);
  missing.slice(0, 20).forEach((item) => console.log(`  falta: ${item.voice} · ${item.text}`));
  if (missing.length) console.log("Ejecuta `npm run audio` para generar lo que falta.");
  if (unlisted.length) console.log(`${unlisted.length} MP3 no están en el manifiesto: ejecuta \`npm run audio\` para actualizarlo.`);
  warnings.forEach((w) => console.warn("⚠️ ", w));
} else {
  warnings.forEach((w) => console.error("⚠️ ", w));
  process.stdout.write(JSON.stringify(list));
}
