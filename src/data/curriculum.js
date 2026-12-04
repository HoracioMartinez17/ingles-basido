// MODEL: Temario por niveles (A1 → A2 → B1) con capacidades "Puedo…" y misiones.
//
// Estructura:
//   levels  → A1, A2, B1 (referencia: MCER / Cambridge B1 Preliminary)
//   topics  → temas de hostelería y de vida cotidiana
//   units   → cada unidad pertenece a un nivel y un tema, tiene capacidades
//             "Puedo…" (canDo), frases relacionadas (phraseIds → phrases.js)
//             y una o más misiones.
//
// Cada misión sigue el formato de "Tu sesión de hoy":
//   listen    → diálogo + preguntas de comprensión (answer = índice correcto)
//   structure → una estructura gramatical, ejemplos y huecos para crear frases propias
//   practice  → conversación guiada. Cada turno tiene goal (qué debes conseguir),
//               hint (ayuda parcial) y sample (respuesta modelo). La UI puede ir
//               retirando ayudas: ronda 1 con hint, ronda 2 solo goal, ronda 3 sin nada.
//               twist = el cliente/interlocutor cambia un detalle y hay que adaptarse.
//   writing   → mensaje breve con checklist para corregir y un modelo.
//
// skills indica qué destrezas entrena la misión (para controles por destreza).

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
];

export const skills = ["listening", "reading", "speaking", "writing"];

