import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Download } from "@/components/ui/icons";
import { education, experience, languages } from "@/content/journey";
import { site } from "@/content/site";

export function Journey() {
  return (
    <section id="trayectoria" className="section-veil relative section-space">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Trayectoria"
          aside="De las operaciones al código"
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="display max-w-[13ch] text-[clamp(2.5rem,4.6vw,4.6rem)]">
                  La logística me enseñó a leer{" "}
                  <span className="accent-italic">sistemas</span>.
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-7 max-w-sm text-sm leading-relaxed text-muted">
                  Nueve años coordinando operaciones reales, personas y plazos.
                  Después, la decisión de construir las herramientas en lugar de
                  solo usarlas. Esa mezcla es lo que traigo al equipo.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <a href={site.cv} download className="btn btn-ghost mt-8">
                  Descargar CV
                  <Download className="h-4 w-4" />
                </a>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-6">
                  <div>
                    <p className="kicker">Idiomas</p>
                    <ul className="mt-3 space-y-2">
                      {languages.map((language) => (
                        <li
                          key={language.label}
                          className="flex items-baseline justify-between gap-3 text-sm"
                        >
                          <span className="text-bone">{language.label}</span>
                          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                            {language.level}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="kicker">Base</p>
                    <p className="mt-3 text-sm text-bone">
                      Las Palmas de Gran Canaria
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                      Remoto · Híbrido
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {experience.map((job, index) => (
                <Reveal key={`${job.company}-${job.period}`} delay={index * 0.05}>
                  <article className="grid gap-4 border-b border-line py-8 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                    <span className="kicker pt-1 text-accent">{job.period}</span>
                    <div>
                      <h3 className="max-w-md text-lg font-medium leading-snug tracking-[-0.01em] text-bone">
                        {job.role}
                      </h3>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                        {job.company} · {job.location}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {job.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 text-sm leading-relaxed text-muted"
                          >
                            <span className="mt-2 h-px w-3 shrink-0 bg-accent/60" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}

              <Reveal>
                <div className="border-b border-line py-8">
                  <p className="kicker mb-6">Educación</p>
                  <div className="space-y-6">
                    {education.map((item) => (
                      <div
                        key={item.title}
                        className="grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                      >
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          {item.period}
                        </span>
                        <div>
                          <h3 className="text-base text-bone">{item.title}</h3>
                          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                            {item.center}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="py-8">
                  <p className="kicker mb-6">Certificación</p>
                  <a
                    href={site.certificate}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex flex-col justify-between gap-3 border border-line bg-bone/[0.02] p-5 transition-colors hover:border-accent/50 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-base text-bone transition-colors group-hover:text-accent">
                        Full Stack Software Developer
                      </p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                        4Geeks Academy · Certificado oficial
                      </p>
                    </div>
                    <span className="kicker text-accent">
                      Ver PDF ↗
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
