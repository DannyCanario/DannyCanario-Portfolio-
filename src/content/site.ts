export const site = {
  name: "Daniel Fabelo",
  fullName: "Daniel Fabelo Santana",
  role: "Full Stack Developer",
  focus: "Data & IA",
  email: "daniel-fabelo-santana@outlook.es",
  emailHref:
    "mailto:daniel-fabelo-santana@outlook.es?subject=Contacto%20desde%20tu%20portfolio",
  phone: "+34 651 89 21 25",
  location: "Las Palmas de Gran Canaria, España",
  shortLocation: "Las Palmas, ES",
  timeZone: "Atlantic/Canary",
  availability: "Abierto a nuevos proyectos",
  description:
    "Desarrollador Full Stack con formación en Data Science e IA y base en operaciones. Construyo arquitecturas web claras, escalables y medibles con JavaScript, Python y React.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://danielfabelo.dev",
  cv: "/docs/daniel-fabelo-cv.pdf",
  certificate: "/docs/certificado-fullstack-4geeks.pdf",
  photo: "/media/daniel-fabelo.jpg",
  avatar: "/media/daniel-fabelo-avatar.png",
  links: {
    linkedin: "https://www.linkedin.com/in/daniel-fabelo-269050146",
    github: "https://github.com/DannyCanario",
  },
} as const;

export const navItems = [
  { label: "Perfil", href: "/#perfil", id: "perfil" },
  { label: "Stack", href: "/#stack", id: "stack" },
  { label: "Método", href: "/#metodo", id: "metodo" },
  { label: "Proyectos", href: "/#proyectos", id: "proyectos" },
  { label: "Trayectoria", href: "/#trayectoria", id: "trayectoria" },
] as const;
