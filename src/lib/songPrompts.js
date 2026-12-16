// LIB: Lo que se le pide a la IA local en "Aprender con canciones".
// Todas las respuestas son JSON con esquema, para que Ollama no se salga del formato.

const TEACHER =
  "You are a friendly English teacher for Spanish speakers (from Spain) who uses songs to teach. You explain simply and practically, in Spanish. Reply with JSON only.";

const numbered = (lines) => lines.map((l, i) => `${i + 1}. ${l.en}`).join("\n");

// 1) Expresiones clave + gramática que la canción "dobla" para rimar
export function expressionsMessages(song, level) {
  return [
    { role: "system", content: TEACHER },
    {
      role: "user",
      content: [
        `Learner level: ${level} (goal: B1). Song: "${song.title}"${song.artist ? ` by ${song.artist}` : ""}.`,
        "Lyrics (numbered lines):",
        numbered(song.lines),
        "",
        "Return JSON with:",
        `- "expressions": the 3 to 5 most USEFUL expressions from these lyrics for everyday conversation at ${level}-B1 (phrasal verbs, collocations, idioms, useful chunks of 2-6 words). Skip rare poetic words. For each: "en" (copied exactly as it appears in the lyrics), "es" (natural Spanish meaning), "note" (one short sentence in Spanish: when or how you would use it in real life), "example" (a new short everyday English sentence using it), "line" (the line number).`,
        '- "grammar": lines where the song bends standard grammar for rhythm or rhyme, or uses informal forms (ain\'t, gonna, double negatives, missing -s, "me and you" as subject...). For each: "line" (number), "song" (the words as sung), "standard" (the standard English version), "explanation" (one short sentence in Spanish). Empty list if the grammar is standard. Do NOT flag correct grammar.',
      ].join("\n"),
    },
  ];
}

export const EXPRESSIONS_SCHEMA = {
  type: "object",
  properties: {
    expressions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          en: { type: "string" },
          es: { type: "string" },
          note: { type: "string" },
          example: { type: "string" },
          line: { type: "integer" },
        },
        required: ["en", "es", "note", "example", "line"],
      },
    },
    grammar: {
      type: "array",
      items: {
        type: "object",
        properties: {
          line: { type: "integer" },
          song: { type: "string" },
          standard: { type: "string" },
          explanation: { type: "string" },
        },
        required: ["line", "song", "standard", "explanation"],
      },
    },
  },
  required: ["expressions", "grammar"],
};

const lineIndex = (n, lines) => {
  const i = Number(n) - 1;
  return Number.isInteger(i) && i >= 0 && i < lines.length ? i : null;
};

const sameText = (a, b) =>
  String(a).toLowerCase().replace(/[^a-z']/g, "") === String(b).toLowerCase().replace(/[^a-z']/g, "");

export function cleanExpressions(raw, lines) {
  const expressions = (Array.isArray(raw?.expressions) ? raw.expressions : [])
    .filter((e) => e?.en && e?.es)
    .slice(0, 5)
    .map((e) => ({
      english: String(e.en).trim(),
      spanish: String(e.es).trim(),
      note: String(e.note || "").trim(),
      example: String(e.example || "").trim(),
      line: lineIndex(e.line, lines),
    }));
  const grammar = (Array.isArray(raw?.grammar) ? raw.grammar : [])
    .filter((g) => g?.song && g?.standard && !sameText(g.song, g.standard))
    .slice(0, 6)
    .map((g) => ({
      line: lineIndex(g.line, lines),
      song: String(g.song).trim(),
      standard: String(g.standard).trim(),
      explanation: String(g.explanation || "").trim(),
    }));
  return { expressions, grammar };
}

// 2) Traducción de una línea, solo cuando se pide
export function translateMessages(song, index) {
  const context = song.lines
    .slice(Math.max(0, index - 2), index + 3)
    .map((l, i) => `${Math.max(0, index - 2) + i === index ? ">>" : "  "} ${l.en}`)
    .join("\n");
  return [
    { role: "system", content: TEACHER },
    {
      role: "user",
      content: [
        `Song: "${song.title}"${song.artist ? ` by ${song.artist}` : ""}. Context (the line marked >> is the one to translate):`,
        context,
        "",
        'Return JSON with "es": a natural Spanish translation of the >> line only (keep the meaning, not word by word), and "note": if the line has an idiom, slang or bent grammar, one short sentence in Spanish explaining it; otherwise an empty string.',
      ].join("\n"),
    },
  ];
}

export const TRANSLATE_SCHEMA = {
  type: "object",
  properties: { es: { type: "string" }, note: { type: "string" } },
  required: ["es", "note"],
};

// 3) Corrección de la frase propia con una expresión
export function sentenceMessages(expression, sentence, level) {
  return [
    {
      role: "system",
      content:
        "You are a kind, precise English teacher for Spanish speakers (from Spain). You correct short sentences honestly and explain in Spanish. Reply with JSON only.",
    },
    {
      role: "user",
      content: [
        `Learner level: ${level}. Target expression: "${expression.english}" (${expression.spanish}).`,
        `The learner wrote their own sentence using it: "${sentence}"`,
        "",
        'Return JSON with: "verdict" ("ok" if correct and natural, "almost" if understandable with small mistakes, "wrong" if the expression is missing or misused or the sentence is hard to understand), "corrected" (the corrected sentence, or the same if ok), "explanation" (one or two short sentences in Spanish: what was wrong and why, or what is good), "natural" (an even more natural way a native speaker would say it).',
      ].join("\n"),
    },
  ];
}

export const SENTENCE_SCHEMA = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["ok", "almost", "wrong"] },
    corrected: { type: "string" },
    explanation: { type: "string" },
    natural: { type: "string" },
  },
  required: ["verdict", "corrected", "explanation", "natural"],
};

export function cleanSentence(raw, sentence) {
  const verdict = ["ok", "almost", "wrong"].includes(raw?.verdict) ? raw.verdict : "almost";
  return {
    verdict,
    corrected: String(raw?.corrected || sentence).trim(),
    explanation: String(raw?.explanation || "").trim(),
    natural: String(raw?.natural || "").trim(),
  };
}
