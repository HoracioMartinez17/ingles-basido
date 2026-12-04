// LIB: Corrección de respuestas escritas en inglés (sin IA, tolerante a pequeños fallos)

const CONTRACTIONS = {
  "i'm": "i am",
  "you're": "you are",
  "we're": "we are",
  "they're": "they are",
  "he's": "he is",
  "she's": "she is",
  "it's": "it is",
  "that's": "that is",
  "what's": "what is",
  "there's": "there is",
  "i'll": "i will",
  "you'll": "you will",
  "we'll": "we will",
  "it'll": "it will",
  "i've": "i have",
  "we've": "we have",
  "you've": "you have",
  "i'd": "i would",
  "you'd": "you would",
  "don't": "do not",
  "doesn't": "does not",
  "didn't": "did not",
  "isn't": "is not",
  "aren't": "are not",
  "wasn't": "was not",
  "weren't": "were not",
  "haven't": "have not",
  "hasn't": "has not",
  "can't": "cannot",
  "couldn't": "could not",
  "won't": "will not",
  "wouldn't": "would not",
  "shouldn't": "should not",
  "let's": "let us",
};

export function normalizeAnswer(text = "") {
  const cleaned = text
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[^a-z0-9'\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned
    .split(" ")
    .map((word) => CONTRACTIONS[word] || word)
    .join(" ")
    .replace(/\bcan not\b/g, "cannot")
    .replace(/\bok\b/g, "okay");
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
    }
    previous = current;
  }
  return previous[b.length];
}

// Marca qué palabras de la respuesta esperada faltan en la del alumno
function diffWords(expected, given) {
  const givenWords = given.split(" ");
  const pool = [...givenWords];
  return expected.split(" ").map((word) => {
    const index = pool.indexOf(word);
    if (index >= 0) {
      pool.splice(index, 1);
      return { word, ok: true };
    }
    return { word, ok: false };
  });
}

// Palabras que cambian el significado: deben coincidir exactamente
const CRITICAL_WORDS = new Set([
  "not", "no", "never", "cannot", "nothing", "nobody",
  "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "twenty", "thirty", "hundred",
  "yesterday", "today", "tomorrow", "before", "after",
]);

// "Casi" solo si están las mismas palabras, en el mismo orden, y cada una tiene
// como mucho un error de tecleo (dos en palabras largas). Una negación omitida,
// un número distinto o una palabra cambiada cuentan como fallo.
function isTypoOnly(expected, given) {
  const expectedWords = expected.split(" ");
  const givenWords = given.split(" ");
  if (expectedWords.length !== givenWords.length) return false;

  return expectedWords.every((word, i) => {
    const other = givenWords[i];
    if (word === other) return true;
    if (CRITICAL_WORDS.has(word) || CRITICAL_WORDS.has(other)) return false;
    if (/\d/.test(word) || /\d/.test(other)) return false;
    if (word.length <= 3) return false;
    return levenshtein(word, other) <= (word.length >= 7 ? 2 : 1);
  });
}

/**
 * Compara la respuesta escrita con una o varias respuestas válidas.
 * Devuelve { verdict: "correct" | "almost" | "wrong", expected, words }.
 */
export function checkAnswer(given, accepted) {
  const answers = (Array.isArray(accepted) ? accepted : [accepted]).filter(Boolean);
  const normalizedGiven = normalizeAnswer(given);

  let best = null;
  for (const answer of answers) {
    const normalizedExpected = normalizeAnswer(answer);
    const distance = levenshtein(normalizedExpected, normalizedGiven);
    const ratio = distance / Math.max(1, normalizedExpected.length);
    if (!best || ratio < best.ratio) {
      best = { answer, normalizedExpected, distance, ratio };
    }
  }

  if (!best || !normalizedGiven) {
    return { verdict: "wrong", expected: answers[0] || "", words: [] };
  }

  let verdict = "wrong";
  if (best.distance === 0) verdict = "correct";
  else if (isTypoOnly(best.normalizedExpected, normalizedGiven)) verdict = "almost";

  return {
    verdict,
    expected: best.answer,
    words: diffWords(best.normalizedExpected, normalizedGiven),
  };
}
