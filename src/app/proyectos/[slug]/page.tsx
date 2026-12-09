import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ArrowUpRight, Github } from "@/components/ui/icons";
import {
  getNextProject,
  getProject,
  projects,
} from "@/content/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: `${project.title} · Daniel Fabelo`,
      description: project.summary,
      url: `/proyectos/${project.slug}`,
      type: "article",
    },
  };
}

const meta = (project: NonNullable<ReturnType<typeof getProject>>) => [
  { label: "Rol", value: project.role },
  { label: "Contexto", value: project.context },
  { label: "Estado", value: project.status },
  { label: "Stack", value: `${project.stack.length} tecnologías` },
];

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  return (
    <article className="relative">
      <header className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_0%,rgba(201,255,77,0.12),transparent_55%)]"
        />
        <div className="technical-grid absolute inset-0 opacity-30" />

        <div className="shell relative pb-14 pt-[calc(var(--header-height)+3.5rem)] lg:pb-20">
          <Reveal>
            <Link
              href="/#proyectos"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-bone"
            >
              <ArrowRight className="h-3.5 w-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Todos los proyectos
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-mono text-[10px] text-accent">
                {project.index}
              </span>
              <span className="kicker text-bone">{project.kicker}</span>
              <span className="tag ml-auto hidden sm:inline-flex">
                {project.status}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="display mt-6 max-w-[16ch] text-[clamp(3rem,7.2vw,7.2rem)]">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 lg:grid-cols-4">
              {meta(project).map((item) => (
                <div key={item.label}>
                  <dt className="kicker">{item.label}</dt>
                  <dd className="mt-2 text-sm text-bone">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      <div className="shell py-12 lg:py-16">
        <Reveal y={20}>
          <ProjectVisual variant={project.visual} />
          <p className="mt-3 text-right font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Visualización conceptual de la interfaz
          </p>
        </Reveal>
      </div>

      <div className="shell grid gap-16 pb-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="border-t border-line pt-8">
              <p className="kicker text-accent">01 / El reto</p>
              <h2 className="display mt-4 text-[clamp(2rem,3.6vw,3.2rem)]">
                El problema, sin adornos.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
                {project.challenge}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-14 border-t border-line pt-8">
              <p className="kicker text-accent">02 / La solución</p>
              <h2 className="display mt-4 text-[clamp(2rem,3.6vw,3.2rem)]">
                Decisiones y ejecución.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
                {project.solution}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-14 border-t border-line pt-8">
              <p className="kicker text-accent">03 / El resultado</p>
              <h2 className="display mt-4 text-[clamp(2rem,3.6vw,3.2rem)]">
                Lo que quedó funcionando.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
                {project.outcome}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-14 border-t border-line pt-8">
              <p className="kicker">Decisiones clave</p>
              <div className="mt-6 space-y-6">
                {project.decisions.map((decision, index) => (
                  <div
                    key={decision.title}
                    className="grid gap-3 sm:grid-cols-[3rem_1fr] sm:gap-5"
                  >
                    <span className="font-mono text-[10px] text-accent">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-base text-bone">{decision.title}</h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                        {decision.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-14 border-t border-line pt-8">
              <p className="kicker">Aspectos destacados</p>
              <ul className="mt-6 space-y-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span className="mt-2 h-px w-3 shrink-0 bg-accent/60" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-28">
            <div className="border border-line bg-bone/[0.02] p-6">
              <p className="kicker">Stack</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <span key={technology} className="tag">
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <p className="kicker">Rol</p>
                <p className="mt-2 text-sm text-bone">{project.role}</p>
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <p className="kicker">Contexto</p>
                <p className="mt-2 text-sm text-bone">{project.context}</p>
              </div>

              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost mt-7 w-full"
              >
                <Github className="h-4 w-4" />
                Ver GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
              ¿Te encaja el perfil?{" "}
              <Link
                href="/#contacto"
                className="link-line text-accent"
              >
                Hablemos
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>

      <section className="border-t border-line">
        <Link href={`/proyectos/${nextProject.slug}`} className="group block">
          <div className="shell flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between lg:py-20">
            <div>
              <p className="kicker text-accent">Siguiente caso</p>
              <h2 className="display mt-4 max-w-[14ch] text-[clamp(2.2rem,5vw,4.6rem)] transition-colors duration-500 group-hover:text-accent">
                {nextProject.title}
              </h2>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {nextProject.kicker}
              </p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </div>
        </Link>
      </section>
    </article>
  );
}
