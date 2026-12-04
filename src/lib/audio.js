// LIB: Voz de cada texto en inglés de la app.
//
// Los audios se generan en local con Kokoro (scripts/audio/generate_kokoro.py) y se
// guardan en public/audio/tts/<voz>/<id>.mp3. El id sale del texto y de la voz, así
// que si cambias una frase su audio se regenera solo y el antiguo deja de usarse.
// src/data/audioManifest.json lista los audios que existen; si un texto aún no tiene
// archivo, el reproductor usa la voz del navegador como respaldo.
//
// Este módulo lo usan la app y el script que recopila los textos (Node), así que no
// importa nada de React ni del navegador.

// Voz por personaje de los diálogos. Voces de serie de Kokoro (no son clones de nadie).
// a = inglés americano, b = británico; f = mujer, m = hombre.
export const DEFAULT_VOICE = "af_heart";

export const SPEAKER_VOICES = {
  // El alumno (camarero, "tú", Horacio): siempre la misma voz masculina
  Waiter: "am_michael",
  You: "am_michael",
  Horacio: "am_michael",
  // Clientes y huéspedes
  Guest: "af_bella",
  "Guest 1": "af_bella",
  "Guest 2": "bm_george",
  "Guest 3": "af_nicole",
  Customer: "af_bella",
  Mother: "bf_emma",
  Father: "am_fenrir",
  // Compañeros y otros personajes
  Staff: "af_sarah",
  Colleague: "af_sarah",
  Receptionist: "af_sarah",
  Manager: "bf_isabella",
  Seller: "bm_lewis",
  Liam: "bm_fable",
  Tom: "am_puck",
  Ana: "bf_emma",
  // Quien te pregunta en los controles de expresión oral
  Examiner: "bf_emma",
};

// Voz para los turnos de "la otra persona" en la conversación guiada
export const OTHER_VOICE = SPEAKER_VOICES.Guest;
// Voz para las respuestas modelo del alumno
export const LEARNER_VOICE = SPEAKER_VOICES.You;

export function voiceFor(speaker) {
  return (speaker && SPEAKER_VOICES[speaker]) || DEFAULT_VOICE;
}

// Texto tal como se locuta: "inside / outside" → "inside, outside", sin paréntesis.
export function speechText(text) {
  return String(text || "")
    .replace(/\s*\/\s*/g, ", ")
    .replace(/[()]/g, "")
    .replace(/\s*→\s*/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

// cyrb53: hash rápido y estable de 53 bits, igual en Node y en el navegador.
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

// Id del audio de un texto con una voz: "af_heart/1k9x0c2m3a"
export function audioId(text, voice = DEFAULT_VOICE) {
  return `${voice}/${cyrb53(`${voice}|${speechText(text)}`).toString(36)}`;
}

export function audioPath(id) {
  return `/audio/tts/${id}.mp3`;
}
