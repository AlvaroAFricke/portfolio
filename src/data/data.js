// ─── Section definitions for DotNav ───
export const sections = [
  { id: "hero", label: "Inicio" },
  { id: "about", label: "Sobre Mí" },
  { id: "experience", label: "Experiencia" },
  { id: "projects", label: "Proyectos" },
  { id: "education", label: "Formación" },
  { id: "contact", label: "Contacto" },
];

// ─── Hero ───
export const hero = {
  saludo: "Hola, soy",
  nombre: "Alvaro Fricke",
  profesion:
    "Desarrollo de Software, Ingeniería de Software, Gestión de Redes y Servidores.",
  cta: "Ver mis proyectos",
  ctaHref: "#projects",
};

// ─── About ───
export const about = {
  titulo: "Sobre Mí",
  descripcion:
    "Actualmente desarrollador, estudiante en Ingeniería en Computación. Me desempeño implementando soluciones de software en integraciones de sistemas, principalmente en HubSpot. Creando aplicaciones web a medida e implementación de IA. Además de esto, gestiono redes y servidores en laboratorio de microcómputo de la universidad.",
  highlights: [
    { valor: "+4", etiqueta: "Años de experiencia" },
    { valor: "+6", etiqueta: "Proyectos entregados" },
    { valor: "3", etiqueta: "Certificaciones" },
  ],
};

// ─── Experience ───
export const experience = {
  titulo: "Experiencia",
  items: [
    {
      titulo: "Freelance",
      descripcion:
        "Me he desempeñado en varias soluciones como desarrollador independiente con profesionalidad, compromiso y calidad.",
      periodo: "2022 – 2024",
    },
    {
      titulo: "StorySelling",
      descripcion:
        "Trabajo actualmente en la consultora como desarrollador de software, gestión de proyectos y soporte técnico.",
      periodo: "2024 – Actualidad",
    },
    {
      titulo: "Laboratorio de microcómputo Barcala",
      descripcion:
        "Gestiono redes y servidores, además de implementar soluciones de software para el laboratorio.",
      periodo: "2024 – Actualidad",
    },
  ],
};

// ─── Projects ───
export const projects = {
  titulo: "Proyectos Destacados",
  items: [
    {
      titulo: "Portal Grit",
      descripcion:
        "Portal Grit es una plataforma de reportes de ventas y seguimiento de clientes en HubSpot.",
      categoria: "Integración de sistemas",
      imagen: "/portalGrit.jpeg",
      link: "https://gritdesarrollos.storyselling.la/login",
      technologies: ["Node.js", "HubSpot API", "Express"],
    },
    {
      titulo: "Avantek",
      descripcion:
        "Sitio web para AvantekGroup, es un sitio estático armado en Astro.",
      categoria: "Sitio web",
      imagen: "/avantekGroup.png",
      link: "https://avantekgroup.com",
      technologies: ["Astro", "Tailwind CSS", "JavaScript"],
    },
    {
      titulo: "BANTOS",
      descripcion:
        "Aplicación web, analiza conversaciones por inteligencia artificial y genera insights.",
      categoria: "IA",
      imagen: "/bantos.png",
      link: "https://bantos.storyselling.la/",
      technologies: ["Node.js", "OpenAI", "HubSpot API"],
    },
    {
      titulo: "Integración RFM en HubSpot para KEL",
      descripcion:
        "Se integró la segmentación RFM en HubSpot para mejorar el análisis y la gestión de clientes desde un sistema externo, Visionaris.",
      categoria: "Integración de sistemas",
      imagen: "/rfmKEL.png",
      link: "https://www.kelediciones.com/",
      technologies: ["HubSpot API", "Visionaris", "Node.js"],
    },
    {
      titulo: "Restructurado de red – Lab Barcala",
      descripcion:
        "Se reestructuró la red del laboratorio Barcala para mejorar la conectividad y el rendimiento, sumando un servidor para automatizaciones en n8n con IA.",
      categoria: "Redes y Servidores",
      imagen: "/portalGrit.jpeg",
      link: "https://www.alvarofricke.com.ar/",
      technologies: ["n8n", "Linux", "Networking"],
    },
    {
      titulo: "Telemedia",
      descripcion:
        "Desde los inicios de Telemedia, hasta ahora, sitios, landing pages, backoffice fueron desarrollados o mejorados.",
      categoria: "Gestión de proyectos",
      imagen: "/telemedia.png",
      link: "https://www.telemedia.com.ar/",
      technologies: ["HTML/CSS", "JavaScript", "CMS"],
    },
  ],
};

