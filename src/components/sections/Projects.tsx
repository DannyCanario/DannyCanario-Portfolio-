import Link from "next/link";

import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export function Projects() {
  return (
    <section id="proyectos" className="section-veil relative section-space">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Proyectos"
          aside="Trabajo seleccionado"
        />

        <div className="mt-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 className="display max-w-[15ch] text-[clamp(2.6rem,5.4vw,5.6rem)]">
              Trabajo seleccionado,{" "}
              <span className="accent-italic">de punta a punta</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xs text-sm leading-relaxed text-muted lg:text-right">
              Tres piezas que muestran cómo pienso: producto, datos y una capa
              de creative development cuando aporta.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <nav
            aria-label="Índice de proyectos"
            className="mt-12 grid border border-line sm:grid-cols-3"
          >
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/proyectos/${project.slug}`}
                className="group flex items-center gap-4 border-b border-line p-4 transition-colors duration-300 last:border-b-0 hover:bg-bone/[0.025] sm:border-b-0 sm:border-r sm:p-5 sm:last:border-r-0"
              >
                <span className="font-mono text-[10px] text-accent">
                  {project.index}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm text-bone transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {project.kicker}
                  </span>
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            ))}
          </nav>
        </Reveal>

        <div className="mt-6 border-b border-line">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="kicker">
              ¿Quieres ver el código? Los repositorios viven en GitHub.
            </p>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="link-line inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-bone"
            >
              github.com/DannyCanario
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
