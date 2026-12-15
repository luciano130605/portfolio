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
      proyectosNote: "Seleccionado",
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
        title: "Evently",
        status: "En línea",
        kicker: "Página web",
        desc: "Plataforma para crear y gestionar invitaciones digitales, entradas con código QR y diseños. Pensada para que un organizador arme el evento, lo comparta y controle el acceso desde un solo lugar.",
        points: [
          "Invitaciones digitales con diseño propio",
          "Entradas con código QR",
          "Confirmación de asistencia de los invitados",
          "Escaneo de entradas desde el celular en la puerta",
          "Gestión del evento en un solo tablero",
        ],
        tags: ["React", "JavaScript", "Supabase"],
        image: "/projects/evently.png",
        repo: "https://github.com/luciano130605/evently",
        live: "https://evently.lucianodelapena.com/",
      },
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
        title: "Control de aire",
        status: "En línea",
        kicker: "Página web",
        desc: "App para controlar el aire acondicionado desde el celular con una ESP32 que lo maneja por infrarrojo: temperatura, modos, horarios y consumo. Varias personas pueden compartir la misma casa y ven los cambios al instante.",
        points: [
          "Dial de temperatura, modos y varios equipos por casa",
          "Horarios programados para prender y apagar",
          "Consumo estimado en horas, kWh y pesos",
          "Casa compartida con invitación y sincronización en vivo",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Fastify", "WebSocket", "ESP32"],
        image: "/projects/control-aire.png",
        repo: "https://github.com/luciano130605/control-aire",
        live: "https://controlaire.lucianodelapena.com/",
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
      {
        title: "Servidor web HTTP",
        status: "Terminado",
        kicker: "Trabajo práctico",
        desc: "Servidor web HTTP/1.1 hecho desde cero en C# sobre sockets TCP, sin Kestrel ni HttpListener, para la materia de Redes. Atiende muchas conexiones a la vez, sirve archivos estáticos y registra cada solicitud en un log diario.",
        points: [
          "Una Task por conexión con async/await y Thread Pool",
          "GET y POST, página 404 personalizada y error 405",
          "Compresión gzip o deflate según lo que acepte el navegador",
          "Puerto y carpeta configurables desde config.json",
          "Logs diarios con el patrón Productor-Consumidor",
        ],
        tags: ["C#", ".NET", "TCP", "HTTP"],
        image: "/projects/tp-redes.png",
        repo: "https://github.com/luciano130605/tp-redes",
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
      proyectosNote: "Selected",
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
        title: "Evently",
        status: "Live",
        kicker: "Website",
        desc: "Platform for creating and managing digital invitations, QR code tickets, and custom designs. Built to help event organizers create, share, and manage their events and access control from a single place.",
        points: [
          "Custom-designed digital invitations",
          "QR code ticket generation",
          "Guest RSVP confirmation",
          "Ticket scanning at the door from a phone",
          "Centralized event management dashboard",
        ],
        tags: ["React", "JavaScript", "Supabase"],
        image: "/projects/evently.png",
        repo: "https://github.com/luciano130605/evently",
        live: "https://evently.lucianodelapena.com/",
      },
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
        title: "Air conditioner control",
        status: "Live",
        kicker: "Website",
        desc: "App to control an air conditioner from your phone with an ESP32 that drives it over infrared: temperature, modes, schedules, and energy use. Several people can share the same home and see changes instantly.",
        points: [
          "Temperature dial, modes, and multiple units per home",
          "Scheduled on and off times",
          "Estimated usage in hours, kWh, and pesos",
          "Shared home with invites and live sync",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Fastify", "WebSocket", "ESP32"],
        image: "/projects/control-aire.png",
        repo: "https://github.com/luciano130605/control-aire",
        live: "https://controlaire.lucianodelapena.com/",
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
      {
        title: "HTTP Web Server",
        status: "Completed",
        kicker: "Coursework",
        desc: "HTTP/1.1 web server built from scratch in C# on top of TCP sockets, without Kestrel or HttpListener, for a Networks course. It handles many connections at once, serves static files, and records every request in a daily log.",
        points: [
          "One Task per connection with async/await and the Thread Pool",
          "GET and POST, custom 404 page and 405 errors",
          "gzip or deflate compression based on what the browser accepts",
          "Port and folder configurable through config.json",
          "Daily logs using the Producer-Consumer pattern",
        ],
        tags: ["C#", ".NET", "TCP", "HTTP"],
        image: "/projects/tp-redes.png",
        repo: "https://github.com/luciano130605/tp-redes",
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
