import { academicYear } from './academic';
import { t } from './i18n';
import type { Avatar, CareerEntry, Project, SectionId } from './types';
import boltrexBio from './data/avatars/boltrex.md?raw';
import luisBio from './data/avatars/luis.md?raw';

export const navItems: { id: SectionId; label: string }[] = [
  { id: 'proyectos', label: t('Proyectos') },
  { id: 'who-i-am', label: t('Sobre mí') },
  { id: 'misiones', label: t('Misiones') },
  { id: 'carrera', label: t('Carrera') },
];

export const projects: Project[] = [
  {
    title: 'SpaceTravel',
    mode: 'Rust + raylib',
    summary: t('Programé la navegación de la nave y ajusté el detalle de los planetas según la distancia en un sistema solar renderizado por CPU.'),
    stack: ['Rust', 'raylib'],
    reward: '15K PE',
    url: 'https://github.com/Graficas-por-Computadora-2026/Proyecto-3-Space-Travel',
    demo: './assets/Projects/demos/spacetravel.mp4',
    preview: './assets/Projects/spacetravel.webp',
  },
  {
    title: 'Bodegas E-Commerce Platform',
    mode: t('Inventario + Pedidos — Vue 3 + Express'),
    summary:
      t('Tienda en línea con gestión de inventario, pedidos y promociones.'),
    stack: ['Vue 3', 'TypeScript', 'Express', 'PostgreSQL', 'Docker', 'Prisma', 'Clerk', 'Cloudflare R2'],
    reward: '20K PE',
    demo: './assets/Projects/demos/bodegasdelicores.webm',
    preview: './assets/Projects/licores.png',

  },
  {
    title: 'Raytracing',
    mode: 'Rust · CPU',
    summary: t('Un diorama de cubos texturizados. El trazador de rayos calcula la iluminación, las reflexiones y la refracción en la CPU.'),
    stack: ['Rust', 'Ray tracing'],
    reward: '10K PE',
    url: 'https://github.com/Graficas-por-Computadora-2026/Proyecto-2-Raytracing',
    demo: './assets/Projects/demos/raytracing.mp4',
    preview: './assets/Projects/raytracing.webp',
  },
  {
    title: 'Logic Explorer',
    mode: 'Go + WebAssembly',
    summary: t('Implementé la vista paso a paso del árbol de evaluación y colaboré en la búsqueda de modelos y contramodelos para fórmulas de primer orden.'),
    stack: ['Go', 'WebAssembly', 'TypeScript'],
    reward: '15K PE',
    url: 'https://github.com/MarceloDetlefsen/proy3-logica',
    demo: 'https://marcelodetlefsen.github.io/proy3-logica/',
    interactiveDemo: true,
    preview: './assets/Projects/logic.png',
  },
  {
    title: 'Droom Ball',
    mode: 'Rust · Raycasting',
    summary: t('Un juego en primera persona que usa raycasting para dar profundidad a paredes texturizadas y representar enemigos con sprites.'),
    stack: ['Rust', 'raylib'],
    reward: '10K PE',
    url: 'https://github.com/Graficas-por-Computadora-2026/Proyecto-1-Raycasting',
    demo: 'https://youtu.be/LyaE42f7A3Q',
    preview: './assets/Projects/ball.png',
  },
  {
    title: 'AEQUVG Portal',
    mode: 'Nuxt + Elysia',
    summary: t('Para la Asociación de Estudiantes de Química de la UVG trabajé en el catálogo de tesis, los filtros por categoría, la moderación de comentarios y las pruebas de integración.'),
    stack: ['Nuxt', 'Elysia', 'Prisma', 'PostgreSQL'],
    reward: '15K PE',
    url: 'https://github.com/alemanuel18/aequvg-frontend',
    demo: './assets/Projects/aequvg.png',
    preview: './assets/Projects/aequvg.png',
  },
  {
    title: 'Mook / Selma',
    mode: 'TypeScript + MCP',
    summary: t('Trabajé en las respuestas que comparan películas con sus libros, las referencias a fuentes y una herramienta para ejecutar evaluaciones por versión.'),
    stack: ['TypeScript', 'MCP', 'WebSocket'],
    reward: '15K PE',
    url: 'https://github.com/AI-Engineering-Creativity-2026/Proyecto-1',
    demo: './assets/Projects/mook.png',
    preview: './assets/Projects/mook.png',
  },
  {
    title: t('Recomendador de Videojuegos'),
    mode: t('Grafos + IA — Neo4j + Flask'),
    summary:
      t('Sistema de recomendación personalizada con base de datos en grafo Neo4j y API REST en Flask. Algoritmo que analiza preferencias, amistades y similitudes entre juegos para sugerir top 3.'),
    stack: ['Python', 'Flask', 'Neo4j', 'Graph DB', 'REST API'],
    reward: '13K PE',
    url: 'https://github.com/MagicBag-tab/Proyecto_2_Algoritmos_y_Estructuras_de_Datos',
    preview: './assets/Projects/github.png',
  },
  {
    title: 'KStore Galaxy',
    mode: t('Sistema de BD + TypeScript'),
    summary:
      t('Proyecto final de Base de Datos 1: modelado relacional, queries avanzadas y frontend en TypeScript para visualizar y operar la base de datos.'),
    stack: ['TypeScript', 'SQL', 'Database', 'ORM'],
    reward: '8K PE',
    url: 'https://github.com/Base-de-Datos-1-2026/Proyecto-2',
    preview: './assets/Projects/kstore-galaxy.png',
  },
  {
    title: 'Parachute MCP',
    mode: 'Python · MCP',
    summary: t('Un servidor MCP reúne herramientas de preguntas frecuentes, clima y citas. El sistema multiagente se comunica mediante A2A.'),
    stack: ['Python', 'MCP', 'A2A'],
    reward: '10K PE',
    url: 'https://github.com/AI-Engineering-Creativity-2026/Hoja-de-trabajo-7---Protocolos-Ag-nticos',
    demo: 'https://youtu.be/0w9NhwwIQfQ',
    preview: './assets/Projects/mcp.jpg',
  },
  {
    title: 'Conneto Backend',
    mode: 'API REST — Spring Boot + MySQL',
    summary:
      t('Backend de Conneto en Java con Spring Boot. Gestiona la lógica de negocio completa y se conecta a MySQL. 129 commits, arquitectura REST robusta con Java 17.'),
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    reward: '14K PE',
    url: 'https://github.com/24750Montenegro/Conneto-back',
    preview: './assets/Projects/conneto.png',
  },
  {
    title: 'Conneto Frontend',
    mode: t('Plataforma de Colaboración — Next.js'),
    summary:
      t('Frontend de Conneto, una plataforma para fomentar colaboración entre equipos con impacto social. Construido con Next.js, TypeScript y Tailwind CSS. Deployado en Vercel.'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    reward: '15K PE',
    url: 'https://github.com/24750Montenegro/Conneto-front',
    preview: './assets/Projects/conneto.png',
  },
  {
    title: 'MoodNutri',
    mode: t('App Android — Nutrición + Mood'),
    summary:
      t('Aplicación móvil en Kotlin que conecta el estado de ánimo del usuario con recomendaciones nutricionales. UI nativa con Jetpack Compose.'),
    stack: ['Kotlin', 'Android', 'Jetpack Compose', 'Mobile'],
    reward: '10K PE',
    url: 'https://github.com/Programacion-de-Plataformas-Mobiles/MoodNutri',
    preview: './assets/Projects/moodnutri.png',
  },
  {
    title: 'Full Stack Web App',
    mode: 'Backend Go + Frontend JS',
    summary:
      t('Proyecto full stack con backend en Go (servidor, rutas, API) y frontend en JavaScript. Demuestra criterio técnico en decisiones de arquitectura y deploy.'),
    stack: ['Go', 'JavaScript', 'REST API', 'Deploy'],
    reward: '11K PE',
    url: 'https://github.com/Sistemas-y-Tecnologias-Web-1-2026/Proyecto-1-Full-Stack---Backend',
    preview: './assets/Projects/fullstack-web.png',
  },
  {
    title: t('Interprete Lisp → Java'),
    mode: t('Lenguajes — Compiladores'),
    summary:
      t('Intérprete del lenguaje Lisp implementado en Java. Parseo de expresiones, evaluación de árboles sintácticos y aritmética funcional. Proyecto de compiladores con 93 commits.'),
    stack: ['Java', t('Intérprete'), 'Lisp', t('Compiladores')],
    reward: '12K PE',
    url: 'https://github.com/MagicBag-tab/Proyecto_1_Algoritmos_y_Estructuras_de_Datos',
    preview: './assets/Projects/github.png',
  },
  {
    title: 'GenAI Mobile',
    mode: t('IA Generativa en Android'),
    summary:
      t('Integración de modelos de IA generativa en una aplicación Android nativa. Kotlin con llamadas a APIs de IA para generar contenido en tiempo real.'),
    stack: ['Kotlin', 'GenAI', 'Android', 'APIs'],
    reward: '9K PE',
    url: 'https://github.com/Programacion-de-Plataformas-Mobiles/GenAI',
    preview: './assets/Projects/github.png',
  },
  {
    title: 'Parachute Agents',
    mode: 'Python · AI',
    summary: t('Dos implementaciones del asistente de Parachute permiten comparar la coordinación centralizada y descentralizada de agentes.'),
    stack: ['Python'],
    reward: '10K PE',
    url: 'https://github.com/AI-Engineering-Creativity-2026/Hoja-de-trabajo-5---Orquestaci-n',
    demo: './assets/Projects/agents.png',
    preview: './assets/Projects/agents.png',
  },
  {
    title: 'Parachute FAQ',
    mode: 'Go · RAG',
    summary: t('Asistente de terminal que responde preguntas sobre un evento de paracaidismo usando las preguntas frecuentes como contexto.'),
    stack: ['Go', 'RAG'],
    reward: '10K PE',
    url: 'https://github.com/AI-Engineering-Creativity-2026/Hoja-de-trabajo-3---Sistemas-RAG',
    demo: './assets/Projects/demos/faq.mp4',
    preview: './assets/Projects/faq.webp',
  },
  {
    title: 'Huffman',
    mode: 'Java · Huffman',
    summary: t('Compresor y descompresor de archivos que utiliza un árbol de Huffman para asignar códigos más cortos a los símbolos frecuentes.'),
    stack: ['Java', 'Huffman'],
    reward: '10K PE',
    url: 'https://github.com/Lugyra/Compresor-y-descompresor-de-archivos',
    demo: './assets/Projects/huffman.png',
    preview: './assets/Projects/huffman.png',
  },
  {
    title: 'Game of Life',
    mode: 'Rust · Conway',
    summary: t('Simulación en tiempo real del autómata celular de Conway. Cada célula vive o muere según el número de vecinas activas.'),
    stack: ['Rust', 'raylib'],
    reward: '10K PE',
    url: 'https://github.com/Graficas-por-Computadora-2026/Lab-2-Conway-s-Game-Of-Life',
    demo: 'https://raw.githubusercontent.com/Graficas-por-Computadora-2026/Lab-2-Conway-s-Game-Of-Life/main/Lab2.gif',
    preview: './assets/Projects/life.webp',
  },
  {
    title: 'Snake JS',
    mode: t('Videojuego en Canvas'),
    summary:
      t('Juego Snake implementado con HTML Canvas y JavaScript vanilla. Game loop, detección de colisiones y control de estado sin frameworks.'),
    stack: ['HTML', 'Canvas', 'JavaScript', 'Game Loop'],
    reward: '7K PE',
    url: 'https://github.com/Sistemas-y-Tecnologias-Web-1-2026/Snake',
    preview: './assets/Projects/snake.png',
  },
  {
    title: t('Calculadora Web'),
    mode: t('Lab TypeScript — UI Interactiva'),
    summary:
      t('Calculadora construida en TypeScript puro con lógica de estado propia, manejo de eventos y diseño accesible. Sin librerías externas.'),
    stack: ['TypeScript', 'CSS', 'Vite', t('Accesibilidad')],
    reward: '6K PE',
    url: 'https://github.com/Sistemas-y-Tecnologias-Web-1-2026/Lab-8-Calculadora',
    preview: './assets/Projects/calculadora.png',
  },
  {
    title: 'Password Meter',
    mode: t('Seguridad + UX TypeScript'),
    summary:
      t('Medidor de seguridad de contraseñas en tiempo real con feedback visual, análisis de entropía y criterios de fortaleza. TypeScript sin dependencias.'),
    stack: ['TypeScript', 'CSS', t('Seguridad'), 'UX'],
    reward: '5K PE',
    url: 'https://github.com/Sistemas-y-Tecnologias-Web-1-2026/Lab-8v2-Password-Meter',
    preview: './assets/Projects/password.png',
  },
  {
    title: 'Hex ↔ Dec',
    mode: 'Java · 0xFF',
    summary: t('Conversión bidireccional entre números decimales y hexadecimales en Java.'),
    stack: ['Java'],
    reward: '10K PE',
    url: 'https://github.com/Lugyra/Conversor-Hex-a-Dec-y-viceversa',
    demo: './assets/Projects/dec.png',
    preview: './assets/Projects/dec.png',
  },
];

export const musicPlaylist = {
  id: 'PLRpXyUQM3FyxbC8MtCoYVdo3qCQtfh-3w',
};

export const avatars: Avatar[] = [
  {
    name: 'Boltrex',
    role: t('Personaje Principal'),
    face: './assets/avatars/boltrex-face.png',
    full: './assets/avatars/boltrex.png',
    bioTitle: 'Boltrex',
    bioText: t(boltrexBio.trim()),
    stats: [
      { value: '2017', label: t('Origen') },
      { value: 'Bolt + Willyrex', label: t('Fusión') },
    ],
  },
  {
    name: 'Luis Angel',
    role: t('Desarrollador'),
    face: './assets/avatars/luis-face.png',
    full: './assets/avatars/luis.png',
    bioTitle: 'Luis Angel Girón Arévalo',
    bioText: t(luisBio.trim()),
    stats: [
      { value: `${academicYear}/5`, label: t('Ciclo estimado') },
      { value: 'Epic Games', label: t('Misión Principal') },
    ],
  },
];

// ─── Career ───────────────────────────────────────────────────────────────────
export const career: CareerEntry[] = [
  {
    year: '2024–2026',
    title: t('Sistemas y Tecnologías Web'),
    text: t('Curso completo: labs de TypeScript, componentes, APIs REST, bases de datos, apps móviles y deploy. Más de 10 proyectos entregados en equipo e individual.'),
  },
  {
    year: t('Ahora'),
    title: t('Three.js + Portafolio Interactivo'),
    text: t('Riesgo medido: Three.js como capa visual sobre un stack sólido de Vite + TypeScript. El portafolio ES el proyecto más ambicioso del curso.'),
  },
  {
    year: t('Siguiente nivel'),
    title: t('Unreal Engine y Narrativa Jugable'),
    text: t('Convertir la estética del portafolio en prototipos con mecánicas, historia y dirección visual propia. Largo plazo: videojuegos con identidad.'),
  },
];