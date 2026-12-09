import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Download, Github, LinkedIn } from "@/components/ui/icons";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,255,77,0.1),transparent_65%)] blur-2xl"
      />

      <div className="shell section-space relative">
        <SectionHeading
          index="06"
          label="Contacto"
          aside="Siguiente paso"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="kicker flex items-center gap-2 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                Disponible para nuevos retos
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="display mt-6 max-w-[13ch] text-[clamp(3rem,8.2vw,8rem)]">
                ¿Construimos algo que{" "}
                <span className="accent-italic">funcione</span>?
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">
                Busco un equipo donde aportar desde el producto, el frontend y
                los datos. Si tienes un reto —o una vacante— hablemos sin
                rodeos.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <a
                href={site.emailHref}
                className="group mt-12 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between"
              >
                <span className="break-all font-mono text-[clamp(1rem,2.1vw,1.6rem)] tracking-[-0.02em] text-bone transition-colors group-hover:text-accent">
                  {site.email}
                </span>
                <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                  Enviar correo
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost"
                >
                  <LinkedIn className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a href={site.cv} download className="btn btn-primary">
                  <Download className="h-4 w-4" />
                  Descargar CV
                </a>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <Reveal delay={0.1}>
              <div className="border border-line bg-bone/[0.02] p-6">
                <p className="kicker">Datos rápidos</p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      Base
                    </dt>
                    <dd className="mt-1 text-bone">{site.location}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      Teléfono
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${site.phone.replace(/\s/g, "")}`}
                        className="link-line text-bone"
                      >
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      Modalidad
                    </dt>
                    <dd className="mt-1 text-bone">Remoto · Híbrido</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      Idiomas
                    </dt>
                    <dd className="mt-1 text-bone">
                      Español · Inglés intermedio
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                Abierto a roles Full Stack, Frontend o Data-driven.
              </p>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
