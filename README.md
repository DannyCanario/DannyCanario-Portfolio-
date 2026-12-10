<div align="center">

# Daniel Fabelo — Portfolio

### Full Stack Developer · Data & IA

Portfolio editorial con scroll 3D, construido con Next.js, TypeScript y React Three Fiber.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=000000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vercel ready](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

[LinkedIn](https://www.linkedin.com/in/daniel-fabelo-269050146) · [GitHub](https://github.com/DannyCanario) · [Email](mailto:daniel-fabelo-santana@outlook.es)

</div>

![Vista de escritorio del portfolio](docs/preview-home.jpg)

## Vista general

Portfolio personal de **Daniel Fabelo Santana**, desarrollador Full Stack con formación en Data Science e IA y base profesional en operaciones y logística.

El sitio traduce esa trayectoria a una experiencia editorial en modo oscuro: tipografía de gran formato, una retícula técnica y una escena WebGL que acompaña el scroll sin competir con el contenido. El objetivo es que un reclutador entienda en pocos segundos quién es Daniel, qué construye y cómo piensa.

| | |
| --- | --- |
| **Tipo** | Portfolio personal / caso de estudio |
| **Rol** | Diseño y desarrollo |
| **Estado** | Listo para producción |
| **Idioma** | Español |
| **Despliegue** | Vercel + dominio propio |

## Características

- **Scroll 3D cinematográfico** con cámara sobre una curva Catmull-Rom, partículas en shader y estaciones geométricas procedurales.
- **Diseño editorial propio**: tinta, hueso y un único acento lima; Instrument Serif, Space Grotesk y JetBrains Mono.
- **100% responsive**, con ajustes específicos de tipografía, layout y densidad 3D para móvil, tablet, Full HD y 4K.
- **Casos de estudio estáticos** generados desde contenido tipado, con reto, solución, resultado, decisiones técnicas y stack.
- **SEO técnico**: metadata, Open Graph dinámico, JSON-LD, `robots.txt`, `sitemap.xml`, favicon y 404 personalizada.
- **Accesibilidad**: HTML semántico, skip link, foco visible, navegación por teclado, menú móvil accesible y soporte de `prefers-reduced-motion`.
- **Rendimiento cuidado**: geometrías procedurales sin texturas, DPR limitado, densidad de partículas adaptativa y fallback si WebGL falla.
- **Contenido desacoplado**: textos, proyectos, método y trayectoria viven en `src/content/`, lejos de la capa de presentación.

## Stack

| Capa | Tecnología | Uso |
| --- | --- | --- |
| Framework | Next.js 16 · App Router | Rutas, SSG, metadata y optimización |
| UI | React 19 · TypeScript estricto | Componentes y modelo de contenido tipado |
| Estilos | Tailwind CSS 4 | Design tokens, layout y utilidades |
| 3D | Three.js · React Three Fiber · drei | Escena procedural y cámara reactiva al scroll |
| Animación | Motion | Reveals, transiciones y microinteracciones |
| Scroll | Lenis | Desplazamiento suave con respeto a movimiento reducido |
| Tipografía | `next/font` | Instrument Serif, Space Grotesk y JetBrains Mono |

## Puesta en marcha

Requisitos: **Node.js 20.9 o superior** (probado con Node 24) y npm.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga rápida |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint con la configuración de Next.js y TypeScript |
| `npm run typecheck` | Comprobación de tipos sin emitir archivos |
| `npm run check` | Ejecuta `typecheck` y `lint` |

Antes de publicar cambios:

```bash
npm run typecheck
npm run lint
npm run build
```

## Arquitectura

```text
src/
├─ app/
│  ├─ layout.tsx              # Fuentes, metadata, JSON-LD y chrome global
│  ├─ page.tsx                # Home: escena 3D + secciones
│  ├─ proyectos/[slug]/       # Casos de estudio estáticos
│  ├─ opengraph-image.tsx     # Imagen social generada (1200x630)
│  ├─ icon.svg                # Favicon
│  ├─ robots.ts / sitemap.ts  # SEO
│  ├─ not-found.tsx           # 404
│  └─ globals.css             # Design system y utilidades
├─ components/
│  ├─ layout/                 # Header, footer, scroll, chrome y progreso
│  ├─ sections/               # Hero, Perfil, Stack, Método, Proyectos, Trayectoria y Contacto
│  ├─ three/                  # Escena 3D: cámara, núcleo, partículas, estaciones y grid
│  └─ ui/                     # Iconos, reveals, visuals, cards y enlaces
├─ content/                   # Contenido editable: site, proyectos, método, journey…
└─ lib/                       # Utilidades de scroll y clases

public/
├─ media/daniel-fabelo.jpg        # Retrato de la sección Perfil
├─ media/daniel-fabelo-avatar.png # Avatar circular del header y footer
└─ docs/                          # CV y certificado descargables
```

La home es estática. Los casos de estudio se generan con `generateStaticParams` a partir de `src/content/projects.ts`: añadir un proyecto al array crea automáticamente su ruta, su entrada en el sitemap y el enlace «siguiente caso».

### Rutas principales

| Ruta | Contenido |
| --- | --- |
| `/` | Home con hero, perfil, stack, método, proyectos, trayectoria y contacto |
| `/proyectos/reservas-centralizadas` | Caso de estudio: plataforma de reservas |
| `/proyectos/pokedex-analitica` | Caso de estudio: Pokédex interactiva |
| `/proyectos/portfolio-3d` | Caso de estudio: este portfolio |
| `/opengraph-image` | Imagen social generada |
| `/robots.txt` · `/sitemap.xml` | SEO técnico |

## Contenido

Todo el contenido editorial está separado de la interfaz:

| Archivo | Qué contiene |
| --- | --- |
| `src/content/site.ts` | Datos personales, email, teléfono, redes, URL y rutas de assets |
| `src/content/projects.ts` | Proyectos, casos de estudio, stack y decisiones |
| `src/content/capabilities.ts` | Capacidades agrupadas y marquee de tecnologías |
| `src/content/method.ts` | Fases del método de trabajo |
| `src/content/journey.ts` | Experiencia, formación, logros e idiomas |
| `src/components/sections/*` | Composición y copy específico de cada sección |

### Cambiar la foto

- **Retrato de Perfil**: sustituye `public/media/daniel-fabelo.jpg` manteniendo el nombre, o actualiza `site.photo`. Se muestra en formato 4:5 con `object-cover` y recorte centrado; funciona mejor una proporción cercana a 4:5 y al menos 1200 px de alto.
- **Avatar del header/footer**: sustituye `public/media/daniel-fabelo-avatar.png`, o actualiza `site.avatar`. Es una imagen cuadrada que se recorta en círculo; con 600–800 px de lado es suficiente.

### Cambiar CV o certificado

Reemplaza los PDF en `public/docs/` conservando los nombres, o actualiza las rutas `site.cv` y `site.certificate`.

## La escena 3D

La escena se monta solo en la home, después de la hidratación y con un pequeño retardo para no competir con el primer render. La cámara recorre una curva Catmull-Rom (`src/components/three/path.ts`) en función del scroll, con parallax suave del puntero.

- **Core**: icosaedro wireframe, núcleo facetado y anillos orbitales.
- **SignalField**: partículas en shader a lo largo del túnel de la cámara.
- **Stations**: tres estaciones abstractas que marcan el recorrido.
- **GridPlane**: rejilla de suelo con shader.
- La densidad de partículas y el FOV se adaptan al viewport.
- El DPR se limita a `[1, 1.5]` para mantener fluidez en pantallas 4K.
- Si WebGL falla, un error boundary elimina la capa 3D sin romper la página.
- Con `prefers-reduced-motion` activo, la escena no se carga y se muestra un fondo estático.

La escena es decorativa (`aria-hidden`) y no contiene información necesaria: todo el contenido está en HTML accesible.

![Vista de la sección de proyectos](docs/preview-projects.jpg)

## Calidad

El proyecto se verifica con:

```bash
npm run typecheck
npm run lint
npm run build
npm audit
```

Además, se ha auditado el resultado en navegador a **390, 834, 1440, 1920 y 3840 px** de ancho, comprobando:

- ausencia de scroll horizontal;
- navegación por anclas y menú móvil;
- transiciones del scrollytelling del método;
- carga de CV, certificado, retrato y avatar;
- enlaces sociales y rutas de proyectos;
- metadatos, Open Graph, `robots.txt` y `sitemap.xml`;
- consola sin errores, salvo el aviso de deprecación de `THREE.Clock` procedente de React Three Fiber.

## Despliegue

El proyecto está preparado para **Vercel** y cualquier hosting compatible con Next.js.

1. Define la URL pública:

   ```env
   NEXT_PUBLIC_SITE_URL=https://tudominio.com
   ```

   Se usa para canonical, Open Graph, `robots.txt` y `sitemap.xml`.

2. Importa el repositorio en Vercel.

3. Añade la variable `NEXT_PUBLIC_SITE_URL` en el entorno de Production.

4. Añade el dominio en **Settings → Domains** y configura los DNS que indique el panel (normalmente `A` para el dominio raíz y `CNAME` para `www`). Vercel gestiona el certificado TLS.

5. Despliega. Cada push a la rama principal genera un nuevo deployment.

También puedes servir el build manualmente:

```bash
npm run build
npm run start
```

No se necesita ninguna clave secreta ni servicio externo: el contacto es un `mailto:` directo.

## Accesibilidad y rendimiento

- HTML semántico, skip link, foco visible y navegación completa por teclado.
- Menú móvil con bloqueo de scroll, cierre con `Esc` y foco gestionado.
- `prefers-reduced-motion` respetado en animaciones y escena 3D.
- Imágenes optimizadas con `next/image` (AVIF/WebP).
- Metadata, Open Graph, JSON-LD de persona, sitemap y robots.
- Cabeceras de seguridad configuradas en `next.config.ts`.
- 3D decorativo con fallback y presupuesto de rendimiento adaptativo.

## Seguridad

El proyecto es un sitio estático: no tiene backend propio, autenticación, base de datos, formularios ni APIs que reciban datos de usuarios. Eso reduce la superficie de ataque al mínimo.

- Los `.env` reales están fuera del repositorio; solo se versiona `.env.example`.
- Las variables privadas se configuran en Vercel, nunca en el código.
- Cabeceras de seguridad en `next.config.ts`: CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y `Cross-Origin-Opener-Policy`.
- Los enlaces externos usan `rel="noreferrer noopener"`.
- El único HTML inyectado es el JSON-LD estático de la página, sin datos de usuario.
- El contacto es un `mailto:` directo: no hay formulario ni endpoint que pueda ser abusado.
- `npm audit` se ejecuta como parte de la revisión de dependencias.

La CSP usa `'unsafe-inline'` para scripts y estilos porque Next.js los inyecta en la hidratación. Para una CSP estricta con nonces haría falta renderizado dinámico o un proxy; en este portfolio estático se ha priorizado una política base que bloquea orígenes externos sin romper la experiencia.

## Contacto

- **Email**: [daniel-fabelo-santana@outlook.es](mailto:daniel-fabelo-santana@outlook.es)
- **LinkedIn**: [linkedin.com/in/daniel-fabelo-269050146](https://www.linkedin.com/in/daniel-fabelo-269050146)
- **GitHub**: [github.com/DannyCanario](https://github.com/DannyCanario)
- **Base**: Las Palmas de Gran Canaria, España

## Créditos

Diseño y desarrollo: **Daniel Fabelo**.

Tipografías de Google Fonts. Librerías open source: Next.js, React, three.js, React Three Fiber, drei, Motion y Lenis.

---

© 2026 Daniel Fabelo. Todos los derechos reservados.
