// MODEL: Temas de la conversación libre con el tutor IA (pantalla "Hablar").
//
// Cada tema:
//   id, title, level (nivel mínimo recomendado), area ("everyday" | "hospitality" | "free")
//   goal       → qué practicas (en español, se muestra al alumno)
//   partner    → { name, voice (Kokoro), role } quién es la otra persona
//   scenario   → la situación, en inglés, para la IA
//   useful     → piezas en inglés que te ayudan a arrancar
//   unitId     → unidad del temario relacionada (opcional)
const talkTopics = [
  // ─────────── Día a día ───────────
  {
    id: "meet",
    title: "Conocer a alguien nuevo",
    level: "A1",
    area: "everyday",
    goal: "Presentarte, decir de dónde eres y a qué te dedicas, y preguntar lo mismo.",
    partner: { name: "Emma", voice: "bf_emma", role: "a friendly British woman you meet at a language exchange in a bar" },
    scenario:
      "You meet the learner for the first time at a language exchange. Get to know each other: names, where you are from, where you live, jobs, why you are learning languages.",
    useful: ["Nice to meet you.", "I'm from…, but I live in…", "What do you do?", "How about you?"],
    unitId: "a1-about-me",
  },
  {
    id: "family",
    title: "Tu familia y tus amigos",
    level: "A1",
    area: "everyday",
    goal: "Hablar de tu familia y de tus amigos: quiénes son, cómo son, qué hacen.",
    partner: { name: "Liam", voice: "bm_fable", role: "a new flatmate from Dublin who is curious about the learner's family" },
    scenario:
      "You and the learner are new flatmates having dinner together. Ask about their family and friends: brothers and sisters, parents, where they live, what they are like, what they do together.",
    useful: ["I have two brothers.", "My sister is older than me.", "She lives in…", "We usually… together."],
    unitId: "a1-family",
  },
  {
    id: "routine",
    title: "Tu día a día",
    level: "A1",
    area: "everyday",
    goal: "Contar tu rutina con horas y frecuencia, y preguntar por la de otros.",
    partner: { name: "Sarah", voice: "af_sarah", role: "a colleague who just started at the learner's workplace" },
    scenario:
      "You are a new colleague. During a coffee break, ask the learner about a normal day: what time they get up, start and finish work, what they do after work and on days off.",
    useful: ["I usually get up at…", "After work I…", "I never…", "On my day off I…"],
    unitId: "a1-routine",
  },
  {
    id: "weekend",
    title: "¿Qué tal el fin de semana?",
    level: "A2",
    area: "everyday",
    goal: "Contar lo que hiciste en pasado y reaccionar a lo que te cuentan.",
    partner: { name: "Tom", voice: "am_puck", role: "a friendly neighbour you meet on the stairs on Monday morning" },
    scenario:
      "It's Monday morning. You meet the learner, your neighbour, on the stairs. Make small talk about the weekend: what they did, where they went, who with, how it was. Tell them a little about yours too.",
    useful: ["It was great, thanks!", "On Saturday I went to…", "We had dinner at…", "What about you?"],
    unitId: "a2-day-off",
  },
  {
    id: "free-time",
    title: "Aficiones y tiempo libre",
    level: "A2",
    area: "everyday",
    goal: "Hablar de lo que te gusta hacer, cada cuánto y por qué.",
    partner: { name: "Mia", voice: "af_nicole", role: "a member of a hiking group the learner just joined" },
    scenario:
      "You meet the learner at the first meeting of a hiking group. Talk about hobbies and free time: sports, music, series, cooking, what they like and don't like, how often, and why.",
    useful: ["I really like… -ing", "I'm into…", "I'm not a big fan of…", "I've been doing it for… years."],
    unitId: "a2-free-time",
  },
  {
    id: "food",
    title: "Comida y sitios favoritos",
    level: "A2",
    area: "everyday",
    goal: "Describir comida, recomendar un sitio y comparar.",
    partner: { name: "Jack", voice: "am_michael", role: "a tourist friend visiting the learner's city who loves food" },
    scenario:
      "Your friend (the learner) lives in Spain and you are visiting. Ask about typical food, their favourite dishes and restaurants, what you should try, and compare it with food from your country.",
    useful: ["You should try…", "It's a kind of…", "It's made with…", "It's better than…"],
  },
  {
    id: "plans",
    title: "Planes y vacaciones",
    level: "A2",
    area: "everyday",
    goal: "Hablar de planes con going to y del futuro cercano.",
    partner: { name: "Ana", voice: "bf_emma", role: "a colleague who is planning her holidays and asks about the learner's plans" },
    scenario:
      "You are colleagues chatting at the end of the week. Talk about plans: this weekend, the next holidays, things the learner is going to do this year, and suggest doing something together.",
    useful: ["I'm going to…", "I'm thinking of…", "I'd love to…", "Why don't we…?"],
    unitId: "a2-plans",
  },
  {
    id: "work",
    title: "Tu trabajo",
    level: "A2",
    area: "everyday",
    goal: "Explicar en qué trabajas, qué te gusta y qué no, y tus objetivos.",
    partner: { name: "Daniel", voice: "bm_george", role: "someone the learner meets at a friend's party" },
    scenario:
      "You are at a friend's party and you start chatting with the learner. Ask about their job: what they do, where, what a normal day is like, what they like and dislike, and what they want to do in the future.",
    useful: ["I work as a… in…", "The best part is…", "The hardest thing is…", "In the future I'd like to…"],
    unitId: "b1-work-story",
  },
  {
    id: "travel",
    title: "Viajes y experiencias",
    level: "B1",
    area: "everyday",
    goal: "Contar experiencias con present perfect y una anécdota en pasado.",
    partner: { name: "Emma", voice: "bf_emma", role: "a travel-loving friend" },
    scenario:
      "Talk with the learner about travel experiences: places they have been to, the best and worst trips, a funny or difficult moment on a trip, and where they would like to go next.",
    useful: ["Have you ever been to…?", "I've never…", "When I was in…, I…", "The best thing was…"],
    unitId: "b1-experiences",
  },
  {
    id: "city",
    title: "Tu ciudad: lo bueno y lo malo",
    level: "B1",
    area: "everyday",
    goal: "Describir tu ciudad, dar tu opinión y matizarla.",
    partner: { name: "Daniel", voice: "bm_george", role: "someone thinking about moving to the learner's city" },
    scenario:
      "You are thinking about moving to the learner's city in Spain. Ask for their honest opinion: what is good and bad about living there (prices, transport, weather, tourism, jobs), and ask them to compare it with other places.",
    useful: ["In my opinion…", "On the one hand… on the other hand…", "It depends on…", "If I were you, I'd…"],
    unitId: "b1-opinions",
  },
  {
    id: "phone-doctor",
    title: "Llamar para pedir cita",
    level: "B1",
    area: "everyday",
    goal: "Hacer una llamada: explicar qué te pasa, pedir cita y confirmar datos.",
    partner: { name: "Sarah", voice: "af_sarah", role: "the receptionist at a medical centre answering the phone" },
    scenario:
      "This is a phone call. You are the receptionist at a medical centre in the UK. The learner calls to make an appointment. Ask what the problem is, how long they have had it, offer two or three times, ask for their name and date of birth, spell-check details and confirm. Speak like a real receptionist on the phone.",
    useful: ["I'd like to make an appointment.", "I've had a… since…", "Could you repeat that, please?", "That works for me."],
    unitId: "b1-phone",
  },
  {
    id: "problem-home",
    title: "Un problema en casa",
    level: "B1",
    area: "everyday",
    goal: "Explicar un problema, insistir con educación y acordar una solución.",
    partner: { name: "Mr Harris", voice: "bm_lewis", role: "the learner's landlord, polite but busy and not very keen to spend money" },
    scenario:
      "The learner calls you, their landlord, because something in the flat is broken (for example the heating or the washing machine). Ask questions, at first suggest an easy cheap solution, and let the learner negotiate a proper repair and a time.",
    useful: ["I'm calling about…", "It stopped working…", "I've already tried…", "Would it be possible to…?"],
    unitId: "b1-problem-solving",
  },
  {
    id: "debate",
    title: "Dar tu opinión",
    level: "B1",
    area: "everyday",
    goal: "Defender una opinión con razones y ejemplos, y reaccionar a la contraria.",
    partner: { name: "Mia", voice: "af_nicole", role: "a friend who likes friendly debates and often takes the opposite view" },
    scenario:
      "Have a friendly debate with the learner. Choose one topic and stick to it: social media, working from home, tourism, phones at dinner, or learning languages with apps. Ask for their opinion, disagree politely sometimes and ask them to give reasons and examples.",
    useful: ["I think… because…", "I see your point, but…", "For example…", "I'm not sure I agree."],
    unitId: "b1-opinions",
  },
  // ─────────── Hostelería ───────────
  {
    id: "hotel-guest",
    title: "Charla con un huésped",
    level: "A2",
    area: "hospitality",
    goal: "Small talk con un cliente: recomendar, preguntar y ser amable.",
    partner: { name: "Mrs Collins", voice: "af_bella", role: "a chatty hotel guest from Manchester having breakfast" },
    scenario:
      "You are a hotel guest on holiday in Spain, chatting with the learner, who works in the hotel restaurant. Make small talk: the weather, what to visit, where to eat, the learner's job and life.",
    useful: ["Are you enjoying your stay?", "I'd recommend…", "It's about ten minutes on foot.", "Have a lovely day!"],
  },
  {
    id: "complaint",
    title: "Un cliente se queja",
    level: "B1",
    area: "hospitality",
    goal: "Escuchar una queja, disculparte y proponer una solución.",
    partner: { name: "Mr Walker", voice: "am_fenrir", role: "an annoyed restaurant customer" },
    scenario:
      "You are a customer in a restaurant and you are not happy: the food arrived late and it's cold. Complain to the learner, who is the waiter. Be a bit annoyed at first, but become calmer if they apologise and offer a good solution.",
    useful: ["I'm really sorry about that.", "Let me fix it for you.", "Would you like…?", "It won't happen again."],
    unitId: "b1-complaint",
  },
  // ─────────── Libre ───────────
  {
    id: "free",
    title: "Tema libre",
    level: "A1",
    area: "free",
    goal: "Habla de lo que quieras. El tutor te sigue y te pregunta.",
    partner: { name: "Alex", voice: "af_heart", role: "a friendly English-speaking friend" },
    scenario:
      "Have a relaxed everyday conversation. Start by asking how the learner's day is going, and then follow whatever topics they bring up. If the conversation stops, suggest a new everyday topic.",
    useful: ["Not bad, thanks.", "Guess what…", "By the way…", "What do you think?"],
  },
];

export const TALK_AREAS = [
  { id: "everyday", name: "Día a día" },
  { id: "hospitality", name: "Hostelería" },
  { id: "free", name: "Libre" },
];

export const getTalkTopic = (id) => talkTopics.find((topic) => topic.id === id) || null;

export default talkTopics;
