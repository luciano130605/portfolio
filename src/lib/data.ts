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
    role: "Estudiante de Desarrollo de Software",
    available: "Abierto a prácticas y primeros roles",
    locationLine: "Buenos Aires, Argentina",
    languages: "Español nativo · Inglés A2",
    intro:
      " Me gusta crear proyectos web, aprender nuevas tecnologías y seguir mejorando mis habilidades como desarrollador.",
    introLead: "Estudiante de Desarrollo de Software.",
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
        title: "Calendar",
        status: "En línea",
        kicker: "Página web",
        desc: "Calendario académico para organizar parciales, finales, trabajos prácticos y fechas importantes. Permite visualizar y gestionar las actividades de forma simple, con una interfaz minimalista y adaptable a distintos dispositivos.",
        points: [
          "Organización de parciales, finales y trabajos prácticos",
          "Visualización de fechas en calendario",
          "Interfaz responsive y minimalista",
        ],
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/projects/calendar.png",
        repo: "https://github.com/luciano130605/calendar",
        live: "https://luciano130605.github.io/calendar/",
      },

      {
        title: "Evently",
        status: "En línea",
        kicker: "Página web",
        desc: "Plataforma para crear y gestionar invitaciones digitales, entradas con código QR y diseños. Pensada para que un organizador arme el evento, lo comparta y controle el acceso desde un solo lugar.",
        points: [
          "Invitaciones digitales con diseño propio",
          "Entradas con código QR",
          "Gestión del evento en un solo tablero",
        ],
        tags: ["React", "JavaScript", "Supabase"],
        image: "/projects/evently.png",
        repo: "https://github.com/luciano130605/evently",
        live: "https://evently-azure-six.vercel.app/",
      },
      {
        title: "SF Symbols",
        status: "En línea",
        kicker: "Página web",
        desc: "Explorador interactivo de íconos SF Symbols de Apple. Permite buscar, visualizar y comparar símbolos.",
        points: [
          "Exploración y búsqueda de íconos SF Symbols",
          "Vista previa de símbolos y sus variantes",
        ],
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/projects/sf-symbols.png",
        repo: "https://github.com/luciano130605/sf-symbol",
        live: "https://sf-symbol-theta.vercel.app/",
      },
      {
        title: "Sanguchería QR",
        status: "En línea",
        kicker: "Página web",
        desc: "Sistema de pedidos por QR para sangucherías. El cliente escanea el QR, pone su nombre y arma su sánguche desde el celular; recibe un comprobante con número, paga en la caja y recién ahí el pedido pasa a la cocina. Cuando está listo, el comprobante cambia de color y el celular vibra.",
        points: [
          "Armado paso a paso: de cero o partiendo de uno de la casa",
          "Pantallas de caja, cocina, llamador y panel del dueño",
          "Comprobante en vivo con tiempo estimado y calificación",
          "El precio lo calcula el servidor y se congela en el pedido",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Vercel Functions", "MongoDB"],
        image: "/projects/sanguches.png",
        repo: "https://github.com/luciano130605/sanguches",
        live: "https://sangucheria.qr.lucianodelapena.com/",
      },
      {
        title: "Dónde compro",
        status: "En línea",
        kicker: "Página web",
        desc: "Comparador de supermercados que permite comparar precios de productos y listas de compras entre distintas cadenas, encontrar las opciones más económicas y aprovechar descuentos bancarios. Utiliza datos oficiales de Precios Claros (SEPA) y catálogos online actualizados automáticamente.",
        points: [
          "Comparación de precios entre supermercados",
          "Listas de compras y cálculo del total",
          "Promociones y descuentos bancarios",
          "Actualización automática de precios",
          "Filtros por zona y supermercado"
        ],
        tags: ["Astro", "React", "JavaScript", "Tailwind CSS", "Node.js", "Web Scraping"],
        image: "/projects/donde-compro.png",
        repo: "https://github.com/luciano130605/donde-comprar",
        live: "https://donde-comprar-nine.vercel.app",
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
        image: "/projects/sensor-humedad.png",
        repo: "https://github.com/luciano130605/riego-front",
        live: "https://riego-front.vercel.app",
      },
      {
        title: "Che",
        status: "En desarrollo",
        kicker: "Proyecto de tesis",
        desc: "Asistente inteligente para la organización de tareas y actividades mediante lenguaje natural. Permite crear y gestionar tareas por texto o voz, organizar la semana y recibir recordatorios personalizados a través de notificaciones, Telegram y Email.",
        points: [
          "Creación de tareas mediante lenguaje natural e IA",
          "Organización semanal y gestión de actividades",
          "Recordatorios mediante notificaciones push, Telegram y Email",
        ],
        tags: ["Tailwind", "TypeScript", "React", "Node.js"],
        image: "/projects/che.png",
        repo: "https://github.com/luciano130605/frontend-che",
        live: "https://frontend-che.vercel.app/",
      },
    ],

    education: [
      {
        title: "Tecnicatura en Desarrollo de Software",
        school: "IFTS N°11",
        dates: "2024 — Actual",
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
        title: "Diseño UX",
        org: "Buenos Aires Aprende",
        year: "2025",
        href: "/certificados/ux.pdf",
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
        items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express"],
      },
      {
        label: "Base de datos",
        items: ["MySQL", "MongoDB"],
      },
      {
        label: "Herramientas",
        items: ["Git", "GitHub", "Supabase", "Postman"],
      },
    ],
    contactLead: "Si tenés un proyecto, una práctica o simplemente querés charlar sobre código, escribime.",
  },
  en: {
    role: "Software Development student",
    available: "Open to internships and junior roles",
    locationLine: "Buenos Aires, Argentina",
    languages: "Native Spanish · English A2",
    intro:
      "I enjoy creating web projects, learning new technologies, and continuing to improve my skills as a developer.",
    introLead: "Software Development student.",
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
        title: "Calendar",
        status: "Live",
        kicker: "Website",
        desc: "Academic calendar designed to organize exams, assignments, and important dates. Allows users to easily view and manage academic activities through a clean, minimalist interface that adapts to different devices.",
        points: [
          "Organization of exams, assignments, and deadlines",
          "Calendar-based date visualization",
          "Responsive and minimalist interface",
        ],
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/projects/calendar.png",
        repo: "https://github.com/luciano130605/calendar",
        live: "https://luciano130605.github.io/calendar/",
      },
      {
        title: "Evently",
        status: "Live",
        kicker: "Website",
        desc: "Platform for creating and managing digital invitations, QR code tickets, and custom designs. Built to help event organizers create, share, and manage their events and access control from a single place.",
        points: [
          "Custom-designed digital invitations",
          "QR code ticket generation",
          "Centralized event management dashboard",
        ],
        tags: ["React", "JavaScript", "Supabase"],
        image: "/projects/evently.png",
        repo: "https://github.com/luciano130605/evently",
        live: "https://evently-azure-six.vercel.app/",
      },
      {
        title: "SF Symbols",
        status: "Live",
        kicker: "Website",
        desc: "Interactive explorer for Apple's SF Symbols icon library. Allows users to search, preview, and compare symbols and their variations.",
        points: [
          "SF Symbols browsing and search",
          "Symbol previews and variant comparison",
        ],
        tags: ["HTML", "CSS", "JavaScript"],
        image: "/projects/sf-symbols.png",
        repo: "https://github.com/luciano130605/sf-symbol",
        live: "https://sf-symbol-theta.vercel.app/",
      },
      {
        title: "Sanguchería QR",
        status: "Live",
        kicker: "Website",
        desc: "QR ordering system for sandwich shops. Customers scan the QR code, enter their name and build their sandwich from their phone; they get a numbered receipt, pay at the counter, and only then does the order reach the kitchen. When it's ready, the receipt changes color and the phone vibrates.",
        points: [
          "Step-by-step builder: from scratch or starting from a house sandwich",
          "Cashier, kitchen, pickup display and owner dashboard screens",
          "Live receipt with estimated time and ratings",
          "Prices are calculated on the server and locked into each order",
        ],
        tags: ["React", "TypeScript", "Tailwind", "Vercel Functions", "MongoDB"],
        image: "/projects/sanguches.png",
        repo: "https://github.com/luciano130605/sanguches",
        live: "https://sangucheria.qr.lucianodelapena.com/",
      },
      {
        title: "Where I Shop",
        status: "Live",
        kicker: "Website",
        desc: "Supermarket comparison tool that lets you compare product prices and shopping lists across different chains, find the best deals, and take advantage of bank discounts. It uses official Clear Price Information (SEPA) data and automatically updated online catalogs.",
        points: [
          "Price comparison between supermarkets",
          "Shopping lists and total calculation",
          "Promotions and bank discounts",
          "Automatic price updates",
          "Filters by area and supermarket"

        ],
        tags: ["Astro", "React", "JavaScript", "Tailwind CSS", "Node.js", "Web Scraping"],
        image: "/projects/donde-compro.png",
        repo: "https://github.com/luciano130605/donde-comprar",
        live: "https://donde-comprar-nine.vercel.app",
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
        image: "/projects/sensor-humedad.png",
        repo: "https://github.com/luciano130605/riego-front",
        live: "https://riego-front.vercel.app",
      },
      {
        title: "Che",
        status: "In Development",
        kicker: "Thesis Project",
        desc: "AI-powered assistant for organizing tasks and activities using natural language. Enables users to create and manage tasks through text or voice, plan their week, and receive personalized reminders via push notifications, Telegram, and email.",
        points: [
          "AI-powered task creation using natural language",
          "Weekly planning and task management",
          "Reminders via push notifications, Telegram, and email",
        ],
        tags: ["Tailwind", "TypeScript", "React", "Node.js"],
        image: "/projects/che.png",
        repo: "https://github.com/luciano130605/frontend-che",
        live: "https://frontend-che.vercel.app/",
      },
    ],
    education: [

      {
        title: "High school, sports orientation",
        school: "Instituto Comunicaciones",
        dates: "2018 — 2022",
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
        title: "UX Design",
        org: "Buenos Aires Aprende",
        year: "2025",
        href: "/certificados/ux.pdf",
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
        items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express"],
      },
      {
        label: "Database",
        items: ["MySQL", "MongoDB"],
      },
      {
        label: "Tools",
        items: ["Git", "GitHub", "Supabase", "Postman"],
      },
    ],
    contactLead: "If you have a project, an internship, or just want to talk about code — write to me.",
  },
} as const;

export type Copy = (typeof copy)[Lang];
