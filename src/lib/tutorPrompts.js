// LIB: Instrucciones para el tutor IA (conversación, pistas y corrección final).
// Pensadas para modelos locales medianos (gemma3, qwen3, mistral-small): frases cortas,
// reglas claras y respuestas JSON con esquema cuando hace falta estructura.

const LEVEL_STYLE = {
  A1: "The learner is a beginner (CEFR A1). Use very simple, common words and short sentences (5-10 words). Mostly present simple. Ask one simple question at a time, often yes/no or either/or questions.",
  A2: "The learner is elementary (CEFR A2). Use simple everyday language and short sentences. Present, past simple and 'going to' are fine. Ask one clear question at a time.",
  B1: "The learner is intermediate (CEFR B1). Speak naturally but clearly, like a patient native speaker. Use common phrasal verbs and idioms sometimes. Ask open questions that invite longer answers, opinions and stories.",
};

export const START_TOKEN = "[START]";

export function conversationSystemPrompt(topic, level) {
  return [
    `You are ${topic.partner.name}, ${topic.partner.role}. You are having a spoken conversation in English with a Spanish speaker who wants to learn to hold everyday conversations.`,
    `Situation: ${topic.scenario}`,
    LEVEL_STYLE[level] || LEVEL_STYLE.A2,
    "Rules:",
    "- Reply ONLY in English, in 1 to 3 short sentences, like in a real spoken chat.",
    "- Keep the conversation going: react to what the learner says (show interest, add a short comment about yourself), then ask ONE follow-up question.",
    "- Do NOT correct the learner and never talk about grammar. If they make a mistake, you may naturally reuse the correct words in your reply, without pointing it out.",
    "- If the learner writes in Spanish or says they don't understand, say it again more simply, or tell them briefly how to say it in English, and continue.",
    "- Stay in character. Be warm and natural. No emojis, no lists, no markdown, no stage directions.",
    `- When the message is ${START_TOKEN}, start the conversation yourself with a short greeting and your first question.`,
  ].join("\n");
}

export function hintMessages(topic, level, history) {
  const transcript = history
    .slice(-6)
    .map((m) => `${m.role === "user" ? "Learner" : topic.partner.name}: ${m.content}`)
    .join("\n");
  return [
    {
      role: "system",
      content:
        "You help a Spanish speaker who is learning English to answer in a conversation. Reply with JSON only.",
    },
    {
      role: "user",
      content: [
        `Learner level: ${level}.`,
        "Conversation so far:",
        transcript,
        "",
        `1. "translation": translate ${topic.partner.name}'s last message into natural Spanish (from Spain).`,
        `2. "suggestions": write 3 different short answers the learner could say next, at ${level} level, true to a normal person's life, each with its Spanish translation ("es"). Make them different (e.g. one short, one with a reason, one that asks a question back).`,
      ].join("\n"),
    },
  ];
}

export const HINT_SCHEMA = {
  type: "object",
  properties: {
    translation: { type: "string" },
    suggestions: {
      type: "array",
      items: {
        type: "object",
        properties: { en: { type: "string" }, es: { type: "string" } },
        required: ["en", "es"],
      },
    },
  },
  required: ["translation", "suggestions"],
};

// Explicación de cada respuesta del tutor: qué te ha dicho, la expresión clave y cómo usarla tú.
export function glossMessages(topic, level, history, index) {
  const message = history[index]?.content || "";
  const before = history
    .slice(Math.max(0, index - 3), index)
    .map((m) => `${m.role === "user" ? "Learner" : topic.partner.name}: ${m.content}`)
    .join("\n");
  return [
    {
      role: "system",
      content:
        "You are a friendly English teacher for Spanish speakers (from Spain). You explain short pieces of spoken English simply and practically, in Spanish. Reply with JSON only.",
    },
    {
      role: "user",
      content: [
        `Learner level: ${level}.`,
        before ? `Context:\n${before}` : "",
        `${topic.partner.name} just said: "${message}"`,
        "",
        'Return JSON with:',
        '- "translation": a natural Spanish translation of what they said.',
        `- "keys": 1 or 2 useful words or expressions from that message that a ${level} learner should notice (phrasal verbs, idioms, grammar patterns, false friends). For each: "en" (the exact expression as it appears), "es" (meaning in Spanish), "tip" (one short sentence in Spanish: a trick to remember it or how to use it yourself), "example" (a new short English sentence using it about everyday life).`,
        '- "answer": one short sentence in Spanish suggesting HOW to answer (what to say, which structure), plus "starter": the first words of a possible English answer ending with "..." (e.g. "Last weekend I...").',
      ]
        .filter(Boolean)
        .join("\n"),
    },
  ];
}

export const GLOSS_SCHEMA = {
  type: "object",
  properties: {
    translation: { type: "string" },
    keys: {
      type: "array",
      items: {
        type: "object",
        properties: {
          en: { type: "string" },
          es: { type: "string" },
          tip: { type: "string" },
          example: { type: "string" },
        },
        required: ["en", "es", "tip", "example"],
      },
    },
    answer: { type: "string" },
    starter: { type: "string" },
  },
  required: ["translation", "keys", "answer", "starter"],
};

