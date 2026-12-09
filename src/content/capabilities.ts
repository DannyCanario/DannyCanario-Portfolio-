export type Capability = {
  id: string;
  index: string;
  label: string;
  summary: string;
  items: string[];
};

export const capabilities: Capability[] = [
  {
    id: "frontend",
    index: "01",
    label: "Frontend",
    summary: "Interfaces que se entienden solas.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5 semántico",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    index: "02",
    label: "Backend & datos",
    summary: "Contratos claros, datos íntegros.",
    items: [
      "Node.js",
      "Python",
      "APIs RESTful",
      "PostgreSQL",
      "SQL",
      "Modelado de datos",
    ],
  },
  {
    id: "data",
    index: "03",
    label: "Data & IA",
    summary: "Decisiones antes que dashboards.",
    items: [
      "Fundamentos de Data Science",
      "Análisis de datos",
      "Métricas y KPIs",
      "Máster en curso",
    ],
  },
  {
    id: "devops",
    index: "04",
    label: "DevOps & herramientas",
    summary: "Que funcionar sea repetible.",
    items: ["Git", "GitHub", "Docker", "Linux", "Shell scripting"],
  },
  {
    id: "metodo",
    index: "05",
    label: "Método",
    summary: "Menos ceremonia, más criterio.",
    items: [
      "Scrum",
      "Kanban",
      "Optimización de procesos",
      "Documentación",
      "Trabajo interdisciplinar",
    ],
  },
];

export const stackMarquee = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "Tailwind CSS",
  "Git",
  "REST APIs",
  "Data Science",
  "Three.js",
];