// ─── Skills ───
export const skills = {
  titulo: "Habilidades",
  items: [
    {
      titulo: "Trabajo en equipo",
      descripcion:
        "Colaboro con en equipos, coordino tareas y resuelvo conflictos.",
      icono: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDI0IiBoZWlnaHQ9IjEwMjQiIHZpZXdCb3g9IjAgMCAzNiAzNiI+PHBhdGggZmlsbD0iI2VhYjMwOCIgZD0iTTE3LjkgMTcuM2MyLjcgMCA0LjgtMi4yIDQuOC00LjlzLTIuMi00LjgtNC45LTQuOFMxMyA5LjggMTMgMTIuNGMwIDIuNyAyLjIgNC45IDQuOSA0LjltLS4xLTcuN3EuMTUgMCAwIDBjMS42IDAgMi45IDEuMyAyLjkgMi45cy0xLjMgMi44LTIuOSAyLjhTMTUgMTQgMTUgMTIuNWMwLTEuNiAxLjMtMi45IDIuOC0yLjkiIGNsYXNzPSJjbHItaS1vdXRsaW5lIGNsci1pLW91dGxpbmUtcGF0aC0xIi8+PHBhdGggZmlsbD0iI2VhYjMwOCIgZD0iTTMyLjcgMTYuN2MtMS45LTEuNy00LjQtMi42LTctMi41aC0uOHEtLjMgMS4yLS45IDIuMWMuNi0uMSAxLjEtLjEgMS43LS4xYzEuOS0uMSAzLjguNSA1LjMgMS42VjI1aDJ2LTh6IiBjbGFzcz0iY2xyLWktb3V0bGluZSBjbHItaS1vdXRsaW5lLXBhdGgtMiIvPjxwYXRoIGZpbGw9IiNlYWIzMDgiIGQ9Ik0yMy40IDcuOGMuNS0xLjIgMS45LTEuOCAzLjItMS4zYzEuMi41IDEuOCAxLjkgMS4zIDMuMmMtLjQuOS0xLjMgMS41LTIuMiAxLjVjLS4yIDAtLjUgMC0uNy0uMWMuMS41LjEgMSAuMSAxLjR2LjZjLjIgMCAuNC4xLjYuMWMyLjUgMCA0LjUtMiA0LjUtNC40YzAtMi41LTItNC41LTQuNC00LjVjLTEuNiAwLTMgLjgtMy44IDIuMmMuNS4zIDEgLjcgMS40IDEuMyIgY2xhc3M9ImNsci1pLW91dGxpbmUgY2xyLWktb3V0bGluZS1wYXRoLTMiLz48cGF0aCBmaWxsPSIjZWFiMzA4IiBkPSJNMTIgMTYuNHEtLjYtLjktLjktMi4xaC0uOGMtMi42LS4xLTUuMS44LTcgMi40TDMgMTd2OGgydi03LjJjMS42LTEuMSAzLjQtMS43IDUuMy0xLjZjLjYgMCAxLjIuMSAxLjcuMiIgY2xhc3M9ImNsci1pLW91dGxpbmUgY2xyLWktb3V0bGluZS1wYXRoLTQiLz48cGF0aCBmaWxsPSIjZWFiMzA4IiBkPSJNMTAuMyAxMy4xYy4yIDAgLjQgMCAuNi0uMXYtLjZjMC0uNSAwLTEgLjEtMS40Yy0uMi4xLS41LjEtLjcuMWMtMS4zIDAtMi40LTEuMS0yLjQtMi40UzkgNi4zIDEwLjMgNi4zYzEgMCAxLjkuNiAyLjMgMS41Yy40LS41IDEtMSAxLjUtMS40Yy0xLjMtMi4xLTQtMi44LTYuMS0xLjVzLTIuOCA0LTEuNSA2LjFjLjggMS4zIDIuMiAyLjEgMy44IDIuMSIgY2xhc3M9ImNsci1pLW91dGxpbmUgY2xyLWktb3V0bGluZS1wYXRoLTUiLz48cGF0aCBmaWxsPSIjZWFiMzA4IiBkPSJtMjYuMSAyMi43bC0uMi0uM2MtMi0yLjItNC44LTMuNS03LjgtMy40Yy0zLS4xLTUuOSAxLjItNy45IDMuNGwtLjIuM3Y3LjZjMCAuOS43IDEuNyAxLjcgMS43aDEyLjhjLjkgMCAxLjctLjggMS43LTEuN3YtNy42em0tMiA3LjNIMTJ2LTYuNmMxLjYtMS42IDMuOC0yLjQgNi4xLTIuNGMyLjItLjEgNC40LjggNiAyLjR6IiBjbGFzcz0iY2xyLWktb3V0bGluZSBjbHItaS1vdXRsaW5lLXBhdGgtNiIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0wIDBoMzZ2MzZIMHoiLz48L3N2Zz4=",
    },
    {
      titulo: "Pensamiento crítico",
      descripcion:
        "Analizo situaciones de manera logica e ingenieril para tomar decisiones.",
      icono: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDI0IiBoZWlnaHQ9IjEwMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZWFiMzA4IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41IiBkPSJNNy41IDQuNWEzIDMgMCAwIDAtMi41NjcgNC41NTRhMy4wMDEgMy4wMDEgMCAwIDAgMCA1Ljg5M003LjUgNC41YTIuNSAyLjUgMCAwIDEgNSAwVjZtLTUtMS41YzAgLjgxOC4zOTMgMS41NDQgMSAybS0zLjU2NyA4LjQ0N0EzIDMgMCAwIDAgNy41IDE5LjVhMi41IDIuNSAwIDAgMCA1IDBWMThtLTcuNTY3LTMuMDU0QTMgMyAwIDAgMSA2LjUgMTMuNjdNMTcuNSA5aC0yYy0uOTQzIDAtMS40MTQgMC0xLjcwNy4yOTNTMTMuNSAxMC4wNTcgMTMuNSAxMXYyYzAgLjk0MyAwIDEuNDE0LjI5MyAxLjcwN1MxNC41NTcgMTUgMTUuNSAxNWgyYy45NDMgMCAxLjQxNCAwIDEuNzA3LS4yOTNzLjI5My0uNzY0LjI5My0xLjcwN3YtMmMwLS45NDMgMC0xLjQxNC0uMjkzLTEuNzA3UzE4LjQ0MyA5IDE3LjUgOU0xNSAxNXYybTMtMnYyTTE1IDd2Mm0zLTJ2Mm0tNC41IDEuNWgtMm0yIDNoLTJtMTAtM2gtMm0yIDNoLTIiLz48L3N2Zz4=",
    },
    {
      titulo: "Adaptabilidad",
      descripcion:
        "Me adapto a cambios y aprendo nuevas tecnologías rápidamente.",
      icono: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDI0IiBoZWlnaHQ9IjEwMjQiIHZpZXdCb3g9IjAgMCAzMiAzMiI+PHBhdGggZmlsbD0iI2VhYjMwOCIgZD0iTTI0IDI0djZoNnYtNnptNCA0aC0ydi0yaDJ6TTIgMzBoNnYtNkgyem0yLTRoMnYySDR6Ii8+PHBhdGggZmlsbD0iI2VhYjMwOCIgZD0iTTI2IDE1aC05VjguODM3YzEuNDQtLjQzNCAyLjUtMS43NTcgMi41LTMuMzM3QzE5LjUgMy41NyAxNy45MyAyIDE2IDJzLTMuNSAxLjU3LTMuNSAzLjVjMCAxLjU4IDEuMDYgMi45MDMgMi41IDMuMzM3VjE1SDZjLTEuMTAyIDAtMiAuODk3LTIgMnY1aDJ2LTVoOXY3aC0ydjZoNnYtNmgtMnYtN2g5djVoMnYtNWMwLTEuMTAzLS44OTctMi0yLTJNMTQuNSA1LjVjMC0uODI3LjY3My0xLjUgMS41LTEuNXMxLjUuNjczIDEuNSAxLjVTMTYuODI3IDcgMTYgN3MtMS41LS42NzMtMS41LTEuNU0xNyAyOGgtMnYtMmgyem05LjUtMTlDMjguNDMgOSAzMCA3LjQzIDMwIDUuNVMyOC40MyAyIDI2LjUgMlMyMyAzLjU3IDIzIDUuNVMyNC41NyA5IDI2LjUgOW0wLTVjLjgyNyAwIDEuNS42NzMgMS41IDEuNVMyNy4zMjcgNyAyNi41IDdTMjUgNi4zMjcgMjUgNS41UzI1LjY3MyA0IDI2LjUgNG0tMjEgNUM3LjQzIDkgOSA3LjQzIDkgNS41UzcuNDMgMiA1LjUgMlMyIDMuNTcgMiA1LjVTMy41NyA5IDUuNSA5bTAtNUM2LjMyNyA0IDcgNC42NzMgNyA1LjVTNi4zMjcgNyA1LjUgN1M0IDYuMzI3IDQgNS41UzQuNjczIDQgNS41IDQiLz48L3N2Zz4=",
    },
    {
      titulo: "Gestión del tiempo",
      descripcion:
        "Organizo mi tiempo para cumplir con plazos y entregar resultados de calidad.",
      icono: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDI0IiBoZWlnaHQ9IjEwMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZWFiMzA4IiBzdHJva2Utd2lkdGg9IjEuNSI+PHBhdGggZD0iTTIgMTkuNWMwLTEuMTc4IDAtMS43NjguNDQtMi4xMzRDMi44NzggMTcgMy41ODUgMTcgNSAxN3MyLjEyMSAwIDIuNTYuMzY2cy40NC45NTYuNDQgMi4xMzRzMCAxLjc2OC0uNDQgMi4xMzRDNy4xMjIgMjIgNi40MTUgMjIgNSAyMnMtMi4xMjEgMC0yLjU2LS4zNjZTMiAyMC42NzggMiAxOS41Wm0xNCAwYzAtMS4xNzggMC0xLjc2OC40NC0yLjEzNEMxNi44NzggMTcgMTcuNTg1IDE3IDE5IDE3czIuMTIxIDAgMi41Ni4zNjZzLjQ0Ljk1Ni40NCAyLjEzNHMwIDEuNzY4LS40NCAyLjEzNEMyMS4xMjIgMjIgMjAuNDE1IDIyIDE5IDIycy0yLjEyMSAwLTIuNTYtLjM2NlMxNiAyMC42NzggMTYgMTkuNVoiLz48cGF0aCBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGQ9Ik0xOSAxN2MwLTIuNDgyLS43NDQtMy00LjMwOC0zSDkuMzA4QzUuNzQ0IDE0IDUgMTQuNTE4IDUgMTciLz48cGF0aCBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0xMiA2LjVMMTMgNW0zLjUgMS41YTQuNSA0LjUgMCAxIDEtOSAwYTQuNSA0LjUgMCAwIDEgOSAwWiIvPjwvZz48L3N2Zz4=",
    },
  ],
};

