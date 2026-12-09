export type MethodStep = {
  id: string;
  index: string;
  title: string;
  lead: string;
  body: string;
  output: string;
};

export const methodSteps: MethodStep[] = [
  {
    id: "explorar",
    index: "01",
    title: "Explorar",
    lead: "Entender antes de construir.",
    body: "Antes de escribir código, hago visible el problema: quién lo sufre, qué decisión toma y qué señal indica que la solución funciona. Un mal brief cuesta más que una buena semana de descubrimiento.",
    output: "Brief, mapa de flujo y criterios de éxito.",
  },
  {
    id: "arquitecturar",
    index: "02",
    title: "Arquitecturar",
    lead: "Decisiones que no se pagan después.",
    body: "Defino límites: modelo de datos, contratos de API y responsabilidades de cada componente. La arquitectura no busca ser compleja, busca que el siguiente cambio sea barato y seguro.",
    output: "Modelo de datos, contratos de API y estructura modular.",
  },
  {
    id: "construir",
    index: "03",
    title: "Construir",
    lead: "Código legible, no solo funcional.",
    body: "Itero en vertical, con entregas pequeñas y verificables. TypeScript, semántica y accesibilidad desde el primer componente. Si cuesta explicarlo en una revisión, cuesta mantenerlo en producción.",
    output: "Features verificables, UI accesible y componentes reutilizables.",
  },
  {
    id: "desplegar",
    index: "04",
    title: "Desplegar",
    lead: "Que llegue, que aguante, que se entienda.",
    body: "Automatizo el despliegue, documento las decisiones y dejo el sistema observable. Entregar no es publicar: es asegurar que otra persona puede operar y evolucionar lo construido.",
    output: "Pipeline de despliegue, documentación y seguimiento.",
  },
];
