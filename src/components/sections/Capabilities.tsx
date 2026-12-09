import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { capabilities, stackMarquee } from "@/content/capabilities";

export function Capabilities() {
  return (
    <section id="stack" className="section-veil relative section-space">
      <div className="shell">
        <SectionHeading index="02" label="Stack" aside="Con qué construyo" />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="display max-w-[12ch] text-[clamp(2.5rem,4.6vw,4.6rem)]">
                  Herramientas al servicio del{" "}
                  <span className="accent-italic">criterio</span>.
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-7 max-w-sm text-sm leading-relaxed text-muted">
                  El stack cambia; el criterio se queda. Elijo la herramienta
                  más simple que resuelve el problema sin hipotecar el
                  siguiente.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-10 border border-line bg-bone/[0.02] p-5">
                  <p className="kicker text-accent">Actualmente</p>
                  <p className="mt-3 text-sm text-bone">
                    Máster en Data Science &amp; Inteligencia Artificial
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Evolve · 2026 — Actualidad
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {capabilities.map((capability, index) => (
                <Reveal key={capability.id} delay={index * 0.04}>
                  <div className="group border-b border-line py-7">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                      <span className="font-mono text-[10px] text-accent">
                        {capability.index}
                      </span>
                      <h3 className="text-lg font-medium tracking-[-0.01em] text-bone transition-colors group-hover:text-accent">
                        {capability.label}
                      </h3>
                      <span className="kicker ml-auto hidden text-muted sm:block">
                        {capability.summary}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 pl-0 sm:pl-8">
                      {capability.items.map((item) => (
                        <span
                          key={item}
                          className="tag transition-colors duration-300 group-hover:border-line-strong"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <Marquee items={stackMarquee} />
      </div>
    </section>
  );
}
