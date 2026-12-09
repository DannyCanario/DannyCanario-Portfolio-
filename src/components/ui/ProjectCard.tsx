import Link from "next/link";

import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { ArrowUpRight } from "@/components/ui/icons";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  reverse?: boolean;
};

export function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  return (
    <article className="group relative">
      <Link
        href={`/proyectos/${project.slug}`}
        aria-label={`Ver el caso de estudio: ${project.title}`}
        className="relative grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-14"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <div
          className={cn(
            "lg:col-span-5",
            reverse ? "lg:order-2 lg:col-start-8" : "lg:order-1 lg:col-start-1",
          )}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-accent/35 bg-accent-soft font-mono text-[10px] text-accent">
              {project.index}
            </span>
            <span className="kicker text-bone">{project.kicker}</span>
            <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <span
                className={cn(
                  "h-1 w-1 rounded-full bg-accent",
                  project.status === "En vivo" && "animate-pulse-dot",
                )}
              />
              {project.status}
            </span>
          </div>

          <h3 className="display-tight mt-5 max-w-[16ch] text-[clamp(2rem,3.4vw,3.4rem)] transition-colors duration-500 group-hover:text-accent">
            {project.title}
          </h3>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            {project.tagline}
          </p>

          <div className="mt-6 border-l border-accent/55 pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
              Resultado
            </p>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-bone/85">
              {project.result}
            </p>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-line/70 pt-5">
            <div>
              <dt className="kicker">Rol</dt>
              <dd className="mt-1.5 text-sm text-bone">{project.role}</dd>
            </div>
            <div>
              <dt className="kicker">Contexto</dt>
              <dd className="mt-1.5 text-sm text-bone">{project.context}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((technology) => (
              <span key={technology} className="tag">
                {technology}
              </span>
            ))}
            {project.stack.length > 4 ? (
              <span className="tag text-accent/80">
                +{project.stack.length - 4}
              </span>
            ) : null}
          </div>

          <span className="mt-8 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-bone">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            Ver caso de estudio
          </span>
        </div>

        <div
          className={cn(
            "lg:col-span-7",
            reverse ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-6",
          )}
        >
          <div className="mb-3 flex items-center justify-between gap-4 px-1">
            <span className="kicker text-accent">Caso {project.index}</span>
            <span className="kicker">Interfaz conceptual</span>
          </div>

          <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-accent/[0.06] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
            />
            <ProjectVisual
              variant={project.visual}
              className="relative z-10 transition-transform duration-700 group-hover:scale-[1.01]"
            />

            <span className="pointer-events-none absolute bottom-5 right-5 z-20 hidden items-center gap-2 rounded-full border border-bone/15 bg-ink/80 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-bone opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex sm:translate-y-1">
              Ver caso
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
