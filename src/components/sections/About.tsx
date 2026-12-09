import Image from "next/image";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  Spark,
} from "@/components/ui/icons";
import { site } from "@/content/site";
import { achievements } from "@/content/journey";

export function About() {
  return (
    <section id="perfil" className="section-veil relative section-space">
      <div className="shell">
        <SectionHeading
          index="01"
          label="Perfil"
          aside="Quién hay detrás"
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="display max-w-[14ch] text-[clamp(2.6rem,5.2vw,5.6rem)]">
                Pienso como operador.{" "}
                <span className="accent-italic">Construyo como ingeniero.</span>
              </h2>
            </Reveal>

            <div className="mt-10 grid max-w-2xl gap-6 text-sm leading-relaxed text-muted md:grid-cols-2">
              <Reveal delay={0.05}>
                <p>
                  Mi carrera empezó coordinando flotas y depurando procesos
                  logísticos. Ahí aprendí que un buen sistema no es el que tiene
                  más funciones, sino el que elimina fricción. Hoy aplico esa
                  misma lógica al desarrollo full stack: interfaces claras, APIs
                  fiables y decisiones que aguantan producción.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Me formé como Full Stack Developer en 4Geeks Academy y
                  actualmente curso un Máster en Data Science &amp; Inteligencia
                  Artificial. Busco construir producto en la intersección entre
                  ingeniería, datos y negocio.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <div className="mt-10 flex items-start gap-4 border-l border-accent/60 pl-5">
                <Spark className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="max-w-lg text-sm italic leading-relaxed text-bone/80">
                  «Un sistema no destaca por lo que añade, sino por lo que
                  elimina.»
                </p>
              </div>
            </Reveal>

            <div className="mt-14 border-t border-line">
              {achievements.map((achievement, index) => (
                <Reveal key={achievement.index} delay={index * 0.05}>
                  <div className="group flex items-start gap-5 border-b border-line py-6 transition-colors hover:bg-bone/[0.02]">
                    <span className="mt-1 font-mono text-[10px] text-accent">
                      {achievement.index}
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-bone transition-colors group-hover:text-accent">
                        {achievement.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={site.certificate}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost"
                >
                  Ver certificación
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={site.emailHref}
                  aria-label="Escribir un correo a Daniel Fabelo"
                  className="btn btn-ghost"
                >
                  Escríbeme
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal y={36}>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-3 border border-line/50"
                />

                <div className="group relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={site.photo}
                    alt="Retrato de Daniel Fabelo"
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 90vw"
                    className="object-cover object-center grayscale transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-accent/10 mix-blend-color"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone/90">
                      Daniel Fabelo
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone/60">
                      Las Palmas · 2026
                    </span>
                  </div>

                  <span className="absolute left-4 top-4 h-4 w-4 border-l border-t border-accent/70" />
                  <span className="absolute right-4 top-4 h-4 w-4 border-r border-t border-accent/70" />
                  <span className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-accent/70" />
                  <span className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-accent/70" />
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  <span>Retrato / 001</span>
                  <span className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    Full Stack Developer
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 border-t border-line pt-6">
                <p className="kicker">Credenciales</p>

                <a
                  href={site.certificate}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group mt-6 block border-b border-line/70 pb-5"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-sm text-bone transition-colors group-hover:text-accent">
                      Full Stack Software Developer
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                  </span>
                  <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    4Geeks Academy · Certificado
                  </span>
                </a>

                <div className="mt-5">
                  <span className="block text-sm text-bone">
                    Máster en Data Science &amp; IA
                  </span>
                  <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Evolve · En curso
                  </span>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
