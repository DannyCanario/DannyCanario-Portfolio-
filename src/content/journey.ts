export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    period: "2022 — 2026",
    role: "Administrativo Logístico / Analista de Datos Operativos",
    company: "JSV Logistic · Naviera",
    location: "Las Palmas de Gran Canaria",
    bullets: [
      "Gestión y validación de documentación y datos en sistemas ERP, garantizando integridad y trazabilidad.",
      "Análisis y resolución de incidencias operativas: identificación de errores y oportunidades de mejora.",
      "Optimización de operaciones de grupaje y distribución multidestino para mejorar la eficiencia y reducir tiempos de gestión.",
      "Coordinación interdepartamental y soporte técnico a usuarios y sistemas.",
    ],
  },
  {
    period: "2017 — 2022",
    role: "Jefe de Tráfico de Transporte",
    company: "Grupo Mazo",
    location: "Las Palmas de Gran Canaria",
    bullets: [
      "Planificación y optimización de flotas, coordinando recursos propios y subcontratados.",
      "Seguimiento y análisis de KPIs operativos para detectar desviaciones y controlar el rendimiento.",
      "Coordinación de operaciones nacionales e internacionales, garantizando plazos y nivel de servicio.",
      "Supervisión de facturación, control documental y cumplimiento normativo.",
    ],
  },
];

export type Education = {
  period: string;
  title: string;
  center: string;
};

export const education: Education[] = [
  {
    period: "2026 — Actualidad",
    title: "Máster en Data Science & Inteligencia Artificial",
    center: "Evolve",
  },
  {
    period: "2015 — 2017",
    title: "Técnico Superior en Transporte y Logística",
    center: "CIFP Cruz de Piedra",
  },
];

export const achievements = [
  {
    index: "01",
    title: "Menos errores operativos",
    description:
      "Reduje errores de distribución detectando cuellos de botella mediante monitorización de KPIs y SLA en tiempo real.",
  },
  {
    index: "02",
    title: "Reservas web integradas",
    description:
      "Agilicé la gestión de reservas integrando endpoints Python y APIs RESTful con una interfaz web en JavaScript.",
  },
  {
    index: "03",
    title: "Despliegues estandarizados",
    description:
      "Estandaricé el despliegue del proyecto de reservas con Docker y scripts de shell.",
  },
  {
    index: "04",
    title: "Análisis dinámico",
    description:
      "Mejoré las consultas de datos con renderizado dinámico en tiempo real y una arquitectura modular.",
  },
];

export const languages = [
  { label: "Español", level: "Nativo" },
  { label: "Inglés", level: "Intermedio" },
];
