// MODEL: Trucos para hispanohablantes: atajos de gramática, servicio y pronunciación.
//
// Cada truco:
//   id, title, emoji
//   category       → "grammar" | "service" | "hotel" (filtros de la pantalla)
//   focus          → "grammar" | "vocabulary" | "pronunciation" | "politeness"
//   level, unitIds → nivel y unidades del temario (src/data/curriculum.js) donde se usa
//   explanation    → la idea en español, corta
//   examples       → [{ spanish, english, pronunciation }]
//   commonMistakes → [{ wrong, right, why }] errores típicos de hispanohablantes
//   practice       → [{ prompt (es), answer (en) }] para comprobar que lo has pillado
//   tips           → la regla en una línea
const tricks = [
  {
    id: 1,
    title: "El truco del 'I had' (Tomé / Comí / Bebí)",
    emoji: "🍔",
    category: "grammar",
    focus: "grammar",
    level: "A2",
    unitIds: ["a2-day-off"],
    explanation:
      "Para contar lo que comiste, bebiste o cómo lo pasaste, los nativos casi nunca usan ate o drank: usan 'I had' (ai jad). Un solo verbo para comida, bebida y experiencias.",
    examples: [
      { spanish: "Bebí una cerveza.", english: "I had a beer.", pronunciation: "Ai jad a bíer" },
      { spanish: "Comí una hamburguesa.", english: "I had a burger.", pronunciation: "Ai jad a bér-guer" },
      { spanish: "Me lo pasé genial.", english: "I had a great time.", pronunciation: "Ai jad a gréit táim" },
      { spanish: "Desayuné tarde.", english: "I had breakfast late.", pronunciation: "Ai jad brék-fast léit" },
    ],
    commonMistakes: [
      { wrong: "I took a beer.", right: "I had a beer.", why: "'Tomar' algo de comer o beber es have, no take." },
      { wrong: "I passed a good time.", right: "I had a good time.", why: "'Pasarlo bien' = have a good time." },
    ],
    practice: [
      { prompt: "Comí paella con mis amigos.", answer: "I had paella with my friends." },
      { prompt: "Lo pasamos fatal.", answer: "We had a terrible time." },
    ],
    tips: "Comer, beber, pasarlo: had.",
  },
  {
    id: 2,
    title: "El truco del 'Like' (Es como...)",
    emoji: "🎯",
    category: "service",
    focus: "vocabulary",
    level: "A2",
    unitIds: ["a2-diet", "b1-recommend"],
    explanation:
      "Para explicar un plato o una bebida que el cliente no conoce (la sobrasada, la pomada de Menorca...), compáralo con algo que sí conoce: 'It's like...' (its láik). Luego añade una diferencia con 'but'.",
    examples: [
      { spanish: "Es como un gin-tonic.", english: "It's like a gin and tonic.", pronunciation: "Its láik a yin and tó-nic" },
      { spanish: "Es como un chorizo, pero se unta.", english: "It's like chorizo, but you spread it.", pronunciation: "Its láik cho-rí-so, bat yu spred it" },
      { spanish: "Es parecido a una margarita, pero más fuerte.", english: "It's similar to a margarita, but stronger.", pronunciation: "Its sí-mi-lar tu a mar-ga-rí-ta, bat stróng-guer" },
    ],
    commonMistakes: [
      { wrong: "Is like a pizza.", right: "It's like a pizza.", why: "El sujeto 'it' nunca se omite." },
      { wrong: "It's similar of a pizza.", right: "It's similar to a pizza.", why: "Similar va con to." },
    ],
    practice: [
      { prompt: "Explica el gazpacho: es como una sopa de tomate, pero fría.", answer: "It's like tomato soup, but cold." },
      { prompt: "Explica la horchata: es parecida a la leche de almendras, pero más dulce.", answer: "It's similar to almond milk, but sweeter." },
    ],
    tips: "It's like + algo conocido + but + diferencia.",
  },
  {
    id: 3,
    title: "El truco del 'Instead' (En vez de)",
    emoji: "🔄",
    category: "service",
    focus: "vocabulary",
    level: "A2",
    unitIds: ["a2-full-order"],
    explanation:
      "Cuando se acaba algo o el cliente quiere cambiar una guarnición, 'instead' (in-stéd) suaviza el 'no'. Al final de la frase va solo; delante de un nombre es 'instead of'.",
    examples: [
      { spanish: "No queda Fanta de naranja. ¿Le va bien de limón?", english: "We're out of orange Fanta. Would you like lemon instead?", pronunciation: "Uír aut ov ó-rench fán-ta. Wud yu láik lé-mon in-stéd?" },
      { spanish: "¿Puedo tomar ensalada en vez de patatas?", english: "Can I have salad instead of chips?", pronunciation: "Kan ai jav sá-lad in-stéd ov chips?" },
      { spanish: "No hay cerveza fría. ¿Agua con gas en su lugar?", english: "There's no cold beer left. Sparkling water instead?", pronunciation: "Ders nou kóuld bíer left. Spár-klin uó-ter in-stéd?" },
    ],
    commonMistakes: [
      { wrong: "Salad instead chips.", right: "Salad instead of chips.", why: "Delante de un nombre: instead of." },
      { wrong: "There is not orange Fanta.", right: "We're out of orange Fanta.", why: "'Se nos ha acabado' = we're out of; suena natural y profesional." },
    ],
    practice: [
      { prompt: "Se acabó el salmón. Ofrece la lubina en su lugar.", answer: "We're out of salmon. Would you like the sea bass instead?" },
      { prompt: "El cliente pide arroz en vez de puré.", answer: "Can I have rice instead of mashed potatoes?" },
    ],
    tips: "Al final: instead. Delante de nombre: instead of.",
  },
  {
    id: 4,
    title: "'Everything', no 'all' (Todo)",
    emoji: "✅",
    category: "service",
    focus: "grammar",
    level: "A2",
    unitIds: ["a2-full-order"],
    explanation:
      "En español decimos '¿Está todo bien?'. En inglés 'all' casi nunca va solo como sujeto: se usa 'everything' (év-ri-zing). 'All' funciona con un nombre detrás (all the tables) o en frases fijas (that's all).",
    examples: [
      { spanish: "¿Está todo bien?", english: "Is everything okay?", pronunciation: "Is év-ri-zing ou-kéi?" },
      { spanish: "Todo está incluido en el precio.", english: "Everything is included in the price.", pronunciation: "Év-ri-zing is in-klú-did in de práis" },
      { spanish: "Todas las mesas están reservadas.", english: "All the tables are booked.", pronunciation: "Ol de téi-bols ar bukt" },
      { spanish: "Eso es todo, gracias.", english: "That's all, thanks.", pronunciation: "Dats ol, zanks" },
    ],
    commonMistakes: [
      { wrong: "Is all okay?", right: "Is everything okay?", why: "Como sujeto se usa everything." },
      { wrong: "All is included.", right: "Everything is included.", why: "Igual: everything para 'todo'." },
    ],
    practice: [
      { prompt: "Pregunta si todo estaba bien con la cena.", answer: "Was everything okay with your dinner?" },
      { prompt: "Di que todos los postres son caseros.", answer: "All the desserts are home-made." },
    ],
    tips: "'Todo' solo = everything. 'Todos los...' = all the...",
  },
  {
    id: 5,
    title: "El 'please' va al final",
    emoji: "🙏",
    category: "service",
    focus: "politeness",
    level: "A1",
    unitIds: ["a1-welcome", "a1-drinks"],
    explanation:
      "En español el 'por favor' puede ir en cualquier sitio. En inglés lo natural es al final, y en servicio es casi obligatorio: sin él, una orden suena brusca. Combínalo con could you para máxima educación.",
    examples: [
      { spanish: "Un café, por favor.", english: "A coffee, please.", pronunciation: "A kó-fi, plis" },
      { spanish: "La cuenta, por favor.", english: "The bill, please.", pronunciation: "De bil, plis" },
      { spanish: "Síganme, por favor.", english: "Follow me, please.", pronunciation: "Fó-lou mi, plis" },
    ],
    commonMistakes: [
      { wrong: "Please, the bill.", right: "The bill, please.", why: "Suena más natural al final." },
      { wrong: "Sign here.", right: "Could you sign here, please?", why: "Una orden sin please suena seca al cliente." },
    ],
    practice: [
      { prompt: "Pide al cliente que espere un momento.", answer: "One moment, please." },
      { prompt: "Pide el número de habitación.", answer: "Your room number, please?" },
    ],
    tips: "Siempre al final: 'X, please.'",
  },
  {
    id: 6,
    title: "'Would you like', no 'Do you want'",
    emoji: "🎩",
    category: "service",
    focus: "politeness",
    level: "A1",
    unitIds: ["a1-drinks", "a2-full-order"],
    explanation:
      "'Do you want...?' es correcto, pero con clientes suena demasiado directo. 'Would you like...?' (wud yu láik) es la forma profesional de ofrecer. Ojo: 'Do you like...?' significa '¿Te gusta...?', no '¿Quieres...?'.",
    examples: [
      { spanish: "¿Quiere algo de beber?", english: "Would you like something to drink?", pronunciation: "Wud yu láik sám-zing tu drink?" },
      { spanish: "¿Quiere postre?", english: "Would you like a dessert?", pronunciation: "Wud yu láik a di-sért?" },
      { spanish: "¿Le gusta el vino tinto?", english: "Do you like red wine?", pronunciation: "Du yu láik red wáin?" },
    ],
    commonMistakes: [
      { wrong: "Do you like a coffee? (para ofrecer)", right: "Would you like a coffee?", why: "Do you like pregunta por gustos, no ofrece." },
      { wrong: "Would you like to a dessert?", right: "Would you like a dessert? / Would you like to see the dessert menu?", why: "'To' solo si sigue un verbo." },
    ],
    practice: [
      { prompt: "Ofrece más pan.", answer: "Would you like some more bread?" },
      { prompt: "Ofrece ver la carta de vinos.", answer: "Would you like to see the wine list?" },
    ],
    tips: "Ofrecer = Would you like...? · Gustos = Do you like...?",
  },
  {
    id: 7,
    title: "'Could you...?' para pedir cualquier cosa",
    emoji: "🪄",
    category: "hotel",
    focus: "politeness",
    level: "A2",
    unitIds: ["a2-payment", "a2-travel"],
    explanation:
      "Para pedirle algo al cliente (firmar, deletrear, esperar), 'Could you + verbo...?' (kud yu) es la fórmula comodín: educada, corta y siempre correcta. Recuerda: después de could no va 'to'.",
    examples: [
      { spanish: "¿Podría firmar aquí?", english: "Could you sign here, please?", pronunciation: "Kud yu sáin jíer, plis?" },
      { spanish: "¿Podría deletrear su apellido?", english: "Could you spell your surname?", pronunciation: "Kud yu spel yor sér-neim?" },
      { spanish: "¿Podría hablar un poco más despacio?", english: "Could you speak a bit more slowly?", pronunciation: "Kud yu spik a bit mor slóu-li?" },
    ],
    commonMistakes: [
      { wrong: "Could you to sign here?", right: "Could you sign here?", why: "Después de could, verbo sin to." },
      { wrong: "You can repeat?", right: "Could you repeat that, please?", why: "Las preguntas llevan el auxiliar delante." },
    ],
    practice: [
      { prompt: "Pide que te enseñe el pasaporte.", answer: "Could you show me your passport, please?" },
      { prompt: "Pide que te lo escriba aquí.", answer: "Could you write it here, please?" },
    ],
    tips: "Could you + verbo (sin to) + please?",
  },
  {
    id: 8,
    title: "'I'll...' para decisiones al momento",
    emoji: "⚡",
    category: "service",
    focus: "grammar",
    level: "A2",
    unitIds: ["a2-plans", "b1-complaint"],
    explanation:
      "Cuando decides o prometes algo en ese mismo instante, usa I'll (ail) + verbo: I'll check, I'll bring it, I'll be right back. Es el tiempo verbal más útil del camarero.",
    examples: [
      { spanish: "Lo compruebo con cocina.", english: "I'll check with the kitchen.", pronunciation: "Ail chek wiz de kí-chen" },
      { spanish: "Se lo traigo enseguida.", english: "I'll bring it right away.", pronunciation: "Ail bring it ráit a-uéi" },
      { spanish: "Vuelvo enseguida.", english: "I'll be right back.", pronunciation: "Ail bi ráit bak" },
    ],
    commonMistakes: [
      { wrong: "I bring it now.", right: "I'll bring it now.", why: "Para promesas inmediatas el inglés usa will." },
      { wrong: "I will to check.", right: "I'll check.", why: "Después de will, verbo sin to." },
    ],
    practice: [
      { prompt: "Promete cambiar el plato ahora mismo.", answer: "I'll change it straight away." },
      { prompt: "Di que llamas a tu compañero.", answer: "I'll call my colleague." },
    ],
    tips: "Decides ahora = I'll + verbo.",
  },
  {
    id: 9,
    title: "La -s de he/she/it",
    emoji: "🐍",
    category: "grammar",
    focus: "grammar",
    level: "A1",
    unitIds: ["a1-routine", "a1-about-me"],
    explanation:
      "Es el error número uno de los hispanohablantes. En presente, con he/she/it el verbo lleva -s: she works, he goes, it opens. Con does/doesn't, la -s desaparece porque ya la lleva el auxiliar.",
    examples: [
      { spanish: "La piscina abre a las nueve.", english: "The pool opens at nine.", pronunciation: "De pul óu-pens at náin" },
      { spanish: "Marta trabaja en recepción.", english: "Marta works in reception.", pronunciation: "Már-ta uerks in ri-sép-shon" },
      { spanish: "¿Abre el spa los lunes?", english: "Does the spa open on Mondays?", pronunciation: "Das de spa óu-pen on mán-deis?" },
    ],
    commonMistakes: [
      { wrong: "The restaurant close at eleven.", right: "The restaurant closes at eleven.", why: "It → closes." },
      { wrong: "Does she works today?", right: "Does she work today?", why: "Con does, el verbo sin -s." },
    ],
    practice: [
      { prompt: "El desayuno termina a las 10:30.", answer: "Breakfast finishes at half past ten." },
      { prompt: "El chef no habla inglés.", answer: "The chef doesn't speak English." },
    ],
    tips: "He/she/it + verbo-s. Does/doesn't + verbo sin -s.",
  },
  {
    id: 10,
    title: "'There is' / 'There are' = hay",
    emoji: "📍",
    category: "hotel",
    focus: "grammar",
    level: "A1",
    unitIds: ["a1-places"],
    explanation:
      "'Hay' no se dice con have: se dice there is (singular) o there are (plural). En pregunta se invierte: Is there...? Are there...? Para '¿dónde está?', usa it's/they're + lugar.",
    examples: [
      { spanish: "Hay un gimnasio en la primera planta.", english: "There's a gym on the first floor.", pronunciation: "Ders a yim on de férst flor" },
      { spanish: "Hay toallas en la piscina.", english: "There are towels at the pool.", pronunciation: "Der ar táu-els at de pul" },
      { spanish: "¿Hay aparcamiento?", english: "Is there a car park?", pronunciation: "Is der a kar park?" },
    ],
    commonMistakes: [
      { wrong: "Have a gym in the hotel.", right: "There's a gym in the hotel.", why: "'Hay' = there is/are, nunca have." },
      { wrong: "There is two pools.", right: "There are two pools.", why: "Con plural, there are." },
    ],
    practice: [
      { prompt: "Hay dos restaurantes en el hotel.", answer: "There are two restaurants in the hotel." },
      { prompt: "¿Hay wifi en la habitación?", answer: "Is there Wi-Fi in the room?" },
    ],
    tips: "Hay = there is / there are. Nunca have.",
  },
  {
    id: 11,
    title: "Thirteen o thirty: no te equivoques de precio",
    emoji: "🔢",
    category: "hotel",
    focus: "pronunciation",
    level: "A1",
    unitIds: ["a1-shopping", "a2-payment"],
    explanation:
      "13–19 llevan el acento al final (thir-TEEN, fif-TEEN) y una 'n' clara. 30–90 llevan el acento al principio (THIR-ty, FIF-ty). Un error aquí cambia la cuenta o la habitación. Si dudas, confirma: 'One-three or three-oh?'.",
    examples: [
      { spanish: "Son trece euros.", english: "That's thirteen euros.", pronunciation: "Dats zer-TÍIN iú-rous" },
      { spanish: "Son treinta euros.", english: "That's thirty euros.", pronunciation: "Dats ZÉR-ti iú-rous" },
      { spanish: "¿Quince o cincuenta?", english: "Fifteen or fifty?", pronunciation: "Fif-TÍIN or FÍF-ti?" },
    ],
    commonMistakes: [
      { wrong: "THIR-teen (acento al principio)", right: "thir-TEEN", why: "Si lo acentúas al principio, suena a thirty." },
      { wrong: "Room three hundred and five.", right: "Room three-oh-five.", why: "Las habitaciones se dicen dígito a dígito; el 0 es 'oh'." },
    ],
    practice: [
      { prompt: "Di 17 € y luego 70 €.", answer: "Seventeen euros. Seventy euros." },
      { prompt: "Confirma si es la habitación 113 o la 130.", answer: "Is it room one-one-three or one-three-oh?" },
    ],
    tips: "-TEEN acento al final; -ty acento al principio.",
  },
  {
    id: 12,
    title: "Las tres -ed del pasado",
    emoji: "🔊",
    category: "grammar",
    focus: "pronunciation",
    level: "A2",
    unitIds: ["a2-day-off"],
    explanation:
      "La -ed casi nunca se pronuncia 'ed'. Suena /t/ tras sonidos sordos (worked = uerkt), /d/ tras sonoros (played = pleid) y solo /id/ tras t o d (wanted = uón-tid). Si dices 'uorked' con dos sílabas, suena muy extranjero.",
    examples: [
      { spanish: "Trabajé hasta tarde.", english: "I worked late.", pronunciation: "Ai uerkt léit" },
      { spanish: "Limpié la terraza.", english: "I cleaned the terrace.", pronunciation: "Ai klind de té-ras" },
      { spanish: "Esperé veinte minutos.", english: "I waited twenty minutes.", pronunciation: "Ai uéi-tid tuén-ti mí-nits" },
    ],
    commonMistakes: [
      { wrong: "work-ED (dos sílabas)", right: "workt (una sílaba)", why: "Solo hay sílaba extra después de t o d." },
      { wrong: "I watch the match yesterday.", right: "I watched the match yesterday.", why: "Aunque suene suave, la -ed tiene que estar." },
    ],
    practice: [
      { prompt: "Pronuncia: stopped, opened, needed.", answer: "stopt, óu-pend, ní-did" },
      { prompt: "Ayer ayudé a un compañero nuevo.", answer: "Yesterday I helped a new colleague." },
    ],
    tips: "-ed = /t/ o /d/. Solo /id/ después de t o d.",
  },
  {
    id: 13,
    title: "La 'e' fantasma: Spain, no 'Espain'",
    emoji: "👻",
    category: "service",
    focus: "pronunciation",
    level: "A1",
    unitIds: ["a1-about-me", "a1-welcome"],
    explanation:
      "Los hispanohablantes añadimos una 'e' antes de s + consonante: 'espain', 'estill', 'esparkling'. En inglés la palabra empieza directamente con la 's': ssspain. Truco: alarga la s como una serpiente antes de la consonante.",
    examples: [
      { spanish: "Soy de España.", english: "I'm from Spain.", pronunciation: "Aim from ssspéin" },
      { spanish: "¿Agua sin gas o con gas?", english: "Still or sparkling water?", pronunciation: "Ssstil or ssspár-klin uó-ter?" },
      { spanish: "Soy estudiante de inglés.", english: "I'm a student of English.", pronunciation: "Aim a ssstiú-dent ov ín-glish" },
    ],
    commonMistakes: [
      { wrong: "Espanish", right: "Spanish (ssspá-nish)", why: "No hay 'e' delante de s + consonante." },
      { wrong: "Estreet", right: "Street (ssstrit)", why: "Igual en todas: stop, stay, steak, spoon." },
    ],
    practice: [
      { prompt: "Pronuncia: steak, spoon, staff, stairs.", answer: "ssstéik, ssspun, ssstaf, ssstérs" },
      { prompt: "Las escaleras están a la izquierda.", answer: "The stairs are on the left." },
    ],
    tips: "S + consonante: empieza con la s, sin 'e'.",
  },
  {
    id: 14,
    title: "Falsos amigos de la hostelería",
    emoji: "🎭",
    category: "hotel",
    focus: "vocabulary",
    level: "A2",
    unitIds: ["a2-diet", "b1-problem-solving"],
    explanation:
      "Palabras que parecen españolas pero significan otra cosa. En sala y recepción pueden crear situaciones muy raras: 'constipated' no es resfriado y 'carpet' no es carpeta.",
    examples: [
      { spanish: "Estoy resfriado.", english: "I've got a cold.", pronunciation: "Aiv got a kóuld" },
      { spanish: "En realidad, está cerrado.", english: "Actually, it's closed.", pronunciation: "Ák-chu-a-li, its klóusd" },
      { spanish: "Es un chico muy sensato.", english: "He's a very sensible guy.", pronunciation: "Jis a vé-ri sén-si-bol gai" },
      { spanish: "La salida está a la derecha.", english: "The exit is on the right.", pronunciation: "De ék-sit is on de ráit" },
    ],
    commonMistakes: [
      { wrong: "I'm constipated. (= resfriado)", right: "I've got a cold.", why: "Constipated = estreñido." },
      { wrong: "Actually we are full. (= actualmente)", right: "At the moment we are full.", why: "Actually = en realidad; actualmente = currently / at the moment." },
      { wrong: "Can I assist to the meeting?", right: "Can I attend the meeting?", why: "Assist = ayudar; asistir = attend." },
      { wrong: "She's very sensible to gluten.", right: "She's very sensitive to gluten.", why: "Sensible = sensato; sensible (español) = sensitive." },
    ],
    practice: [
      { prompt: "Actualmente no tenemos habitaciones libres.", answer: "At the moment we don't have any rooms available." },
      { prompt: "Es muy sensible a la lactosa.", answer: "He's very sensitive to lactose." },
    ],
    tips: "actually ≠ actualmente · sensible ≠ sensible · constipated ≠ constipado.",
  },
  {
    id: 15,
    title: "'Make' o 'do'",
    emoji: "🛠️",
    category: "grammar",
    focus: "vocabulary",
    level: "A2",
    unitIds: ["a2-day-off", "a2-plans"],
    explanation:
      "Los dos son 'hacer'. Make = crear o producir algo (make a reservation, make a cocktail, make a mistake). Do = tareas y actividades (do the laundry, do a shift, do your best). Aprende las combinaciones de tu trabajo de memoria.",
    examples: [
      { spanish: "Quiero hacer una reserva.", english: "I'd like to make a reservation.", pronunciation: "Aid láik tu méik a re-ser-véi-shon" },
      { spanish: "Te preparo un cóctel.", english: "I'll make you a cocktail.", pronunciation: "Ail méik yu a kók-teil" },
      { spanish: "Hice la colada.", english: "I did my laundry.", pronunciation: "Ai did mai lón-dri" },
      { spanish: "Hago turno doble mañana.", english: "I'm doing a double shift tomorrow.", pronunciation: "Aim dú-ing a dá-bol shift tu-mó-rou" },
    ],
    commonMistakes: [
      { wrong: "I want to do a reservation.", right: "I want to make a reservation.", why: "Reserva = make." },
      { wrong: "I made a mistake → I did a mistake.", right: "I made a mistake.", why: "Error = make." },
    ],
    practice: [
      { prompt: "Cometí un error con la cuenta.", answer: "I made a mistake with the bill." },
      { prompt: "Hoy hago el turno de noche.", answer: "Today I'm doing the night shift." },
    ],
    tips: "Make = crear (reserva, café, error). Do = tareas (turno, colada, deberes).",
  },
  {
    id: 16,
    title: "For, since y ago",
    emoji: "⏳",
    category: "grammar",
    focus: "grammar",
    level: "B1",
    unitIds: ["b1-experiences", "b1-work-story"],
    explanation:
      "Las tres traducen 'hace' o 'desde'. For + periodo (for three years), since + momento de inicio (since 2021), ago + periodo, con pasado simple (two years ago). Con for/since y algo que sigue hoy, usa present perfect.",
    examples: [
      { spanish: "Trabajo aquí desde hace tres años.", english: "I've worked here for three years.", pronunciation: "Aiv uerkt jíer for zri yíers" },
      { spanish: "Vivo en España desde 2019.", english: "I've lived in Spain since 2019.", pronunciation: "Aiv livd in spéin sins tu-záu-send-náin-tíin" },
      { spanish: "Empecé hace dos años.", english: "I started two years ago.", pronunciation: "Ai stár-tid tu yíers a-góu" },
    ],
    commonMistakes: [
      { wrong: "I work here since three years.", right: "I've worked here for three years.", why: "Periodo = for, y present perfect." },
      { wrong: "I started since two years.", right: "I started two years ago.", why: "Con pasado simple, ago al final." },
    ],
    practice: [
      { prompt: "Conozco a Marta desde 2020.", answer: "I've known Marta since 2020." },
      { prompt: "Llegó hace diez minutos.", answer: "He arrived ten minutes ago." },
    ],
    tips: "for + periodo · since + momento · periodo + ago.",
  },
  {
    id: 17,
    title: "Already, yet y just en el cambio de turno",
    emoji: "🔁",
    category: "service",
    focus: "grammar",
    level: "B1",
    unitIds: ["b1-experiences"],
    explanation:
      "Tres palabras para pasar información de las mesas: already (ya, en afirmativas), yet (ya/todavía, en preguntas y negativas, al final) y just (acaba de). Van con present perfect.",
    examples: [
      { spanish: "La mesa 5 ya ha pagado.", english: "Table 5 has already paid.", pronunciation: "Téi-bol fáiv jas ol-ré-di peid" },
      { spanish: "¿Han pedido ya?", english: "Have they ordered yet?", pronunciation: "Jav dei ór-derd yet?" },
      { spanish: "Todavía no han pedido.", english: "They haven't ordered yet.", pronunciation: "Dei já-vent ór-derd yet" },
      { spanish: "Acaban de sentarse.", english: "They've just sat down.", pronunciation: "Deiv yast sat daun" },
    ],
    commonMistakes: [
      { wrong: "They didn't order yet.", right: "They haven't ordered yet.", why: "Con yet, present perfect (en inglés británico)." },
      { wrong: "They have yet ordered.", right: "They have already ordered.", why: "Yet solo en preguntas y negativas, y al final." },
    ],
    practice: [
      { prompt: "Acabo de limpiar la mesa 3.", answer: "I've just cleaned table 3." },
      { prompt: "¿Ha llegado ya el chef?", answer: "Has the chef arrived yet?" },
    ],
    tips: "already (sí) · yet (¿? y no, al final) · just (acaba de).",
  },
  {
    id: 18,
    title: "Suavizadores: 'I'm afraid...'",
    emoji: "🪶",
    category: "service",
    focus: "politeness",
    level: "B1",
    unitIds: ["b1-complaint", "b1-problem-solving"],
    explanation:
      "Para dar una mala noticia sin sonar brusco, empieza con un suavizador: I'm afraid (me temo que), Unfortunately (por desgracia), I'm sorry, but... Y termina siempre con una alternativa.",
    examples: [
      { spanish: "Me temo que la cocina está cerrada.", english: "I'm afraid the kitchen is closed.", pronunciation: "Aim a-fréid de kí-chen is klóusd" },
      { spanish: "Por desgracia, no quedan mesas en la terraza.", english: "Unfortunately, there are no tables left on the terrace.", pronunciation: "An-fór-chu-nat-li, der ar nou téi-bols left on de té-ras" },
      { spanish: "Lo siento, pero no aceptamos efectivo. ¿Lo cargo a la habitación?", english: "I'm sorry, but we don't take cash. Shall I charge it to your room?", pronunciation: "Aim só-ri, bat ui dount téik kash. Shal ai charch it tu yor rum?" },
    ],
    commonMistakes: [
      { wrong: "No. Kitchen closed.", right: "I'm afraid the kitchen is closed, but we have sandwiches at the bar.", why: "Sin suavizador ni alternativa suena maleducado." },
      { wrong: "I'm afraid of the kitchen is closed.", right: "I'm afraid the kitchen is closed.", why: "En este sentido, I'm afraid va sin of." },
    ],
    practice: [
      { prompt: "Me temo que el spa está completo hoy. Ofrece mañana.", answer: "I'm afraid the spa is fully booked today. Would tomorrow be okay?" },
      { prompt: "Por desgracia, el aire acondicionado no funciona.", answer: "Unfortunately, the air conditioning isn't working." },
    ],
    tips: "Suavizador + mala noticia + alternativa.",
  },
  {
    id: 19,
    title: "'Get', el verbo comodín",
    emoji: "🃏",
    category: "grammar",
    focus: "vocabulary",
    level: "B1",
    unitIds: ["a2-travel", "b1-problem-solving"],
    explanation:
      "Get cambia de significado según lo que lleve detrás: conseguir/traer (get you a drink), llegar (get to the station), volverse (get hot, get better), coger transporte (get the bus). Si no sabes un verbo, get suele salvarte.",
    examples: [
      { spanish: "¿Le traigo algo?", english: "Can I get you anything?", pronunciation: "Kan ai guet yu é-ni-zing?" },
      { spanish: "¿Cómo llego a la playa?", english: "How do I get to the beach?", pronunciation: "Jau du ai guet tu de bich?" },
      { spanish: "Se pone muy lleno a las dos.", english: "It gets really busy at two.", pronunciation: "It guets rí-li bí-si at tu" },
      { spanish: "Coja el autobús número 5.", english: "Get the number 5 bus.", pronunciation: "Guet de nám-ber fáiv bas" },
    ],
    commonMistakes: [
      { wrong: "How can I arrive to the beach?", right: "How can I get to the beach?", why: "Para direcciones, get to suena mucho más natural." },
      { wrong: "It becomes very hot at noon.", right: "It gets very hot at noon.", why: "Para cambios de estado cotidianos, get." },
    ],
    practice: [
      { prompt: "¿Le traigo otra copa?", answer: "Can I get you another glass?" },
      { prompt: "Se tarda diez minutos en llegar.", answer: "It takes ten minutes to get there." },
    ],
    tips: "get + cosa = traer · get to = llegar · get + adjetivo = ponerse.",
  },
  {
    id: 20,
    title: "Comparar en 2 segundos",
    emoji: "⚖️",
    category: "service",
    focus: "grammar",
    level: "B1",
    unitIds: ["b1-recommend"],
    explanation:
      "Adjetivo corto: +er / the +est (cheaper, the cheapest). Largo: more / the most (more popular, the most popular). Irregulares: good → better → the best; bad → worse → the worst. Para recomendar: 'I'd recommend... It's lighter than...'.",
    examples: [
      { spanish: "La lubina es más ligera que el cordero.", english: "The sea bass is lighter than the lamb.", pronunciation: "De si bas is lái-ter dan de lam" },
      { spanish: "Es el plato más popular.", english: "It's the most popular dish.", pronunciation: "Its de moust pó-piu-lar dish" },
      { spanish: "Este vino es mejor con pescado.", english: "This wine is better with fish.", pronunciation: "Dis wáin is bé-ter wiz fish" },
    ],
    commonMistakes: [
      { wrong: "More good / more cheap", right: "Better / cheaper", why: "Irregulares y cortos no llevan more." },
      { wrong: "The best of the city", right: "The best in the city", why: "Superlativo + lugar = in." },
    ],
    practice: [
      { prompt: "La terraza es más tranquila que el salón.", answer: "The terrace is quieter than the main room." },
      { prompt: "Es el mejor restaurante del pueblo.", answer: "It's the best restaurant in the village." },
    ],
    tips: "Corto: -er. Largo: more. Good: better.",
  },
  {
    id: 21,
    title: "'If' + presente, nunca 'if' + will",
    emoji: "🔀",
    category: "hotel",
    focus: "grammar",
    level: "B1",
    unitIds: ["b1-problem-solving"],
    explanation:
      "Para ofrecer soluciones con condiciones: If + presente, will/could + verbo. Igual que en español 'si llueve, cerraremos' (no 'si lloverá'). Unless = a menos que.",
    examples: [
      { spanish: "Si el ruido no para, le cambiaremos de habitación.", english: "If the noise doesn't stop, we'll move you to another room.", pronunciation: "If de nois dá-sent stop, uil muv yu tu a-ná-der rum" },
      { spanish: "Si lo prefiere, podríamos darle salida tardía.", english: "If you prefer, we could give you a late check-out.", pronunciation: "If yu pri-fér, ui kud guiv yu a léit chek-aut" },
      { spanish: "Le llamamos un taxi, a menos que prefiera caminar.", english: "We'll call you a taxi, unless you'd rather walk.", pronunciation: "Uil kol yu a ták-si, an-lés yud rá-der uok" },
    ],
    commonMistakes: [
      { wrong: "If it will rain, we will close the terrace.", right: "If it rains, we'll close the terrace.", why: "Después de if, presente." },
      { wrong: "Unless you don't want...", right: "Unless you want... / If you don't want...", why: "Unless ya es negativo." },
    ],
    practice: [
      { prompt: "Si necesita algo, llámeme.", answer: "If you need anything, just call me." },
      { prompt: "Si no funciona, enviaré a mantenimiento.", answer: "If it doesn't work, I'll send maintenance." },
    ],
    tips: "If + presente → will / could.",
  },
  {
    id: 22,
    title: "Conectores que suben tu nivel",
    emoji: "🔗",
    category: "grammar",
    focus: "grammar",
    level: "B1",
    unitIds: ["b1-opinions", "b1-work-story"],
    explanation:
      "Lo que más diferencia un A2 de un B1 es unir ideas. Aprende cinco: because (porque), so (así que), however (sin embargo), although (aunque) y for example. Con ellos tus respuestas pasan de frases sueltas a argumentos.",
    examples: [
      { spanish: "Me gusta este trabajo porque conozco gente.", english: "I like this job because I meet people.", pronunciation: "Ai láik dis yob bi-kós ai mit pí-pol" },
      { spanish: "Estaba lleno, así que esperamos.", english: "It was full, so we waited.", pronunciation: "It uos ful, sou ui uéi-tid" },
      { spanish: "Aunque es duro, merece la pena.", english: "Although it's hard, it's worth it.", pronunciation: "Ol-dóu its jard, its uerz it" },
      { spanish: "Pagan bien. Sin embargo, los horarios son malos.", english: "The pay is good. However, the hours are bad.", pronunciation: "De pei is gud. Jau-é-ver, di áu-ers ar bad" },
    ],
    commonMistakes: [
      { wrong: "Although it's hard, but I like it.", right: "Although it's hard, I like it.", why: "Although y but no van juntos." },
      { wrong: "However I like it, it's hard.", right: "Although I like it, it's hard.", why: "However empieza una frase nueva; although une dos ideas." },
    ],
    practice: [
      { prompt: "Estudio inglés porque quiero un trabajo mejor.", answer: "I study English because I want a better job." },
      { prompt: "Aunque estaba cansado, terminé el turno.", answer: "Although I was tired, I finished the shift." },
    ],
    tips: "because · so · however · although · for example.",
  },
  {
    id: 23,
    title: "Las vocales del deletreo",
    emoji: "🔤",
    category: "hotel",
    focus: "pronunciation",
    level: "A2",
    unitIds: ["a2-payment", "a2-travel"],
    explanation:
      "En recepción deletreas apellidos a diario. Las letras que más confunden al hispanohablante son las vocales y algunas consonantes: A (ei), E (i), I (ai), O (ou), U (iu), G (yi), J (yei), H (eich), R (ar), W (dá-bol-iu), Y (uai).",
    examples: [
      { spanish: "García: G-A-R-C-I-A", english: "G, A, R, C, I, A.", pronunciation: "Yi, ei, ar, si, ai, ei" },
      { spanish: "Jiménez: J-I-M-E-N-E-Z", english: "J, I, M, E, N, E, Z.", pronunciation: "Yei, ai, em, i, en, i, sed (UK) / si (US)" },
      { spanish: "Doble ele, por favor.", english: "Double L, please.", pronunciation: "Dá-bol el, plis" },
    ],
    commonMistakes: [
      { wrong: "A = 'a', E = 'e', I = 'i'", right: "A = ei, E = i, I = ai", why: "Las vocales inglesas suenan diferente a las españolas." },
      { wrong: "Decir las dos letras iguales seguidas: L, L", right: "Double L", why: "Para letras repetidas se dice double." },
    ],
    practice: [
      { prompt: "Deletrea MARTÍNEZ.", answer: "M, A, R, T, I, N, E, Z (em, ei, ar, ti, ai, en, i, sed)" },
      { prompt: "Deletrea WILLIAMS.", answer: "W, I, double L, I, A, M, S" },
    ],
    tips: "A = ei · E = i · I = ai · letras dobles = double.",
  },
  {
    id: 24,
    title: "No digas 'I am agree'",
    emoji: "🙅",
    category: "grammar",
    focus: "grammar",
    level: "B1",
    unitIds: ["b1-opinions"],
    explanation:
      "Agree es un verbo: I agree / I don't agree. Lo mismo pasa con otros 'estar + adjetivo' del español que en inglés son verbos o llevan otra estructura: depender (it depends), tener razón (you're right), tener X años (I'm X).",
    examples: [
      { spanish: "Estoy de acuerdo contigo.", english: "I agree with you.", pronunciation: "Ai a-grí wiz yu" },
      { spanish: "No estoy de acuerdo del todo.", english: "I don't completely agree.", pronunciation: "Ai dount kom-plít-li a-grí" },
      { spanish: "Depende del tiempo.", english: "It depends on the weather.", pronunciation: "It di-pénds on de ué-der" },
      { spanish: "Tienes razón.", english: "You're right.", pronunciation: "Yor ráit" },
    ],
    commonMistakes: [
      { wrong: "I am agree.", right: "I agree.", why: "Agree ya es el verbo." },
      { wrong: "Depends of the day.", right: "It depends on the day.", why: "Sujeto it + depend on." },
      { wrong: "You have reason.", right: "You're right.", why: "'Tener razón' = be right." },
    ],
    practice: [
      { prompt: "No estoy de acuerdo con eso.", answer: "I don't agree with that." },
      { prompt: "Depende del cliente.", answer: "It depends on the customer." },
    ],
    tips: "I agree · it depends on · you're right.",
  },
];

export default tricks;
