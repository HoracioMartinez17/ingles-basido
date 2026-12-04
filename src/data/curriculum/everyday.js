// MODEL: Unidades de vida cotidiana para poder mantener una conversación fuera del trabajo:
// familia, tiempo libre, small talk, llamadas y cómo mantener viva una charla.
// Mismo formato que a1.js / a2.js / b1.js (descrito en src/data/curriculum.js).
// curriculum.js las coloca al final de cada nivel.

const a1 = [
  {
    id: "a1-family",
    level: "A1",
    topic: "social",
    title: "Mi familia y mis amigos",
    summary: "Hablar de tu familia y tus amigos: quiénes son, cómo son y qué hacéis juntos.",
    canDo: [
      "Puedo decir quién hay en mi familia y cuántos años tienen.",
      "Puedo describir a una persona con dos o tres adjetivos.",
      "Puedo preguntar a alguien por su familia y sus amigos.",
    ],
    phraseIds: [],
    vocabulary: [
      { en: "parents / mum / dad", es: "padres / mamá / papá" },
      { en: "brother / sister", es: "hermano / hermana" },
      { en: "older / younger", es: "mayor / menor" },
      { en: "only child", es: "hijo único / hija única" },
      { en: "grandparents", es: "abuelos" },
      { en: "uncle / aunt / cousin", es: "tío / tía / primo, prima" },
      { en: "nephew / niece", es: "sobrino / sobrina" },
      { en: "partner / boyfriend / girlfriend", es: "pareja / novio / novia" },
      { en: "best friend", es: "mejor amigo / amiga" },
      { en: "funny / quiet / friendly / kind", es: "gracioso / tranquilo / simpático / amable" },
      { en: "get on well with", es: "llevarse bien con" },
      { en: "look like", es: "parecerse (físicamente) a" },
    ],
    missions: [
      {
        id: "a1-family-m1",
        title: "Cena con un compañero de piso",
        situation:
          "Liam, tu nuevo compañero de piso irlandés, ve una foto en tu móvil y te pregunta por tu familia mientras cenáis.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Liam", en: "Nice photo! Who are all these people?", es: "¡Qué foto tan bonita! ¿Quién es toda esta gente?" },
            { speaker: "You", en: "That's my family. These are my parents, and this is my sister.", es: "Es mi familia. Estos son mis padres y esta es mi hermana." },
            { speaker: "Liam", en: "Is she older or younger than you?", es: "¿Es mayor o menor que tú?" },
            { speaker: "You", en: "She's older. She's thirty-four and she has two kids.", es: "Es mayor. Tiene treinta y cuatro años y tiene dos hijos." },
            { speaker: "Liam", en: "So you're an uncle! What are they like?", es: "¡Así que eres tío! ¿Cómo son?" },
            { speaker: "You", en: "They're very funny. My nephew is six and my niece is three.", es: "Son muy graciosos. Mi sobrino tiene seis años y mi sobrina tres." },
            { speaker: "Liam", en: "Do your parents live near here?", es: "¿Tus padres viven cerca de aquí?" },
            { speaker: "You", en: "No, they live in a small town. I visit them once a month.", es: "No, viven en un pueblo pequeño. Los visito una vez al mes." },
            { speaker: "Liam", en: "I'm an only child, so I always wanted a big family.", es: "Yo soy hijo único, así que siempre quise una familia grande." },
            { speaker: "You", en: "Really? Do you get on well with your parents?", es: "¿De verdad? ¿Te llevas bien con tus padres?" },
            { speaker: "Liam", en: "Yes, very well. My mum calls me every Sunday!", es: "Sí, muy bien. ¡Mi madre me llama todos los domingos!" },
          ],
          questions: [
            { type: "choice", q: "¿Cuántos años tiene la hermana?", options: ["24", "34", "43"], answer: 1 },
            { type: "choice", q: "¿Cada cuánto visita a sus padres?", options: ["Cada semana", "Una vez al mes", "En Navidad"], answer: 1 },
            { type: "true-false", q: "Liam tiene muchos hermanos.", answer: false },
            { type: "true-false", q: "La madre de Liam le llama los domingos.", answer: true },
          ],
        },
        structure: {
          pattern: "I have / I've got… · He's / She's + edad · What is she like? · older / younger than",
          explanation:
            "Para la familia usamos have (o have got): I have two brothers. La edad va con to be, nunca con have: She's thirty-four. 'What is he like?' pregunta cómo es una persona (carácter); 'What does he look like?' pregunta por el físico. Para comparar edad: older than / younger than.",
          examples: [
            { en: "I have one brother and two sisters.", es: "Tengo un hermano y dos hermanas." },
            { en: "My brother is two years younger than me.", es: "Mi hermano es dos años menor que yo." },
            { en: "What is your best friend like? — She's kind and very funny.", es: "¿Cómo es tu mejor amiga? — Es amable y muy graciosa." },
            { en: "I look like my dad.", es: "Me parezco a mi padre." },
          ],
          commonMistakes: [
            { wrong: "My sister has thirty years.", right: "My sister is thirty.", why: "La edad se dice con to be, no con have." },
            { wrong: "I have two brothers and one sister… they are my brothers.", right: "I have two brothers and one sister. They're my siblings.", why: "'Brothers' son solo chicos; para hermanos de ambos sexos: siblings (o brothers and sisters)." },
            { wrong: "How is your father? (para saber cómo es)", right: "What is your father like?", why: "'How is he?' pregunta qué tal está; 'What is he like?' cómo es." },
            { wrong: "My parents lives in Málaga.", right: "My parents live in Málaga.", why: "Parents es plural: el verbo no lleva -s." },
          ],
          build: [
            "Di cuántos hermanos tienes y si son mayores o menores.",
            "Describe a tu mejor amigo o amiga con dos adjetivos.",
            "Pregúntale a alguien por su familia.",
          ],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con is, has o have.",
            items: [
              { text: "My brother ___ twenty-five.", answer: "is" },
              { text: "I ___ two cousins in London.", answer: "have" },
              { text: "My sister ___ a little boy.", answer: "has" },
              { text: "What ___ your mum like?", answer: "is" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena la frase.",
            items: [
              { words: ["is", "younger", "My", "sister", "than", "me"], answer: "My sister is younger than me" },
              { words: ["What", "your", "like", "is", "best friend"], answer: "What is your best friend like" },
              { words: ["I", "my", "look", "mum", "like"], answer: "I look like my mum" },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "My father has sixty years.", answer: "My father is sixty." },
              { prompt: "My grandparents lives in a village.", answer: "My grandparents live in a village." },
              { prompt: "How is your sister? She's tall and funny.", answer: "What is your sister like? She's tall and funny." },
            ],
          },
        ],
        practice: {
          scenario: "Un compañero nuevo del trabajo quiere conocerte mejor.",
          turns: [
            { other: "Do you have any brothers or sisters?", goal: "Di cuántos tienes y su edad.", hint: "Yes, I have… He's / She's…", sample: "Yes, I have one sister. She's thirty-four." },
            { other: "What is she like?", goal: "Descríbela con dos adjetivos.", hint: "She's… and…", sample: "She's very kind and a bit crazy!" },
            { other: "Do you see your family often?", goal: "Responde con frecuencia.", hint: "I see them… a week / a month", sample: "Not very often. I see them once a month." },
            { other: "And who is your best friend?", goal: "Habla de un amigo y lo que hacéis juntos.", hint: "My best friend is… We usually…", sample: "My best friend is Carlos. We usually play football on Sundays." },
          ],
          twist: "Ahora pregúntale tú a tu compañero por su familia y reacciona a cada respuesta (Really? / That's nice!).",
        },
        writing: {
          task: "Escribe un mensaje de 5–7 frases a un amigo de un intercambio de idiomas presentándole a tu familia.",
          checklist: ["Edad con to be", "older / younger than", "Dos adjetivos de carácter", "Una frase con 'I look like…'"],
          model:
            "Hi Emma! Here is a photo of my family. My parents are sixty and sixty-two and they live in a small town. I have one sister. She's older than me and she has two kids. She's very kind and funny. People say I look like my dad. What about you? Do you have a big family?",
        },
      },
    ],
  },
];