export const units = [
  // ───────────────────────────── A1 ─────────────────────────────
  {
    id: "a1-welcome",
    level: "A1",
    topic: "restaurant",
    title: "Saludar y recibir al cliente",
    canDo: [
      "Puedo saludar según la hora del día.",
      "Puedo dar la bienvenida y acompañar a un cliente a su mesa.",
      "Puedo dar las gracias y entregar algo con educación.",
    ],
    phraseIds: [1, 2, 3, 4, 19, 20, 21],
    missions: [
      {
        id: "a1-welcome-m1",
        title: "Tu primer cliente del día",
        situation:
          "Son las 8 de la mañana. Llega una pareja al restaurante del hotel. Salúdalos y llévalos a una mesa.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Waiter", en: "Good morning! Welcome.", es: "¡Buenos días! Bienvenidos." },
            { speaker: "Guest", en: "Good morning. A table for two, please.", es: "Buenos días. Una mesa para dos, por favor." },
            { speaker: "Waiter", en: "Of course. Follow me, please.", es: "Claro. Síganme, por favor." },
            { speaker: "Waiter", en: "Here you are. This is your table.", es: "Aquí tienen. Esta es su mesa." },
            { speaker: "Guest", en: "Thank you very much.", es: "Muchas gracias." },
            { speaker: "Waiter", en: "You're welcome.", es: "De nada." },
          ],
          questions: [
            { q: "¿Cuántas personas son?", options: ["Una", "Dos", "Cuatro"], answer: 1 },
            { q: "¿Qué hora del día es?", options: ["Mañana", "Tarde", "Noche"], answer: 0 },
          ],
        },
        structure: {
          pattern: "Good + morning / afternoon / evening",
          explanation:
            "Morning hasta las 12, afternoon hasta las 18 aprox., evening a partir de ahí. 'Good night' solo se usa para despedirse.",
          examples: [
            { en: "Good afternoon! Welcome.", es: "¡Buenas tardes! Bienvenidos." },
            { en: "Good evening. Follow me, please.", es: "Buenas noches. Síganme, por favor." },
            { en: "Good night! See you tomorrow.", es: "¡Buenas noches! Hasta mañana. (despedida)" },
          ],
          build: [
            "Saluda a un cliente que llega a las 15:00.",
            "Despide a un huésped que se va a dormir.",
          ],
        },
        practice: {
          scenario: "Un cliente llega solo a las 20:00.",
          turns: [
            { other: "Hi! Do you have a table?", goal: "Saluda según la hora y pregunta para cuántos.", hint: "Good ... ! Table for ...?", sample: "Good evening! Table for one?" },
            { other: "Yes, just me.", goal: "Pídele que te siga.", hint: "Follow ...", sample: "Perfect. Follow me, please." },
            { other: "Thanks!", goal: "Entrega la carta y responde con educación.", hint: "Here ... / You're ...", sample: "Here you are. You're welcome!" },
          ],
          twist: "Ahora llegan cuatro personas por la mañana. Adapta el saludo y el número.",
        },
        writing: {
          task: "Escribe 3 frases para recibir a una familia de cuatro personas por la tarde.",
          checklist: ["Saludo correcto para la tarde", "Bienvenida", "Número de personas", "Please / thank you"],
          model: "Good afternoon! Welcome. Table for four? Follow me, please.",
        },
      },
    ],
  },
  {
    id: "a1-about-me",
    level: "A1",
    topic: "about-me",
    title: "Presentarte",
    canDo: [
      "Puedo decir mi nombre, de dónde soy y dónde vivo.",
      "Puedo decir en qué trabajo.",
      "Puedo hacer preguntas sencillas a otra persona sobre ella misma.",
    ],
    phraseIds: [],
    missions: [
      {
        id: "a1-about-me-m1",
        title: "Un compañero nuevo",
        situation:
          "Hoy empieza un compañero de Irlanda en tu turno. Preséntate y haz preguntas para conocerlo.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Liam", en: "Hi! I'm Liam. I'm the new waiter.", es: "¡Hola! Soy Liam. Soy el camarero nuevo." },
            { speaker: "You", en: "Hi Liam, nice to meet you. I'm Horacio.", es: "Hola Liam, encantado. Soy Horacio." },
            { speaker: "Liam", en: "Nice to meet you too. Where are you from?", es: "Igualmente. ¿De dónde eres?" },
            { speaker: "You", en: "I'm from Argentina, but I live here now.", es: "Soy de Argentina, pero ahora vivo aquí." },
            { speaker: "Liam", en: "Cool! I'm from Dublin. How long have you worked here?", es: "¡Genial! Yo soy de Dublín. ¿Cuánto llevas trabajando aquí?" },
            { speaker: "You", en: "Two years. Welcome to the team!", es: "Dos años. ¡Bienvenido al equipo!" },
          ],
          questions: [
            { q: "¿De dónde es Liam?", options: ["Londres", "Dublín", "Nueva York"], answer: 1 },
            { q: "¿Qué trabajo tiene Liam?", options: ["Cocinero", "Recepcionista", "Camarero"], answer: 2 },
          ],
        },
        structure: {
          pattern: "I'm + nombre / nacionalidad / profesión · I live in + lugar · I work in/at + lugar",
          explanation:
            "Con el verbo to be dices quién eres (I'm a waiter). Con live y work hablas de dónde vives y trabajas. Las profesiones llevan 'a': I'm a waiter.",
          examples: [
            { en: "I'm a waiter. I work in a hotel.", es: "Soy camarero. Trabajo en un hotel." },
            { en: "I live in Barcelona.", es: "Vivo en Barcelona." },
            { en: "Where do you live? / What do you do?", es: "¿Dónde vives? / ¿A qué te dedicas?" },
          ],
          build: [
            "Escribe tres frases sobre ti con I'm, I live y I work.",
            "Haz dos preguntas a un compañero nuevo.",
          ],
        },
        practice: {
          scenario: "Un huésped simpático te pregunta por ti mientras le sirves el café.",
          turns: [
            { other: "Your English is good! Where are you from?", goal: "Di de dónde eres y dónde vives.", hint: "I'm from ..., but I live ...", sample: "Thank you! I'm from Argentina, but I live here in Spain." },
            { other: "Oh nice. Do you like working here?", goal: "Responde y di qué haces.", hint: "Yes, I ... I'm a ...", sample: "Yes, I do. I'm a waiter and I like the people." },
            { other: "And what's your name?", goal: "Di tu nombre y devuelve la pregunta.", hint: "My name is ... And you?", sample: "My name is Horacio. And you?" },
          ],
          twist: "El huésped te pregunta cuánto tiempo llevas en el país. Responde con un número de años.",
        },
        writing: {
          task: "Escribe un mensaje de 30–40 palabras presentándote al grupo de WhatsApp de tu nuevo curso de inglés.",
          checklist: ["Nombre", "Origen y ciudad", "Trabajo", "Por qué estudias inglés", "Saludo y despedida"],
          model:
            "Hi everyone! I'm Horacio. I'm from Argentina and I live in Spain. I'm a waiter in a hotel. I'm learning English because I want to talk with the guests. See you soon!",
        },
      },
    ],
  },
  {
    id: "a1-drinks",
    level: "A1",
    topic: "restaurant",
    title: "Tomar nota de las bebidas",
    canDo: [
      "Puedo preguntar qué quieren beber y ofrecer opciones.",
      "Puedo entender un pedido sencillo de bebidas.",
      "Puedo pedir un momento y decir que lo traigo enseguida.",
    ],
    phraseIds: [5, 6, 7, 8, 9, 16, 17, 37],
    missions: [
      {
        id: "a1-drinks-m1",
        title: "La mesa 4 pide bebidas",
        situation: "Tres amigos se sientan en la terraza. Toma nota de las bebidas sin olvidar ningún detalle.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Waiter", en: "What would you like to drink?", es: "¿Qué les gustaría beber?" },
            { speaker: "Guest 1", en: "A beer, please.", es: "Una cerveza, por favor." },
            { speaker: "Guest 2", en: "Water for me.", es: "Agua para mí." },
            { speaker: "Waiter", en: "Still or sparkling water?", es: "¿Agua sin gas o con gas?" },
            { speaker: "Guest 2", en: "Sparkling, please.", es: "Con gas, por favor." },
            { speaker: "Guest 3", en: "A glass of white wine.", es: "Una copa de vino blanco." },
            { speaker: "Waiter", en: "Perfect. One moment, please. I'll bring it right away.", es: "Perfecto. Un momento, por favor. Se lo traigo enseguida." },
          ],
          questions: [
            { q: "¿Qué agua quiere el segundo cliente?", options: ["Sin gas", "Con gas", "Del grifo"], answer: 1 },
            { q: "¿Qué vino pide el tercer cliente?", options: ["Tinto", "Rosado", "Blanco"], answer: 2 },
          ],
        },
        structure: {
          pattern: "A / A glass of / A bottle of + bebida · X or Y?",
          explanation:
            "Para ofrecer opciones basta con 'X or Y?' con entonación que sube en la primera opción y baja en la última. 'A glass of' = una copa/vaso; 'a bottle of' = una botella.",
          examples: [
            { en: "Coffee or tea?", es: "¿Café o té?" },
            { en: "A glass or a bottle?", es: "¿Copa o botella?" },
            { en: "With ice and lemon?", es: "¿Con hielo y limón?" },
          ],
          build: ["Ofrece dos tipos de cerveza.", "Pregunta si quieren el refresco con hielo."],
        },
        practice: {
          scenario: "Una pareja se sienta en la barra.",
          turns: [
            { other: "Hello!", goal: "Saluda y pregunta qué quieren beber.", hint: "Hello! What would you ...?", sample: "Hello! What would you like to drink?" },
            { other: "Two cokes, please.", goal: "Pregunta si con hielo y limón.", hint: "With ...?", sample: "With ice and lemon?" },
            { other: "Just ice, thanks.", goal: "Confirma y di que lo traes ya.", hint: "Two cokes with ice. I'll ...", sample: "Two cokes with ice. I'll bring them right away." },
          ],
          twist: "Uno de ellos cambia de idea y quiere un café. Ofrece café solo o con leche (black or with milk).",
        },
        writing: {
          task: "Apunta el pedido de la mesa 4 en inglés como lo pasarías a la barra.",
          checklist: ["Número de mesa", "Cantidad de cada bebida", "Detalles (con gas, hielo...)"],
          model: "Table 4: 1 beer, 1 sparkling water, 1 glass of white wine.",
        },
      },
    ],
  },
  {
    id: "a1-routine",
    level: "A1",
    topic: "daily-life",
    title: "Mi día a día",
    canDo: [
      "Puedo describir mi rutina con horas.",
      "Puedo decir con qué frecuencia hago algo (always, usually, never).",
      "Puedo preguntar a alguien por su rutina.",
    ],
    phraseIds: [],
    missions: [
      {
        id: "a1-routine-m1",
        title: "Un huésped curioso",
        situation: "Un huésped que viene cada año te pregunta cómo es tu día como camarero.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "What time do you start work?", es: "¿A qué hora empiezas a trabajar?" },
            { speaker: "You", en: "I usually start at seven in the morning.", es: "Normalmente empiezo a las siete de la mañana." },
            { speaker: "Guest", en: "Wow, early! And when do you finish?", es: "¡Vaya, temprano! ¿Y cuándo terminas?" },
            { speaker: "You", en: "At three. Then I have lunch and I go to the gym.", es: "A las tres. Luego como y voy al gimnasio." },
            { speaker: "Guest", en: "Do you work at the weekend?", es: "¿Trabajas el fin de semana?" },
            { speaker: "You", en: "Yes, I always work on Saturdays, but I never work on Mondays.", es: "Sí, siempre trabajo los sábados, pero nunca trabajo los lunes." },
          ],
          questions: [
            { q: "¿A qué hora termina?", options: ["A las 7", "A las 3", "A las 10"], answer: 1 },
            { q: "¿Qué día no trabaja nunca?", options: ["Lunes", "Sábado", "Domingo"], answer: 0 },
          ],
        },
        structure: {
          pattern: "I + always / usually / sometimes / never + verbo · He/She + verbo-s",
          explanation:
            "Presente simple para rutinas. El adverbio de frecuencia va antes del verbo. Con he/she/it el verbo lleva -s: she works, he goes.",
          examples: [
            { en: "I usually get up at six.", es: "Normalmente me levanto a las seis." },
            { en: "My colleague never drinks coffee.", es: "Mi compañero nunca toma café." },
            { en: "What time do you finish?", es: "¿A qué hora terminas?" },
          ],
          build: ["Di tres cosas que haces cada día con hora.", "Di algo que nunca haces."],
        },
        practice: {
          scenario: "Un compañero nuevo te pregunta cómo son los turnos.",
          turns: [
            { other: "What time do you usually start?", goal: "Di tu hora de inicio con un adverbio.", hint: "I usually ... at ...", sample: "I usually start at seven." },
            { other: "What do you do after work?", goal: "Cuenta dos cosas que haces.", hint: "I ... and then I ...", sample: "I have lunch and then I go to the beach." },
            { other: "Do you work on Sundays?", goal: "Responde con frecuencia.", hint: "Sometimes / Never ...", sample: "Sometimes. It depends on the week." },
          ],
          twist: "Ahora cuenta la rutina de tu compañero de piso (usa he/she + -s).",
        },
        writing: {
          task: "Escribe 5 frases sobre un día normal de trabajo.",
          checklist: ["Horas", "Al menos dos adverbios de frecuencia", "Conectores: then, after that"],
          model:
            "I get up at six. I always have a coffee at home. I start work at seven. After that, I usually have lunch with my colleagues. I never go to bed late.",
        },
      },
    ],
  },
  {
    id: "a1-places",
    level: "A1",
    topic: "hotel",
    title: "Indicar dónde están las cosas",
    canDo: [
      "Puedo decir dónde está algo dentro del hotel.",
      "Puedo dar horarios sencillos (desayuno, piscina...).",
      "Puedo entender preguntas de dónde está algo.",
    ],
    phraseIds: [13, 14, 18],
    missions: [
      {
        id: "a1-places-m1",
        title: "¿Dónde está el baño?",
        situation: "Durante el desayuno, varios huéspedes te preguntan dónde están las cosas.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Excuse me, where is the toilet?", es: "Disculpe, ¿dónde está el baño?" },
            { speaker: "Waiter", en: "The toilet is over there, next to the bar.", es: "El baño está allí, al lado de la barra." },
            { speaker: "Guest", en: "Thanks. And is there any orange juice?", es: "Gracias. ¿Y hay zumo de naranja?" },
            { speaker: "Waiter", en: "Yes, the buffet is over there, on the left.", es: "Sí, el bufé está allí, a la izquierda." },
            { speaker: "Guest", en: "What time does breakfast finish?", es: "¿A qué hora termina el desayuno?" },
            { speaker: "Waiter", en: "Breakfast is until 10:30.", es: "El desayuno es hasta las 10:30." },
          ],
          questions: [
            { q: "¿Dónde está el baño?", options: ["Al lado de la barra", "En la recepción", "Arriba"], answer: 0 },
            { q: "¿Hasta qué hora es el desayuno?", options: ["10:00", "10:30", "11:00"], answer: 1 },
          ],
        },
        structure: {
          pattern: "There is / There are · next to · on the left / right · upstairs / downstairs",
          explanation:
            "There is (singular) y there are (plural) = hay. Para ubicar: next to (al lado de), opposite (enfrente de), on the left/right.",
          examples: [
            { en: "There is a lift next to reception.", es: "Hay un ascensor al lado de la recepción." },
            { en: "The pool is downstairs, on the right.", es: "La piscina está abajo, a la derecha." },
            { en: "Is there a gym?", es: "¿Hay gimnasio?" },
          ],
          build: ["Explica dónde está el ascensor.", "Di el horario de la piscina."],
        },
        practice: {
          scenario: "Un huésped acaba de llegar y está perdido en el vestíbulo.",
          turns: [
            { other: "Hi, where is the restaurant?", goal: "Indica dónde está.", hint: "It's ..., on the ...", sample: "It's downstairs, on the left." },
            { other: "Is there a pool?", goal: "Responde y di el horario.", hint: "Yes, there is. It's open from ... to ...", sample: "Yes, there is. It's open from nine to seven." },
            { other: "Great, thank you!", goal: "Responde con amabilidad.", hint: "You're ... / Enjoy ...", sample: "You're welcome. Enjoy your stay!" },
          ],
          twist: "El huésped va en silla de ruedas y pregunta por el ascensor (lift).",
        },
        writing: {
          task: "Escribe un cartel corto para la recepción con 3 servicios del hotel, dónde están y su horario.",
          checklist: ["Nombre del servicio", "Ubicación", "Horario"],
          model: "Breakfast: restaurant, ground floor, 7:00–10:30. Pool: outside, on the right, 9:00–19:00. Gym: first floor, open 24 hours.",
        },
      },
    ],
  },
  {
    id: "a1-shopping",
    level: "A1",
    topic: "shopping",
    title: "Comprar y preguntar precios",
    canDo: [
      "Puedo preguntar cuánto cuesta algo y entender el precio.",
      "Puedo pedir cantidades sencillas (a kilo of, some, two...).",
      "Puedo pagar y decir si quiero bolsa o tique.",
    ],
    phraseIds: [],
    missions: [
      {
        id: "a1-shopping-m1",
        title: "En el mercado de Londres",
        situation: "Estás de viaje en Londres y compras fruta y un bocadillo en un mercado.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Seller", en: "Hi there! What can I get you?", es: "¡Hola! ¿Qué te pongo?" },
            { speaker: "You", en: "Can I have a kilo of apples, please?", es: "¿Me da un kilo de manzanas, por favor?" },
            { speaker: "Seller", en: "Sure. Anything else?", es: "Claro. ¿Algo más?" },
            { speaker: "You", en: "Yes, some bananas. How much is that?", es: "Sí, unos plátanos. ¿Cuánto es?" },
            { speaker: "Seller", en: "That's four pounds fifty.", es: "Son cuatro libras con cincuenta." },
            { speaker: "You", en: "Can I pay by card?", es: "¿Puedo pagar con tarjeta?" },
            { speaker: "Seller", en: "Of course. Do you need a bag?", es: "Por supuesto. ¿Necesitas bolsa?" },
          ],
          questions: [
            { q: "¿Cuánto cuesta en total?", options: ["£4.15", "£4.50", "£14.50"], answer: 1 },
            { q: "¿Cómo paga?", options: ["Efectivo", "Tarjeta", "No paga"], answer: 1 },
          ],
        },
        structure: {
          pattern: "Can I have ...? · How much is/are ...? · some / any",
          explanation:
            "'Can I have...?' es la forma más natural de pedir. 'How much is' para una cosa, 'how much are' para varias. Some en afirmativas, any en preguntas y negativas.",
          examples: [
            { en: "How much are the strawberries?", es: "¿Cuánto cuestan las fresas?" },
            { en: "Do you have any bread?", es: "¿Tiene pan?" },
            { en: "No bag, thanks.", es: "Sin bolsa, gracias." },
          ],
          build: ["Pide dos cosas en una panadería.", "Pregunta el precio de un producto en plural."],
        },
        practice: {
          scenario: "Compras en una cafetería para llevar.",
          turns: [
            { other: "Next, please!", goal: "Pide un café y un bocadillo.", hint: "Can I have ... and ...?", sample: "Can I have a latte and a cheese sandwich, please?" },
            { other: "Eat in or take away?", goal: "Di que es para llevar.", hint: "Take ...", sample: "Take away, please." },
            { other: "That's seven twenty.", goal: "Pregunta si aceptan tarjeta.", hint: "Can I pay ...?", sample: "Can I pay by card?" },
          ],
          twist: "No tienen el bocadillo de queso. Pregunta qué otros tienen (What other ... do you have?).",
        },
        writing: {
          task: "Escribe una lista de la compra en inglés para una cena de cuatro personas (6–8 productos con cantidades).",
          checklist: ["Cantidades", "Plurales correctos", "Al menos un 'a bottle of' o 'a kilo of'"],
          model: "1 kilo of chicken, 2 bottles of wine, some tomatoes, 1 bag of rice, 6 eggs, some bread.",
        },
      },
    ],
  },

  // ───────────────────────────── A2 ─────────────────────────────
  {
    id: "a2-full-order",
    level: "A2",
    topic: "restaurant",
    title: "Tomar el pedido completo",
    canDo: [
      "Puedo tomar un pedido completo de principio a fin.",
      "Puedo ofrecer ayuda y comprobar que todo está bien.",
      "Puedo retirar platos y ofrecer algo más con educación.",
    ],
    phraseIds: [10, 11, 12, 24, 25, 26, 30, 32, 33, 36, 38, 39],
    missions: [
      {
        id: "a2-full-order-m1",
        title: "Una familia con prisa",
        situation:
          "Una familia de cuatro tiene un tren en una hora. Toma el pedido, comprueba que todo va bien y retira los platos.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Waiter", en: "Good evening! Are you ready to order?", es: "¡Buenas noches! ¿Están listos para pedir?" },
            { speaker: "Mother", en: "Yes, we're in a hurry. We have a train at nine.", es: "Sí, tenemos prisa. Tenemos un tren a las nueve." },
            { speaker: "Waiter", en: "No problem. What would you like?", es: "Sin problema. ¿Qué les gustaría?" },
            { speaker: "Mother", en: "Two pizzas, a burger and the fish, please.", es: "Dos pizzas, una hamburguesa y el pescado, por favor." },
            { speaker: "Waiter", en: "How would you like the burger?", es: "¿Cómo quiere la hamburguesa?" },
            { speaker: "Father", en: "Well done, please.", es: "Muy hecha, por favor." },
            { speaker: "Waiter", en: "Perfect. If you need anything, just let me know.", es: "Perfecto. Si necesitan algo, avísenme." },
            { speaker: "Waiter", en: "Is everything okay? Can I clear this for you?", es: "¿Está todo bien? ¿Les retiro esto?" },
          ],
          questions: [
            { q: "¿Por qué tienen prisa?", options: ["Van al cine", "Tienen un tren", "Cierran pronto"], answer: 1 },
            { q: "¿Cómo quiere la hamburguesa el padre?", options: ["Poco hecha", "Al punto", "Muy hecha"], answer: 2 },
          ],
        },
        structure: {
          pattern: "Would you like ...? · Can I + verbo ...? · How would you like ...?",
          explanation:
            "Would you like es la forma educada de ofrecer. Can I... sirve para ofrecer tu ayuda (Can I clear this?). How would you like...? pregunta cómo lo quieren preparado.",
          examples: [
            { en: "Would you like a dessert?", es: "¿Les gustaría un postre?" },
            { en: "Can I take your plates?", es: "¿Puedo llevarme los platos?" },
            { en: "How would you like your steak? Rare, medium or well done?", es: "¿Cómo quiere la carne? ¿Poco hecha, al punto o muy hecha?" },
          ],
          build: ["Ofrece la carta de postres.", "Pregunta cómo quieren los huevos (fried, scrambled, boiled)."],
        },
        practice: {
          scenario: "Una pareja en una cena tranquila.",
          turns: [
            { other: "Excuse me!", goal: "Acude y ofrece tu ayuda.", hint: "How can I ...?", sample: "Yes, how can I help you?" },
            { other: "We'd like to order now.", goal: "Pregunta qué quieren.", hint: "Of course. What would ...?", sample: "Of course. What would you like?" },
            { other: "The steak and a salad.", goal: "Pregunta el punto de la carne.", hint: "How would you like ...?", sample: "How would you like the steak?" },
            { other: "Medium, please.", goal: "Confirma y ofrece algo más.", hint: "Medium. Would you like ...?", sample: "Medium. Would you like anything to drink?" },
          ],
          twist: "Al terminar, uno quiere postre y el otro solo un café. Ofrece las dos cosas y pregunta si quieren la cuenta.",
        },
        writing: {
          task: "Escribe la comanda para cocina de una mesa de cuatro con un detalle especial en cada plato.",
          checklist: ["Número de mesa", "Platos", "Punto o detalle de cada plato", "Prioridad si hay prisa"],
          model: "Table 7 (in a hurry!): 2 margherita pizzas, 1 burger well done, 1 grilled fish with no sauce.",
        },
      },
    ],
  },
  {
    id: "a2-day-off",
    level: "A2",
    topic: "past",
    title: "Contar lo que hiciste",
    canDo: [
      "Puedo contar qué hice ayer o en mi día libre.",
      "Puedo ordenar lo que pasó con first, then, after that.",
      "Puedo preguntar a otra persona qué hizo.",
    ],
    phraseIds: [28, 50],
    missions: [
      {
        id: "a2-day-off-m1",
        title: "¿Qué tal tu día libre?",
        situation: "Vuelves al trabajo después de tu día libre y un huésped habitual te pregunta qué hiciste.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Hi! How was your day off?", es: "¡Hola! ¿Qué tal tu día libre?" },
            { speaker: "You", en: "It was great, thanks!", es: "¡Genial, gracias!" },
            { speaker: "Guest", en: "What did you do?", es: "¿Qué hiciste?" },
            { speaker: "You", en: "In the morning I did my laundry. Then I went to the beach.", es: "Por la mañana hice la colada. Luego fui a la playa." },
            { speaker: "Guest", en: "Lovely. Did you go out in the evening?", es: "Qué bien. ¿Saliste por la noche?" },
            { speaker: "You", en: "Yes, I watched the football with some friends. We had pizza.", es: "Sí, vi el fútbol con unos amigos. Comimos pizza." },
          ],
          questions: [
            { q: "¿Qué hizo primero?", options: ["Fue a la playa", "Hizo la colada", "Vio el fútbol"], answer: 1 },
            { q: "¿Qué comió por la noche?", options: ["Pizza", "Hamburguesa", "Sushi"], answer: 0 },
          ],
        },
        structure: {
          pattern: "Pasado simple: verbo-ed (regulares) · went, had, did, saw (irregulares) · Did you + verbo?",
          explanation:
            "Para hechos terminados. En preguntas y negativas se usa did/didn't y el verbo vuelve a su forma base: Did you go? I didn't go.",
          examples: [
            { en: "I worked until late yesterday.", es: "Ayer trabajé hasta tarde." },
            { en: "We went to a concert.", es: "Fuimos a un concierto." },
            { en: "I didn't sleep well.", es: "No dormí bien." },
          ],
          build: ["Cuenta tres cosas que hiciste ayer en orden.", "Pregunta a alguien qué hizo el fin de semana."],
        },
        practice: {
          scenario: "Un compañero te pregunta por el fin de semana.",
          turns: [
            { other: "How was your weekend?", goal: "Valora el fin de semana.", hint: "It was ...", sample: "It was really nice, thanks." },
            { other: "What did you do?", goal: "Cuenta dos actividades en orden.", hint: "First I ... Then I ...", sample: "First I went shopping, then I had dinner with my sister." },
            { other: "Did you see the match?", goal: "Responde en negativo y explica.", hint: "No, I didn't. I ...", sample: "No, I didn't. I was very tired and I went to bed early." },
          ],
          twist: "Ahora pregúntale tú a él qué hizo y reacciona (Really? / That sounds fun!).",
        },
        writing: {
          task: "Escribe un mensaje de 40–60 palabras a un amigo contando tu último día libre.",
          checklist: ["Al menos 4 verbos en pasado", "Conectores (first, then, after that)", "Una opinión (it was fun...)"],
          model:
            "Hi! My day off was amazing. First I slept until ten. Then I went to the beach with Ana and we had lunch in a small restaurant. After that, we watched a film at home. It was very relaxing. What about you?",
        },
      },
    ],
  },
  {
    id: "a2-diet",
    level: "A2",
    topic: "restaurant",
    title: "Alergias y dietas especiales",
    canDo: [
      "Puedo entender a un cliente que explica una alergia.",
      "Puedo explicar qué lleva un plato y ofrecer alternativas.",
      "Puedo comprobar con cocina y volver con la respuesta.",
    ],
    phraseIds: [15],
    missions: [
      {
        id: "a2-diet-m1",
        title: "Una clienta celíaca",
        situation: "Una clienta es celíaca y su hijo es alérgico a los frutos secos. Ayúdales a elegir con seguridad.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "I'm coeliac. Do you have gluten-free options?", es: "Soy celíaca. ¿Tienen opciones sin gluten?" },
            { speaker: "Waiter", en: "Yes, we have gluten-free options. The risotto and the salads are gluten-free.", es: "Sí, tenemos opciones sin gluten. El risotto y las ensaladas no llevan gluten." },
            { speaker: "Guest", en: "And my son is allergic to nuts.", es: "Y mi hijo es alérgico a los frutos secos." },
            { speaker: "Waiter", en: "The pesto pasta has nuts, so I don't recommend it. The chicken doesn't have any nuts.", es: "La pasta al pesto lleva frutos secos, así que no la recomiendo. El pollo no lleva." },
            { speaker: "Guest", en: "Are you sure?", es: "¿Está seguro?" },
            { speaker: "Waiter", en: "Let me check with the kitchen. I'll be right back.", es: "Déjeme comprobarlo con cocina. Vuelvo enseguida." },
          ],
          questions: [
            { q: "¿Qué plato no recomienda para el niño?", options: ["El pollo", "La pasta al pesto", "El risotto"], answer: 1 },
            { q: "¿Qué hace el camarero al final?", options: ["Trae la cuenta", "Consulta con cocina", "Cambia de mesa"], answer: 1 },
          ],
        },
        structure: {
          pattern: "It has / It doesn't have ... · It's made with ... · I'm allergic to ...",
          explanation:
            "Para describir ingredientes: It has nuts / It doesn't have any dairy. Si no estás seguro, nunca inventes: 'Let me check with the kitchen'.",
          examples: [
            { en: "This dish is made with cream.", es: "Este plato está hecho con nata." },
            { en: "It doesn't have any meat. It's vegetarian.", es: "No lleva carne. Es vegetariano." },
            { en: "We can make it without cheese.", es: "Podemos hacerlo sin queso." },
          ],
          build: ["Explica qué lleva tu plato favorito.", "Ofrece preparar un plato sin un ingrediente."],
        },
        practice: {
          scenario: "Un cliente vegano mira la carta.",
          turns: [
            { other: "I'm vegan. What can I eat?", goal: "Recomienda un plato y di qué lleva.", hint: "You can have ... It's made with ...", sample: "You can have the curry. It's made with vegetables and coconut milk." },
            { other: "Does the bread have butter?", goal: "Si no lo sabes, comprueba.", hint: "Let me ...", sample: "Let me check with the kitchen. One moment, please." },
            { other: "Thanks!", goal: "Vuelve con la respuesta.", hint: "I asked the chef. It doesn't ...", sample: "I asked the chef. It doesn't have any butter, so it's fine." },
          ],
          twist: "El cliente también es alérgico a la soja y el curry lleva salsa de soja. Ofrece otra alternativa.",
        },
        writing: {
          task: "Escribe una nota para cocina sobre la mesa con alergias.",
          checklist: ["Mesa", "Qué alergia tiene cada persona", "Qué platos han pedido", "Aviso claro (ALLERGY)"],
          model: "Table 3 – ALLERGY: lady coeliac (risotto, no bread). Boy nut allergy (chicken, no pesto). Please be careful.",
        },
      },
    ],
  },
  {
    id: "a2-payment",
    level: "A2",
    topic: "hotel",
    title: "Cobrar y cargar a la habitación",
    canDo: [
      "Puedo explicar cómo se puede pagar.",
      "Puedo pedir el número de habitación y el apellido.",
      "Puedo resolver un problema sencillo con el datáfono.",
    ],
    phraseIds: [31, 40, 41, 43, 44],
    missions: [
      {
        id: "a2-payment-m1",
        title: "El datáfono no funciona",
        situation: "Un huésped quiere pagar en la piscina, pero no hay cobertura para el datáfono.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Can I pay in cash?", es: "¿Puedo pagar en efectivo?" },
            { speaker: "Waiter", en: "Sorry, no cash here. Only card or room charge.", es: "Lo siento, aquí no se acepta efectivo. Solo tarjeta o cargo a la habitación." },
            { speaker: "Guest", en: "OK, card then.", es: "Vale, con tarjeta entonces." },
            { speaker: "Waiter", en: "The machine is not working, there is no signal here. Can I charge it to your room?", es: "La máquina no funciona, no hay señal aquí. ¿Puedo cargarlo a su habitación?" },
            { speaker: "Guest", en: "Sure.", es: "Claro." },
            { speaker: "Waiter", en: "Room number and surname, please.", es: "Número de habitación y apellido, por favor." },
            { speaker: "Guest", en: "Room 214, Johnson.", es: "Habitación 214, Johnson." },
            { speaker: "Waiter", en: "I'm sorry, can you show me here, please? Thank you.", es: "Perdone, ¿puede indicármelo aquí? Gracias." },
          ],
          questions: [
            { q: "¿Por qué no paga con tarjeta?", options: ["No tiene", "No hay señal", "Prefiere efectivo"], answer: 1 },
            { q: "¿Cuál es el número de habitación?", options: ["241", "214", "204"], answer: 1 },
          ],
        },
        structure: {
          pattern: "Can I + verbo ...? · Could you + verbo ...? · Números de habitación",
          explanation:
            "Could you es más educado que can you para pedir algo al cliente. Los números de habitación se suelen leer separando: 214 = two-one-four.",
          examples: [
            { en: "Could you sign here, please?", es: "¿Podría firmar aquí, por favor?" },
            { en: "Could you spell your surname?", es: "¿Podría deletrear su apellido?" },
            { en: "That's twelve euros fifty, please.", es: "Son doce euros con cincuenta, por favor." },
          ],
          build: ["Pide al cliente que firme.", "Pide que deletree su apellido y repítelo."],
        },
        practice: {
          scenario: "Cobras dos cócteles en el bar de la piscina.",
          turns: [
            { other: "Can I have the bill?", goal: "Di el precio.", hint: "Of course. That's ...", sample: "Of course. That's eighteen euros, please." },
            { other: "Can I pay later at reception?", goal: "Ofrece cargarlo a la habitación.", hint: "I can charge it to ...", sample: "Yes, I can charge it to your room. Room number and surname, please?" },
            { other: "Room 105, Müller.", goal: "Pide que deletree y que firme.", hint: "Could you spell ...? Could you sign ...?", sample: "Could you spell your surname, please? And sign here, thank you." },
          ],
          twist: "El nombre no coincide con la habitación. Pregunta educadamente si es otra habitación.",
        },
        writing: {
          task: "Escribe la nota que dejas a recepción sobre un cargo hecho sin datáfono.",
          checklist: ["Habitación y apellido", "Qué se consumió", "Importe", "Motivo"],
          model: "Room 214, Johnson: 2 cocktails, €18. Charged to the room because the card machine had no signal at the pool.",
        },
      },
    ],
  },
  {
    id: "a2-travel",
    level: "A2",
    topic: "travel",
    title: "Moverse en un viaje",
    canDo: [
      "Puedo comprar un billete y preguntar horarios.",
      "Puedo pedir y entender indicaciones sencillas.",
      "Puedo hacer el check-in en un hotel como cliente.",
    ],
    phraseIds: [],
    missions: [
      {
        id: "a2-travel-m1",
        title: "Del aeropuerto al hotel",
        situation: "Llegas a Dublín y tienes que ir del aeropuerto al centro y hacer el check-in.",
        skills: ["listening", "speaking", "reading", "writing"],
        listen: {
          dialogue: [
            { speaker: "You", en: "Excuse me, how can I get to the city centre?", es: "Disculpe, ¿cómo puedo llegar al centro?" },
            { speaker: "Staff", en: "You can take the bus. It leaves every fifteen minutes from stop 3.", es: "Puede coger el autobús. Sale cada quince minutos desde la parada 3." },
            { speaker: "You", en: "How long does it take?", es: "¿Cuánto tarda?" },
            { speaker: "Staff", en: "About thirty minutes.", es: "Unos treinta minutos." },
            { speaker: "You", en: "Can I buy a ticket on the bus?", es: "¿Puedo comprar el billete en el autobús?" },
            { speaker: "Staff", en: "Yes, but it's cheaper online. A return ticket is twelve euros.", es: "Sí, pero es más barato online. Un billete de ida y vuelta cuesta doce euros." },
          ],
          questions: [
            { q: "¿Cada cuánto sale el autobús?", options: ["5 min", "15 min", "50 min"], answer: 1 },
            { q: "¿Cuánto cuesta ida y vuelta?", options: ["€12", "€20", "€30"], answer: 0 },
          ],
        },
        structure: {
          pattern: "How can I get to ...? · How long does it take? · Go straight / turn left / turn right",
          explanation:
            "Preguntas clave de un viaje. Para dar direcciones usa el imperativo: go straight on, turn left, take the second street on the right.",
          examples: [
            { en: "A single ticket to the centre, please.", es: "Un billete de ida al centro, por favor." },
            { en: "Go straight on and turn left at the bank.", es: "Siga recto y gire a la izquierda en el banco." },
            { en: "I have a reservation under the name Martínez.", es: "Tengo una reserva a nombre de Martínez." },
          ],
          build: ["Pregunta cómo llegar a la estación.", "Explica cómo llegar del hotel a la playa."],
        },
        practice: {
          scenario: "Llegas a la recepción del hotel en Dublín.",
          turns: [
            { other: "Good evening. How can I help you?", goal: "Di que tienes una reserva.", hint: "I have a ... under the name ...", sample: "Good evening. I have a reservation under the name Martínez." },
            { other: "Yes, three nights. Can I see your passport?", goal: "Entrégalo y pregunta por el desayuno.", hint: "Here you are. What time is ...?", sample: "Here you are. What time is breakfast?" },
            { other: "From seven to ten. Anything else?", goal: "Pregunta cómo llegar a un sitio del centro.", hint: "How can I get to ...?", sample: "Yes, how can I get to Temple Bar from here?" },
          ],
          twist: "La reserva está a otro nombre. Explica que la hizo tu pareja y da su nombre.",
        },
        writing: {
          task: "Escribe un email corto (40–60 palabras) al hotel preguntando por el traslado desde el aeropuerto.",
          checklist: ["Saludo formal (Dear...)", "Fecha y hora de llegada", "Pregunta clara", "Despedida (Kind regards)"],
          model:
            "Dear Sir or Madam, I have a reservation from 12 to 15 May. My flight arrives at 10 pm. Do you have an airport shuttle? If not, how can I get to the hotel? Kind regards, Horacio Martínez.",
        },
      },
    ],
  },
  {
    id: "a2-plans",
    level: "A2",
    topic: "plans",
    title: "Hacer planes",
    canDo: [
      "Puedo hablar de mis planes con going to.",
      "Puedo proponer un plan, aceptar o rechazar.",
      "Puedo hacer promesas o decisiones rápidas con will.",
    ],
    phraseIds: [29],
    missions: [
      {
        id: "a2-plans-m1",
        title: "Quedar con un compañero",
        situation: "Un compañero inglés te propone hacer algo el fin de semana. Organizad el plan.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Tom", en: "What are you going to do this weekend?", es: "¿Qué vas a hacer este fin de semana?" },
            { speaker: "You", en: "I'm going to rest on Saturday. I work on Sunday.", es: "El sábado voy a descansar. El domingo trabajo." },
            { speaker: "Tom", en: "Do you want to go hiking on Saturday afternoon?", es: "¿Quieres ir de excursión el sábado por la tarde?" },
            { speaker: "You", en: "Sounds good! What time?", es: "¡Suena bien! ¿A qué hora?" },
            { speaker: "Tom", en: "Let's meet at four at the bus station.", es: "Quedamos a las cuatro en la estación de autobuses." },
            { speaker: "You", en: "Perfect. I'll bring some water and snacks.", es: "Perfecto. Yo llevo agua y algo para picar." },
          ],
          questions: [
            { q: "¿Qué día trabaja?", options: ["Sábado", "Domingo", "Viernes"], answer: 1 },
            { q: "¿Dónde quedan?", options: ["En la playa", "En la estación de autobuses", "En el hotel"], answer: 1 },
          ],
        },
        structure: {
          pattern: "going to + verbo (planes) · will + verbo (decisiones al momento) · Let's / Do you want to ...?",
          explanation:
            "Going to para lo que ya tienes decidido. Will para decisiones o promesas en el momento: I'll bring the drinks. Let's... para proponer.",
          examples: [
            { en: "I'm going to visit my family next month.", es: "Voy a visitar a mi familia el mes que viene." },
            { en: "I'll check with the kitchen.", es: "Lo compruebo con cocina. (decisión ahora)" },
            { en: "Sorry, I can't. I'm going to work.", es: "Lo siento, no puedo. Voy a trabajar." },
          ],
          build: ["Di dos planes para tus próximas vacaciones.", "Rechaza un plan con educación y propón otro día."],
        },
        practice: {
          scenario: "Una amiga te escribe para cenar.",
          turns: [
            { other: "Are you free on Friday night?", goal: "Di que no y explica tu plan.", hint: "Sorry, I'm going to ...", sample: "Sorry, I'm going to work until midnight." },
            { other: "Oh no. What about Saturday?", goal: "Acepta y propón hora.", hint: "Saturday is ... Let's meet at ...", sample: "Saturday is perfect. Let's meet at eight." },
            { other: "Great. Where?", goal: "Propón un sitio y una promesa con will.", hint: "Let's go to ... I'll ...", sample: "Let's go to the Italian place. I'll book a table." },
          ],
          twist: "Tu amiga dice que el italiano está cerrado. Decide otra cosa en el momento con will.",
        },
        writing: {
          task: "Escribe un mensaje invitando a un amigo a un plan con día, hora y lugar.",
          checklist: ["Propuesta clara", "Día, hora y lugar", "Un 'going to' y un 'will'"],
          model: "Hey! I'm going to see the new Marvel film on Sunday. Do you want to come? It starts at 7 at the cinema in the mall. I'll buy the tickets online.",
        },
      },
    ],
  },

  // ───────────────────────────── B1 ─────────────────────────────
  {
    id: "b1-complaint",
    level: "B1",
    topic: "customer-care",
    title: "Resolver una queja",
    canDo: [
      "Puedo entender una queja aunque el cliente esté enfadado.",
      "Puedo disculparme, explicar qué ha pasado y ofrecer una solución.",
      "Puedo pedir ayuda a un compañero sin perder el control de la situación.",
    ],
    phraseIds: [22, 34, 35, 42],
    missions: [
      {
        id: "b1-complaint-m1",
        title: "Un cliente recibió un plato equivocado",
        situation:
          "El cliente de la mesa 9 pidió salmón sin salsa y le ha llegado carne con salsa de pimienta. Tiene prisa y está molesto.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Excuse me, this isn't what I ordered. I asked for the salmon with no sauce.", es: "Disculpe, esto no es lo que pedí. Pedí el salmón sin salsa." },
            { speaker: "Waiter", en: "I'm really sorry about that. There must have been a mistake in the kitchen.", es: "Lo siento mucho. Debe de haber habido un error en cocina." },
            { speaker: "Guest", en: "I've been waiting for half an hour and I have a meeting soon.", es: "Llevo media hora esperando y tengo una reunión pronto." },
            { speaker: "Waiter", en: "I completely understand. I'll ask the chef to prepare it right away. It'll be ready in ten minutes.", es: "Lo entiendo perfectamente. Le pediré al chef que lo prepare ya. Estará en diez minutos." },
            { speaker: "Waiter", en: "In the meantime, can I offer you a drink on the house?", es: "Mientras tanto, ¿puedo ofrecerle una bebida por cuenta de la casa?" },
            { speaker: "Guest", en: "OK, thank you. A sparkling water, please.", es: "Vale, gracias. Un agua con gas, por favor." },
          ],
          questions: [
            { q: "¿Qué pidió el cliente?", options: ["Carne con salsa", "Salmón sin salsa", "Salmón con salsa"], answer: 1 },
            { q: "¿Qué ofrece el camarero mientras espera?", options: ["Un descuento", "Un postre", "Una bebida gratis"], answer: 2 },
            { q: "¿Cuánto tardará el plato nuevo?", options: ["5 minutos", "10 minutos", "30 minutos"], answer: 1 },
          ],
        },
        structure: {
          pattern: "Disculpa + explicación + solución + extra: I'm sorry about ... · I'll + verbo · Can I offer you ...?",
          explanation:
            "Una queja bien resuelta tiene cuatro pasos: 1) disculparte y mostrar empatía, 2) explicar brevemente sin culpar al cliente, 3) decir qué vas a hacer (will) y cuánto tardará, 4) compensar si procede.",
          examples: [
            { en: "I'm so sorry for the wait. The kitchen is very busy tonight.", es: "Siento mucho la espera. Cocina va muy llena esta noche." },
            { en: "I'll change it for you straight away.", es: "Se lo cambio ahora mismo." },
            { en: "Would you like something else instead?", es: "¿Le gustaría otra cosa en su lugar?" },
          ],
          build: ["Discúlpate por un café frío y propón una solución.", "Explica que la cuenta tenía un error y que la corriges."],
        },
        practice: {
          scenario: "Mesa 12: la pareja lleva 40 minutos esperando los segundos platos.",
          turns: [
            { other: "We've been waiting for ages! Where is our food?", goal: "Discúlpate y muestra empatía.", hint: "I'm really sorry ... I understand ...", sample: "I'm really sorry about the wait. I understand it's frustrating." },
            { other: "What's the problem?", goal: "Explica qué ha pasado sin culpar a nadie.", hint: "There was a problem ... / The kitchen ...", sample: "There was a problem with the oven, but your dishes are almost ready." },
            { other: "How long will it take?", goal: "Da un tiempo concreto y ofrece algo.", hint: "It'll be ready in ... Can I offer you ...?", sample: "It'll be ready in five minutes. Can I offer you some bread and olives on the house?" },
            { other: "Fine, but this is not good enough.", goal: "Cierra con calma y ofrece hablar con el encargado.", hint: "You're right. I'll ask my manager ...", sample: "You're right, and I apologise. I'll ask my manager to come and speak with you." },
          ],
          twist: "El cliente ahora dice que ya no quiere el plato y quiere irse. Ofrece quitarlo de la cuenta.",
        },
        writing: {
          task: "Escribe un email de 60–80 palabras respondiendo a una reseña negativa por un plato equivocado.",
          checklist: ["Agradecer la reseña", "Disculpa clara", "Explicación breve", "Qué cambiaréis", "Invitación a volver"],
          model:
            "Dear Mr Smith, thank you for your feedback. I'm very sorry that you received the wrong dish and had to wait. There was a mistake when we sent the order to the kitchen. We have spoken to the team to make sure it doesn't happen again. We would love to welcome you back. Please ask for me on your next visit. Best regards, Horacio.",
        },
      },
    ],
  },
  {
    id: "b1-experiences",
    level: "B1",
    topic: "past",
    title: "Hablar de experiencias",
    canDo: [
      "Puedo hablar de experiencias de mi vida con have you ever...?",
      "Puedo diferenciar cuándo usar pasado simple y presente perfecto.",
      "Puedo usar already, yet y just en el trabajo.",
    ],
    phraseIds: [23, 27],
    missions: [
      {
        id: "b1-experiences-m1",
        title: "¿Has estado alguna vez en...?",
        situation: "Un huésped de Canadá charla contigo en la barra sobre viajes y experiencias.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "Have you ever been to Canada?", es: "¿Has estado alguna vez en Canadá?" },
            { speaker: "You", en: "No, I haven't, but I've always wanted to go.", es: "No, nunca, pero siempre he querido ir." },
            { speaker: "Guest", en: "You should! Where have you travelled?", es: "¡Deberías! ¿Dónde has viajado?" },
            { speaker: "You", en: "I've been to Italy and Portugal. I went to Lisbon last year and I loved it.", es: "He estado en Italia y Portugal. Fui a Lisboa el año pasado y me encantó." },
            { speaker: "Guest", en: "Have you tried the local seafood here yet?", es: "¿Ya has probado el marisco de aquí?" },
            { speaker: "You", en: "Of course, I've just had some for lunch!", es: "¡Claro, acabo de comer marisco!" },
          ],
          questions: [
            { q: "¿Ha estado en Canadá?", options: ["Sí", "No"], answer: 1 },
            { q: "¿Cuándo fue a Lisboa?", options: ["El año pasado", "Hace dos años", "Este mes"], answer: 0 },
          ],
        },
        structure: {
          pattern: "have/has + participio (experiencias sin fecha) · pasado simple (con fecha) · already / yet / just",
          explanation:
            "Presente perfecto para experiencias sin decir cuándo: I've been to Italy. Si dices cuándo, pasa a pasado simple: I went there in 2023. Already (ya), yet (ya/todavía en preguntas y negativas), just (acabar de).",
          examples: [
            { en: "Has table 5 already paid?", es: "¿La mesa 5 ya ha pagado?" },
            { en: "They haven't ordered yet.", es: "Todavía no han pedido." },
            { en: "I've just cleaned the terrace.", es: "Acabo de limpiar la terraza." },
          ],
          build: ["Di tres países o ciudades en los que has estado y cuándo fuiste a uno.", "Pregunta a un compañero si la mesa 3 ya ha pedido."],
        },
        practice: {
          scenario: "Cambio de turno: informas a tu compañero.",
          turns: [
            { other: "Has table 2 had dessert yet?", goal: "Responde con already o yet.", hint: "Yes, they've already ... / No, not yet.", sample: "Yes, they've already had dessert. They're waiting for the bill." },
            { other: "And table 6?", goal: "Explica que acaban de llegar.", hint: "They've just ...", sample: "They've just arrived. They haven't ordered yet." },
            { other: "Have you ever worked a wedding?", goal: "Cuenta una experiencia y da detalles en pasado.", hint: "Yes, I have. Last summer I ...", sample: "Yes, I have. Last summer I worked at a wedding with 200 guests. It was crazy!" },
          ],
          twist: "Tu compañero pregunta por la experiencia más difícil que has tenido trabajando. Cuéntala con detalles.",
        },
        writing: {
          task: "Escribe un párrafo (70–90 palabras) sobre el mejor viaje que has hecho.",
          checklist: ["Una frase con presente perfecto", "Detalles en pasado simple", "Una opinión o sentimiento", "Conectores (when, because, so)"],
          model:
            "I've visited a few countries, but my best trip was to Lisbon last year. I went with two friends and we stayed in a small flat in Alfama. We walked a lot, ate amazing fish and listened to fado one night. I loved it because the city was beautiful and the people were very friendly. I've never been to Canada, but it's the next place on my list.",
        },
      },
    ],
  },
  {
    id: "b1-recommend",
    level: "B1",
    topic: "restaurant",
    title: "Recomendar y describir",
    canDo: [
      "Puedo describir platos, vinos y lugares con detalle.",
      "Puedo comparar opciones y recomendar la mejor según el cliente.",
      "Puedo fidelizar a un cliente habitual con un trato personal.",
    ],
    phraseIds: [45, 46],
    missions: [
      {
        id: "b1-recommend-m1",
        title: "¿Qué me recomienda?",
        situation: "Unos clientes no saben qué elegir y te piden consejo sobre la carta y la ciudad.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "What do you recommend? It's our first time here.", es: "¿Qué nos recomienda? Es nuestra primera vez aquí." },
            { speaker: "Waiter", en: "The sea bass is our most popular dish. It's lighter than the lamb and it's very fresh.", es: "La lubina es nuestro plato más popular. Es más ligera que el cordero y muy fresca." },
            { speaker: "Guest", en: "And which wine goes well with it?", es: "¿Y qué vino va bien con ella?" },
            { speaker: "Waiter", en: "I'd recommend a white wine. The local one is drier and cheaper than the French one.", es: "Le recomendaría un blanco. El local es más seco y más barato que el francés." },
            { speaker: "Guest", en: "Great. Any tips for tomorrow?", es: "Genial. ¿Algún consejo para mañana?" },
            { speaker: "Waiter", en: "If you like hiking, the coast path is the best thing to do here. Take some water, it's quite hot.", es: "Si les gusta caminar, el sendero de la costa es lo mejor que hacer aquí. Lleven agua, hace bastante calor." },
          ],
          questions: [
            { q: "¿Por qué recomienda la lubina?", options: ["Es más barata", "Es más ligera y fresca", "Es la especialidad del chef"], answer: 1 },
            { q: "¿Cómo es el vino local comparado con el francés?", options: ["Más dulce y caro", "Más seco y barato", "Igual"], answer: 1 },
          ],
        },
        structure: {
          pattern: "Comparativos: -er than / more ... than · Superlativos: the -est / the most ... · I'd recommend ...",
          explanation:
            "Adjetivos cortos: cheaper, the cheapest. Largos: more popular, the most popular. Irregulares: good → better → the best. 'I'd recommend' suena profesional y amable.",
          examples: [
            { en: "This is the best table in the restaurant.", es: "Esta es la mejor mesa del restaurante." },
            { en: "The terrace is quieter than the main room.", es: "La terraza es más tranquila que el salón." },
            { en: "If you prefer something sweet, I'd recommend the rosé.", es: "Si prefiere algo dulce, le recomendaría el rosado." },
          ],
          build: ["Compara dos postres de tu carta.", "Recomienda el mejor sitio de tu ciudad para ver el atardecer."],
        },
        practice: {
          scenario: "Un cliente habitual vuelve después de un año.",
          turns: [
            { other: "Hello again!", goal: "Salúdale de forma personal.", hint: "Nice to see you ...! The usual?", sample: "Nice to see you again! The usual?" },
            { other: "Maybe something different today. Red wine, white wine or rosé?", goal: "Compara dos opciones.", hint: "The red is ... than ..., but the white ...", sample: "The red is stronger than the rosé, but the white is the freshest for a hot day." },
            { other: "What's new on the menu?", goal: "Recomienda un plato nuevo con un superlativo.", hint: "I'd recommend ... It's the ...", sample: "I'd recommend the new octopus. It's the best dish the chef has made this year." },
          ],
          twist: "El cliente dice que está a dieta. Adapta tu recomendación a algo más ligero.",
        },
        writing: {
          task: "Escribe la descripción en inglés de 3 platos para la carta (15–25 palabras cada uno).",
          checklist: ["Ingredientes principales", "Cómo está preparado", "Un adjetivo atractivo", "Recomendación de bebida"],
          model: "Grilled sea bass: fresh local fish with lemon, olive oil and seasonal vegetables. Light and full of flavour. Perfect with a glass of local white wine.",
        },
      },
    ],
  },
  {
    id: "b1-opinions",
    level: "B1",
    topic: "opinions",
    title: "Dar tu opinión",
    canDo: [
      "Puedo dar mi opinión y justificarla con razones.",
      "Puedo mostrar acuerdo y desacuerdo con educación.",
      "Puedo hablar de ventajas y desventajas de un tema conocido.",
    ],
    phraseIds: [51],
    missions: [
      {
        id: "b1-opinions-m1",
        title: "El turismo en tu ciudad",
        situation: "Un huésped periodista te pregunta qué opinas del turismo en tu ciudad.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "What do you think about tourism here?", es: "¿Qué opinas del turismo aquí?" },
            { speaker: "You", en: "In my opinion, it's positive because it creates a lot of jobs.", es: "En mi opinión, es positivo porque crea muchos empleos." },
            { speaker: "Guest", en: "But don't you think there are too many tourists in summer?", es: "¿Pero no crees que hay demasiados turistas en verano?" },
            { speaker: "You", en: "I agree with you in part. On the other hand, rents are very expensive now.", es: "Estoy de acuerdo en parte. Por otro lado, los alquileres están muy caros ahora." },
            { speaker: "Guest", en: "So what's the solution?", es: "¿Y cuál es la solución?" },
            { speaker: "You", en: "I think we need more tourism in winter and better rules for holiday flats.", es: "Creo que necesitamos más turismo en invierno y mejores normas para los pisos turísticos." },
          ],
          questions: [
            { q: "¿Qué ventaja menciona?", options: ["Crea empleo", "Baja los precios", "Mejora el clima"], answer: 0 },
            { q: "¿Qué problema menciona?", options: ["El ruido", "Los alquileres caros", "La comida"], answer: 1 },
          ],
        },
        structure: {
          pattern: "I think / In my opinion + because · I agree / I don't agree · On the one hand ... on the other hand ...",
          explanation:
            "Una opinión B1 tiene: postura + razón + ejemplo. Para matizar el desacuerdo: 'I see your point, but...' o 'I agree in part'.",
          examples: [
            { en: "I think working in summer is hard, but it's worth it.", es: "Creo que trabajar en verano es duro, pero merece la pena." },
            { en: "I see your point, but I don't completely agree.", es: "Entiendo tu punto, pero no estoy del todo de acuerdo." },
            { en: "For me it's the same, both options are good.", es: "Para mí da igual, las dos opciones están bien." },
          ],
          build: ["Da tu opinión sobre las propinas con una razón y un ejemplo.", "Muestra desacuerdo educado con 'Learning English is easy'."],
        },
        practice: {
          scenario: "Debate en el descanso con un compañero: ¿mejor trabajar en un hotel grande o en un restaurante pequeño?",
          turns: [
            { other: "I think big hotels are better. What do you think?", goal: "Da tu opinión con una razón.", hint: "In my opinion ... because ...", sample: "In my opinion, small restaurants are better because you know the customers." },
            { other: "But big hotels pay more.", goal: "Reconoce su punto y añade un contra.", hint: "I see your point, but ...", sample: "I see your point, but the work is more stressful and you're just a number." },
            { other: "So you'd never work in a big hotel?", goal: "Matiza con ventajas y desventajas.", hint: "On the one hand ... on the other hand ...", sample: "On the one hand, I'd learn a lot. On the other hand, I prefer a calmer place. Maybe for one season!" },
          ],
          twist: "Tu compañero cambia de tema: ¿es mejor vivir en la ciudad o en un pueblo? Opina sin preparación.",
        },
        writing: {
          task: "Escribe un texto de opinión (80–100 palabras): ¿Es buena idea trabajar en hostelería para aprender inglés?",
          checklist: ["Opinión clara al principio", "Dos razones", "Una desventaja", "Conclusión", "Conectores: because, however, so"],
          model:
            "In my opinion, working in hospitality is a great way to learn English. First, you speak with people from many countries every day. Second, you learn useful phrases because you repeat them a lot. However, it can be difficult because you are busy and you don't have time to think. So I think it's important to study at home too. For me, the best plan is to combine work and a good course.",
        },
      },
    ],
  },
  {
    id: "b1-work-story",
    level: "B1",
    topic: "work",
    title: "Hablar de tu trabajo y tu aprendizaje",
    canDo: [
      "Puedo describir mi experiencia laboral y mis responsabilidades.",
      "Puedo explicar mis objetivos y por qué estoy aprendiendo inglés.",
      "Puedo responder preguntas típicas de una entrevista de trabajo.",
    ],
    phraseIds: [47, 48, 49],
    missions: [
      {
        id: "b1-work-story-m1",
        title: "Entrevista en un hotel de cinco estrellas",
        situation: "Tienes una entrevista en inglés para un puesto de jefe de rango en un hotel mejor.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Manager", en: "Tell me about your experience.", es: "Háblame de tu experiencia." },
            { speaker: "You", en: "I've worked as a waiter for five years, mainly in hotels. I'm responsible for the terrace and the pool bar.", es: "He trabajado como camarero cinco años, sobre todo en hoteles. Soy responsable de la terraza y del bar de la piscina." },
            { speaker: "Manager", en: "How is your English?", es: "¿Qué tal tu inglés?" },
            { speaker: "You", en: "It's improving fast. I'm studying every day because I want to give a better service.", es: "Está mejorando rápido. Estudio cada día porque quiero dar un mejor servicio." },
            { speaker: "Manager", en: "Why do you want this job?", es: "¿Por qué quieres este trabajo?" },
            { speaker: "You", en: "I'd like to grow professionally and work in a team with high standards.", es: "Me gustaría crecer profesionalmente y trabajar en un equipo con un nivel alto." },
          ],
          questions: [
            { q: "¿Cuántos años de experiencia tiene?", options: ["Tres", "Cinco", "Diez"], answer: 1 },
            { q: "¿Por qué quiere el trabajo?", options: ["Por el sueldo", "Para crecer profesionalmente", "Porque está cerca"], answer: 1 },
          ],
        },
        structure: {
          pattern: "I've worked as ... for/since ... · I'm responsible for + -ing/nombre · I'd like to ...",
          explanation:
            "For + periodo (for five years), since + punto de inicio (since 2020). Responsible for va seguido de nombre o verbo en -ing. I'd like to suena más educado que I want.",
          examples: [
            { en: "I've worked here since 2021.", es: "Trabajo aquí desde 2021." },
            { en: "I'm responsible for training new staff.", es: "Me encargo de formar al personal nuevo." },
            { en: "My English is basic, but I'm learning step by step.", es: "Mi inglés es básico, pero aprendo paso a paso." },
          ],
          build: ["Describe tu puesto actual en dos frases.", "Di cuál es tu mayor punto fuerte y da un ejemplo."],
        },
        practice: {
          scenario: "Segunda parte de la entrevista.",
          turns: [
            { other: "What's your biggest strength?", goal: "Di un punto fuerte con ejemplo.", hint: "I'm very ... For example, ...", sample: "I'm very calm under pressure. For example, I can manage a full terrace alone." },
            { other: "And a weakness?", goal: "Di una debilidad y cómo la mejoras.", hint: "My English isn't ... yet, but I ...", sample: "My English isn't perfect yet, but I study every day and I've improved a lot this year." },
            { other: "Where do you see yourself in five years?", goal: "Habla de tus objetivos.", hint: "I'd like to ... I'm going to ...", sample: "I'd like to be a restaurant supervisor. I'm going to keep learning English and wine service." },
          ],
          twist: "El entrevistador cambia al inglés rápido y te hace una pregunta difícil. Pide que la repita y gana tiempo con 'That's a good question...'.",
        },
        writing: {
          task: "Escribe una carta de presentación corta (80–100 palabras) para el puesto.",
          checklist: ["Puesto al que aplicas", "Experiencia (present perfect)", "Responsabilidades", "Motivación", "Cierre formal"],
          model:
            "Dear Hiring Manager, I am writing to apply for the position of Chef de Rang. I have worked as a waiter for five years, mainly in four-star hotels, where I have been responsible for the terrace and the pool bar. I enjoy working with international guests and I am improving my English every day. I would like to join your team because of its high standards. I look forward to hearing from you. Kind regards, Horacio Martínez.",
        },
      },
    ],
  },
  {
    id: "b1-problem-solving",
    level: "B1",
    topic: "hotel",
    title: "Explicar un problema y proponer soluciones",
    canDo: [
      "Puedo entender un problema explicado con detalle.",
      "Puedo proponer varias soluciones con if, could y might.",
      "Puedo hacer seguimiento y confirmar que el problema está resuelto.",
    ],
    phraseIds: [],
    missions: [
      {
        id: "b1-problem-solving-m1",
        title: "Una habitación con ruido",
        situation: "Un huésped baja a las 23:30 porque hay una fiesta en la habitación de al lado y no puede dormir.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Guest", en: "I'm sorry to bother you, but I can't sleep. The people next door are having a party.", es: "Siento molestar, pero no puedo dormir. Los de al lado están de fiesta." },
            { speaker: "Staff", en: "I'm very sorry. Which room are you in?", es: "Lo siento mucho. ¿En qué habitación está?" },
            { speaker: "Guest", en: "Room 312. I have an early flight tomorrow.", es: "La 312. Mañana tengo un vuelo temprano." },
            { speaker: "Staff", en: "I'll call them right now. If the noise doesn't stop, we could move you to a quieter room.", es: "Les llamo ahora mismo. Si el ruido no para, podríamos cambiarle a una habitación más tranquila." },
            { speaker: "Guest", en: "That might be better, actually.", es: "Quizás eso sea mejor, la verdad." },
            { speaker: "Staff", en: "No problem. Room 508 is free and it faces the garden. I'll also arrange a wake-up call for you.", es: "Sin problema. La 508 está libre y da al jardín. También le programo una llamada despertador." },
          ],
          questions: [
            { q: "¿Por qué no puede dormir?", options: ["Hace calor", "Hay una fiesta al lado", "La cama es incómoda"], answer: 1 },
            { q: "¿Qué solución final recibe?", options: ["Un descuento", "Cambio a la 508", "Tapones"], answer: 1 },
          ],
        },
        structure: {
          pattern: "If + presente, will/could + verbo · We could ... · It might ...",
          explanation:
            "Primer condicional para consecuencias reales: If it doesn't stop, I'll move you. Could para ofrecer opciones, might para posibilidades (quizás).",
          examples: [
            { en: "If you prefer, we could give you a late check-out.", es: "Si lo prefiere, podríamos darle salida tardía." },
            { en: "It might take a few minutes.", es: "Puede que tarde unos minutos." },
            { en: "If the air conditioning still doesn't work, I'll send maintenance.", es: "Si el aire sigue sin funcionar, enviaré a mantenimiento." },
          ],
          build: ["Propón dos soluciones a un huésped cuya ducha no tiene agua caliente.", "Explica qué pasará si no llega el taxi a tiempo."],
        },
        practice: {
          scenario: "Un huésped se queja de que el aire acondicionado no funciona.",
          turns: [
            { other: "The air conditioning in my room is broken. It's so hot!", goal: "Discúlpate y pide los datos.", hint: "I'm sorry to hear that. Which ...?", sample: "I'm so sorry to hear that. Which room are you in?" },
            { other: "Room 207. I've already tried the remote.", goal: "Explica qué vas a hacer y qué pasará si no funciona.", hint: "I'll send ... If it ..., we could ...", sample: "I'll send someone from maintenance now. If they can't fix it, we could move you to another room." },
            { other: "How long will it take?", goal: "Da un tiempo aproximado con might.", hint: "It might take ...", sample: "It might take about fifteen minutes. In the meantime, can I bring you a cold drink?" },
            { other: "OK, thanks.", goal: "Promete seguimiento.", hint: "I'll call you ... to check ...", sample: "You're welcome. I'll call you in twenty minutes to check that everything is OK." },
          ],
          twist: "No hay otras habitaciones libres. Propón otra solución (ventilador, descuento, otro servicio).",
        },
        writing: {
          task: "Escribe el email de seguimiento (60–80 palabras) al huésped al día siguiente.",
          checklist: ["Referencia al problema", "Disculpa", "Qué se hizo", "Pregunta si todo está bien", "Ofrecimiento final"],
          model:
            "Dear Ms Brown, I'm writing to apologise again for the noise last night. We have spoken to the guests in room 314, and we hope you slept well in your new room. If you need anything else before your flight, please let us know. We could also prepare a breakfast box for you, as the restaurant opens after you leave. Kind regards, Reception team.",
        },
      },
    ],
  },
];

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

const curriculum = { levels, topics, skills, units };

export default curriculum;