export function cleanGloss(raw) {
  return {
    translation: String(raw?.translation || "").trim(),
    keys: (Array.isArray(raw?.keys) ? raw.keys : [])
      .filter((k) => k?.en && k?.es)
      .slice(0, 2)
      .map((k) => ({
        en: String(k.en).trim(),
        es: String(k.es).trim(),
        tip: String(k.tip || "").trim(),
        example: String(k.example || "").trim(),
      })),
    answer: String(raw?.answer || "").trim(),
    starter: String(raw?.starter || "").trim(),
  };
}

export function feedbackMessages(topic, level, history, { spoken }) {
  const learnerLines = history
    .filter((m) => m.role === "user")
    .map((m, i) => `${i + 1}. ${m.content}`)
    .join("\n");
  const transcript = history
    .map((m) => `${m.role === "user" ? "Learner" : topic.partner.name}: ${m.content}`)
    .join("\n");
  return [
    {
      role: "system",
      content:
        "You are a kind, expert English teacher for Spanish speakers. You give precise, honest feedback in Spanish (from Spain). Reply with JSON only.",
    },
    {
      role: "user",
      content: [
        `The learner (level ${level}) had this conversation. Topic: ${topic.title}.`,
        "",
        transcript,
        "",
        "The learner's messages, numbered:",
        learnerLines,
        "",
        "Give feedback as JSON:",
        '- "summary": 2-3 sentences in Spanish about how the learner did, encouraging but honest.',
        '- "strengths": 1-3 short things they did well, in Spanish.',
        '- "corrections": the real mistakes in the learner\'s messages (grammar, wrong word, word order, Spanish-influenced expressions, unnatural phrasing). Maximum 8, most important first. For each:',
        '    "original": the exact wrong sentence or fragment the learner wrote,',
        '    "corrected": the same sentence corrected with the minimum changes so it is correct and natural,',
        '    "explanation": a short, clear explanation in Spanish of the rule or why (one or two sentences),',
        '    "spanish": the Spanish translation of the corrected sentence,',
        '    "type": one of "grammar", "vocabulary", "word-order", "naturalness".',
        "  Do NOT include sentences that are already correct. Do NOT invent mistakes. If there are no mistakes, return an empty list." +
          (spoken
            ? " The learner was speaking (speech-to-text), so ignore capital letters, punctuation and spelling."
            : " Ignore missing capital letters and final punctuation."),
        '- "better": 2-3 more natural or more advanced ways (one level above ' +
          level +
          ') to say things the learner tried to say, with "en" and "es".',
        '- "next": one concrete tip in Spanish for the next conversation.',
      ].join("\n"),
    },
  ];
}

export const FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    summary: { type: "string" },
    strengths: { type: "array", items: { type: "string" } },
    corrections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          original: { type: "string" },
          corrected: { type: "string" },
          explanation: { type: "string" },
          spanish: { type: "string" },
          type: { type: "string", enum: ["grammar", "vocabulary", "word-order", "naturalness"] },
        },
        required: ["original", "corrected", "explanation", "spanish", "type"],
      },
    },
    better: {
      type: "array",
      items: {
        type: "object",
        properties: { en: { type: "string" }, es: { type: "string" } },
        required: ["en", "es"],
      },
    },
    next: { type: "string" },
  },
  required: ["summary", "strengths", "corrections", "better", "next"],
};

export const CORRECTION_TYPES = {
  grammar: "Gramática",
  vocabulary: "Vocabulario",
  "word-order": "Orden",
  naturalness: "Más natural",
};

const normalize = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Los modelos pequeños a veces "corrigen" frases que ya estaban bien: se descartan.
export function cleanFeedback(raw) {
  const feedback = {
    summary: String(raw?.summary || ""),
    strengths: Array.isArray(raw?.strengths) ? raw.strengths.filter(Boolean).slice(0, 3) : [],
    corrections: [],
    better: Array.isArray(raw?.better) ? raw.better.filter((b) => b?.en).slice(0, 3) : [],
    next: String(raw?.next || ""),
  };
  const seen = new Set();
  for (const c of Array.isArray(raw?.corrections) ? raw.corrections : []) {
    if (!c?.original || !c?.corrected) continue;
    const key = normalize(c.corrected);
    if (!key || normalize(c.original) === key || seen.has(key)) continue;
    seen.add(key);
    feedback.corrections.push({
      original: String(c.original).trim(),
      corrected: String(c.corrected).trim(),
      explanation: String(c.explanation || "").trim(),
      spanish: String(c.spanish || "").trim(),
      type: CORRECTION_TYPES[c.type] ? c.type : "grammar",
    });
    if (feedback.corrections.length >= 8) break;
  }
  return feedback;
}
