import { HashLink } from "@/components/ui/HashLink";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Download } from "@/components/ui/icons";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <div className="shell flex flex-1 flex-col justify-center pb-12 pt-[calc(var(--header-height)+3rem)] lg:pb-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-9">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="kicker text-bone">{site.availability}</span>
                <span className="kicker text-muted">/ {site.shortLocation}</span>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <h1 className="display text-shadow-soft mt-8 max-w-[16ch] text-[clamp(3.4rem,8.4vw,8.6rem)]">
                Del tráfico de mercancías al{" "}
                <span className="accent-italic">tráfico de datos</span>.
              </h1>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 grid max-w-3xl gap-9 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <p className="text-pretty max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  Soy{" "}
                  <strong className="font-medium text-bone">Daniel Fabelo</strong>
                  , Full Stack Developer. Convierto operaciones complejas en
                  productos web claros, rápidos y medibles — con React, Python y
                  una obsesión sana por el detalle.
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-stretch">
                  <HashLink href="/#proyectos" className="btn btn-primary">
                    Ver proyectos
                    <ArrowRight className="h-4 w-4" />
                  </HashLink>
                  <a href={site.cv} download className="btn btn-ghost">
                    Descargar CV
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.36} className="hidden lg:col-span-3 lg:block">
            <div className="border-l border-line pl-5">
              <p className="kicker">Enfoque</p>
              <p className="mt-4 max-w-[22ch] text-sm leading-relaxed text-muted">
                Full stack, producto y datos. Del discovery al despliegue.
              </p>
              <dl className="mt-8 space-y-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2.5">
                  <dt className="text-muted">Base</dt>
                  <dd>Las Palmas</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2.5">
                  <dt className="text-muted">Stack</dt>
                  <dd>TS · React · Python</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Estado</dt>
                  <dd className="text-accent">Disponible</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="shell relative z-10">
        <div className="flex items-center justify-between gap-4 border-t border-line py-5">
          <span className="kicker flex items-center gap-3">
            <span className="relative flex h-8 w-px overflow-hidden bg-line">
              <span className="absolute inset-0 animate-scroll-cue bg-accent" />
            </span>
            Scroll para explorar
          </span>
          <span className="kicker hidden sm:block">Portfolio / 2026</span>
          <span className="kicker hidden xs:block">28.12° N · 15.43° O</span>
        </div>
      </div>
    </section>
  );
}
