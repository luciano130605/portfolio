export const profile = {
  name: "Luciano de la Peña",
  shortName: "Luciano",
  lastName: "de la Peña",
  monogram: "LdP",
  email: "luciano.delapena@gmail.com",
  location: "Buenos Aires",
  timezone: "America/Argentina/Buenos_Aires",
  github: "https://github.com/luciano130605",
  githubHandle: "luciano130605",
  linkedin: "https://www.linkedin.com/in/luciano-de-la-pe%C3%B1a-520095203/",
  site: "https://www.lucianodelapena.com/",
} as const;

export type Lang = "es" | "en";
export type Theme = "dark" | "light";

export const nav = [
  { id: "intro", n: "01" },
  { id: "proyectos", n: "02" },
  { id: "educacion", n: "03" },
  { id: "cursos", n: "04" },
  { id: "habilidades", n: "05" },
  { id: "contacto", n: "06" },
] as const;

export const copy = {
  es: {
    role: "Técnico Superior en Desarrollo de Software",
    available: "Abierto a prácticas y primeros roles",
    locationLine: "Buenos Aires, Argentina",
    languages: "Español nativo · Inglés A2",
    intro:
      " Me gusta crear proyectos web, aprender nuevas tecnologías y seguir mejorando mis habilidades como desarrollador.",
    introLead: "Técnico Superior en Desarrollo de Software.",
    nav: {
      intro: "Inicio",
      proyectos: "Proyectos",
      educacion: "Educación",
      cursos: "Cursos",
      habilidades: "Habilidades",
      contacto: "Contacto",
    },
    sections: {
      proyectos: "Proyectos",
      educacion: "Educación",
      cursos: "Cursos y certificaciones",
      habilidades: "Habilidades",
      contacto: "Contacto",
    },
    cta: {
      write: "Escribime",
      github: "GitHub",
      linkedin: "LinkedIn",
      copy: "Copiar email",
      copied: "Email copiado",
      repo: "Repo",
      live: "Web",
      cert: "Ver certificado",
      menu: "Menú",
      close: "Cerrar",
      skip: "Saltar al contenido",
      themeLight: "Tema claro",
      themeDark: "Tema oscuro",
      langEs: "Español",
      langEn: "English",
    },
    clockLabel: "Hora local",
    footerNote: "Hecho en Buenos Aires",
    projects: [
      {
        title: "Generador de contraseñas",
        status: "En línea",
        kicker: "Página web",
        desc: "Página para crear contraseñas seguras en un segundo. Todo se genera en el navegador, nada viaja a un servidor, y muestra qué tan fuerte es cada contraseña y cuánto tardaría en adivinarse.",
        points: [
          "Contraseñas al azar con crypto.getRandomValues y sin sesgo",
          "Elegís largo y tipos de caracteres, o sacás los que se confunden",
          "Frases de contraseña con palabras en español, separador y número",
          "Atajos para cuentas, Wi‑Fi y PIN",
          "Fuerza en bits y tiempo estimado para adivinarla",
        ],
        tags: ["Astro", "JavaScript", "CSS", "Web Crypto"],
        image: "/projects/contrasenas.png",
        repo: "https://github.com/luciano130605/contrasenas",
        live: "https://contrasena.lucianodelapena.com/",
      },
      {
        title: "Radio mundial",
        status: "En línea",
        kicker: "Página web",
        desc: "Página para escuchar radios en vivo de 58 ciudades. Bajás por la lista o girás la Tierra, y suena una radio del lugar al que llegaste.",
        points: [
          "Globo en 3D con WebGL, que gira hasta la ciudad elegida",
          "Emisoras fijas en cada ciudad y más opciones de Radio Browser, un directorio libre",
          "Si una radio no abre, pasa sola a la siguiente",
          "Buscador de ciudades con la hora de cada lugar",
          "Se instala como app (PWA) y abre sin internet",
        ],
        tags: ["React", "TypeScript", "WebGL", "Web Audio", "PWA"],
        image: "/projects/radio-mundial.png",
        repo: "https://github.com/luciano130605/radio-mundial",
        live: "https://radio.lucianodelapena.com/",
      },
      {
        title: "La Esquina",
        status: "En línea",
        kicker: "Página web",
        desc: "Sistema de pedidos por QR para una fiambrería. El cliente escanea, arma su sánguche desde el celular y paga en caja o con Mercado Pago; el pedido llega a la cocina a quien lo prepara y la TV del local avisa cuando está listo.",
        points: [
          "Pantallas de caja, cocina por persona, llamador para la TV y panel del dueño",
          "Pedidos en grupo, cuenta con sellos y promociones, y calificaciones",
          "Pago con Mercado Pago e ingreso con código por email, sin contraseña",
          "Todo se actualiza en tiempo real por WebSocket",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Express", "MongoDB", "WebSocket", "Mercado Pago"],
        image: "/projects/laesquina-pantallas.png",
        live: "https://laesquina.lucianodelapena.com/",
      },
      {
        title: "Dónde compro",
        status: "En línea",
        kicker: "Página web",
        desc: "Comparador de supermercados que permite comparar precios de productos entre distintas cadenas, encontrar las opciones más económicas y aprovechar descuentos bancarios. Utiliza datos oficiales de Precios Claros (SEPA) y catálogos online actualizados automáticamente.",
        points: [
          "Comparación de precios entre supermercados",
          "Búsqueda por código de barras con la cámara",
          "Promociones y descuentos bancarios",
          "Actualización automática de precios",
          "Filtros por zona y supermercado"
        ],
        tags: ["Astro", "React", "JavaScript", "Tailwind", "Node.js", "Web Scraping"],
        image: "/projects/donde-compro.png",
        repo: "https://github.com/luciano130605/donde-comprar",
        live: "https://dondecomprar.lucianodelapena.com/",
      },
      {
        title: "Sensor de humedad",
        status: "En línea",
        kicker: "Página web",
        desc: "Sistema que mide la humedad de la tierra de una planta con una ESP32, con tablero web para ver el estado y ajustar la configuración.",
        points: [
          "Firmware en C++ para ESP32: lee el sensor de humedad, manda la mediana de varias muestras cada 15 minutos y permite cambiar la red wifi desde un portal propio.",
          "Backend en Node, TypeScript y Fastify con MongoDB: decide cuándo regar, ordena el riego al Sonoff y avisa al celular cuando hay que regar.",
        ],
        tags: ["ESP32", "React", "TypeScript", "Tailwind", "Fastify", "MongoDB", "IoT"],
        image: "/projects/sensor-humedad-2.png",
        repo: "https://github.com/luciano130605/riego-front",
        live: "https://riego-front.vercel.app",
      },
    
    ],

    education: [
      {
        title: "Tecnicatura en Desarrollo de Software",
        school: "IFTS N°11",
        dates: "2024 — 2026",
      },

    ],
    courses: [
      {
        title: "Cloud Foundations — Training Badge",
        org: "AWS Academy",
        year: "2026",
        href: "https://www.credly.com/badges/03ea76cc-4582-409e-a52d-458f830d363a/public_url",
      },
      {
        title: "Tester QA Manual",
        org: "Educación IT",
        year: "2025",
        href: "/certificados/qa.pdf",
      },

    ],
    skillGroups: [
      {
        label: "Frontend",
        items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind", "Astro"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "WebSocket"],
      },
      {
        label: "Base de datos",
        items: ["MySQL", "PostgreSQL", "MongoDB", "Prisma"],
      },
      {
        label: "Herramientas",
        items: ["Git", "GitHub", "Supabase", "Postman", "AWS"],
      },
    ],
    contactLead: "",
  },
  en: {
    role: "Software Development Technician",
    available: "Open to internships and junior roles",
    locationLine: "Buenos Aires, Argentina",
    languages: "Native Spanish · English A2",
    intro:
      "I enjoy creating web projects, learning new technologies, and continuing to improve my skills as a developer.",
    introLead: "Software Development Technician.",
    nav: {
      intro: "Intro",
      proyectos: "Work",
      educacion: "Education",
      cursos: "Courses",
      habilidades: "Skills",
      contacto: "Contact",
    },
    sections: {
      proyectos: "Work",
      educacion: "Education",
      cursos: "Courses & certificates",
      habilidades: "Skills",
      contacto: "Contact",
    },
    cta: {
      write: "Email me",
      github: "GitHub",
      linkedin: "LinkedIn",
      copy: "Copy email",
      copied: "Email copied",
      repo: "Repo",
      live: "Web",
      cert: "View certificate",
      menu: "Menu",
      close: "Close",
      skip: "Skip to content",
      themeLight: "Light theme",
      themeDark: "Dark theme",
      langEs: "Español",
      langEn: "English",
    },
    clockLabel: "Local time",
    footerNote: "Made in Buenos Aires",
    projects: [
      {
        title: "Password Generator",
        status: "Live",
        kicker: "Website",
        desc: "Page for creating strong passwords in a second. Everything is generated in the browser, nothing is sent to a server, and it shows how strong each password is and how long it would take to guess.",
        points: [
          "Unbiased random passwords with crypto.getRandomValues",
          "Choose the length and character types, or leave out look-alike characters",
          "Passphrases made of Spanish words, with a separator and a number",
          "Presets for accounts, Wi‑Fi, and PINs",
          "Strength in bits and estimated time to guess",
        ],
        tags: ["Astro", "JavaScript", "CSS", "Web Crypto"],
        image: "/projects/contrasenas.png",
        repo: "https://github.com/luciano130605/contrasenas",
        live: "https://contrasena.lucianodelapena.com/",
      },
      {
        title: "Radio mundial",
        status: "Live",
        kicker: "Website",
        desc: "Website for listening to live radio from 58 cities. Scroll the list or spin the Earth, and a station from the place you land on starts playing.",
        points: [
          "3D globe in WebGL that turns to the chosen city",
          "Fixed stations for every city, plus more from Radio Browser, an open directory",
          "If a station doesn't open, it moves on to the next one",
          "City search with the local time of each place",
          "Installable as an app (PWA) and opens offline",
        ],
        tags: ["React", "TypeScript", "WebGL", "Web Audio", "PWA"],
        image: "/projects/radio-mundial.png",
        repo: "https://github.com/luciano130605/radio-mundial",
        live: "https://radio.lucianodelapena.com/",
      },
      {
        title: "La Esquina",
        status: "Live",
        kicker: "Website",
        desc: "QR ordering system for a deli. Customers scan, build their sandwich on their phone, and pay at the register or with Mercado Pago; the order reaches the person cooking it, and the shop's TV shows when it's ready.",
        points: [
          "Cashier, per-cook kitchen, TV pickup display, and owner dashboard screens",
          "Group orders, customer accounts with stamps and promos, and ratings",
          "Mercado Pago payments and passwordless sign-in with an email code",
          "Everything updates in real time over WebSocket",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Express", "MongoDB", "WebSocket", "Mercado Pago"],
        image: "/projects/laesquina-pantallas.png",
        live: "https://laesquina.lucianodelapena.com/",
      },
      {
        title: "Where I Shop",
        status: "Live",
        kicker: "Website",
        desc: "Supermarket comparison tool that lets you compare product prices across different chains, find the best deals, and take advantage of bank discounts. It uses official Clear Price Information (SEPA) data and automatically updated online catalogs.",
        points: [
          "Price comparison between supermarkets",
          "Barcode search with the camera",
          "Promotions and bank discounts",
          "Automatic price updates",
          "Filters by area and supermarket"

        ],
        tags: ["Astro", "React", "JavaScript", "Tailwind", "Node.js", "Web Scraping"],
        image: "/projects/donde-compro.png",
        repo: "https://github.com/luciano130605/donde-comprar",
        live: "https://dondecomprar.lucianodelapena.com/",
      },
      {
        title: "Soil Moisture Sensor",
        status: "Live",
        kicker: "Website",
        desc: "A system that measures soil moisture for a plant using an ESP32, featuring a web dashboard to monitor status and adjust settings.",
        points: [
          "C++ firmware for ESP32: reads the moisture sensor, transmits the median value of multiple samples every 15 minutes, and allows for Wi-Fi network configuration via a dedicated portal.",
          "Backend built with Node, TypeScript, and Fastify, using MongoDB: determines when to water, triggers the Sonoff device, and sends notifications to your mobile phone when watering is required.",
        ],
        tags: ["ESP32", "React", "TypeScript", "Tailwind", "Fastify", "MongoDB", "IoT"],
        image: "/projects/sensor-humedad-2.png",
        repo: "https://github.com/luciano130605/riego-front",
        live: "https://riego-front.vercel.app",
      },
    
    ],
    education: [
      {
        title: "Software Development Technical Degree",
        school: "IFTS N°11",
        dates: "2024 — 2026",
      },
    ],
    courses: [
      {
        title: "Cloud Foundations — Training Badge",
        org: "AWS Academy",
        year: "2026",
        href: "https://www.credly.com/badges/03ea76cc-4582-409e-a52d-458f830d363a/public_url",
      },

      {
        title: "Manual QA Tester",
        org: "Educación IT",
        year: "2025",
        href: "/certificados/qa.pdf",
      },

    ],
    skillGroups: [
      {
        label: "Frontend",
        items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind", "Astro"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "WebSocket"],
      },
      {
        label: "Database",
        items: ["MySQL", "PostgreSQL", "MongoDB", "Prisma"],
      },
      {
        label: "Tools",
        items: ["Git", "GitHub", "Supabase", "Postman", "AWS"],
      },
    ],
    contactLead: "",
  },
} as const;

export type Copy = (typeof copy)[Lang];