const a2 = [
  {
    id: "a2-free-time",
    level: "A2",
    topic: "social",
    title: "Tiempo libre y gustos",
    summary: "Hablar de aficiones: qué te gusta, qué no, cada cuánto y desde cuándo.",
    canDo: [
      "Puedo decir qué me gusta hacer y qué no, con razones.",
      "Puedo decir con qué frecuencia y desde cuándo hago algo.",
      "Puedo proponer hacer algo juntos y responder a una propuesta.",
    ],
    phraseIds: [],
    vocabulary: [
      { en: "I'm into… / I'm keen on…", es: "Me gusta mucho… / Me interesa…" },
      { en: "I'm not a big fan of…", es: "No me entusiasma…" },
      { en: "I can't stand…", es: "No soporto…" },
      { en: "go hiking / running / cycling", es: "hacer senderismo / correr / ir en bici" },
      { en: "watch series", es: "ver series" },
      { en: "play the guitar", es: "tocar la guitarra" },
      { en: "hang out with friends", es: "quedar / salir con amigos" },
      { en: "free time / spare time", es: "tiempo libre" },
      { en: "relaxing / boring / exciting", es: "relajante / aburrido / emocionante" },
      { en: "since 2019 / for three years", es: "desde 2019 / desde hace tres años" },
      { en: "Do you fancy…?", es: "¿Te apetece…?" },
      { en: "I'd love to!", es: "¡Me encantaría!" },
    ],
    missions: [
      {
        id: "a2-free-time-m1",
        title: "El grupo de senderismo",
        situation:
          "Te has apuntado a un grupo de senderismo para conocer gente. En el primer descanso, Ana te pregunta qué haces en tu tiempo libre.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Ana", en: "So, is this your first time with the group?", es: "¿Es tu primera vez con el grupo?" },
            { speaker: "You", en: "Yes, it is. I love being outside, but I usually go alone.", es: "Sí. Me encanta estar al aire libre, pero normalmente voy solo." },
            { speaker: "Ana", en: "What else do you do in your free time?", es: "¿Qué más haces en tu tiempo libre?" },
            { speaker: "You", en: "I'm really into cooking. I try a new recipe every weekend.", es: "Me gusta mucho cocinar. Pruebo una receta nueva cada fin de semana." },
            { speaker: "Ana", en: "Oh, nice! I can't cook at all. Do you play any sports?", es: "¡Qué bien! Yo no sé cocinar nada. ¿Haces algún deporte?" },
            { speaker: "You", en: "I play padel twice a week. I've played for three years.", es: "Juego al pádel dos veces por semana. Juego desde hace tres años." },
            { speaker: "Ana", en: "I've never tried padel. Is it difficult?", es: "Nunca he probado el pádel. ¿Es difícil?" },
            { speaker: "You", en: "Not really. It's easy to learn and it's a lot of fun.", es: "No mucho. Es fácil de aprender y es muy divertido." },
            { speaker: "Ana", en: "I'm not a big fan of sports, but I'd like to try.", es: "No me entusiasman los deportes, pero me gustaría probar." },
            { speaker: "You", en: "Do you fancy coming on Thursday? We need a fourth player.", es: "¿Te apetece venir el jueves? Nos falta un cuarto jugador." },
            { speaker: "Ana", en: "I'd love to! Send me the details.", es: "¡Me encantaría! Mándame los detalles." },
          ],
          questions: [
            { type: "choice", q: "¿Qué hace cada fin de semana?", options: ["Correr", "Probar una receta nueva", "Ver series"], answer: 1 },
            { type: "choice", q: "¿Desde cuándo juega al pádel?", options: ["Un año", "Tres años", "Desde niño"], answer: 1 },
            { type: "true-false", q: "A Ana le encantan los deportes.", answer: false },
            { type: "true-false", q: "Ana acepta jugar el jueves.", answer: true },
          ],
        },
        structure: {
          pattern: "like / love / enjoy / can't stand + -ing · for (+ tiempo) / since (+ momento) · Do you fancy + -ing?",
          explanation:
            "Después de like, love, enjoy, hate y can't stand el verbo va en -ing: I enjoy cooking. Para decir desde cuándo haces algo que sigues haciendo se usa el present perfect: I've played padel for three years (desde hace) / since 2021 (desde). Para proponer algo informal: Do you fancy + -ing…? o Why don't we…?",
          examples: [
            { en: "I really enjoy reading before bed.", es: "Disfruto mucho leyendo antes de dormir." },
            { en: "I can't stand waiting in queues.", es: "No soporto hacer cola." },
            { en: "I've lived here since 2020.", es: "Vivo aquí desde 2020." },
            { en: "Do you fancy going for a coffee after this?", es: "¿Te apetece tomar un café después?" },
          ],
          commonMistakes: [
            { wrong: "I like very much cooking.", right: "I really like cooking.", why: "'Very much' va al final (I like cooking very much) o se usa 'really' delante del verbo." },
            { wrong: "I play padel since three years.", right: "I've played padel for three years.", why: "Desde hace = present perfect + for." },
            { wrong: "I enjoy to read.", right: "I enjoy reading.", why: "Enjoy siempre va con -ing." },
            { wrong: "Do you want come?", right: "Do you want to come?", why: "Want va seguido de to + verbo." },
          ],
          build: [
            "Di dos cosas que te encantan y una que no soportas.",
            "Di desde cuándo haces tu afición favorita.",
            "Propón a alguien hacer algo este fin de semana.",
          ],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con for o since.",
            items: [
              { text: "I've played the guitar ___ 2015.", answer: "since" },
              { text: "She's lived in Madrid ___ ten years.", answer: "for" },
              { text: "We've known each other ___ we were kids.", answer: "since" },
              { text: "I've had this bike ___ a long time.", answer: "for" },
            ],
          },
          {
            type: "transform",
            instruction: "Reescribe usando el verbo entre paréntesis.",
            items: [
              { prompt: "I like to cook. (enjoy)", answer: "I enjoy cooking." },
              { prompt: "I hate getting up early. (can't stand)", answer: "I can't stand getting up early." },
              { prompt: "Shall we go to the cinema? (fancy)", answer: "Do you fancy going to the cinema?" },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "I like very much the music.", answer: "I really like music." },
              { prompt: "I go running since two years.", answer: "I've been running for two years." },
              { prompt: "Do you fancy to come?", answer: "Do you fancy coming?" },
            ],
          },
        ],
        practice: {
          scenario: "En una fiesta, alguien te pregunta por tus aficiones.",
          turns: [
            { other: "So what do you do when you're not working?", goal: "Di dos aficiones con -ing.", hint: "I love… and I'm also into…", sample: "I love cooking and I'm also into hiking." },
            { other: "How long have you done that?", goal: "Usa for o since.", hint: "I've… for / since…", sample: "I've been hiking for about five years." },
            { other: "Is there anything you really don't like?", goal: "Di algo que no soportas y por qué.", hint: "I can't stand… because…", sample: "I can't stand shopping centres because they're too noisy." },
            { other: "I love hiking too! We should go together sometime.", goal: "Acepta y propón un día.", hint: "I'd love to! Do you fancy… on…?", sample: "I'd love to! Do you fancy going on Sunday morning?" },
          ],
          twist: "Ahora la otra persona dice que el domingo no puede. Propón otro plan diferente.",
        },
        writing: {
          task: "Escribe tu perfil (6–8 frases) para una app de intercambio de idiomas: tus aficiones, qué no te gusta y qué te gustaría probar.",
          checklist: ["Tres verbos con -ing", "Una frase con for o since", "Algo que no soportas", "Una invitación al final"],
          model:
            "Hi! I'm Horacio and I live in Spain. In my free time I love cooking and going hiking in the mountains. I've played padel for three years and I play twice a week. I'm not a big fan of shopping and I can't stand loud music. I'd like to try surfing this summer. Do you fancy practising English and Spanish together?",
        },
      },
    ],
  },
  {
    id: "a2-small-talk",
    level: "A2",
    topic: "social",
    title: "Charla con un vecino",
    summary: "Small talk de cada día: el tiempo, el fin de semana, el trabajo… y cerrar con naturalidad.",
    canDo: [
      "Puedo empezar una charla corta con alguien que conozco poco.",
      "Puedo hablar del tiempo y de mi fin de semana con frases sencillas.",
      "Puedo cerrar una conversación de forma amable.",
    ],
    phraseIds: [],
    vocabulary: [
      { en: "How's it going?", es: "¿Qué tal va todo?" },
      { en: "Not bad, thanks. And you?", es: "No me puedo quejar, ¿y tú?" },
      { en: "Lovely day, isn't it?", es: "Hace un día precioso, ¿verdad?" },
      { en: "It's freezing / boiling", es: "Hace un frío / calor horrible" },
      { en: "It's been raining all week", es: "Lleva lloviendo toda la semana" },
      { en: "Did you have a good weekend?", es: "¿Qué tal el fin de semana?" },
      { en: "Nothing special", es: "Nada especial" },
      { en: "Same as usual", es: "Lo de siempre" },
      { en: "Busy day?", es: "¿Día ajetreado?" },
      { en: "Anyway, I'd better go", es: "Bueno, me tengo que ir" },
      { en: "See you around!", es: "¡Nos vemos!" },
      { en: "Say hi to…", es: "Saluda a… de mi parte" },
    ],
    missions: [
      {
        id: "a2-small-talk-m1",
        title: "En el ascensor con Tom",
        situation:
          "Lunes por la mañana. Coincides en el portal con Tom, tu vecino inglés del tercero. Tenéis un minuto hasta que llegue el ascensor.",
        skills: ["listening", "speaking"],
        listen: {
          dialogue: [
            { speaker: "Tom", en: "Morning! How's it going?", es: "¡Buenos días! ¿Qué tal?" },
            { speaker: "You", en: "Not bad, thanks. A bit tired. It's Monday!", es: "Bien, gracias. Un poco cansado. ¡Es lunes!" },
            { speaker: "Tom", en: "Tell me about it. Did you have a good weekend?", es: "Ya te digo. ¿Qué tal el fin de semana?" },
            { speaker: "You", en: "Yes, it was great. I went to the beach with some friends on Saturday.", es: "Sí, genial. El sábado fui a la playa con unos amigos." },
            { speaker: "Tom", en: "Lucky you! The weather was amazing.", es: "¡Qué suerte! Hizo un tiempo increíble." },
            { speaker: "You", en: "Yes, it was really hot. What about you? Did you do anything nice?", es: "Sí, hizo mucho calor. ¿Y tú? ¿Hiciste algo bonito?" },
            { speaker: "Tom", en: "Nothing special. I stayed at home and watched football.", es: "Nada especial. Me quedé en casa y vi el fútbol." },
            { speaker: "You", en: "Sounds relaxing. Did your team win?", es: "Suena relajante. ¿Ganó tu equipo?" },
            { speaker: "Tom", en: "No, they lost again! Anyway, here's the lift.", es: "¡No, otra vez perdieron! Bueno, aquí está el ascensor." },
            { speaker: "You", en: "Oh no! Well, have a good day. Say hi to Laura!", es: "¡Vaya! Bueno, que tengas buen día. ¡Saluda a Laura!" },
            { speaker: "Tom", en: "Will do. See you around!", es: "Lo haré. ¡Nos vemos!" },
          ],
          questions: [
            { type: "choice", q: "¿Qué hizo el alumno el sábado?", options: ["Fue a la playa", "Vio el fútbol", "Trabajó"], answer: 0 },
            { type: "choice", q: "¿Qué tal le fue al equipo de Tom?", options: ["Ganó", "Empató", "Perdió"], answer: 2 },
            { type: "true-false", q: "El fin de semana hizo mal tiempo.", answer: false },
            { type: "true-false", q: "Tom se quedó en casa.", answer: true },
          ],
        },
        structure: {
          pattern: "Did you…? — Yes, I did / No, I didn't · question tags: isn't it? / wasn't it? · reaccionar: Lucky you! / Oh no! / Sounds…",
          explanation:
            "El small talk funciona como un ping-pong: respondes, añades un detalle y devuelves la pregunta (What about you?). Las preguntas en pasado llevan did y el verbo en forma base: Did you go…? Las 'question tags' (isn't it?, wasn't it?) invitan al otro a responder. Y reaccionar con una o dos palabras (Lucky you!, Sounds fun!) demuestra que escuchas.",
          examples: [
            { en: "Lovely day, isn't it? — Yes, it's beautiful.", es: "Qué día tan bonito, ¿verdad? — Sí, precioso." },
            { en: "Did you do anything nice at the weekend?", es: "¿Hiciste algo bonito el fin de semana?" },
            { en: "Not much, but I had a nice dinner with my family. What about you?", es: "No mucho, pero cené muy a gusto con mi familia. ¿Y tú?" },
            { en: "Anyway, I'd better go. See you later!", es: "Bueno, me tengo que ir. ¡Hasta luego!" },
          ],
          commonMistakes: [
            { wrong: "Did you went to the beach?", right: "Did you go to the beach?", why: "Con did, el verbo va en forma base." },
            { wrong: "Yes, I went. (a 'Did you go…?')", right: "Yes, I did.", why: "La respuesta corta repite el auxiliar: Yes, I did / No, I didn't." },
            { wrong: "What did you do the weekend?", right: "What did you do at the weekend?", why: "At the weekend (británico) / on the weekend (americano)." },
            { wrong: "It was very funny the party.", right: "The party was really fun.", why: "El sujeto va delante; fun = divertido, funny = gracioso." },
          ],
          build: [
            "Responde a 'How's it going?' y devuelve la pregunta.",
            "Cuenta en dos frases tu último fin de semana.",
            "Cierra la conversación con amabilidad.",
          ],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con la forma correcta.",
            items: [
              { text: "___ you have a good weekend?", answer: "Did" },
              { text: "Yes, I ___. It was great.", answer: "did" },
              { text: "Lovely day, ___ it?", answer: "isn't" },
              { text: "The concert was amazing, ___ it?", answer: "wasn't" },
            ],
          },
          {
            type: "reorder",
            instruction: "Ordena la frase.",
            items: [
              { words: ["you", "Did", "anything", "do", "nice"], answer: "Did you do anything nice" },
              { words: ["better", "I'd", "go", "Anyway"], answer: "Anyway I'd better go" },
              { words: ["about", "What", "you"], answer: "What about you" },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "Did you watched the match?", answer: "Did you watch the match?" },
              { prompt: "I stayed in home all Sunday.", answer: "I stayed at home all Sunday." },
              { prompt: "Is a lovely day, isn't it?", answer: "It's a lovely day, isn't it?" },
            ],
          },
        ],
        practice: {
          scenario: "Te encuentras a una compañera de clase de inglés en la cafetería.",
          turns: [
            { other: "Hi! How's it going?", goal: "Responde y devuelve la pregunta.", hint: "Not bad… And you?", sample: "Pretty good, thanks. Busy week! And you?" },
            { other: "Fine! Did you do anything nice at the weekend?", goal: "Cuenta algo en pasado con un detalle.", hint: "Yes, I… with… It was…", sample: "Yes, I went to a concert with my cousin. It was amazing." },
            { other: "I stayed at home. It was raining all weekend here!", goal: "Reacciona y comenta el tiempo.", hint: "Oh no! / Really? It was… there", sample: "Oh no! Really? It was sunny in Málaga." },
            { other: "Anyway, my class starts in two minutes.", goal: "Cierra la conversación.", hint: "Oh, OK! See you… / Have a…", sample: "Oh, OK! Have a good class. See you on Thursday!" },
          ],
          twist: "Repite la charla, pero esta vez tú haces la primera pregunta y mantienes al menos cuatro intercambios.",
        },
        writing: {
          task: "Escribe un WhatsApp de 4–6 frases a un amigo inglés contándole tu fin de semana y preguntándole por el suyo.",
          checklist: ["Tres verbos en pasado", "Un comentario sobre el tiempo", "Una reacción (Lucky you!, Sounds…)", "Una pregunta de vuelta"],
          model:
            "Hi Tom! How's it going? I had a great weekend. On Saturday I went to the beach with some friends and the weather was amazing. On Sunday I stayed at home and cooked paella for my family. What about you? Did your team win in the end?",
        },
      },
    ],
  },
];

