// MODEL: Unidades B1 del temario. Formato descrito en src/data/curriculum.js
const b1Units = [
  {
    id: "b1-complaint",
    level: "B1",
    topic: "customer-care",
    title: "Resolver una queja",
    summary: "Gestionar a un cliente molesto: escuchar, disculparse, explicar sin excusas, resolver y compensar.",
    canDo: [
      "Puedo entender una queja aunque el cliente hable rápido o esté enfadado.",
      "Puedo disculparme, explicar qué ha pasado y ofrecer una solución concreta.",
      "Puedo pedir ayuda a un compañero o al encargado sin perder el control de la situación.",
    ],
    phraseIds: [22, 34, 35, 42],
    vocabulary: [
      { en: "to complain / a complaint", es: "quejarse / una queja" },
      { en: "to apologise", es: "disculparse" },
      { en: "a mix-up", es: "una confusión" },
      { en: "to be fed up", es: "estar harto" },
      { en: "to take ages", es: "tardar muchísimo" },
      { en: "on the house", es: "invita la casa" },
      { en: "to take it off the bill", es: "quitarlo de la cuenta" },
      { en: "to make up for", es: "compensar" },
      { en: "straight away", es: "ahora mismo" },
      { en: "I completely understand", es: "Lo entiendo perfectamente" },
      { en: "It won't happen again", es: "No volverá a pasar" },
      { en: "the manager / the person in charge", es: "el encargado / el responsable" },
    ],
    missions: [
      {
        id: "b1-complaint-m1",
        title: "Un cliente recibió un plato equivocado",
        situation:
          "Mesa 9, viernes a las 14:10. El cliente pidió salmón sin salsa y le ha llegado carne con salsa de pimienta. Lleva media hora esperando, tiene una reunión a las 15:00 y está molesto.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Excuse me. This isn't what I ordered. I asked for the salmon with no sauce.", es: "Disculpe. Esto no es lo que pedí. Pedí el salmón sin salsa." },
            { speaker: "Waiter", en: "Oh, I'm really sorry about that. Let me take this away.", es: "Vaya, lo siento muchísimo. Permítame que me lo lleve." },
            { speaker: "Guest", en: "I've been waiting for half an hour, and I've got a meeting at three.", es: "Llevo media hora esperando y tengo una reunión a las tres." },
            { speaker: "Waiter", en: "I completely understand. It looks like there was a mix-up with table eight.", es: "Lo entiendo perfectamente. Parece que hubo una confusión con la mesa ocho." },
            { speaker: "Guest", en: "That's not really my problem, is it?", es: "Eso no es mi problema, ¿no?" },
            { speaker: "Waiter", en: "You're right, it isn't. I'll ask the chef to prepare your salmon straight away. It'll be ready in ten minutes.", es: "Tiene razón, no lo es. Le pediré al chef que prepare su salmón ahora mismo. Estará en diez minutos." },
            { speaker: "Guest", en: "Ten minutes? I'm not sure I've got time for that.", es: "¿Diez minutos? No sé si tengo tiempo." },
            { speaker: "Waiter", en: "If you prefer, we could prepare a salad, which is ready in three minutes. Or I could pack the salmon to take away.", es: "Si lo prefiere, podríamos prepararle una ensalada, que está en tres minutos. O podría ponerle el salmón para llevar." },
            { speaker: "Guest", en: "The salmon to take away would be great, actually.", es: "El salmón para llevar estaría genial, la verdad." },
            { speaker: "Waiter", en: "Perfect. And in the meantime, can I offer you a drink on the house?", es: "Perfecto. Y mientras tanto, ¿puedo ofrecerle una bebida por cuenta de la casa?" },
            { speaker: "Guest", en: "A sparkling water, please. Thanks for sorting it out so quickly.", es: "Un agua con gas, por favor. Gracias por solucionarlo tan rápido." },
            { speaker: "Waiter", en: "It's the least we can do. I'll also take the main course off the bill.", es: "Es lo mínimo. Además le quitaré el plato principal de la cuenta." },
          ],
          questions: [
            { type: "choice", q: "¿Qué explica el camarero sobre el error?", options: ["La cocina estaba cerrada", "Hubo una confusión con la mesa 8", "El cliente pidió mal"], answer: 1 },
            { type: "choice", q: "¿Qué solución elige finalmente el cliente?", options: ["Una ensalada", "Esperar el salmón en la mesa", "El salmón para llevar"], answer: 2 },
            { type: "choice", q: "¿Qué compensación recibe?", options: ["Un postre", "Una bebida gratis y no pagar el principal", "Un descuento del 10 %"], answer: 1 },
            { type: "true-false", q: "El camarero le echa la culpa a la mesa 8.", answer: false },
            { type: "true-false", q: "El cliente tiene una reunión a las tres.", answer: true },
          ],
        },
        structure: {
          pattern: "Disculpa + empatía + solución + compensación · present perfect continuous (I've been waiting) · If you prefer, we could ...",
          explanation:
            "Una queja bien resuelta tiene cuatro pasos: 1) disculparte y mostrar empatía; 2) explicar brevemente, sin culpar a nadie ni dar excusas largas; 3) decir qué vas a hacer (I'll...) y cuánto tardará; 4) ofrecer opciones (we could...) y compensar si procede. Fíjate en cómo se queja el cliente: 'I've been waiting for half an hour' (present perfect continuous: algo que empezó en el pasado y sigue ahora).",
          examples: [
            { en: "I'm so sorry for the wait. The kitchen is very busy today, but your dishes are next.", es: "Siento mucho la espera. Cocina va muy llena hoy, pero sus platos son los siguientes." },
            { en: "I'll change it for you straight away.", es: "Se lo cambio ahora mismo." },
            { en: "If you prefer, we could bring you something else.", es: "Si lo prefiere, podríamos traerle otra cosa." },
            { en: "We've been waiting for forty minutes! — I'm really sorry, let me check right now.", es: "¡Llevamos cuarenta minutos esperando! — Lo siento mucho, lo compruebo ahora mismo." },
          ],
          commonMistakes: [
            { wrong: "Sorry, is not my fault, is the kitchen.", right: "I'm really sorry. Let me sort it out for you.", why: "Nunca culpes a otros delante del cliente; y el sujeto 'it' es obligatorio." },
            { wrong: "I am waiting since thirty minutes.", right: "I've been waiting for thirty minutes.", why: "Para algo que empezó y continúa: present perfect continuous + for (periodo) / since (momento)." },
            { wrong: "I will change it you.", right: "I'll change it for you.", why: "Hace falta 'for' antes de la persona." },
            { wrong: "Calm down, please.", right: "I completely understand. Let me help.", why: "'Calm down' suele enfadar más; muestra empatía." },
          ],
          build: ["Discúlpate por un café frío y propón dos soluciones.", "Explica que la cuenta tenía un error y que la corriges.", "Responde a 'We've been waiting for ages!'."],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con la expresión adecuada.",
            items: [
              { text: "I'm really sorry ___ the wait.", options: ["for", "of", "by"], answer: "for" },
              { text: "We've been waiting ___ forty minutes.", options: ["since", "for", "during"], answer: "for" },
              { text: "Can I offer you a drink on the ___?", options: ["house", "home", "hotel"], answer: "house" },
              { text: "I'll take it ___ the bill.", options: ["out", "off", "from"], answer: "off" },
              { text: "If you prefer, we ___ bring you a salad.", options: ["could", "would", "must"], answer: "could" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena los pasos de la respuesta a una queja.",
            items: [
              { words: ["I'll ask the chef to cook it again straight away.", "I'm really sorry about that.", "Can I offer you a drink on the house while you wait?", "It looks like there was a mix-up with the order."], answer: "I'm really sorry about that. It looks like there was a mix-up with the order. I'll ask the chef to cook it again straight away. Can I offer you a drink on the house while you wait?" },
            ],
          },
          {
            type: "transform",
            instruction: "Reescribe la frase para que suene profesional.",
            items: [
              { prompt: "Is not my fault, the kitchen made it wrong.", answer: "I'm really sorry. There was a mistake with your order, and I'll fix it straight away." },
              { prompt: "Wait, is coming.", answer: "It's on its way. It'll be ready in five minutes." },
              { prompt: "Calm down, sir.", answer: "I completely understand, sir. Let me sort this out for you." },
            ],
          },
          {
            type: "error-correction",
            instruction: "Encuentra y corrige el error.",
            items: [
              { prompt: "I am waiting here since 2 o'clock.", answer: "I've been waiting here since 2 o'clock." },
              { prompt: "We will change it you now.", answer: "We'll change it for you now." },
            ],
          },
        ],
        practice: {
          scenario: "Mesa 12: una pareja lleva 40 minutos esperando los segundos platos y el ambiente está tenso.",
          turns: [
            { other: "We've been waiting for ages! Where is our food?", goal: "Discúlpate y muestra empatía.", hint: "I'm really sorry ... I understand ...", sample: "I'm really sorry about the wait. I completely understand, it's too long." },
            { other: "So what's the problem?", goal: "Explica qué ha pasado sin culpar a nadie.", hint: "There was a problem with ..., but ...", sample: "There was a problem with one of the ovens, but your dishes are almost ready." },
            { other: "How long will it take?", goal: "Da un tiempo concreto y ofrece algo.", hint: "It'll be ready in ... Can I offer you ...?", sample: "It'll be ready in five minutes. Can I offer you some bread and olives on the house?" },
            { other: "Fine, but honestly, this isn't good enough.", goal: "Da la razón y escala con calma.", hint: "You're right ... I'll ask my manager ...", sample: "You're right, and I apologise. I'll ask my manager to come and speak with you." },
          ],
          twist: "El cliente se levanta: ya no quiere el plato y quiere irse. Ofrece quitarlo de la cuenta y pídele que vuelva otro día con una invitación.",
        },
        writing: {
          task: "Responde por email (80–100 palabras) a una reseña negativa de un cliente que recibió el plato equivocado y esperó mucho.",
          checklist: ["Agradecer la reseña", "Disculpa clara y específica", "Explicación breve sin excusas", "Qué cambiaréis", "Invitación a volver", "Registro formal (Dear..., Best regards)"],
          model:
            "Dear Mr Smith, thank you for taking the time to share your feedback. I'm very sorry that you received the wrong dish and had to wait so long for your lunch. There was a mistake when the order was sent to the kitchen, and that should never happen. We have reviewed the way we take orders with the whole team so it doesn't happen again. We would love the chance to welcome you back. Please ask for me on your next visit and your lunch will be on us. Best regards, Horacio, Restaurant Supervisor.",
        },
      },
    ],
  },
  {
    id: "b1-experiences",
    level: "B1",
    topic: "past",
    title: "Hablar de experiencias",
    summary: "Contar experiencias de vida y de trabajo, combinando present perfect y pasado simple.",
    canDo: [
      "Puedo hablar de experiencias de mi vida con Have you ever...?",
      "Puedo elegir entre pasado simple y present perfect según si digo cuándo pasó.",
      "Puedo usar already, yet, just y for/since en el trabajo diario.",
    ],
    phraseIds: [23, 27],
    vocabulary: [
      { en: "Have you ever ...?", es: "¿Alguna vez has ...?" },
      { en: "never / once / twice / several times", es: "nunca / una vez / dos veces / varias veces" },
      { en: "already / yet / just / still", es: "ya / ya-todavía (preguntas y negativas) / acabar de / todavía" },
      { en: "for / since", es: "durante (periodo) / desde (momento)" },
      { en: "to try (food)", es: "probar (comida)" },
      { en: "to be (been) to", es: "haber estado en" },
      { en: "a once-in-a-lifetime experience", es: "una experiencia única" },
      { en: "unforgettable", es: "inolvidable" },
      { en: "to get lost", es: "perderse" },
      { en: "to miss a flight", es: "perder un vuelo" },
      { en: "to work a wedding / an event", es: "trabajar en una boda / un evento" },
      { en: "so far", es: "hasta ahora" },
    ],
    missions: [
      {
        id: "b1-experiences-m1",
        title: "¿Has estado alguna vez en...?",
        situation: "Un huésped de Canadá charla contigo en la barra sobre viajes y experiencias. Luego, en el cambio de turno, pasas información a tu compañero.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "So, have you ever been to Canada?", es: "Entonces, ¿has estado alguna vez en Canadá?" },
            { speaker: "You", en: "No, I haven't, but I've always wanted to go. Is it as cold as people say?", es: "No, nunca, pero siempre he querido ir. ¿Hace tanto frío como dicen?" },
            { speaker: "Guest", en: "In winter, yes! Where have you travelled?", es: "En invierno, ¡sí! ¿Dónde has viajado?" },
            { speaker: "You", en: "I've been to Italy and Portugal. I went to Lisbon last year and I loved it.", es: "He estado en Italia y Portugal. Fui a Lisboa el año pasado y me encantó." },
            { speaker: "Guest", en: "Lisbon is great. Did you try the custard tarts?", es: "Lisboa es genial. ¿Probaste los pasteles de nata?" },
            { speaker: "You", en: "Of course! I ate about ten in three days.", es: "¡Claro! Me comí unos diez en tres días." },
            { speaker: "Guest", en: "Ha! How long have you lived here?", es: "¡Ja! ¿Cuánto tiempo llevas viviendo aquí?" },
            { speaker: "You", en: "I've lived here since 2019, so for about six years.", es: "Vivo aquí desde 2019, o sea, unos seis años." },
            { speaker: "Guest", en: "Have you tried the local seafood yet? My wife says it's amazing.", es: "¿Has probado ya el marisco de aquí? Mi mujer dice que es increíble." },
            { speaker: "You", en: "Many times. Actually, I've just had some for lunch! You should try the grilled octopus.", es: "Muchas veces. De hecho, ¡acabo de comer marisco! Debería probar el pulpo a la brasa." },
            { speaker: "Guest", en: "We haven't booked dinner yet. Where would you go?", es: "Aún no hemos reservado la cena. ¿Dónde irías tú?" },
            { speaker: "You", en: "La Marina, near the port. I've never had a bad meal there.", es: "La Marina, cerca del puerto. Nunca he comido mal allí." },
          ],
          questions: [
            { type: "choice", q: "¿Cuándo fue a Lisboa?", options: ["El año pasado", "Hace seis años", "Nunca ha ido"], answer: 0 },
            { type: "choice", q: "¿Desde cuándo vive aquí?", options: ["2016", "2019", "2023"], answer: 1 },
            { type: "true-false", q: "El huésped ya ha reservado la cena.", answer: false },
            { type: "true-false", q: "Horacio acaba de comer marisco.", answer: true },
          ],
        },
        structure: {
          pattern: "have/has + participio · pasado simple con fecha · already / yet / just · for / since",
          explanation:
            "Present perfect = experiencias sin decir cuándo (I've been to Italy) o acciones con efecto ahora (I've just cleaned the table). Si dices cuándo (yesterday, in 2023, last year), cambia a pasado simple: I went there last year. Already (ya) en afirmativas; yet (ya/todavía) en preguntas y negativas; just (acabar de). How long have you...? + for (periodo) / since (punto de inicio).",
          examples: [
            { en: "Has table 5 already paid?", es: "¿La mesa 5 ya ha pagado?" },
            { en: "They haven't ordered yet.", es: "Todavía no han pedido." },
            { en: "I've just cleaned the terrace.", es: "Acabo de limpiar la terraza." },
            { en: "I've worked here for three years. / since 2022.", es: "Trabajo aquí desde hace tres años. / desde 2022." },
          ],
          commonMistakes: [
            { wrong: "I have been in Lisbon last year.", right: "I went to Lisbon last year.", why: "Con un momento terminado (last year) se usa pasado simple." },
            { wrong: "I live here since 2019.", right: "I've lived here since 2019.", why: "Para algo que empezó en el pasado y sigue: present perfect." },
            { wrong: "I work here since three years.", right: "I've worked here for three years.", why: "For con periodos, since con fechas o momentos." },
            { wrong: "Did you ever been to Canada?", right: "Have you ever been to Canada?", why: "Para experiencias: Have you ever + participio." },
          ],
          build: ["Di tres lugares en los que has estado y cuándo fuiste a uno.", "Pregunta a un compañero si la mesa 3 ya ha pedido.", "Di cuánto tiempo llevas en tu trabajo con for y con since."],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Pasado simple o present perfect.",
            items: [
              { text: "I ___ (be) to London three times.", answer: "have been" },
              { text: "I ___ (go) to London in 2022.", answer: "went" },
              { text: "Table 4 ___ (not / order) yet.", answer: "hasn't ordered" },
              { text: "We ___ (just / finish) the set-up.", answer: "have just finished" },
              { text: "She has worked here ___ 2021.", answer: "since" },
              { text: "He has lived in Spain ___ ten years.", answer: "for" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena la frase.",
            items: [
              { words: ["ever", "you", "a wedding", "Have", "worked", "?"], answer: "Have you ever worked a wedding?" },
              { words: ["yet", "They", "paid", "haven't"], answer: "They haven't paid yet" },
              { words: ["already", "has", "The chef", "gone home"], answer: "The chef has already gone home" },
            ],
          },
          {
            type: "transform",
            instruction: "Reescribe usando for o since.",
            items: [
              { prompt: "I started working here in 2021. I still work here.", answer: "I've worked here since 2021." },
              { prompt: "She moved to Spain six years ago. She still lives here.", answer: "She has lived in Spain for six years." },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "Have you seen the match last night?", answer: "Did you see the match last night?" },
              { prompt: "I know him since we were kids.", answer: "I've known him since we were kids." },
            ],
          },
        ],
        practice: {
          scenario: "Cambio de turno: informas a tu compañero y luego charláis.",
          turns: [
            { other: "Has table 2 had dessert yet?", goal: "Responde con already o yet.", hint: "Yes, they've already ... / No, not yet.", sample: "Yes, they've already had dessert. They're waiting for the bill." },
            { other: "And table 6?", goal: "Explica que acaban de llegar.", hint: "They've just ...", sample: "They've just arrived. They haven't ordered yet." },
            { other: "Have you ever worked a wedding?", goal: "Cuenta una experiencia y da detalles en pasado.", hint: "Yes, I have. Last summer I ...", sample: "Yes, I have. Last summer I worked at a wedding with 200 guests. It was crazy, but I loved it." },
            { other: "What was the hardest part?", goal: "Explica con detalles y una opinión.", hint: "The hardest part was ... because ...", sample: "The hardest part was serving 200 main courses at the same time, because the kitchen was quite far." },
          ],
          twist: "Tu compañero te pregunta por la peor experiencia que has tenido con un cliente. Cuéntala: qué pasó, cómo reaccionaste y qué aprendiste.",
        },
        writing: {
          task: "Escribe un párrafo (90–110 palabras) sobre el mejor viaje o la mejor experiencia que has tenido.",
          checklist: ["Una frase introductoria con present perfect", "Detalles en pasado simple", "Una opinión o sentimiento", "Conectores (when, because, so, although)", "Una frase final sobre el futuro"],
          model:
            "I've visited a few countries, but my best trip so far was to Lisbon last year. I went with two friends and we stayed in a small flat in Alfama, the old part of the city. We walked a lot, ate amazing fish and listened to fado one night in a tiny bar. Although it rained on the last day, I loved every minute because the city was beautiful and the people were very friendly. I've never been to Canada, but after talking to so many Canadian guests, it's definitely the next place on my list.",
        },
      },
    ],
  },
  {
    id: "b1-recommend",
    level: "B1",
    topic: "restaurant",
    title: "Recomendar y describir",
    summary: "Describir platos, vinos y lugares con detalle, comparar opciones y adaptar la recomendación al cliente.",
    canDo: [
      "Puedo describir platos, vinos y lugares con detalle y vocabulario sensorial.",
      "Puedo comparar opciones y recomendar la mejor según los gustos del cliente.",
      "Puedo crear una relación personal con un cliente habitual.",
    ],
    phraseIds: [45, 46],
    vocabulary: [
      { en: "tender / juicy / crispy / creamy", es: "tierno / jugoso / crujiente / cremoso" },
      { en: "light / rich / heavy", es: "ligero / contundente / pesado" },
      { en: "spicy / mild", es: "picante / suave" },
      { en: "dry / sweet / fruity (wine)", es: "seco / dulce / afrutado" },
      { en: "full-bodied", es: "con cuerpo" },
      { en: "to go well with / to pair with", es: "ir bien con / maridar con" },
      { en: "home-made / locally sourced", es: "casero / de proximidad" },
      { en: "signature dish", es: "plato estrella" },
      { en: "it's worth + -ing", es: "merece la pena ..." },
      { en: "off the beaten track", es: "fuera de las rutas turísticas" },
      { en: "breathtaking view", es: "vista impresionante" },
      { en: "the usual", es: "lo de siempre" },
    ],
    missions: [
      {
        id: "b1-recommend-m1",
        title: "¿Qué me recomienda?",
        situation: "Unos clientes nuevos no saben qué elegir y te piden consejo sobre la carta, el vino y qué hacer al día siguiente.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "What do you recommend? It's our first time here.", es: "¿Qué nos recomienda? Es nuestra primera vez aquí." },
            { speaker: "Waiter", en: "Do you prefer fish or meat? And something light or something more filling?", es: "¿Prefieren pescado o carne? ¿Y algo ligero o algo más contundente?" },
            { speaker: "Guest", en: "Fish, and something light. It's too hot for a big meal.", es: "Pescado, y algo ligero. Hace demasiado calor para una comida grande." },
            { speaker: "Waiter", en: "Then I'd recommend the sea bass. It's our signature dish. It's lighter than the hake and it's locally caught this morning.", es: "Entonces les recomendaría la lubina. Es nuestro plato estrella. Es más ligera que la merluza y se ha pescado aquí esta mañana." },
            { speaker: "Guest", en: "Sounds lovely. And which wine goes well with it?", es: "Suena estupendo. ¿Y qué vino va bien con ella?" },
            { speaker: "Waiter", en: "A white, definitely. The local one is drier and cheaper than the French one, and in my opinion it's just as good.", es: "Un blanco, sin duda. El de aquí es más seco y más barato que el francés, y en mi opinión es igual de bueno." },
            { speaker: "Guest", en: "We'll go with the local one, then. Any tips for tomorrow?", es: "Entonces tomaremos el local. ¿Algún consejo para mañana?" },
            { speaker: "Waiter", en: "If you like walking, the coast path is the best thing to do here. The views are breathtaking.", es: "Si les gusta caminar, el sendero de la costa es lo mejor que se puede hacer aquí. Las vistas son impresionantes." },
            { speaker: "Guest", en: "Is it very crowded?", es: "¿Hay mucha gente?" },
            { speaker: "Waiter", en: "It's less crowded than the beach, especially early in the morning. It's worth going before ten, because it gets really hot.", es: "Hay menos gente que en la playa, sobre todo por la mañana temprano. Merece la pena ir antes de las diez, porque hace mucho calor." },
            { speaker: "Guest", en: "Great advice. Thank you!", es: "Muy buen consejo. ¡Gracias!" },
          ],
          questions: [
            { type: "choice", q: "¿Por qué recomienda la lubina?", options: ["Es la más barata", "Es más ligera y fresca, y es el plato estrella", "Es la única opción de pescado"], answer: 1 },
            { type: "choice", q: "¿Qué opina del vino local?", options: ["Es peor que el francés", "Es igual de bueno y más barato", "Es demasiado dulce"], answer: 1 },
            { type: "true-false", q: "El sendero tiene más gente que la playa.", answer: false },
            { type: "true-false", q: "Recomienda ir antes de las diez.", answer: true },
          ],
        },
        structure: {
          pattern: "Comparativos (-er than / more ... than / as ... as) · Superlativos (the -est / the most) · I'd recommend ... · It's worth + -ing",
          explanation:
            "Adjetivos cortos: cheaper, the cheapest. Largos: more popular, the most popular. Irregulares: good → better → the best; bad → worse → the worst. Igualdad: as good as. Antes de recomendar, pregunta por los gustos (Do you prefer...?) y adapta. 'It's worth + -ing' = merece la pena.",
          examples: [
            { en: "This is the best table in the restaurant.", es: "Esta es la mejor mesa del restaurante." },
            { en: "The terrace is quieter than the main room.", es: "La terraza es más tranquila que el salón." },
            { en: "The rosé isn't as sweet as people think.", es: "El rosado no es tan dulce como la gente cree." },
            { en: "It's worth booking in advance at weekends.", es: "Merece la pena reservar con antelación los fines de semana." },
          ],
          commonMistakes: [
            { wrong: "This wine is more good than that one.", right: "This wine is better than that one.", why: "Good es irregular: better, the best." },
            { wrong: "It's more cheap.", right: "It's cheaper.", why: "Adjetivos cortos: -er." },
            { wrong: "The most big hotel of the city.", right: "The biggest hotel in the city.", why: "Superlativo corto con -est, y con lugares se usa in." },
            { wrong: "It's worth to go early.", right: "It's worth going early.", why: "Worth va seguido de -ing." },
          ],
          build: ["Compara dos postres de tu carta.", "Recomienda el mejor sitio de tu ciudad para ver el atardecer.", "Pregunta por los gustos de un cliente antes de recomendar un vino."],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Escribe el comparativo o superlativo.",
            items: [
              { text: "The hake is ___ (heavy) than the sea bass.", answer: "heavier" },
              { text: "This is ___ (good) restaurant in town.", answer: "the best" },
              { text: "The French wine is ___ (expensive) than the local one.", answer: "more expensive" },
              { text: "The beach is ___ (crowded) place in August.", answer: "the most crowded" },
              { text: "The red isn't as ___ (strong) as you think.", answer: "strong" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena la frase.",
            items: [
              { words: ["worth", "It's", "the octopus", "trying"], answer: "It's worth trying the octopus" },
              { words: ["recommend", "I'd", "the white", "with the fish"], answer: "I'd recommend the white with the fish" },
            ],
          },
          {
            type: "transform",
            instruction: "Reescribe con as ... as / not as ... as.",
            items: [
              { prompt: "The local wine is good. The French wine is good too.", answer: "The local wine is as good as the French wine." },
              { prompt: "The terrace is quieter than the bar.", answer: "The bar isn't as quiet as the terrace." },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "It's the more popular dish of the menu.", answer: "It's the most popular dish on the menu." },
              { prompt: "This dessert is more sweet than the other.", answer: "This dessert is sweeter than the other one." },
            ],
          },
        ],
        practice: {
          scenario: "Un cliente habitual vuelve después de un año.",
          turns: [
            { other: "Hello again!", goal: "Salúdale de forma personal.", hint: "Nice to see you ...! The usual?", sample: "Nice to see you again! It's been a year! The usual?" },
            { other: "Maybe something different today. Red, white or rosé?", goal: "Pregunta por sus gustos y compara.", hint: "Do you prefer ...? The red is ... than ...", sample: "Do you prefer something fresh or full-bodied? The red is stronger than the rosé, but the white is the freshest for a hot day." },
            { other: "Fresh, I think. And what's new on the menu?", goal: "Recomienda un plato nuevo con un superlativo y descríbelo.", hint: "I'd recommend ... It's the ... It's ...", sample: "I'd recommend the new grilled octopus. It's the best dish the chef has made this year: tender inside and crispy outside." },
            { other: "Perfect. And is there anything new in town?", goal: "Recomienda un sitio con 'it's worth'.", hint: "It's worth + -ing ...", sample: "There's a new rooftop bar by the port. It's worth going at sunset, the views are amazing." },
          ],
          twist: "El cliente dice que está a dieta y no bebe alcohol. Adapta toda tu recomendación.",
        },
        writing: {
          task: "Escribe la descripción en inglés de 3 platos para la carta (20–30 palabras cada uno) y una recomendación de maridaje.",
          checklist: ["Ingredientes principales", "Técnica de cocinado", "Dos adjetivos sensoriales", "Recomendación de bebida", "Sin errores de comparativos"],
          model: "Grilled sea bass: locally caught sea bass, grilled with lemon and olive oil, served with seasonal vegetables. Light, fresh and full of flavour. Perfect with a glass of our crisp local white.",
        },
      },
    ],
  },
  {
    id: "b1-opinions",
    level: "B1",
    topic: "opinions",
    title: "Dar tu opinión",
    summary: "Opinar y argumentar sobre temas conocidos: dar razones y ejemplos, matizar, estar de acuerdo o no.",
    canDo: [
      "Puedo dar mi opinión y justificarla con razones y ejemplos.",
      "Puedo mostrar acuerdo y desacuerdo con educación y matizar.",
      "Puedo hablar de ventajas y desventajas y llegar a una conclusión.",
    ],
    phraseIds: [51],
    vocabulary: [
      { en: "In my opinion / As far as I'm concerned", es: "En mi opinión / Por lo que a mí respecta" },
      { en: "I see your point, but ...", es: "Entiendo lo que dices, pero ..." },
      { en: "I agree up to a point", es: "Estoy de acuerdo hasta cierto punto" },
      { en: "advantages / disadvantages", es: "ventajas / desventajas" },
      { en: "on the one hand / on the other hand", es: "por un lado / por otro lado" },
      { en: "however / although", es: "sin embargo / aunque" },
      { en: "for example / such as", es: "por ejemplo / como" },
      { en: "overall / to sum up", es: "en general / en resumen" },
      { en: "mass tourism", es: "turismo masivo" },
      { en: "rent / housing", es: "alquiler / vivienda" },
      { en: "seasonal job", es: "trabajo de temporada" },
      { en: "It depends", es: "Depende" },
    ],
    missions: [
      {
        id: "b1-opinions-m1",
        title: "El turismo en tu ciudad",
        situation: "Un huésped que escribe para un periódico te pregunta qué opinas del turismo en tu ciudad. Tienes que dar una opinión matizada.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Can I ask you something? What do you think about tourism here?", es: "¿Te puedo preguntar algo? ¿Qué opinas del turismo aquí?" },
            { speaker: "You", en: "Well, in my opinion, it's mostly positive, because it creates a lot of jobs. Mine, for example!", es: "Bueno, en mi opinión es sobre todo positivo, porque crea muchos empleos. ¡El mío, por ejemplo!" },
            { speaker: "Guest", en: "But don't you think there are too many tourists in summer?", es: "¿Pero no crees que hay demasiados turistas en verano?" },
            { speaker: "You", en: "I agree up to a point. On the other hand, rents have become very expensive.", es: "Estoy de acuerdo hasta cierto punto. Por otro lado, los alquileres se han puesto muy caros." },
            { speaker: "Guest", en: "Is that because of holiday flats?", es: "¿Es por los pisos turísticos?" },
            { speaker: "You", en: "Partly, yes. A lot of my colleagues can't find a flat near the hotel, so they travel an hour every day.", es: "En parte, sí. Muchos de mis compañeros no encuentran piso cerca del hotel, así que viajan una hora cada día." },
            { speaker: "Guest", en: "So what's the solution?", es: "¿Y cuál es la solución?" },
            { speaker: "You", en: "I think we need more tourism in winter and fewer holiday flats. That way the jobs last all year.", es: "Creo que necesitamos más turismo en invierno y menos pisos turísticos. Así los trabajos duran todo el año." },
            { speaker: "Guest", en: "Some people say tourists should pay a tax. Do you agree?", es: "Hay quien dice que los turistas deberían pagar una tasa. ¿Estás de acuerdo?" },
            { speaker: "You", en: "Yes, as long as the money is used for the city, for example to clean the beaches.", es: "Sí, siempre que el dinero se use para la ciudad, por ejemplo para limpiar las playas." },
          ],
          questions: [
            { type: "choice", q: "¿Qué ventaja del turismo menciona?", options: ["Crea empleo", "Baja los precios", "Mejora el clima"], answer: 0 },
            { type: "choice", q: "¿Qué problema tienen sus compañeros?", options: ["No tienen trabajo", "No encuentran piso cerca y viajan una hora", "Trabajan demasiadas horas"], answer: 1 },
            { type: "choice", q: "¿Con qué condición acepta la tasa turística?", options: ["Si es barata", "Si el dinero se usa para la ciudad", "Si solo se cobra en verano"], answer: 1 },
            { type: "true-false", q: "Está totalmente en contra del turismo.", answer: false },
          ],
        },
        structure: {
          pattern: "Opinión + razón + ejemplo · I agree / I don't agree / I agree up to a point · On the one hand ... on the other hand ... · as long as",
          explanation:
            "Una opinión de nivel B1 tiene tres partes: postura + razón (because...) + ejemplo (for example...). Para no sonar brusco al estar en desacuerdo: 'I see your point, but...', 'I'm not sure about that'. 'As long as' = siempre que (condición). Recuerda: en inglés es 'I agree', no 'I am agree'.",
          examples: [
            { en: "I think working in summer is hard, but it's worth it because you learn a lot.", es: "Creo que trabajar en verano es duro, pero merece la pena porque aprendes mucho." },
            { en: "I see your point, but I don't completely agree.", es: "Entiendo lo que dices, pero no estoy del todo de acuerdo." },
            { en: "For me it's the same, both options are good.", es: "Para mí da igual, las dos opciones están bien." },
            { en: "I'd accept a tax, as long as it's fair.", es: "Aceptaría una tasa, siempre que sea justa." },
          ],
          commonMistakes: [
            { wrong: "I am agree with you.", right: "I agree with you.", why: "Agree es un verbo; no lleva 'am'." },
            { wrong: "In my opinion, I think that...", right: "In my opinion, ... / I think that ...", why: "Usa una sola fórmula; las dos juntas son redundantes." },
            { wrong: "The tourism is good for the economy.", right: "Tourism is good for the economy.", why: "Los nombres generales no llevan 'the' en inglés." },
            { wrong: "Depends.", right: "It depends.", why: "El sujeto 'it' es obligatorio." },
          ],
          build: ["Da tu opinión sobre las propinas con una razón y un ejemplo.", "Muestra desacuerdo educado con 'Learning English is easy'.", "Pon una condición con 'as long as'."],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con however / because / for example / as long as / although.",
            items: [
              { text: "Tourism is important ___ it creates jobs.", answer: "because" },
              { text: "Rents are expensive. ___, the city has more money.", answer: "However" },
              { text: "Some jobs, ___ waiters, are only seasonal.", answer: "for example" },
              { text: "I'd work at night ___ the pay is good.", answer: "as long as" },
              { text: "___ it's hard work, I enjoy it.", answer: "Although" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena el argumento.",
            items: [
              { words: ["For example, my colleagues travel an hour to work.", "I think holiday flats are a problem.", "So we need better rules.", "This is because rents have gone up a lot."], answer: "I think holiday flats are a problem. This is because rents have gone up a lot. For example, my colleagues travel an hour to work. So we need better rules." },
            ],
          },
          {
            type: "transform",
            instruction: "Convierte el desacuerdo directo en uno educado.",
            items: [
              { prompt: "No, you're wrong.", answer: "I see your point, but I don't really agree." },
              { prompt: "That's stupid.", answer: "I'm not sure about that. I think ..." },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "I am agree that the tourism is positive.", answer: "I agree that tourism is positive." },
              { prompt: "Depends of the season.", answer: "It depends on the season." },
            ],
          },
        ],
        practice: {
          scenario: "Debate en el descanso con un compañero: ¿mejor trabajar en un hotel grande o en un restaurante pequeño?",
          turns: [
            { other: "I think big hotels are better. What do you think?", goal: "Da tu opinión con una razón.", hint: "In my opinion ... because ...", sample: "In my opinion, small restaurants are better because you get to know the customers." },
            { other: "But big hotels pay more.", goal: "Reconoce su punto y añade un contraargumento.", hint: "I see your point, but ...", sample: "I see your point, but the work is more stressful and sometimes you feel like just a number." },
            { other: "So you'd never work in a big hotel?", goal: "Matiza con ventajas y desventajas.", hint: "On the one hand ... on the other hand ...", sample: "On the one hand, I'd learn a lot. On the other hand, I prefer a calmer place. Maybe for one season!" },
            { other: "Fair enough. What about the tips?", goal: "Opina con una condición.", hint: "... as long as ...", sample: "Tips are usually better in big hotels, as long as you work in the restaurant and not in the kitchen." },
          ],
          twist: "Tu compañero cambia de tema sin avisar: ¿es mejor vivir en la ciudad o en un pueblo? Opina sin preparación, con razón y ejemplo.",
        },
        writing: {
          task: "Escribe un texto de opinión (100–120 palabras): ¿Es buena idea trabajar en hostelería para aprender inglés?",
          checklist: ["Opinión clara al principio", "Dos razones con ejemplos", "Una desventaja (however / although)", "Conclusión (overall / to sum up)", "Sin errores de 'I am agree' o 'the + nombre general'"],
          model:
            "In my opinion, working in hospitality is one of the best ways to learn English. First, you speak with people from many countries every day, so you get used to different accents. Second, you learn useful phrases very quickly because you repeat them all the time, for example when you take orders. However, it can also be frustrating, because you are busy and you don't have time to think or ask questions. Although the work is hard, I think it's worth it. Overall, the best plan is to combine real practice at work with a good course at home.",
        },
      },
    ],
  },
  {
    id: "b1-work-story",
    level: "B1",
    topic: "work",
    title: "Hablar de tu trabajo y tu aprendizaje",
    summary: "Describir tu experiencia, responsabilidades y logros, y superar una entrevista de trabajo en inglés.",
    canDo: [
      "Puedo describir mi experiencia laboral, mis responsabilidades y un logro concreto.",
      "Puedo explicar mis objetivos y por qué estoy aprendiendo inglés.",
      "Puedo responder preguntas típicas de una entrevista de trabajo.",
    ],
    phraseIds: [47, 48, 49],
    vocabulary: [
      { en: "to be responsible for", es: "encargarse de / ser responsable de" },
      { en: "to be in charge of", es: "estar a cargo de" },
      { en: "to manage / to train staff", es: "gestionar / formar al personal" },
      { en: "strength / weakness", es: "punto fuerte / punto débil" },
      { en: "to work under pressure", es: "trabajar bajo presión" },
      { en: "team player", es: "persona que trabaja bien en equipo" },
      { en: "high standards", es: "nivel de exigencia alto" },
      { en: "to apply for a job", es: "solicitar un puesto" },
      { en: "CV / cover letter", es: "currículum / carta de presentación" },
      { en: "to get promoted", es: "ascender" },
      { en: "Chef de Rang / supervisor", es: "jefe de rango / supervisor" },
      { en: "That's a good question", es: "Buena pregunta (para ganar tiempo)" },
    ],
    missions: [
      {
        id: "b1-work-story-m1",
        title: "Entrevista en un hotel de cinco estrellas",
        situation: "Tienes una entrevista en inglés para un puesto de jefe de rango en un hotel de cinco estrellas. La encargada de RR. HH. es británica.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Manager", en: "Thanks for coming. Tell me a bit about your experience.", es: "Gracias por venir. Háblame un poco de tu experiencia." },
            { speaker: "You", en: "I've worked as a waiter for five years, mainly in four-star hotels. At the moment I'm responsible for the terrace and the pool bar.", es: "He trabajado como camarero cinco años, sobre todo en hoteles de cuatro estrellas. Ahora mismo me encargo de la terraza y del bar de la piscina." },
            { speaker: "Manager", en: "How many tables do you look after?", es: "¿Cuántas mesas llevas?" },
            { speaker: "You", en: "Around fifteen at lunch. Last summer I also trained two new waiters.", es: "Unas quince en la comida. El verano pasado también formé a dos camareros nuevos." },
            { speaker: "Manager", en: "And how is your English?", es: "¿Y qué tal tu inglés?" },
            { speaker: "You", en: "It's improving fast. A year ago I could only say basic things, but now I can deal with most situations, including complaints.", es: "Está mejorando rápido. Hace un año solo podía decir cosas básicas, pero ahora puedo manejar la mayoría de situaciones, incluidas las quejas." },
            { speaker: "Manager", en: "Can you tell me about a difficult situation and how you handled it?", es: "¿Puedes contarme una situación difícil y cómo la gestionaste?" },
            { speaker: "You", en: "Once, a guest received the wrong dish and was very angry. I apologised, offered two quick options and took the dish off the bill. He left a five-star review.", es: "Una vez, un cliente recibió el plato equivocado y estaba muy enfadado. Me disculpé, le ofrecí dos opciones rápidas y le quité el plato de la cuenta. Dejó una reseña de cinco estrellas." },
            { speaker: "Manager", en: "Impressive. Why do you want to work here?", es: "Impresionante. ¿Por qué quieres trabajar aquí?" },
            { speaker: "You", en: "I'd like to grow professionally, and I know your team has very high standards. I want to learn from the best.", es: "Me gustaría crecer profesionalmente, y sé que vuestro equipo tiene un nivel muy alto. Quiero aprender de los mejores." },
          ],
          questions: [
            { type: "choice", q: "¿De qué se encarga ahora?", options: ["De la cocina", "De la terraza y el bar de la piscina", "De la recepción"], answer: 1 },
            { type: "choice", q: "¿Qué logro menciona?", options: ["Formó a dos camareros y resolvió una queja con éxito", "Ganó un premio", "Abrió un restaurante"], answer: 0 },
            { type: "true-false", q: "Hace un año ya podía manejar quejas en inglés.", answer: false },
            { type: "true-false", q: "Quiere el puesto para aprender de un equipo exigente.", answer: true },
          ],
        },
        structure: {
          pattern: "I've worked as ... for/since ... · I'm responsible for + -ing/nombre · could / can (habilidad pasada y presente) · I'd like to ...",
          explanation:
            "Para una entrevista combina tiempos: present perfect para tu experiencia hasta hoy (I've worked as...), pasado simple para logros concretos (Last summer I trained...), could para habilidades del pasado (A year ago I could only...) y I'd like to para objetivos. Responsible for va con nombre o -ing. Estructura tus ejemplos así: situación → acción → resultado.",
          examples: [
            { en: "I've worked here since 2021.", es: "Trabajo aquí desde 2021." },
            { en: "I'm responsible for training new staff.", es: "Me encargo de formar al personal nuevo." },
            { en: "Two years ago I couldn't understand British guests. Now I can.", es: "Hace dos años no entendía a los clientes británicos. Ahora sí." },
            { en: "My English is basic, but I'm learning step by step.", es: "Mi inglés es básico, pero aprendo paso a paso." },
          ],
          commonMistakes: [
            { wrong: "I'm responsible of the terrace.", right: "I'm responsible for the terrace.", why: "Responsible va con for." },
            { wrong: "I work as waiter since five years.", right: "I've worked as a waiter for five years.", why: "Present perfect + for, y la profesión con 'a'." },
            { wrong: "I want this job because the money.", right: "I'd like this job because of the opportunity to grow.", why: "Because + frase / because of + nombre; y mejor hablar de crecimiento que de dinero." },
            { wrong: "I have experience of five years.", right: "I have five years' experience.", why: "Orden natural en inglés." },
          ],
          build: ["Describe tu puesto actual en dos frases.", "Di tu mayor punto fuerte y da un ejemplo (situación → acción → resultado).", "Compara tu inglés de hace un año con el de ahora usando could / can."],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con la forma correcta.",
            items: [
              { text: "I'm responsible ___ the pool bar.", answer: "for" },
              { text: "I ___ (work) here since 2021.", answer: "have worked" },
              { text: "Last summer I ___ (train) two new waiters.", answer: "trained" },
              { text: "A year ago I ___ only say basic things.", answer: "could" },
              { text: "I ___ like to grow professionally.", answer: "would ('d)" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena tu respuesta según situación → acción → resultado.",
            items: [
              { words: ["He left a five-star review.", "A guest got the wrong dish and was angry.", "I apologised and offered two quick options."], answer: "A guest got the wrong dish and was angry. I apologised and offered two quick options. He left a five-star review." },
            ],
          },
          {
            type: "transform",
            instruction: "Convierte la frase en una respuesta de entrevista más profesional.",
            items: [
              { prompt: "I want money.", answer: "I'd like to grow professionally and take on more responsibility." },
              { prompt: "My English is bad.", answer: "My English isn't perfect yet, but I'm improving fast and I study every day." },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "I am working here since three years.", answer: "I've been working / I've worked here for three years." },
              { prompt: "I'm in charge to train new staff.", answer: "I'm in charge of training new staff." },
            ],
          },
        ],
        practice: {
          scenario: "Segunda parte de la entrevista.",
          turns: [
            { other: "What's your biggest strength?", goal: "Di un punto fuerte con ejemplo concreto.", hint: "I'm very ... For example, ...", sample: "I'm very calm under pressure. For example, last August I managed a full terrace alone when a colleague was ill." },
            { other: "And a weakness?", goal: "Di una debilidad real y cómo la mejoras.", hint: "My ... isn't ... yet, but I ...", sample: "My English isn't perfect yet, but I study every day and I've improved a lot this year." },
            { other: "Where do you see yourself in five years?", goal: "Habla de tus objetivos.", hint: "I'd like to ... I'm going to ...", sample: "I'd like to be a restaurant supervisor. I'm going to keep improving my English and take a wine course." },
            { other: "Do you have any questions for us?", goal: "Haz una pregunta inteligente.", hint: "Yes, ... What ...? / How ...?", sample: "Yes. What training do you offer to new staff in the first months?" },
          ],
          twist: "La entrevistadora habla rápido y te hace una pregunta que no entiendes bien. Pide que la repita o la reformule y gana tiempo con 'That's a good question...'.",
        },
        writing: {
          task: "Escribe una carta de presentación (100–120 palabras) para el puesto de jefe de rango.",
          checklist: ["Puesto al que aplicas", "Experiencia (present perfect)", "Un logro concreto (pasado simple)", "Motivación", "Cierre formal (I look forward to hearing from you)"],
          model:
            "Dear Hiring Manager, I am writing to apply for the position of Chef de Rang advertised on your website. I have worked as a waiter for five years, mainly in four-star hotels, where I have been responsible for the terrace and the pool bar. Last summer I trained two new members of staff, and I regularly deal with international guests and their requests. I am improving my English every day and I can now handle most situations, including complaints. I would like to join your team because of its high standards and the opportunity to grow. I look forward to hearing from you. Kind regards, Horacio Martínez.",
        },
      },
    ],
  },
  {
    id: "b1-problem-solving",
    level: "B1",
    topic: "hotel",
    title: "Explicar un problema y proponer soluciones",
    summary: "Gestionar incidencias de hotel: entender el problema, proponer opciones, prever consecuencias y hacer seguimiento.",
    canDo: [
      "Puedo entender un problema explicado con detalle.",
      "Puedo proponer varias soluciones con if, could, might y unless.",
      "Puedo hacer seguimiento y confirmar que el problema está resuelto.",
    ],
    phraseIds: [],
    vocabulary: [
      { en: "to bother / to disturb", es: "molestar" },
      { en: "noise / noisy", es: "ruido / ruidoso" },
      { en: "broken / out of order", es: "roto / fuera de servicio" },
      { en: "air conditioning", es: "aire acondicionado" },
      { en: "maintenance", es: "mantenimiento" },
      { en: "to move someone to another room", es: "cambiar a alguien de habitación" },
      { en: "to upgrade", es: "mejorar (de categoría)" },
      { en: "wake-up call", es: "llamada despertador" },
      { en: "late check-out", es: "salida tardía" },
      { en: "to follow up", es: "hacer seguimiento" },
      { en: "in the meantime", es: "mientras tanto" },
      { en: "unless", es: "a menos que" },
    ],
    missions: [
      {
        id: "b1-problem-solving-m1",
        title: "Una habitación con ruido",
        situation: "Un huésped baja a recepción a las 23:30 porque hay una fiesta en la habitación de al lado. Tiene un vuelo a las 7:00.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "I'm sorry to bother you, but I can't sleep. The people next door are having a party.", es: "Siento molestar, pero no puedo dormir. Los de al lado están de fiesta." },
            { speaker: "Staff", en: "I'm very sorry to hear that. Which room are you in?", es: "Lamento mucho oír eso. ¿En qué habitación está?" },
            { speaker: "Guest", en: "Room 312. And I've got an early flight tomorrow, at seven.", es: "La 312. Y mañana tengo un vuelo temprano, a las siete." },
            { speaker: "Staff", en: "I'll call them right now and ask them to keep the noise down.", es: "Les llamo ahora mismo y les pido que bajen el ruido." },
            { speaker: "Guest", en: "I already knocked on their door. They didn't answer.", es: "Ya llamé a su puerta. No contestaron." },
            { speaker: "Staff", en: "I see. If the noise doesn't stop in the next few minutes, security will go up. But we could also move you to a quieter room right now.", es: "Entiendo. Si el ruido no para en unos minutos, subirá seguridad. Pero también podríamos cambiarle ahora mismo a una habitación más tranquila." },
            { speaker: "Guest", en: "That might be better, actually. I don't want to wait.", es: "Quizás eso sea mejor, la verdad. No quiero esperar." },
            { speaker: "Staff", en: "Of course. Room 508 is free. It faces the garden, so it's much quieter.", es: "Por supuesto. La 508 está libre. Da al jardín, así que es mucho más tranquila." },
            { speaker: "Guest", en: "What about my things?", es: "¿Y mis cosas?" },
            { speaker: "Staff", en: "A porter can bring your luggage in ten minutes, unless you prefer to do it yourself.", es: "Un mozo puede subirle el equipaje en diez minutos, a menos que prefiera hacerlo usted." },
            { speaker: "Guest", en: "The porter, please. Thank you.", es: "El mozo, por favor. Gracias." },
            { speaker: "Staff", en: "And shall I arrange a wake-up call and a breakfast box, since the restaurant opens after you leave?", es: "¿Y le programo una llamada despertador y un desayuno para llevar, ya que el restaurante abre después de que usted se vaya?" },
          ],
          questions: [
            { type: "choice", q: "¿Por qué le preocupa dormir?", options: ["Tiene un vuelo temprano", "Está enfermo", "Tiene una reunión"], answer: 0 },
            { type: "choice", q: "¿Por qué es más tranquila la 508?", options: ["Está en la última planta", "Da al jardín", "Está insonorizada"], answer: 1 },
            { type: "true-false", q: "El huésped ya había llamado a la puerta de los vecinos.", answer: true },
            { type: "true-false", q: "El huésped prefiere llevar sus maletas él mismo.", answer: false },
            { type: "choice", q: "¿Qué ofrece al final el recepcionista?", options: ["Un descuento", "Llamada despertador y desayuno para llevar", "Un taxi gratis"], answer: 1 },
          ],
        },
        structure: {
          pattern: "First conditional: If + presente, will ... · We could ... · It might ... · unless = if not",
          explanation:
            "Primer condicional para consecuencias reales: If the noise doesn't stop, security will go up (nunca 'will' después de if). Could para ofrecer opciones; might para posibilidades (quizás). Unless = a menos que (unless you prefer = if you don't prefer). Una buena gestión de incidencias: empatía → datos → acción inmediata → alternativas → seguimiento.",
          examples: [
            { en: "If you prefer, we could give you a late check-out.", es: "Si lo prefiere, podríamos darle salida tardía." },
            { en: "It might take a few minutes.", es: "Puede que tarde unos minutos." },
            { en: "If the air conditioning still doesn't work, I'll send maintenance.", es: "Si el aire sigue sin funcionar, enviaré a mantenimiento." },
            { en: "We'll keep the room for you unless you tell us otherwise.", es: "Le guardaremos la habitación a menos que nos diga lo contrario." },
          ],
          commonMistakes: [
            { wrong: "If the noise will continue, I call security.", right: "If the noise continues, I'll call security.", why: "Después de if, presente; en la otra parte, will." },
            { wrong: "Maybe it can take ten minutes.", right: "It might take ten minutes.", why: "Para posibilidad, might es más natural." },
            { wrong: "Unless you don't want, we change the room.", right: "Unless you'd rather stay, we'll change your room.", why: "Unless ya es negativo; no añadas 'don't'." },
            { wrong: "I'm sorry for the inconvenients.", right: "I'm sorry for the inconvenience.", why: "Inconvenience es incontable: sin -s." },
          ],
          build: ["Propón dos soluciones a un huésped cuya ducha no tiene agua caliente.", "Explica qué pasará si no llega el taxi a tiempo.", "Usa unless en una oferta."],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con la forma correcta.",
            items: [
              { text: "If it ___ (not / work) in ten minutes, we'll move you.", answer: "doesn't work" },
              { text: "If you need anything, we ___ (help) you.", answer: "will help" },
              { text: "It ___ take about half an hour. (posibilidad)", options: ["might", "must", "will"], answer: "might" },
              { text: "We'll call a taxi ___ you prefer to walk.", options: ["if", "unless", "when"], answer: "unless" },
              { text: "We ___ offer you a late check-out. (opción)", options: ["could", "should", "must"], answer: "could" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena los pasos de la gestión de la incidencia.",
            items: [
              { words: ["I'll call you in twenty minutes to check.", "I'm so sorry to hear that.", "I'll send maintenance right now.", "Which room are you in?", "If they can't fix it, we could move you."], answer: "I'm so sorry to hear that. Which room are you in? I'll send maintenance right now. If they can't fix it, we could move you. I'll call you in twenty minutes to check." },
            ],
          },
          {
            type: "transform",
            instruction: "Reescribe con unless.",
            items: [
              { prompt: "If you don't need it, we'll take the cot away.", answer: "Unless you need it, we'll take the cot away." },
              { prompt: "The bus leaves at nine if it isn't late.", answer: "The bus leaves at nine unless it's late." },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "If the guest will call, tell him I'm coming.", answer: "If the guest calls, tell him I'm coming." },
              { prompt: "Sorry for the inconvenients.", answer: "Sorry for the inconvenience." },
            ],
          },
        ],
        practice: {
          scenario: "Un huésped se queja de que el aire acondicionado no funciona en pleno agosto.",
          turns: [
            { other: "The air conditioning in my room is broken. It's so hot!", goal: "Muestra empatía y pide los datos.", hint: "I'm sorry to hear that. Which ...?", sample: "I'm so sorry to hear that. Which room are you in?" },
            { other: "Room 207. I've already tried the remote.", goal: "Explica qué vas a hacer y qué pasará si no funciona.", hint: "I'll send ... If they ..., we could ...", sample: "I'll send someone from maintenance now. If they can't fix it, we could move you to another room." },
            { other: "How long will it take?", goal: "Da un tiempo aproximado con might y ofrece algo mientras tanto.", hint: "It might take ... In the meantime ...", sample: "It might take about fifteen minutes. In the meantime, can I bring you a cold drink by the pool?" },
            { other: "OK, thanks.", goal: "Promete seguimiento.", hint: "I'll call you ... to check ...", sample: "You're welcome. I'll call you in twenty minutes to check that everything is OK." },
          ],
          twist: "No hay ninguna habitación libre y mantenimiento no puede arreglarlo hasta mañana. Propón otra solución (ventilador, descuento, acceso al spa, otra noche gratis) y negocia con el huésped.",
        },
        writing: {
          task: "Escribe el email de seguimiento (80–100 palabras) al huésped al día siguiente.",
          checklist: ["Referencia al problema", "Disculpa", "Qué se hizo", "Qué se hará para evitarlo", "Ofrecimiento final con could / if", "Registro formal"],
          model:
            "Dear Ms Brown, I'm writing to apologise again for the noise you experienced last night. We spoke to the guests in room 314 and reminded them of our quiet hours, which start at 11 p.m. We hope you managed to rest in your new room before your flight. If you visit us again, we would be happy to offer you a room facing the garden at no extra cost. If there is anything else we can do, please don't hesitate to contact us. We hope you have a pleasant journey. Kind regards, Horacio Martínez, Reception team.",
        },
      },
    ],
  },
];

export default b1Units;
