export type ProjectVisual = "reservas" | "pokedex" | "portfolio";

export type Decision = {
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  kicker: string;
  status: string;
  role: string;
  context: string;
  result: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  highlights: string[];
  decisions: Decision[];
  stack: string[];
  visual: ProjectVisual;
  repo: string;
};

export const projects: Project[] = [
  {
    slug: "reservas-centralizadas",
    index: "01",
    title: "Plataforma de Reservas Centralizada",
    tagline:
      "Una sola interfaz para agendar, validar y registrar empresas sin fricción.",
    kicker: "Full Stack · Producto",
    status: "Completado",
    role: "Desarrollo full stack",
    context: "Plataforma de reservas",
    result: "Reserva, alta de empresa y validación en un único flujo.",
    summary:
      "Una plataforma para centralizar la reserva de servicios y el registro de empresas, con una interfaz clara y una API que valida los datos en origen.",
    challenge:
      "El flujo de reservas vivía repartido entre formularios, correos y validaciones manuales. El objetivo era unificar el agendamiento y el alta de empresas en una sola experiencia, sin perder trazabilidad ni añadir fricción.",
    solution:
      "Construí la interfaz orientada a un flujo corto y predecible en JavaScript, y la conecté a endpoints RESTful en Python encargados de validar y registrar empresas. Estandaricé el entorno con Docker y scripts de shell para que cualquier despliegue partiese de las mismas condiciones.",
    outcome:
      "Una base funcional y reproducible: reservas gestionadas desde una sola interfaz, altas validadas en servidor y un entorno de desarrollo listo para levantar con un comando.",
    highlights: [
      "Interfaz de reservas en JavaScript (ES6+), HTML5 y CSS3, centrada en un agendamiento fluido.",
      "API RESTful en Python para validación, registro y consulta de empresas.",
      "Entorno contenedorizado con Docker y automatización de tareas mediante shell scripting.",
      "Arquitectura modular y feedback explícito en cada paso del flujo.",
    ],
    decisions: [
      {
        title: "Validar en el límite",
        description:
          "El servidor es la fuente de verdad: los datos de empresa se validan antes de persistirse, no solo en el formulario.",
      },
      {
        title: "Un flujo, una intención",
        description:
          "Cada pantalla resuelve una decisión. Menos pasos, menos estados intermedios y un retorno claro tras cada acción.",
      },
      {
        title: "Reproducibilidad primero",
        description:
          "Docker y scripts de shell eliminan el clásico «en mi máquina funciona» y aceleran la incorporación de cualquier colaborador.",
      },
    ],
    stack: [
      "JavaScript ES6+",
      "Python",
      "APIs RESTful",
      "Docker",
      "Shell",
      "HTML5",
      "CSS3",
    ],
    visual: "reservas",
    repo: "https://github.com/DannyCanario",
  },
  {
    slug: "pokedex-analitica",
    index: "02",
    title: "Pokédex Interactiva & Análisis",
    tagline:
      "Un dataset denso convertido en una experiencia de consulta y comparación en tiempo real.",
    kicker: "Frontend · Datos",
    status: "Completado",
    role: "Desarrollo frontend",
    context: "Explorador de datos",
    result: "Consulta y comparación de datos sin recargar la página.",
    summary:
      "Una Pokédex interactiva que convierte cientos de registros en una herramienta de consulta y comparación inmediata.",
    challenge:
      "Explorar cientos de registros y comparar métricas competitivas no debería sentirse como leer una tabla. El reto era mantener consultas ágiles y una presentación legible sin recargar la página.",
    solution:
      "Diseñé la lógica de cliente y el renderizado dinámico con JavaScript, sobre una arquitectura modular en HTML5 semántico y CSS3. Los datos se transforman en vistas comparables: métricas, tipos y diferencias entre criaturas.",
    outcome:
      "Una experiencia de consulta inmediata, con componentes reutilizables y una base de código fácil de extender a nuevos conjuntos de datos.",
    highlights: [
      "Renderizado dinámico en tiempo real con JavaScript, sin recargas de página.",
      "Procesamiento de datasets de Pokémon para consultas y comparativas ágiles.",
      "Arquitectura modular con HTML5 semántico y CSS3.",
      "Presentación visual de métricas competitivas para facilitar la lectura.",
    ],
    decisions: [
      {
        title: "Datos primero",
        description:
          "Los datos se normalizan antes de renderizar. Así las vistas comparten una única estructura y añadir un nuevo campo no rompe la interfaz.",
      },
      {
        title: "Componentes pequeños",
        description:
          "Cada bloque visual resuelve una sola cosa: ficha, métrica o comparativa. Componer es más barato que condicionar.",
      },
      {
        title: "Semántica por defecto",
        description:
          "El marcado describe el contenido antes que el estilo, lo que mejora accesibilidad, mantenimiento y lectura del código.",
      },
    ],
    stack: [
      "JavaScript",
      "Datasets",
      "Renderizado dinámico",
      "HTML5 semántico",
      "CSS3",
    ],
    visual: "pokedex",
    repo: "https://github.com/DannyCanario",
  },
  {
    slug: "portfolio-3d",
    index: "03",
    title: "Portfolio 3D",
    tagline:
      "Este sitio: una narrativa de scroll con WebGL, tipografía editorial y cero ruido.",
    kicker: "Creative Development",
    status: "En vivo",
    role: "Diseño y desarrollo",
    context: "Sitio personal",
    result: "3D decorativo con el contenido siempre accesible.",
    summary:
      "El sitio que estás viendo: una pieza de creative development que combina WebGL, scroll cinematográfico y un sistema tipográfico editorial.",
    challenge:
      "Diferenciarse sin caer en el espectáculo vacío: la escena 3D debía acompañar la lectura, no competir con ella, y mantener el rendimiento en móvil.",
    solution:
      "Una escena reactiva al scroll construida con React Three Fiber, cámara guiada por curvas y partículas procedurales. El contenido vive en HTML accesible; el 3D solo añade profundidad. Tailwind define un sistema de diseño cerrado y Lenis suaviza el desplazamiento.",
    outcome:
      "Un portfolio 100% responsive, con respeto a prefers-reduced-motion, DPR adaptativo y una arquitectura lista para desplegar en Vercel con dominio propio.",
    highlights: [
      "Escena 3D procedural con cámara conducida por el scroll y parallax de puntero.",
      "Contenido semántico y accesible: el 3D es decorativo y nunca impide la lectura.",
      "Modo de movimiento reducido, DPR adaptativo y presupuesto de rendimiento en móvil.",
      "Sistema de diseño en Tailwind con tipografía editorial y un único color de acento.",
    ],
    decisions: [
      {
        title: "El 3D no bloquea el contenido",
        description:
          "La escena se monta después del primer render y se desactiva con prefers-reduced-motion. La información siempre está en HTML.",
      },
      {
        title: "Presupuesto de rendimiento",
        description:
          "Geometrías y partículas procedurales, sin texturas pesadas. El número de elementos baja en pantallas pequeñas.",
      },
      {
        title: "Un solo acento",
        description:
          "Lima señal sobre tinta. El color se reserva para lo accionable y lo vivo; todo lo demás se resuelve con tipografía y espacio.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "Three.js",
      "Tailwind CSS",
      "Motion",
      "Lenis",
    ],
    visual: "portfolio",
    repo: "https://github.com/DannyCanario",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
