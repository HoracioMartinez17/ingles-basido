// MODEL: Controles de nivel por destreza (reading, listening, writing, speaking).
// Material nuevo (no repite los diálogos de las unidades) para comprobar si puedes
// hacerlo sin ayuda. El control B1 sigue la estructura de Cambridge B1 Preliminary
// de forma simplificada. passMark = porcentaje mínimo recomendado por destreza.
// En writing y speaking la nota sale de rubric (0–5 por criterio), corregida por el
// tutor de IA o por autoevaluación.

const rubricWriting = [
  { id: "content", name: "Contenido", description: "Respondes a todo lo que pide la tarea y el lector queda informado." },
  { id: "organisation", name: "Organización", description: "El texto está ordenado y usa conectores adecuados." },
  { id: "language", name: "Lenguaje", description: "Vocabulario y gramática del nivel, con errores que no impiden entender." },
];

const rubricSpeaking = [
  { id: "grammar-vocabulary", name: "Gramática y vocabulario", description: "Usas estructuras y palabras del nivel con control razonable." },
  { id: "discourse", name: "Discurso", description: "Hablas con frases conectadas, no palabras sueltas; mantienes el turno." },
  { id: "pronunciation", name: "Pronunciación", description: "Se te entiende sin esfuerzo; acento y entonación no bloquean la comunicación." },
  { id: "interaction", name: "Interacción", description: "Respondes, preguntas, reaccionas y pides aclaraciones cuando lo necesitas." },
];