// ─── Education ───
export const education = {
  titulo: "Formación",
  items: [
    {
      titulo: "Ingeniería en Computación",
      descripcion:
        "Carrera de grado en Ingeniería en Computación, forma el pensamiento lógico, combinando hardware y software.",
      institucion: "Universidad Nacional de La Plata, Argentina.",
      periodo: "2018 – Actualidad",
    },
    {
      titulo: "Curso de Desarrollo Web",
      descripcion:
        "Curso de formación en desarrollo web, con conceptos de HTML, CSS y JavaScript.",
      institucion: "Coderhouse, Argentina.",
      periodo: "2020 – 2021",
    },
    {
      titulo: "Curso de Backend con Node.js",
      descripcion:
        "Curso de formación en desarrollo backend con Node.js, con conceptos de Express, MongoDB y seguridad.",
      institucion: "Coderhouse, Argentina.",
      periodo: "2021 – 2022",
    },
    {
      titulo: "Certificación de HubSpot",
      descripcion:
        "Certificación en integración de HubSpot mediante API usando distintas estrategias de autenticación.",
      institucion: "HubSpot Academy.",
      periodo: "2024 – 2025",
    },
  ],
};

// ─── Contact form ───
export const contact = {
  titulo: "Contacto",
  subtitulo: "¿Tenés un proyecto en mente? ¡Hablemos!",
  campos: [
    {
      name: "name",
      label: "Nombre",
      type: "text",
      placeholder: "Tu nombre",
      required: true,
      errorMsg: "El nombre es obligatorio.",
    },
    {
      name: "email",
      label: "Correo electrónico",
      type: "email",
      placeholder: "tu_correo_electronico@email.com",
      required: true,
      errorMsg: "Ingresá un email válido.",
    },
    {
      name: "message",
      label: "Mensaje",
      type: "textarea",
      placeholder: "Contame ...",
      required: true,
      errorMsg: "El mensaje es obligatorio.",
    },
  ],
  submitText: "Enviar mensaje",
  successMsg: "¡Mensaje enviado correctamente! Te responderé pronto.",
};

// ─── Footer ───
export const footer = {
  nombre: "Alvaro Fricke",
  copy: `© ${new Date().getFullYear()} Alvaro Fricke. Todos los derechos reservados.`,
  links: [
    { label: "GitHub", href: "https://github.com/AlvaroAFricke", icono: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/alvarofricke/",
      icono: "linkedin",
    },
  ],
};