const b1 = [
  {
    id: "b1-phone",
    level: "B1",
    topic: "daily-life",
    title: "Al teléfono: pedir cita y resolver gestiones",
    summary: "Llamar para pedir cita, explicar qué necesitas, entender horarios y confirmar datos.",
    canDo: [
      "Puedo hacer una llamada para pedir cita y explicar el motivo.",
      "Puedo pedir que me repitan o deletreen algo y deletrear mis datos.",
      "Puedo negociar un horario y confirmar lo acordado.",
    ],
    phraseIds: [],
    vocabulary: [
      { en: "I'm calling about…", es: "Llamo por…" },
      { en: "I'd like to make an appointment", es: "Quería pedir cita" },
      { en: "the earliest available", es: "la primera disponible" },
      { en: "Does … work for you?", es: "¿Le va bien…?" },
      { en: "Could you spell that, please?", es: "¿Me lo puede deletrear?" },
      { en: "Sorry, you're breaking up", es: "Perdone, se corta" },
      { en: "Could you speak a bit more slowly?", es: "¿Podría hablar un poco más despacio?" },
      { en: "hold on / hold the line", es: "espere / no cuelgue" },
      { en: "date of birth", es: "fecha de nacimiento" },
      { en: "I've had a sore throat since…", es: "Me duele la garganta desde…" },
      { en: "to reschedule / to cancel", es: "cambiar / anular (una cita)" },
      { en: "Just to confirm…", es: "Solo para confirmar…" },
    ],
    missions: [
      {
        id: "b1-phone-m1",
        title: "Cita con el médico en Londres",
        situation:
          "Estás trabajando una temporada en Londres y llevas varios días con dolor de garganta. Llamas al centro de salud para pedir cita.",
        skills: ["listening", "speaking", "writing"],
        listen: {
          dialogue: [
            { speaker: "Receptionist", en: "Good morning, Riverside Medical Centre. How can I help?", es: "Buenos días, centro médico Riverside. ¿En qué puedo ayudarle?" },
            { speaker: "You", en: "Hi, I'd like to make an appointment with a doctor, please.", es: "Hola, quería pedir cita con un médico, por favor." },
            { speaker: "Receptionist", en: "Of course. Are you registered with us?", es: "Claro. ¿Está registrado con nosotros?" },
            { speaker: "You", en: "Yes, I registered last month. My name is Horacio Martínez.", es: "Sí, me registré el mes pasado. Me llamo Horacio Martínez." },
            { speaker: "Receptionist", en: "Could you spell your surname for me?", es: "¿Me puede deletrear el apellido?" },
            { speaker: "You", en: "Sure. M-A-R-T-I-N-E-Z.", es: "Claro. M-A-R-T-I-N-E-Z." },
            { speaker: "Receptionist", en: "Thank you. And what's the appointment for?", es: "Gracias. ¿Y para qué es la cita?" },
            { speaker: "You", en: "I've had a sore throat and a temperature since Monday, and it's getting worse.", es: "Tengo dolor de garganta y fiebre desde el lunes, y va a peor." },
            { speaker: "Receptionist", en: "I see. The earliest I have is tomorrow at ten past nine, or Thursday afternoon.", es: "Entiendo. Lo primero que tengo es mañana a las nueve y diez, o el jueves por la tarde." },
            { speaker: "You", en: "Sorry, could you repeat the time for tomorrow?", es: "Perdone, ¿podría repetir la hora de mañana?" },
            { speaker: "Receptionist", en: "Ten past nine. Nine ten.", es: "Las nueve y diez." },
            { speaker: "You", en: "Tomorrow at nine ten works for me.", es: "Mañana a las nueve y diez me va bien." },
            { speaker: "Receptionist", en: "Lovely. That's with Dr Patel. Please arrive five minutes early.", es: "Perfecto. Es con la doctora Patel. Por favor, llegue cinco minutos antes." },
            { speaker: "You", en: "Great. Just to confirm: tomorrow, nine ten, with Dr Patel. Thank you very much.", es: "Genial. Solo para confirmar: mañana, a las nueve y diez, con la doctora Patel. Muchas gracias." },
          ],
          questions: [
            { type: "choice", q: "¿Desde cuándo está enfermo?", options: ["Desde el domingo", "Desde el lunes", "Desde ayer"], answer: 1 },
            { type: "choice", q: "¿A qué hora es la cita?", options: ["9:10", "10:09", "9:50"], answer: 0 },
            { type: "true-false", q: "No está registrado en el centro.", answer: false },
            { type: "true-false", q: "Tiene que llegar cinco minutos antes.", answer: true },
          ],
        },
        structure: {
          pattern: "I've had… since / for… · Could you…, please? · Just to confirm… · …works for me",
          explanation:
            "Al teléfono no hay gestos: hay que pedir aclaraciones sin miedo (Sorry, could you repeat…? / Could you spell…?) y confirmar al final repitiendo los datos. Para síntomas o problemas que empezaron en el pasado y siguen, usa present perfect: I've had a headache since Monday / for three days. Ojo: en español 'llevo tres días con…', en inglés 'I've had… for three days'.",
          examples: [
            { en: "I'm calling about my appointment on Friday. I need to reschedule it.", es: "Llamo por mi cita del viernes. Necesito cambiarla." },
            { en: "I've had this cough for about a week.", es: "Llevo con esta tos una semana más o menos." },
            { en: "Sorry, you're breaking up. Could you say that again?", es: "Perdone, se corta. ¿Puede repetirlo?" },
            { en: "Thursday afternoon doesn't work for me. Do you have anything in the morning?", es: "El jueves por la tarde no me va bien. ¿Tiene algo por la mañana?" },
          ],
          commonMistakes: [
            { wrong: "I want an appointment.", right: "I'd like to make an appointment, please.", why: "'I want' suena brusco por teléfono; 'I'd like to' es lo natural." },
            { wrong: "I have a sore throat since Monday.", right: "I've had a sore throat since Monday.", why: "Desde algo que sigue = present perfect." },
            { wrong: "Can you repeat? I don't understand.", right: "Sorry, could you repeat that, please?", why: "Más cortés y natural; 'that' es necesario." },
            { wrong: "Tomorrow at nine is good for me? ", right: "Tomorrow at nine works for me.", why: "Para aceptar un horario: '… works for me' o '… is fine'." },
          ],
          build: [
            "Explica por teléfono un problema que tienes desde hace unos días.",
            "Pide que te repitan una hora y que te deletreen un nombre.",
            "Rechaza un horario y propón otro.",
          ],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa la llamada.",
            items: [
              { text: "I'm calling ___ my appointment on Friday.", answer: "about" },
              { text: "I've had a headache ___ three days.", answer: "for" },
              { text: "Could you ___ your surname, please?", answer: "spell" },
              { text: "Thursday at five ___ for me.", answer: "works" },
            ],
          },
          {
            type: "transform",
            instruction: "Hazlo más educado para el teléfono.",
            items: [
              { prompt: "Repeat!", answer: "Sorry, could you repeat that, please?" },
              { prompt: "I want to change my appointment.", answer: "I'd like to reschedule my appointment, please." },
              { prompt: "Speak slowly.", answer: "Could you speak a bit more slowly, please?" },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "I have this cough since a week.", answer: "I've had this cough for a week." },
              { prompt: "I call for my appointment.", answer: "I'm calling about my appointment." },
              { prompt: "Can you spell me it?", answer: "Could you spell it for me?" },
            ],
          },
        ],
        practice: {
          scenario: "Llamas a la peluquería / al taller / al dentista para cambiar una cita.",
          turns: [
            { other: "Hello, Smile Dental Clinic, Sarah speaking.", goal: "Saluda y di por qué llamas.", hint: "Hi, I'm calling about…", sample: "Hi Sarah, I'm calling about my appointment on Friday at four." },
            { other: "Sure, what's your name, please?", goal: "Di tu nombre y deletrea el apellido.", hint: "It's… That's spelt…", sample: "It's Horacio Martínez. That's M-A-R-T-I-N-E-Z." },
            { other: "Got it. What would you like to do?", goal: "Pide cambiarla y explica por qué.", hint: "I'd like to reschedule it because…", sample: "I'd like to reschedule it because I have to work on Friday." },
            { other: "I've got Monday at eleven or Tuesday at half past six.", goal: "Pide que repita y elige.", hint: "Sorry, could you…? … works for me.", sample: "Sorry, could you repeat the time on Tuesday? … Half past six works for me." },
          ],
          twist: "La recepcionista dice que el martes ya no está disponible. Negocia otra opción y confirma todos los datos al final.",
        },
        writing: {
          task: "Escribe un email (70–90 palabras) a una clínica para pedir que te cambien una cita.",
          checklist: ["Motivo del email al principio", "Present perfect con for o since", "Dos opciones de horario", "Cierre formal (Kind regards)"],
          model:
            "Dear Sir or Madam,\nI'm writing about my appointment with Dr Patel on Friday 12th at 9.10. Unfortunately, I have to work that morning, so I'd like to reschedule it. I've had a sore throat for two weeks and I'd still like to see a doctor soon. Would Monday morning or Tuesday after 5 pm be possible?\nThank you in advance.\nKind regards,\nHoracio Martínez",
        },
      },
    ],
  },
  {
    id: "b1-keep-talking",
    level: "B1",
    topic: "social",
    title: "Mantener viva una conversación",
    summary: "Las herramientas para no quedarte callado: preguntas de seguimiento, reacciones, ganar tiempo y cambiar de tema.",
    canDo: [
      "Puedo hacer preguntas de seguimiento para que el otro siga hablando.",
      "Puedo ganar tiempo para pensar y pedir ayuda si no sé una palabra.",
      "Puedo cambiar de tema y cerrar una conversación con naturalidad.",
    ],
    phraseIds: [],
    vocabulary: [
      { en: "How come?", es: "¿Y eso? / ¿Cómo es eso?" },
      { en: "What was it like?", es: "¿Qué tal fue? / ¿Cómo era?" },
      { en: "That must have been…", es: "Debió de ser…" },
      { en: "No way! / Seriously?", es: "¡No me digas! / ¿En serio?" },
      { en: "Let me think…", es: "Déjame pensar…" },
      { en: "How do you say… in English?", es: "¿Cómo se dice… en inglés?" },
      { en: "It's a kind of…", es: "Es una especie de…" },
      { en: "What I mean is…", es: "Lo que quiero decir es…" },
      { en: "That reminds me…", es: "Eso me recuerda…" },
      { en: "By the way…", es: "Por cierto…" },
      { en: "Speaking of…", es: "Hablando de…" },
      { en: "It was really nice talking to you", es: "Ha sido un placer hablar contigo" },
    ],
    missions: [
      {
        id: "b1-keep-talking-m1",
        title: "Intercambio de idiomas",
        situation:
          "Estás en un intercambio de idiomas en un bar. Tom te cuenta que acaba de volver de un viaje. Tu reto: que la conversación no muera.",
        skills: ["listening", "speaking"],
        listen: {
          dialogue: [
            { speaker: "Tom", en: "I just got back from Portugal, actually.", es: "Pues acabo de volver de Portugal." },
            { speaker: "You", en: "Oh, really? What was it like?", es: "¿Ah, sí? ¿Qué tal?" },
            { speaker: "Tom", en: "Amazing, but the first day was a disaster. They lost my suitcase.", es: "Increíble, pero el primer día fue un desastre. Me perdieron la maleta." },
            { speaker: "You", en: "No way! That must have been really stressful. What did you do?", es: "¡No me digas! Debió de ser muy estresante. ¿Qué hiciste?" },
            { speaker: "Tom", en: "I bought some clothes and waited. It arrived two days later.", es: "Me compré algo de ropa y esperé. Llegó dos días después." },
            { speaker: "You", en: "At least it arrived! Where did you stay?", es: "¡Al menos llegó! ¿Dónde te alojaste?" },
            { speaker: "Tom", en: "In a small village near Porto. Have you ever been?", es: "En un pueblo pequeño cerca de Oporto. ¿Has estado?" },
            { speaker: "You", en: "Let me think… Yes, years ago. I tried that sandwich with… how do you say 'salsa'? Sauce?", es: "Déjame pensar… Sí, hace años. Probé ese bocadillo con… ¿cómo se dice 'salsa'? ¿Sauce?" },
            { speaker: "Tom", en: "Yes, sauce! The francesinha. It's huge, isn't it?", es: "¡Sí, sauce! La francesinha. Es enorme, ¿verdad?" },
            { speaker: "You", en: "Huge! Speaking of food, have you tried any Spanish dishes here?", es: "¡Enorme! Hablando de comida, ¿has probado algún plato español aquí?" },
            { speaker: "Tom", en: "Not many. What would you recommend?", es: "No muchos. ¿Qué me recomendarías?" },
          ],
          questions: [
            { type: "choice", q: "¿Qué le pasó a Tom el primer día?", options: ["Perdió el vuelo", "Le perdieron la maleta", "Se puso enfermo"], answer: 1 },
            { type: "choice", q: "¿Qué hace el alumno para cambiar de tema?", options: ["Speaking of food…", "Anyway…", "By the way…"], answer: 0 },
            { type: "true-false", q: "La maleta nunca llegó.", answer: false },
            { type: "true-false", q: "El alumno pide ayuda con una palabra que no sabe.", answer: true },
          ],
        },
        structure: {
          pattern: "Reacción + pregunta de seguimiento · must have been + adjetivo · How do you say…? · Speaking of… / That reminds me…",
          explanation:
            "Una conversación se mantiene con una fórmula sencilla: reacciona (No way! / That sounds great!) + comenta (That must have been…) + pregunta algo concreto sobre lo que te acaban de decir (What did you do? / How come?). Si no sabes una palabra, no te calles: descríbela (It's a kind of…) o pregunta (How do you say…?). Para cambiar de tema, engancha con algo que se acaba de decir: Speaking of…",
          examples: [
            { en: "That sounds amazing! How long were you there?", es: "¡Suena increíble! ¿Cuánto tiempo estuviste?" },
            { en: "That must have been frustrating. What happened next?", es: "Debió de ser frustrante. ¿Y qué pasó después?" },
            { en: "It's a kind of tool you use to open bottles.", es: "Es una especie de herramienta para abrir botellas." },
            { en: "That reminds me, did you watch the match last night?", es: "Eso me recuerda: ¿viste el partido anoche?" },
          ],
          commonMistakes: [
            { wrong: "Ah, OK. (y silencio)", right: "Oh really? What was it like?", why: "Una reacción sola cierra la conversación; añade siempre una pregunta." },
            { wrong: "How do you call this in English?", right: "What do you call this in English? / How do you say this in English?", why: "Con 'call' se usa what, no how." },
            { wrong: "It must be very stressful. (sobre algo pasado)", right: "It must have been very stressful.", why: "Para deducir sobre el pasado: must have + participio." },
            { wrong: "Talking about the food, …", right: "Speaking of food, …", why: "La expresión fija es 'speaking of'." },
          ],
          build: [
            "Reacciona a 'I've just moved to a new flat' con una deducción y una pregunta.",
            "Describe una palabra que no sabes en inglés con 'It's a kind of…'.",
            "Cambia de tema usando algo que acabas de oír.",
          ],
        },
        exercises: [
          {
            type: "gap-fill",
            instruction: "Completa con la expresión adecuada.",
            items: [
              { text: "That must have ___ really exciting!", answer: "been" },
              { text: "What do you ___ this in English?", answer: "call" },
              { text: "___ of travelling, have you ever been to Japan?", answer: "Speaking" },
              { text: "Let me ___… I think it was in 2019.", answer: "think" },
            ],
          },
          {
            type: "transform",
            instruction: "Añade una pregunta de seguimiento a la reacción.",
            items: [
              { prompt: "I've started learning the piano. → That's great!", answer: "That's great! How long have you been learning?" },
              { prompt: "I missed my flight yesterday. → Oh no!", answer: "Oh no! What did you do?" },
              { prompt: "I'm moving to Canada. → Wow!", answer: "Wow! How come?" },
            ],
          },
          {
            type: "error-correction",
            instruction: "Corrige el error.",
            items: [
              { prompt: "How do you call it in English?", answer: "What do you call it in English?" },
              { prompt: "It must be horrible yesterday.", answer: "It must have been horrible yesterday." },
              { prompt: "Talking about food, what's your favourite dish?", answer: "Speaking of food, what's your favourite dish?" },
            ],
          },
        ],
        practice: {
          scenario: "Alguien que acabas de conocer te cuenta cosas. Tu objetivo: que hable cada vez más.",
          turns: [
            { other: "I've just changed jobs, actually.", goal: "Reacciona y pregunta por qué.", hint: "Oh really? How come?", sample: "Oh really? How come? Weren't you happy there?" },
            { other: "Not really. My boss was a nightmare.", goal: "Haz una deducción y pide más detalles.", hint: "That must have been… What did he…?", sample: "That must have been hard. What did he do?" },
            { other: "He made us work every weekend. Now I work for a small travel company.", goal: "Reacciona y pregunta algo concreto del nuevo trabajo.", hint: "That sounds… What exactly do you…?", sample: "That sounds much better! What exactly do you do there?" },
            { other: "I organise trips to Asia. I'm going to Vietnam next month!", goal: "Cambia de tema enganchando con lo último.", hint: "No way! Speaking of…", sample: "No way! Speaking of trips, I'm going to Lisbon in March. Any tips?" },
          ],
          twist: "Repítelo sin mirar las pistas. Si no sabes una palabra, descríbela con 'It's a kind of…' en lugar de pararte.",
        },
        writing: {
          task: "Escribe 6 reacciones + pregunta de seguimiento para estas noticias de amigos: un nuevo trabajo, una ruptura, un viaje, un perro nuevo, una lesión, una boda.",
          checklist: ["Seis reacciones distintas", "Al menos dos 'must have been'", "Preguntas concretas (no solo 'Really?')", "Una pregunta con 'How come?'"],
          model:
            "A new job: Congratulations! What will you be doing?\nA break-up: Oh no, that must have been hard. How are you feeling?\nA trip: Lucky you! Where are you going first?\nA new dog: How cute! What's its name?\nAn injury: Ouch, that must have hurt. How did it happen?\nA wedding: No way! When's the big day?",
        },
      },
    ],
  },
];

const everydayUnits = { A1: a1, A2: a2, B1: b1 };

export default everydayUnits;
