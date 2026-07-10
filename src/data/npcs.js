// Portfolio content, delivered as NPC conversations. Each NPC has bilingual `lines`
// ({ en, es }); the active language is chosen when a conversation opens. Lines may
// contain simple HTML. Source: jluiscastro.com + github.com/calambrenet profile README.

export const CONTACT_EMAIL = 'joseluis.castro@happyandroids.com';

export const NPCS = [
  {
    id: 'innkeeper',
    name: 'Nara, la posadera',
    color: 0xff8f6b,
    model: 'npc1',
    position: { x: 3.5, z: 0 },
    lines: {
      es: [
        '¡Bienvenido a la isla, viajero! ¿Buscas a José Luis Castro?',
        'Vive en Málaga y lleva más de 20 años construyendo software. Es fundador de HappyAndroids y CTO de Codefriends.',
        'Trabaja como freelance y consultor: arquitectura, backend, infraestructura e IA. Da una vuelta y habla con todos.',
      ],
      en: [
        'Welcome to the island, traveler! Are you looking for José Luis Castro?',
        'He lives in Málaga and has been building software for over 20 years. Founder of HappyAndroids and CTO of Codefriends.',
        'He works as a freelancer and consultant: architecture, backend, infrastructure and AI. Take a stroll and talk to everyone.',
      ],
    },
  },
  {
    id: 'blacksmith',
    name: 'Doran, el herrero',
    color: 0x9aa4ad,
    model: 'npc2',
    position: { x: 1.1, z: 3.3 },
    lines: {
      es: [
        'Yo forjo con hierro; José Luis forja con código, y con muchas herramientas.',
        'Backend: Python con Django y FastAPI. Sistemas y CLIs en Rust. Y web con React, Next.js y React Native.',
        'Infra: Docker, Kubernetes, AWS y CI/CD. Bases de datos: PostgreSQL, Redis, MongoDB… un artesano completo.',
        'Últimamente afila el filo de la IA: LLMs, uso de herramientas y automatización.',
      ],
      en: [
        'I forge with iron; José Luis forges with code, and with many tools.',
        'Backend: Python with Django and FastAPI. Systems and CLIs in Rust. And web with React, Next.js and React Native.',
        'Infra: Docker, Kubernetes, AWS and CI/CD. Databases: PostgreSQL, Redis, MongoDB… a complete craftsman.',
        'Lately he sharpens the edge of AI: LLMs, tool use and automation.',
      ],
    },
  },
  {
    id: 'merchant',
    name: 'Kellan, el mercader',
    color: 0xcf9b3b,
    model: 'npc3',
    position: { x: -2.8, z: 2.1 },
    lines: {
      es: [
        '¡Acércate a ver sus trabajos!',
        'Solera Linux: una distribución inmutable basada en Arch, pensada para la soberanía digital.',
        'Regislab, control horario con panel web y apps Android/iOS. Incapto, e-commerce de café con pedidos recurrentes.',
        'Y herramientas propias en Rust como sshr (gestor SSH) y forky (cliente de Git). Esta isla también es obra suya.',
      ],
      en: [
        'Come closer and see his work!',
        'Solera Linux: an immutable Arch-based distribution, built for digital sovereignty.',
        'Regislab, time-tracking with a web panel and Android/iOS apps. Incapto, a coffee e-commerce with recurring orders.',
        'And his own Rust tools like sshr (an SSH manager) and forky (a Git client). This island is his work too.',
      ],
    },
  },
  {
    id: 'bard',
    name: 'Vex, el viejo bardo',
    color: 0x6b8fbf,
    model: 'npc4',
    position: { x: -2.8, z: -2.1 },
    lines: {
      es: [
        'Déjame contarte una leyenda… Su primer software fue un juego escrito en Pascal, siendo apenas un chiquillo.',
        'Con solo 18 años trabajó en un videojuego de verdad: "Blade: The Edge of Darkness", de la industria española.',
        'Por eso su portfolio es una isla que puedes recorrer. Quien empezó haciendo juegos, no lo olvida jamás.',
      ],
      en: [
        'Let me tell you a legend… His first software was a game written in Pascal, when he was just a boy.',
        'At only 18 he worked on a real video game: "Blade: The Edge of Darkness", from the Spanish games industry.',
        "That's why his portfolio is an island you can explore. Whoever started making games never forgets it.",
      ],
    },
  },
  {
    id: 'mayor',
    name: 'Alcalde Bram',
    color: 0x8a6bbf,
    model: 'npc5',
    position: { x: 1.1, z: -3.3 },
    // Dialogue depends on whether the skeleton is still alive, per language.
    lines: {
      es: (ctx) => {
        const portfolio = [
          '¿Y tienes un proyecto en mente? A José Luis le gusta el trabajo bien hecho, robusto y sin gastos innecesarios.',
          `Escríbele y construid algo juntos: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`,
          'También lo encontrarás en <a href="https://jluiscastro.com" target="_blank" rel="noopener">jluiscastro.com</a> y <a href="https://happyandroids.com" target="_blank" rel="noopener">happyandroids.com</a>. ¡Buen viaje!',
        ];
        if (ctx.enemyAlive) {
          return [
            'Bienvenido, viajero. Ojalá fueran todo buenas noticias en la isla…',
            'Tras el pueblo merodea un esqueleto que nos ataca de vez en cuando. Tenemos miedo de salir a los campos.',
            '¿Serías tan valiente de ayudarnos a acabar con él? Lo encontrarás al norte, detrás de las casas.',
            ...portfolio,
          ];
        }
        return [
          '¡Eres nuestro héroe! Has acabado con el esqueleto que nos atormentaba.',
          'El pueblo entero te lo agradece: por fin podemos volver a los campos sin miedo. ¡Gracias de corazón!',
          ...portfolio,
        ];
      },
      en: (ctx) => {
        const portfolio = [
          'And do you have a project in mind? José Luis likes work done well, robust and without needless costs.',
          `Write to him and build something together: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`,
          'You can also find him at <a href="https://jluiscastro.com" target="_blank" rel="noopener">jluiscastro.com</a> and <a href="https://happyandroids.com" target="_blank" rel="noopener">happyandroids.com</a>. Safe travels!',
        ];
        if (ctx.enemyAlive) {
          return [
            'Welcome, traveler. I wish it were all good news on the island…',
            'A skeleton prowls behind the village and attacks us now and then. We are afraid to go out to the fields.',
            'Would you be brave enough to help us finish it off? You will find it to the north, behind the houses.',
            ...portfolio,
          ];
        }
        return [
          'You are our hero! You have defeated the skeleton that tormented us.',
          'The whole village thanks you: at last we can return to the fields without fear. Thank you from the bottom of our hearts!',
          ...portfolio,
        ];
      },
    },
  },
];
