// Todo el contenido del CV, en los tres idiomas. Lo que cambie aquí sale en la web y en el PDF.
// Regla: solo hechos comprobables. Ningún cliente sin caso público en abstractraven.com.

export const LANGS = ["es", "ca", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const PATHS: Record<Lang, string> = { es: "/", ca: "/ca", en: "/en" };
export const LANG_NAMES: Record<Lang, string> = { es: "Castellano", ca: "Català", en: "English" };

export const SITE = {
  url: "https://enric.abstractraven.com",
  name: "Enric Guinovart",
  email: "enric@abstractraven.com",
  github: "https://github.com/absravdev",
  linkedin: "https://www.linkedin.com/in/enric-guinovart-307145447/",
  studio: "https://abstractraven.com",
  itch: "https://absrav.itch.io",
};

export const pdfPath = (lang: Lang) => `/cv-enric-guinovart-${lang}.pdf`;

const GH = "https://github.com/absravdev";
// casos de estudio en la web del estudio
const caso = (lang: Lang, slug: string) =>
  ({ es: `${SITE.studio}/proyectos/${slug}`, ca: `${SITE.studio}/ca/projectes/${slug}`, en: `${SITE.studio}/en/projects/${slug}` })[lang];

export interface Link {
  label: string;
  url: string;
}
export interface Project {
  id: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  points: string[];
  result?: string;
  stack: string[];
  links: Link[];
}
export interface Job {
  role: string;
  org: string;
  dates: string;
  place?: string;
  text?: string;
  sub?: { role: string; dates: string; text: string }[];
}
export interface Game {
  title: string;
  tech: string;
  text: string;
  url: string;
}
export interface Content {
  meta: { title: string; description: string };
  ui: {
    skip: string;
    pdf: string;
    print: string;
    langLabel: string;
    projects: string;
    projectsLead: string;
    games: string;
    gamesLead: string;
    experience: string;
    education: string;
    stack: string;
    languages: string;
    contact: string;
    contactLead: string;
    allRepos: string;
    itch: string;
    footer: string;
    result: string;
  };
  hero: { role: string; lead: string; location: string; availability: string; facts: { value: string; label: string }[] };
  projects: Project[];
  games: Game[];
  jobs: Job[];
  earlier: string;
  education: { title: string; org: string; dates: string; text?: string }[];
  stack: { label: string; items: string }[];
  languages: { name: string; level: string }[];
}

export const CONTENT: Record<Lang, Content> = {
  es: {
    meta: {
      title: "Enric Guinovart · Desarrollador full-stack",
      description:
        "CV de Enric Guinovart: desarrollador full-stack con raíz en videojuegos. Herramientas internas y plataformas web en producción, con TypeScript y Cloudflare.",
    },
    ui: {
      skip: "Saltar al contenido",
      pdf: "Descargar PDF",
      print: "Imprimir",
      langLabel: "Idioma",
      projects: "Proyectos",
      projectsLead: "Lo que he diseñado, construido y puesto en producción.",
      games: "Videojuegos y motores",
      gamesLead:
        "De aquí vengo. El código está publicado tal como lo dejé, y cada README explica qué haría distinto hoy.",
      experience: "Experiencia",
      education: "Formación",
      stack: "Stack",
      languages: "Idiomas",
      contact: "Contacto",
      contactLead: "La forma más rápida de localizarme es el correo.",
      allRepos: "Todos los repositorios en GitHub",
      itch: "Juegos en itch.io",
      footer: "Hecho con Astro sobre Cloudflare Workers.",
      result: "Resultado",
    },
    hero: {
      role: "Desarrollador full-stack con raíz en videojuegos",
      lead: "Diseño, programo y opero herramientas internas y plataformas web que se usan a diario. Vengo del diseño y la programación de videojuegos, y por eso cuido igual lo que se ve y lo que sostiene todo por dentro.",
      location: "La Garriga, Barcelona",
      availability: "Disponible a media jornada, con flexibilidad para adaptarme al proyecto.",
      facts: [
        { value: "700+", label: "documentos oficiales generados con mi herramienta en sus primeros 64 días" },
        { value: "~250K", label: "suscriptores tiene el creador cuya comunidad funciona sobre Flockery" },
        { value: "950+", label: "pruebas automáticas protegen la herramienta de Study FP" },
        { value: "14", label: "idiomas, con traducción automática, en la web de Mareva Mallorca" },
      ],
    },
    projects: [
      {
        id: "sfp",
        title: "SFP Tool",
        kind: "Study Formación Profesional",
        year: "2026",
        summary:
          "Herramienta web interna que automatiza la documentación oficial de los cursos subvencionados de un centro de formación. La propuse yo mientras trabajaba en administración, y la diseñé y construí entera.",
        points: [
          "Nueve generadores de documentos: la solicitud del alumno se rellena sola a partir de su vida laboral y su nómina.",
          "IA con verificación: nada de lo que lee el modelo se da por bueno hasta que otro documento lo confirma.",
          "Privacidad por diseño: los datos personales se procesan en el navegador y no salen de él.",
          "Gestión de cursos, notas, inscripciones y roles, con un tablero para dirección.",
        ],
        result: "En sus primeros 64 días, 10 personas generaron con ella más de 700 documentos oficiales.",
        stack: ["TypeScript", "Cloudflare Workers", "PostgreSQL (Neon)", "Cloudflare R2", "Cloudflare Access", "pdf-lib", "Gemini (Vertex AI)"],
        links: [
          { label: "Caso de estudio", url: caso("es", "study-fp") },
          { label: "GitHub · sfp-tool-showcase", url: `${GH}/sfp-tool-showcase` },
        ],
      },
      {
        id: "flockery",
        title: "Flockery",
        kind: "Producto propio",
        year: "2026",
        summary:
          "Plataforma que convierte la actividad de un servidor de Discord en una web pública con la marca del creador. Empezó como un encargo para un youtuber y la convertí en un SaaS multi-tenant: un solo código, varios despliegues, ningún fork.",
        points: [
          "Una reacción con un emoji en Discord publica el clip en la web en segundos, con miniatura y marca de agua.",
          "Reel vertical, concursos, retos con premio y clip de la semana, como módulos que se activan por despliegue.",
          "Panel en React para marca, moderación, estadísticas y correos, y espacios de patrocinio con métricas.",
          "Bot en Node.js, API en el edge de Cloudflare, PostgreSQL y vídeo en R2. Lo opero yo de punta a punta.",
        ],
        result: "En producción en jimmycruck.com, con cientos de clips de su comunidad.",
        stack: ["React", "Node.js", "discord.js", "Cloudflare Pages", "PostgreSQL (Neon)", "Cloudflare R2", "Discord OAuth2", "Resend", "Railway"],
        links: [
          { label: "flockery.app", url: "https://flockery.app" },
          { label: "En producción: jimmycruck.com", url: "https://jimmycruck.com/reel" },
          { label: "GitHub · discord-clip-portal", url: `${GH}/discord-clip-portal` },
        ],
      },
      {
        id: "mareva",
        title: "Mareva Mallorca",
        kind: "Cliente de Abstract Raven",
        year: "2026",
        summary:
          "Web a medida para una inmobiliaria de Mallorca, pensada para lo que más le importa: que los propietarios quieran vender con ella. Cada casa se presenta como un reportaje.",
        points: [
          "14 idiomas, incluido el árabe de derecha a izquierda: el agente escribe en castellano y la web traduce sola al guardar.",
          "Cada contacto recibe respuesta al instante en su idioma y queda asignado a su agente.",
          "Panel privado, instalable en el móvil, para inmuebles, fotos, contactos y equipo.",
        ],
        result: "En línea en marevarealestate.com.",
        stack: ["Astro", "Cloudflare Workers", "PostgreSQL (Neon)", "Cloudflare R2", "Cloudflare Images", "Gemini", "MapLibre", "Resend"],
        links: [
          { label: "marevarealestate.com", url: "https://marevarealestate.com/" },
          { label: "Caso de estudio", url: caso("es", "mareva") },
        ],
      },
      {
        id: "aptibus",
        title: "Herramienta interna de Aptibus",
        kind: "Cliente de Abstract Raven",
        year: "2026",
        summary:
          "Segunda herramienta para un centro de formación, montada en días sobre la plantilla del estudio. Es la prueba de que lo aprendido en la primera se reaprovecha.",
        points: [
          "El impreso oficial de solicitud se rellena en el navegador a partir de la vida laboral, el mensaje del alumno y la nómina, esta última leída con IA.",
          "Calendario y cronograma del curso con los festivos de Cataluña, en PDF y en Word.",
          "Avisos como tiques: el equipo reporta un error o una idea desde cualquier pantalla y lo hablamos ahí mismo.",
        ],
        result: "Prototipo desplegado en diciembre de 2026.",
        stack: ["Astro", "Cloudflare Workers", "D1", "Cloudflare Access", "pdf-lib", "Claude (API de Anthropic)"],
        links: [],
      },
      {
        id: "tfg",
        title: "Servidor autoritativo de juegos sobre serverless con estado",
        kind: "Trabajo de fin de grado · Investigación",
        year: "2026–27",
        summary:
          "¿Hasta qué tick rate y con cuántos jugadores aguanta un Durable Object de Cloudflare como servidor autoritativo de un juego multijugador en tiempo real, y a qué coste frente a un VPS?",
        points: [
          "Instrumento de medida propio: un servidor mínimo con la misma simulación en las dos plataformas y clientes automáticos que generan carga y registran medidas.",
          "Una prueba de viabilidad previa, con el servidor desplegado en producción, confirmó que el planteamiento se puede medir.",
          "El código, los datos y el análisis se publicarán en GitHub tras la defensa, en junio de 2027.",
        ],
        stack: ["TypeScript", "Cloudflare Durable Objects", "WebSockets", "Benchmarking"],
        links: [],
      },
      {
        id: "estudio",
        title: "El sistema detrás de Abstract Raven",
        kind: "Estudio propio",
        year: "2026",
        summary:
          "Las plantillas con las que doy de alta cada web y cada herramienta de cliente, para que lo que se repite esté hecho y probado una sola vez.",
        points: [
          "Tres plantillas (web, herramienta interna y centros de formación) con login, roles, registro de actividad, formularios, SEO y textos legales.",
          "El alta de cada cliente la hace un script cubierto con tests, y cada cliente vive en su propia cuenta de Cloudflare.",
          "Cada push despliega solo, las migraciones se aplican antes de publicar y el resultado me llega por Telegram.",
        ],
        stack: ["Astro", "Cloudflare Workers", "D1", "Cloudflare Access", "Workers Builds", "Queues"],
        links: [{ label: "abstractraven.com", url: SITE.studio }],
      },
    ],
    games: [
      {
        title: "Aeternum",
        tech: "Lua · LÖVE2D · ENet · Node.js",
        text: "Mi primer juego completo: shooter de 15 niveles. En 2026 le añadí un ranking online y un cooperativo en red con el host como autoridad.",
        url: `${GH}/Aeternum`,
      },
      {
        title: "Game Engine Journey",
        tech: "C++20",
        text: "Mi ruta pública para aprender a programar motores: cada tema, con código que compila.",
        url: `${GH}/game-engine-journey`,
      },
      {
        title: "Mini Game Engine",
        tech: "C++ · Win32",
        text: "Motor de consola con tres juegos conectados por una misma interfaz, bucle de paso fijo y render con búfer.",
        url: `${GH}/mini-game-engine`,
      },
      {
        title: "TikTok Live Arena",
        tech: "C# · Unity",
        text: "Juego conectado a un directo de TikTok: los espectadores que más donan corren y el chat vota las ventajas.",
        url: `${GH}/tiktok-live-arena`,
      },
      {
        title: "Block Puzzle",
        tech: "C# · Unity · Android",
        text: "Puzle para móvil hecho para recorrer el proceso completo: entrada táctil, anuncios con AdMob y build firmada.",
        url: `${GH}/block-puzzle-unity`,
      },
      {
        title: "TPV Learner",
        tech: "Lua · LÖVE2D",
        text: "Simulador que hice siendo camarero para que el personal nuevo practicara con el TPV sin frenar el servicio.",
        url: `${GH}/pos-trainer-lua`,
      },
    ],
    jobs: [
      {
        role: "Fundador",
        org: "Abstract Raven",
        dates: "ene. 2026 – actualidad",
        place: "La Garriga · En remoto",
        text: "Estudio de diseño y desarrollo de herramientas internas y webs a medida para empresas. Llevo cada proyecto de principio a fin: trato con el cliente, diseño, desarrollo, infraestructura y mantenimiento.",
      },
      {
        role: "Desarrollador web",
        org: "Study Formación Profesional",
        dates: "ago. 2026 – actualidad",
        place: "Granollers · Presencial",
        text: "Diseño y desarrollo de la herramienta web interna del centro, que automatiza la documentación oficial de los cursos subvencionados (Consorci per a la Formació Contínua y SOC).",
        sub: [
          {
            role: "Auxiliar administrativo",
            dates: "jul. 2026 – ago. 2026",
            text: "Gestión de la documentación de los cursos. Aquí vi lo lento que era rellenarlo todo a mano, y de ahí nació la herramienta.",
          },
        ],
      },
      {
        role: "QA Tester",
        org: "Zitro",
        dates: "jul. 2025 – nov. 2025",
        place: "Sant Quirze del Vallès · Presencial",
        text: "Pruebas de videojuegos: detección y reporte de errores, y verificación de la jugabilidad, la experiencia de usuario y el rendimiento, junto al equipo de desarrollo.",
      },
      {
        role: "Sales Assistant",
        org: "Versace",
        dates: "sept. 2024 – dic. 2024",
        place: "La Roca Village · Presencial",
        text: "Campaña de Navidad: asesoramiento a clientes en prendas y accesorios de lujo, ventas y cobros.",
      },
    ],
    earlier: "Antes, entre 2022 y 2024, trabajé en hostelería y en una línea de producción mientras estudiaba.",
    education: [
      {
        title: "Grado en Diseño y Producción de Videojuegos",
        org: "TecnoCampus (Universitat Pompeu Fabra), Mataró",
        dates: "2022 – 2027",
        text: "Asignaturas completadas. Trabajo de fin de grado en curso, del área de programación.",
      },
      { title: "Bachillerato tecnológico", org: "Institut Manuel Blancafort, La Garriga", dates: "2020 – 2022" },
    ],
    stack: [
      { label: "Lenguajes", items: "TypeScript, JavaScript, C#, C++, Lua, SQL" },
      { label: "Web y backend", items: "Astro, React, Node.js, Cloudflare Workers, Durable Objects, D1, R2, PostgreSQL" },
      { label: "IA aplicada", items: "Extracción de datos de documentos con Gemini y Claude, y verificación cruzada" },
      { label: "Videojuegos", items: "Unity, Unreal Engine, LÖVE2D, redes con ENet" },
      { label: "Oficio", items: "Pruebas automáticas, despliegue continuo, Git, QA" },
    ],
    languages: [
      { name: "Catalán", level: "Nativo" },
      { name: "Castellano", level: "Nativo" },
      { name: "Inglés", level: "Avanzado" },
    ],
  },

  ca: {
    meta: {
      title: "Enric Guinovart · Desenvolupador full-stack",
      description:
        "CV d'Enric Guinovart: desenvolupador full-stack amb arrel en videojocs. Eines internes i plataformes web en producció, amb TypeScript i Cloudflare.",
    },
    ui: {
      skip: "Salta al contingut",
      pdf: "Descarrega el PDF",
      print: "Imprimeix",
      langLabel: "Idioma",
      projects: "Projectes",
      projectsLead: "El que he dissenyat, construït i posat en producció.",
      games: "Videojocs i motors",
      gamesLead: "D'aquí vinc. El codi està publicat tal com el vaig deixar, i cada README explica què faria diferent avui.",
      experience: "Experiència",
      education: "Formació",
      stack: "Stack",
      languages: "Idiomes",
      contact: "Contacte",
      contactLead: "La manera més ràpida de trobar-me és el correu.",
      allRepos: "Tots els repositoris a GitHub",
      itch: "Jocs a itch.io",
      footer: "Fet amb Astro sobre Cloudflare Workers.",
      result: "Resultat",
    },
    hero: {
      role: "Desenvolupador full-stack amb arrel en videojocs",
      lead: "Dissenyo, programo i opero eines internes i plataformes web que es fan servir cada dia. Vinc del disseny i la programació de videojocs, i per això cuido igual el que es veu i el que ho sosté tot per dins.",
      location: "La Garriga, Barcelona",
      availability: "Disponible a mitja jornada, amb flexibilitat per adaptar-me al projecte.",
      facts: [
        { value: "700+", label: "documents oficials generats amb la meva eina en els primers 64 dies" },
        { value: "~250K", label: "subscriptors té el creador que fa funcionar la seva comunitat sobre Flockery" },
        { value: "950+", label: "proves automàtiques protegeixen l'eina de Study FP" },
        { value: "14", label: "idiomes, amb traducció automàtica, a la web de Mareva Mallorca" },
      ],
    },
    projects: [
      {
        id: "sfp",
        title: "SFP Tool",
        kind: "Study Formación Profesional",
        year: "2026",
        summary:
          "Eina web interna que automatitza la documentació oficial dels cursos subvencionats d'un centre de formació. La vaig proposar jo mentre treballava a administració, i la vaig dissenyar i construir sencera.",
        points: [
          "Nou generadors de documents: la sol·licitud de l'alumne s'emplena sola a partir de la seva vida laboral i la seva nòmina.",
          "IA amb verificació: res del que llegeix el model es dona per bo fins que un altre document ho confirma.",
          "Privadesa per disseny: les dades personals es processen al navegador i no en surten.",
          "Gestió de cursos, notes, inscripcions i rols, amb un tauler per a direcció.",
        ],
        result: "En els primers 64 dies, 10 persones hi van generar més de 700 documents oficials.",
        stack: ["TypeScript", "Cloudflare Workers", "PostgreSQL (Neon)", "Cloudflare R2", "Cloudflare Access", "pdf-lib", "Gemini (Vertex AI)"],
        links: [
          { label: "Cas d'estudi", url: caso("ca", "study-fp") },
          { label: "GitHub · sfp-tool-showcase", url: `${GH}/sfp-tool-showcase` },
        ],
      },
      {
        id: "flockery",
        title: "Flockery",
        kind: "Producte propi",
        year: "2026",
        summary:
          "Plataforma que converteix l'activitat d'un servidor de Discord en una web pública amb la marca del creador. Va començar com un encàrrec per a un youtuber i la vaig convertir en un SaaS multi-tenant: un sol codi, diversos desplegaments, cap fork.",
        points: [
          "Una reacció amb un emoji a Discord publica el clip a la web en segons, amb miniatura i marca d'aigua.",
          "Reel vertical, concursos, reptes amb premi i clip de la setmana, com a mòduls que s'activen per desplegament.",
          "Tauler en React per a marca, moderació, estadístiques i correus, i espais de patrocini amb mètriques.",
          "Bot en Node.js, API a l'edge de Cloudflare, PostgreSQL i vídeo a R2. L'opero jo de cap a cap.",
        ],
        result: "En producció a jimmycruck.com, amb centenars de clips de la seva comunitat.",
        stack: ["React", "Node.js", "discord.js", "Cloudflare Pages", "PostgreSQL (Neon)", "Cloudflare R2", "Discord OAuth2", "Resend", "Railway"],
        links: [
          { label: "flockery.app", url: "https://flockery.app" },
          { label: "En producció: jimmycruck.com", url: "https://jimmycruck.com/reel" },
          { label: "GitHub · discord-clip-portal", url: `${GH}/discord-clip-portal` },
        ],
      },
      {
        id: "mareva",
        title: "Mareva Mallorca",
        kind: "Client d'Abstract Raven",
        year: "2026",
        summary:
          "Web a mida per a una immobiliària de Mallorca, pensada per al que més li importa: que els propietaris vulguin vendre amb ella. Cada casa es presenta com un reportatge.",
        points: [
          "14 idiomes, inclòs l'àrab de dreta a esquerra: l'agent escriu en castellà i la web tradueix sola en desar.",
          "Cada contacte rep resposta a l'instant en el seu idioma i queda assignat al seu agent.",
          "Tauler privat, instal·lable al mòbil, per a immobles, fotos, contactes i equip.",
        ],
        result: "En línia a marevarealestate.com.",
        stack: ["Astro", "Cloudflare Workers", "PostgreSQL (Neon)", "Cloudflare R2", "Cloudflare Images", "Gemini", "MapLibre", "Resend"],
        links: [
          { label: "marevarealestate.com", url: "https://marevarealestate.com/" },
          { label: "Cas d'estudi", url: caso("ca", "mareva") },
        ],
      },
      {
        id: "aptibus",
        title: "Eina interna d'Aptibus",
        kind: "Client d'Abstract Raven",
        year: "2026",
        summary:
          "Segona eina per a un centre de formació, muntada en dies sobre la plantilla de l'estudi. És la prova que el que vaig aprendre amb la primera es reaprofita.",
        points: [
          "L'imprès oficial de sol·licitud s'emplena al navegador a partir de la vida laboral, el missatge de l'alumne i la nòmina, aquesta última llegida amb IA.",
          "Calendari i cronograma del curs amb els festius de Catalunya, en PDF i en Word.",
          "Avisos com a tiquets: l'equip reporta un error o una idea des de qualsevol pantalla i en parlem allà mateix.",
        ],
        result: "Prototip desplegat el desembre de 2026.",
        stack: ["Astro", "Cloudflare Workers", "D1", "Cloudflare Access", "pdf-lib", "Claude (API d'Anthropic)"],
        links: [],
      },
      {
        id: "tfg",
        title: "Servidor autoritatiu de jocs sobre serverless amb estat",
        kind: "Treball de fi de grau · Recerca",
        year: "2026–27",
        summary:
          "Fins a quin tick rate i amb quants jugadors aguanta un Durable Object de Cloudflare com a servidor autoritatiu d'un joc multijugador en temps real, i a quin cost comparat amb un VPS?",
        points: [
          "Instrument de mesura propi: un servidor mínim amb la mateixa simulació a totes dues plataformes i clients automàtics que generen càrrega i registren mesures.",
          "Una prova de viabilitat prèvia, amb el servidor desplegat en producció, va confirmar que el plantejament es pot mesurar.",
          "El codi, les dades i l'anàlisi es publicaran a GitHub després de la defensa, el juny de 2027.",
        ],
        stack: ["TypeScript", "Cloudflare Durable Objects", "WebSockets", "Benchmarking"],
        links: [],
      },
      {
        id: "estudio",
        title: "El sistema que hi ha darrere d'Abstract Raven",
        kind: "Estudi propi",
        year: "2026",
        summary:
          "Les plantilles amb què dono d'alta cada web i cada eina de client, perquè el que es repeteix estigui fet i provat una sola vegada.",
        points: [
          "Tres plantilles (web, eina interna i centres de formació) amb login, rols, registre d'activitat, formularis, SEO i textos legals.",
          "L'alta de cada client la fa un script cobert amb tests, i cada client viu al seu propi compte de Cloudflare.",
          "Cada push desplega sol, les migracions s'apliquen abans de publicar i el resultat m'arriba per Telegram.",
        ],
        stack: ["Astro", "Cloudflare Workers", "D1", "Cloudflare Access", "Workers Builds", "Queues"],
        links: [{ label: "abstractraven.com", url: `${SITE.studio}/ca` }],
      },
    ],
    games: [
      {
        title: "Aeternum",
        tech: "Lua · LÖVE2D · ENet · Node.js",
        text: "El meu primer joc complet: shooter de 15 nivells. El 2026 hi vaig afegir un rànquing en línia i un cooperatiu en xarxa amb l'amfitrió com a autoritat.",
        url: `${GH}/Aeternum`,
      },
      {
        title: "Game Engine Journey",
        tech: "C++20",
        text: "La meva ruta pública per aprendre a programar motors: cada tema, amb codi que compila.",
        url: `${GH}/game-engine-journey`,
      },
      {
        title: "Mini Game Engine",
        tech: "C++ · Win32",
        text: "Motor de consola amb tres jocs connectats per una mateixa interfície, bucle de pas fix i render amb búfer.",
        url: `${GH}/mini-game-engine`,
      },
      {
        title: "TikTok Live Arena",
        tech: "C# · Unity",
        text: "Joc connectat a un directe de TikTok: els espectadors que més donen corren i el xat vota els avantatges.",
        url: `${GH}/tiktok-live-arena`,
      },
      {
        title: "Block Puzzle",
        tech: "C# · Unity · Android",
        text: "Trencaclosques per a mòbil fet per recórrer el procés complet: entrada tàctil, anuncis amb AdMob i build signada.",
        url: `${GH}/block-puzzle-unity`,
      },
      {
        title: "TPV Learner",
        tech: "Lua · LÖVE2D",
        text: "Simulador que vaig fer quan era cambrer perquè el personal nou practiqués amb el TPV sense frenar el servei.",
        url: `${GH}/pos-trainer-lua`,
      },
    ],
    jobs: [
      {
        role: "Fundador",
        org: "Abstract Raven",
        dates: "gen. 2026 – actualitat",
        place: "La Garriga · En remot",
        text: "Estudi de disseny i desenvolupament d'eines internes i webs a mida per a empreses. Porto cada projecte de principi a fi: tracte amb el client, disseny, desenvolupament, infraestructura i manteniment.",
      },
      {
        role: "Desenvolupador web",
        org: "Study Formación Profesional",
        dates: "ag. 2026 – actualitat",
        place: "Granollers · Presencial",
        text: "Disseny i desenvolupament de l'eina web interna del centre, que automatitza la documentació oficial dels cursos subvencionats (Consorci per a la Formació Contínua i SOC).",
        sub: [
          {
            role: "Auxiliar administratiu",
            dates: "jul. 2026 – ag. 2026",
            text: "Gestió de la documentació dels cursos. Aquí vaig veure com era de lent emplenar-ho tot a mà, i d'aquí va néixer l'eina.",
          },
        ],
      },
      {
        role: "QA Tester",
        org: "Zitro",
        dates: "jul. 2025 – nov. 2025",
        place: "Sant Quirze del Vallès · Presencial",
        text: "Proves de videojocs: detecció i report d'errors, i verificació de la jugabilitat, l'experiència d'usuari i el rendiment, al costat de l'equip de desenvolupament.",
      },
      {
        role: "Sales Assistant",
        org: "Versace",
        dates: "set. 2024 – des. 2024",
        place: "La Roca Village · Presencial",
        text: "Campanya de Nadal: assessorament a clients en peces i accessoris de luxe, vendes i cobraments.",
      },
    ],
    earlier: "Abans, entre el 2022 i el 2024, vaig treballar a l'hostaleria i en una línia de producció mentre estudiava.",
    education: [
      {
        title: "Grau en Disseny i Producció de Videojocs",
        org: "TecnoCampus (Universitat Pompeu Fabra), Mataró",
        dates: "2022 – 2027",
        text: "Assignatures completades. Treball de fi de grau en curs, de l'àrea de programació.",
      },
      { title: "Batxillerat tecnològic", org: "Institut Manuel Blancafort, La Garriga", dates: "2020 – 2022" },
    ],
    stack: [
      { label: "Llenguatges", items: "TypeScript, JavaScript, C#, C++, Lua, SQL" },
      { label: "Web i backend", items: "Astro, React, Node.js, Cloudflare Workers, Durable Objects, D1, R2, PostgreSQL" },
      { label: "IA aplicada", items: "Extracció de dades de documents amb Gemini i Claude, i verificació creuada" },
      { label: "Videojocs", items: "Unity, Unreal Engine, LÖVE2D, xarxes amb ENet" },
      { label: "Ofici", items: "Proves automàtiques, desplegament continu, Git, QA" },
    ],
    languages: [
      { name: "Català", level: "Nadiu" },
      { name: "Castellà", level: "Nadiu" },
      { name: "Anglès", level: "Avançat" },
    ],
  },

  en: {
    meta: {
      title: "Enric Guinovart · Full-stack developer",
      description:
        "CV of Enric Guinovart: full-stack developer with a game development background. Internal tools and web platforms in production, built with TypeScript and Cloudflare.",
    },
    ui: {
      skip: "Skip to content",
      pdf: "Download PDF",
      print: "Print",
      langLabel: "Language",
      projects: "Projects",
      projectsLead: "What I have designed, built and put into production.",
      games: "Games and engines",
      gamesLead: "This is where I come from. The code is published as I left it, and each README explains what I would do differently today.",
      experience: "Experience",
      education: "Education",
      stack: "Stack",
      languages: "Languages",
      contact: "Contact",
      contactLead: "Email is the fastest way to reach me.",
      allRepos: "All repositories on GitHub",
      itch: "Games on itch.io",
      footer: "Built with Astro on Cloudflare Workers.",
      result: "Outcome",
    },
    hero: {
      role: "Full-stack developer with a game development background",
      lead: "I design, build and run internal tools and web platforms that people use every day. I come from game design and programming, so I care as much about what you see as about what holds it all together underneath.",
      location: "La Garriga, Barcelona",
      availability: "Available part-time, and flexible depending on the project.",
      facts: [
        { value: "700+", label: "official documents generated with my tool in its first 64 days" },
        { value: "~250K", label: "subscribers follow the creator whose community runs on Flockery" },
        { value: "950+", label: "automated tests protect the Study FP tool" },
        { value: "14", label: "languages, translated automatically, on the Mareva Mallorca website" },
      ],
    },
    projects: [
      {
        id: "sfp",
        title: "SFP Tool",
        kind: "Study Formación Profesional",
        year: "2026",
        summary:
          "Internal web tool that automates the official paperwork of subsidised courses at a vocational training centre. I proposed it while working in administration, then designed and built all of it.",
        points: [
          "Nine document generators: the student's application form fills itself in from their employment record and payslip.",
          "AI with verification: nothing the model reads is accepted until another document confirms it.",
          "Privacy by design: personal data is processed in the browser and never leaves it.",
          "Courses, grades, enrolments and roles, with a dashboard for management.",
        ],
        result: "In its first 64 days, 10 people generated more than 700 official documents with it.",
        stack: ["TypeScript", "Cloudflare Workers", "PostgreSQL (Neon)", "Cloudflare R2", "Cloudflare Access", "pdf-lib", "Gemini (Vertex AI)"],
        links: [
          { label: "Case study", url: caso("en", "study-fp") },
          { label: "GitHub · sfp-tool-showcase", url: `${GH}/sfp-tool-showcase` },
        ],
      },
      {
        id: "flockery",
        title: "Flockery",
        kind: "Own product",
        year: "2026",
        summary:
          "Platform that turns the activity of a Discord server into a public website under the creator's brand. It started as a commission for one YouTuber and I turned it into a multi-tenant SaaS: one codebase, several deployments, no forks.",
        points: [
          "One emoji reaction in Discord publishes the clip on the site within seconds, with a thumbnail and a watermark.",
          "Vertical reel, contests, bounties and clip of the week, as modules switched on per deployment.",
          "React panel for branding, moderation, stats and email, plus sponsor slots with metrics.",
          "Node.js bot, API on Cloudflare's edge, PostgreSQL and video on R2. I run it end to end.",
        ],
        result: "Live at jimmycruck.com, with hundreds of clips from its community.",
        stack: ["React", "Node.js", "discord.js", "Cloudflare Pages", "PostgreSQL (Neon)", "Cloudflare R2", "Discord OAuth2", "Resend", "Railway"],
        links: [
          { label: "flockery.app", url: "https://flockery.app" },
          { label: "Live: jimmycruck.com", url: "https://jimmycruck.com/reel" },
          { label: "GitHub · discord-clip-portal", url: `${GH}/discord-clip-portal` },
        ],
      },
      {
        id: "mareva",
        title: "Mareva Mallorca",
        kind: "Abstract Raven client",
        year: "2026",
        summary:
          "Custom website for an estate agency in Mallorca, built around what matters most to them: making owners want to sell through them. Every house is presented like a magazine feature.",
        points: [
          "14 languages, including right-to-left Arabic: the agent writes in Spanish and the site translates on save.",
          "Every enquiry gets an instant reply in the visitor's language and is assigned to its agent.",
          "Private panel, installable on a phone, for listings, photos, leads and team.",
        ],
        result: "Live at marevarealestate.com.",
        stack: ["Astro", "Cloudflare Workers", "PostgreSQL (Neon)", "Cloudflare R2", "Cloudflare Images", "Gemini", "MapLibre", "Resend"],
        links: [
          { label: "marevarealestate.com", url: "https://marevarealestate.com/" },
          { label: "Case study", url: caso("en", "mareva") },
        ],
      },
      {
        id: "aptibus",
        title: "Internal tool for Aptibus",
        kind: "Abstract Raven client",
        year: "2026",
        summary:
          "A second tool for a training centre, set up in days on the studio's template. It shows that what I learned on the first one carries over.",
        points: [
          "The official application form is filled in the browser from the employment record, the student's message and the payslip, the last one read with AI.",
          "Course calendar and schedule with Catalonia's public holidays, as PDF and Word.",
          "Feedback as tickets: the team reports a bug or an idea from any screen and we discuss it right there.",
        ],
        result: "Prototype deployed in December 2026.",
        stack: ["Astro", "Cloudflare Workers", "D1", "Cloudflare Access", "pdf-lib", "Claude (Anthropic API)"],
        links: [],
      },
      {
        id: "tfg",
        title: "Authoritative game server on stateful serverless",
        kind: "Bachelor's thesis · Research",
        year: "2026–27",
        summary:
          "What tick rate and how many players can a Cloudflare Durable Object sustain as the authoritative server of a real-time multiplayer game, and at what cost compared with a VPS?",
        points: [
          "My own measuring instrument: a minimal server running the same simulation on both platforms, and automated clients that generate load and record measurements.",
          "An earlier feasibility test, with the server deployed in production, confirmed that the approach can be measured.",
          "Code, data and analysis will be published on GitHub after the defence, in June 2027.",
        ],
        stack: ["TypeScript", "Cloudflare Durable Objects", "WebSockets", "Benchmarking"],
        links: [],
      },
      {
        id: "estudio",
        title: "The system behind Abstract Raven",
        kind: "Own studio",
        year: "2026",
        summary:
          "The templates I use to set up every client website and tool, so that whatever repeats is built and tested only once.",
        points: [
          "Three templates (website, internal tool and training centres) with login, roles, activity log, forms, SEO and legal texts.",
          "Client setup is done by a script covered with tests, and each client lives in their own Cloudflare account.",
          "Every push deploys itself, migrations run before publishing and the result reaches me on Telegram.",
        ],
        stack: ["Astro", "Cloudflare Workers", "D1", "Cloudflare Access", "Workers Builds", "Queues"],
        links: [{ label: "abstractraven.com", url: `${SITE.studio}/en` }],
      },
    ],
    games: [
      {
        title: "Aeternum",
        tech: "Lua · LÖVE2D · ENet · Node.js",
        text: "My first complete game: a 15-level shooter. In 2026 I added an online leaderboard and a networked co-op mode with a host-authoritative model.",
        url: `${GH}/Aeternum`,
      },
      {
        title: "Game Engine Journey",
        tech: "C++20",
        text: "My public path to becoming an engine programmer: every topic, with code that compiles.",
        url: `${GH}/game-engine-journey`,
      },
      {
        title: "Mini Game Engine",
        tech: "C++ · Win32",
        text: "Console engine with three games plugged in through one interface, a fixed-timestep loop and buffered rendering.",
        url: `${GH}/mini-game-engine`,
      },
      {
        title: "TikTok Live Arena",
        tech: "C# · Unity",
        text: "Game wired to a TikTok live stream: the top gift senders race and the chat votes the power-ups.",
        url: `${GH}/tiktok-live-arena`,
      },
      {
        title: "Block Puzzle",
        tech: "C# · Unity · Android",
        text: "Mobile puzzle built to walk the whole pipeline: touch input, AdMob ads and a signed build.",
        url: `${GH}/block-puzzle-unity`,
      },
      {
        title: "TPV Learner",
        tech: "Lua · LÖVE2D",
        text: "Simulator I wrote as a waiter so new staff could practise on the POS without holding up service.",
        url: `${GH}/pos-trainer-lua`,
      },
    ],
    jobs: [
      {
        role: "Founder",
        org: "Abstract Raven",
        dates: "Jan 2026 – present",
        place: "La Garriga · Remote",
        text: "Design and development studio for custom internal tools and websites for businesses. I take each project from start to finish: client contact, design, development, infrastructure and maintenance.",
      },
      {
        role: "Web developer",
        org: "Study Formación Profesional",
        dates: "Aug 2026 – present",
        place: "Granollers · On site",
        text: "Design and development of the centre's internal web tool, which automates the official paperwork of subsidised courses (Consorci per a la Formació Contínua and SOC).",
        sub: [
          {
            role: "Administrative assistant",
            dates: "Jul 2026 – Aug 2026",
            text: "Handling course paperwork. This is where I saw how slow it was to fill everything in by hand, and where the tool came from.",
          },
        ],
      },
      {
        role: "QA Tester",
        org: "Zitro",
        dates: "Jul 2025 – Nov 2025",
        place: "Sant Quirze del Vallès · On site",
        text: "Game testing: finding and reporting bugs, and checking gameplay, user experience and performance alongside the development team.",
      },
      {
        role: "Sales Assistant",
        org: "Versace",
        dates: "Sep 2024 – Dec 2024",
        place: "La Roca Village · On site",
        text: "Christmas campaign: advising customers on luxury clothing and accessories, sales and payments.",
      },
    ],
    earlier: "Before that, from 2022 to 2024, I worked in hospitality and on a production line while studying.",
    education: [
      {
        title: "Bachelor's degree in Video Game Design and Production",
        org: "TecnoCampus (Universitat Pompeu Fabra), Mataró",
        dates: "2022 – 2027",
        text: "All coursework completed. Thesis in progress, in the programming area.",
      },
      { title: "Technology baccalaureate", org: "Institut Manuel Blancafort, La Garriga", dates: "2020 – 2022" },
    ],
    stack: [
      { label: "Programming", items: "TypeScript, JavaScript, C#, C++, Lua, SQL" },
      { label: "Web and backend", items: "Astro, React, Node.js, Cloudflare Workers, Durable Objects, D1, R2, PostgreSQL" },
      { label: "Applied AI", items: "Document data extraction with Gemini and Claude, plus cross-checking" },
      { label: "Games", items: "Unity, Unreal Engine, LÖVE2D, networking with ENet" },
      { label: "Craft", items: "Automated testing, continuous deployment, Git, QA" },
    ],
    languages: [
      { name: "Catalan", level: "Native" },
      { name: "Spanish", level: "Native" },
      { name: "English", level: "Advanced" },
    ],
  },
};