const levelChecks = [
  {
    level: "A1",
    title: "Control A1",
    passMark: 70,
    unitIds: ["a1-welcome", "a1-about-me", "a1-drinks", "a1-routine", "a1-places", "a1-shopping"],
    reading: {
      instruction: "Lee el cartel del hotel y responde.",
      text:
        "WELCOME TO THE SEAVIEW HOTEL\nBreakfast: 7:00–10:30, restaurant (ground floor).\nPool: 9:00–19:00. Towels at the pool bar. Please show your room card.\nGym: first floor, next to the lift. Open 24 hours.\nThe restaurant is closed on Mondays for dinner.\nFree Wi-Fi in all rooms. Ask at reception for the code.",
      questions: [
        { type: "choice", q: "Where is the gym?", options: ["On the ground floor", "On the first floor, next to the lift", "Next to the pool"], answer: 1 },
        { type: "choice", q: "What do you need for a towel?", options: ["Money", "Your room card", "Your passport"], answer: 1 },
        { type: "true-false", q: "You can have dinner in the restaurant on Monday.", answer: false },
        { type: "true-false", q: "Breakfast finishes at half past ten.", answer: true },
        { type: "choice", q: "When can you use the gym?", options: ["Any time", "From 9 to 7", "Only in the morning"], answer: 0 },
      ],
    },
    listening: {
      instruction: "Escucha la conversación en una cafetería y responde.",
      script: [
        { speaker: "Waiter", en: "Hi! What would you like?" },
        { speaker: "Customer", en: "Can I have a black coffee and a croissant, please?" },
        { speaker: "Waiter", en: "Sorry, we don't have any croissants. We have muffins or toast." },
        { speaker: "Customer", en: "Toast, please. With butter." },
        { speaker: "Waiter", en: "Eat in or take away?" },
        { speaker: "Customer", en: "Eat in. How much is it?" },
        { speaker: "Waiter", en: "That's four euros sixty." },
      ],
      questions: [
        { type: "choice", q: "What coffee does the customer want?", options: ["With milk", "Black", "Decaf"], answer: 1 },
        { type: "choice", q: "What does the customer eat?", options: ["A croissant", "A muffin", "Toast with butter"], answer: 2 },
        { type: "choice", q: "How much is it?", options: ["€4.16", "€4.60", "€6.40"], answer: 1 },
        { type: "true-false", q: "The customer takes the food away.", answer: false },
      ],
    },
    writing: {
      task: "Escribe un mensaje (30–40 palabras) a un compañero nuevo: preséntate, di tu horario de mañana y dónde está la sala de personal (staff room).",
      wordRange: [30, 40],
      rubric: rubricWriting,
      model:
        "Hi! I'm Horacio, the waiter on the terrace. Tomorrow I start at seven and finish at three. The staff room is on the ground floor, next to the kitchen. See you tomorrow!",
    },
    speaking: {
      parts: [
        {
          name: "Entrevista",
          instruction: "Responde con frases completas.",
          prompts: ["What's your name? Where are you from?", "Where do you live?", "What do you do? Where do you work?", "What time do you usually get up?", "What do you do on your day off?"],
        },
        {
          name: "Situación de trabajo",
          instruction: "Un cliente llega a las 20:00 con su pareja. Salúdalo, ofrécele mesa, pregúntale qué quiere beber y dile dónde está el baño.",
          prompts: [],
        },
      ],
      rubric: rubricSpeaking,
    },
  },
  {
    level: "A2",
    title: "Control A2",
    passMark: 70,
    unitIds: ["a2-full-order", "a2-day-off", "a2-diet", "a2-payment", "a2-travel", "a2-plans"],
    reading: {
      instruction: "Lee el email de un compañero y responde.",
      text:
        "Hi Horacio,\nThanks for covering my shift last Saturday! How was it? I heard the restaurant was really busy because of the wedding.\nI had a great weekend. I went to Seville with my sister. We visited the cathedral and ate tapas, but it was 40 degrees, so we spent the afternoons in the hotel pool!\nNext Saturday I'm working, but I'm free on Sunday. Are you going to the beach party? If you want, I'll pick you up at six. Let me know.\nCheers,\nTom",
      questions: [
        { type: "choice", q: "Why does Tom thank Horacio?", options: ["He lent him money", "He worked his shift", "He went to Seville with him"], answer: 1 },
        { type: "choice", q: "Why did they spend the afternoons in the pool?", options: ["It was very hot", "The cathedral was closed", "They were tired"], answer: 0 },
        { type: "true-false", q: "Tom is working next Sunday.", answer: false },
        { type: "true-false", q: "Tom offers to drive Horacio to the party.", answer: true },
        { type: "choice", q: "Why was the restaurant busy?", options: ["It was a holiday", "There was a wedding", "There was a football match"], answer: 1 },
      ],
    },
    listening: {
      instruction: "Escucha a un huésped en recepción y responde.",
      script: [
        { speaker: "Guest", en: "Hi, we're checking out today, but our flight isn't until nine p.m." },
        { speaker: "Receptionist", en: "No problem. Check-out is at twelve, but you can leave your luggage here." },
        { speaker: "Guest", en: "Great. Can we still use the pool?" },
        { speaker: "Receptionist", en: "Yes, until seven. And the showers are next to the gym." },
        { speaker: "Guest", en: "Perfect. Last night we had dinner at the restaurant. Can I pay that now?" },
        { speaker: "Receptionist", en: "Of course. It was charged to your room: fifty-six euros. Card or cash?" },
        { speaker: "Guest", en: "Card, please. And can you call a taxi for six thirty?" },
      ],
      questions: [
        { type: "choice", q: "What time is their flight?", options: ["12:00", "18:30", "21:00"], answer: 2 },
        { type: "choice", q: "How much was the dinner?", options: ["€56", "€65", "€46"], answer: 0 },
        { type: "true-false", q: "They can use the pool until seven.", answer: true },
        { type: "choice", q: "When do they want the taxi?", options: ["At 6:00", "At 6:30", "At 7:00"], answer: 1 },
      ],
    },
    writing: {
      task: "Responde a Tom (50–70 palabras): cuéntale cómo fue el sábado en el restaurante, acepta o rechaza su plan del domingo con un motivo y propón otra cosa.",
      wordRange: [50, 70],
      rubric: rubricWriting,
      model:
        "Hi Tom, no problem! Saturday was crazy. There were 120 guests at the wedding and we finished at two in the morning, but the tips were great. I'd love to go to the beach party, but I'm visiting my cousin on Sunday afternoon. What about meeting there at nine? I'll bring some drinks. Cheers, Horacio",
    },
    speaking: {
      parts: [
        {
          name: "Entrevista",
          instruction: "Responde con 2–3 frases por pregunta.",
          prompts: ["What did you do last weekend?", "Tell me about your last holiday.", "What are you going to do next month?", "How do you get to work? How long does it take?"],
        },
        {
          name: "Situación de trabajo",
          instruction: "Toma el pedido completo de una mesa de dos: una persona es celíaca y la otra quiere la carne poco hecha. Al final, cobra y carga la cuenta a la habitación.",
          prompts: [],
        },
      ],
      rubric: rubricSpeaking,
    },
  },
  {
    level: "B1",
    title: "Control B1 (formato Preliminary simplificado)",
    passMark: 70,
    unitIds: ["b1-complaint", "b1-experiences", "b1-recommend", "b1-opinions", "b1-work-story", "b1-problem-solving"],
    reading: {
      instruction: "Lee el artículo y responde. (Similar a Reading Part 3 de B1 Preliminary.)",
      text:
        "From waiter to hotel manager\nWhen Lucía Fernández started working as a waitress in a small hotel in Málaga, she couldn't speak a word of English. \"I remember the first time a British couple asked me for the bill. I brought them two beers,\" she laughs.\nTwelve years later, Lucía manages a five-star hotel with 200 staff. So what changed? \"I decided to treat every guest as a free English lesson,\" she explains. \"I wrote down every new word in a notebook and practised at home in front of the mirror. It was embarrassing at first, but it worked.\"\nLucía believes that working in hospitality is the best way to learn a language, although she admits it isn't easy. \"You're tired, you're busy, and people speak fast. However, if you're not afraid of making mistakes, you'll improve much faster than in a classroom.\"\nHer advice for young workers? \"Don't wait until your English is perfect. Start talking today.\"",
      questions: [
        { type: "choice", q: "What happened the first time British guests asked for the bill?", options: ["She didn't answer", "She brought the wrong thing", "She called her manager"], answer: 1 },
        { type: "choice", q: "How did Lucía learn new words?", options: ["She took a course", "She wrote them down and practised at home", "She watched films"], answer: 1 },
        { type: "choice", q: "What does Lucía think about learning at work?", options: ["It's easy and fun", "It's difficult but very effective", "It's better to learn in a classroom"], answer: 1 },
        { type: "choice", q: "What is her main advice?", options: ["Wait until you're ready", "Start speaking now, even with mistakes", "Study grammar first"], answer: 1 },
        { type: "true-false", q: "Lucía now manages a hotel with 200 employees.", answer: true },
      ],
    },
    listening: {
      instruction: "Escucha la conversación entre dos compañeros y responde. (Similar a Listening Part 4.)",
      script: [
        { speaker: "Ana", en: "Have you heard? They're going to open the restaurant all year next year." },
        { speaker: "Horacio", en: "Really? I think that's great news. I've always had to look for another job in winter." },
        { speaker: "Ana", en: "I'm not so sure. They'll probably reduce the staff in winter, so not everyone will stay." },
        { speaker: "Horacio", en: "That's true, but even with fewer people, it's better than closing for five months." },
        { speaker: "Ana", en: "Maybe. I'd only stay if they changed the shifts. I've been working split shifts for three years and I'm exhausted." },
        { speaker: "Horacio", en: "I agree with you there. If they offer continuous shifts, I'll definitely stay." },
      ],
      questions: [
        { type: "choice", q: "What news are they talking about?", options: ["The restaurant will close", "The restaurant will open all year", "They're getting a pay rise"], answer: 1 },
        { type: "choice", q: "Why isn't Ana sure about the news?", options: ["She wants to change jobs", "There may be fewer staff in winter", "She prefers working in summer"], answer: 1 },
        { type: "choice", q: "What do they both want?", options: ["More money", "Continuous shifts instead of split shifts", "More holidays"], answer: 1 },
        { type: "true-false", q: "Horacio usually looks for another job in winter.", answer: true },
      ],
    },
    writing: {
      task: "Parte 1 (email, ~100 palabras): tu encargada te escribe que un huésped se ha quejado de que esperó 40 minutos a su comida. Responde explicando qué pasó, qué hiciste y qué propones para que no se repita. Parte 2 (artículo, ~100 palabras): 'The best experience I've ever had at work'.",
      wordRange: [90, 120],
      rubric: rubricWriting,
      model:
        "Dear Marta, thank you for letting me know. The guest at table 9 waited for 40 minutes because one of the ovens broke during lunch, and the kitchen had to cook everything on the grill. I apologised, explained the situation and offered him a drink on the house. I also took his main course off the bill. To avoid this in the future, I think we could tell guests about delays as soon as they happen, and maybe offer a quicker alternative from the menu. Let me know if you'd like to discuss it. Best regards, Horacio",
    },
    speaking: {
      parts: [
        {
          name: "Parte 1 · Entrevista",
          instruction: "Responde con detalle (3–4 frases).",
          prompts: ["How long have you worked in hospitality?", "What do you enjoy most about your job? Why?", "Tell me about a place you've visited that you really liked."],
        },
        {
          name: "Parte 2 · Describir una foto",
          instruction: "Describe durante 1 minuto una foto de un restaurante muy lleno en verano: qué ves, qué hace la gente, cómo crees que se sienten.",
          prompts: [],
        },
        {
          name: "Parte 3 · Tarea colaborativa",
          instruction: "El hotel quiere atraer más clientes en invierno. Habla de estas ideas y decide cuál es la mejor: cooking classes, live music, cheaper prices, a spa, local excursions.",
          prompts: [],
        },
        {
          name: "Parte 4 · Discusión",
          instruction: "Da tu opinión con razones y ejemplos.",
          prompts: ["Is tourism good or bad for your city?", "Should waiters speak more than one language? Why?", "Is it better to learn English at work or in a classroom?"],
        },
      ],
      rubric: rubricSpeaking,
    },
  },
];

export default levelChecks;
