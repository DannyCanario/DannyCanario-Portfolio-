"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useRef, useState } from "react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowDown } from "@/components/ui/icons";
import { methodSteps } from "@/content/method";
import { scrollToPosition } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Method() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      methodSteps.length - 1,
      Math.max(0, Math.floor(value * methodSteps.length)),
    );
    setActive((current) => (current === next ? current : next));
  });

  function goToStep(index: number) {
    const section = sectionRef.current;
    if (!section) return;

    const top = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = section.offsetHeight - window.innerHeight;
    const target =
      top + scrollable * (index / Math.max(methodSteps.length - 1, 1));

    scrollToPosition(target);
  }

  const step = methodSteps[active];

  return (
    <section id="metodo" ref={sectionRef} className="relative">
      {/* Desktop: sticky scrollytelling */}
      <div className="hidden lg:block lg:h-[420vh]">
        <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,7,9,0.94)_0%,rgba(6,7,9,0.82)_42%,rgba(6,7,9,0.18)_78%,transparent_100%)]"
          />

          <div className="shell relative">
            <SectionHeading index="03" label="Método" aside="Cómo trabajo" />

            <div className="mt-9 flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(2.2rem,3.2vw,3.4rem)]">
                Un proceso corto,{" "}
                <span className="accent-italic">sin atajos</span>.
              </h2>
              <p className="kicker hidden text-muted sm:block">
                04 fases · de la idea al despliegue
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start xl:gap-10">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span className="text-accent">Fase {step.index}</span>
                  <span className="h-px w-8 bg-line" />
                  <span>0{active + 1} / 04</span>
                </div>

                <div className="relative mt-4 min-h-[21rem]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step.id}
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h3 className="display flex items-baseline gap-4 text-[clamp(3rem,6vw,6rem)]">
                        <span className="text-accent">{step.index}</span>
                        {step.title}
                      </h3>
                      <p className="mt-3 text-lg text-bone/85">{step.lead}</p>
                      <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
                        {step.body}
                      </p>

                      <div className="mt-7 flex max-w-xl items-start gap-4 border-t border-line pt-4">
                        <span className="kicker shrink-0 text-accent">
                          Entrega
                        </span>
                        <span className="text-sm text-bone/80">
                          {step.output}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  {methodSteps.map((item, index) => (
                    <span
                      key={item.id}
                      className={cn(
                        "h-px transition-all duration-500",
                        index === active ? "w-12 bg-accent" : "w-6 bg-line",
                      )}
                    />
                  ))}
                  <span className="ml-auto hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:flex">
                    Sigue bajando
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                <div className="border border-line bg-ink/55 p-1.5 backdrop-blur-md">
                  {methodSteps.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToStep(index)}
                      aria-current={index === active ? "step" : undefined}
                      className={cn(
                        "group flex w-full items-center gap-3 border-b border-line/60 px-3 py-4 text-left transition-colors last:border-0",
                        index === active
                          ? "bg-bone/[0.04]"
                          : "hover:bg-bone/[0.02]",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[9px]",
                          index === active ? "text-accent" : "text-muted",
                        )}
                      >
                        {item.index}
                      </span>
                      <span
                        className={cn(
                          "text-sm transition-colors",
                          index === active
                            ? "text-bone"
                            : "text-muted group-hover:text-bone",
                        )}
                      >
                        {item.title}
                      </span>
                      <span
                        className={cn(
                          "ml-auto h-px transition-all duration-500",
                          index === active ? "w-10 bg-accent" : "w-5 bg-line",
                        )}
                      />
                    </button>
                  ))}
                </div>

                <p className="mt-6 max-w-xs font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  La complejidad se gestiona. No se exhibe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: static sequence */}
      <div className="section-space lg:hidden">
        <div className="shell">
          <SectionHeading index="03" label="Método" aside="Cómo trabajo" />

          <h2 className="display mt-10 max-w-[13ch] text-[clamp(2.5rem,8vw,4.2rem)]">
            Un proceso corto,{" "}
            <span className="accent-italic">sin atajos</span>.
          </h2>

          <div className="mt-12">
            {methodSteps.map((item) => (
              <article
                key={item.id}
                className="border-t border-line py-8 last:border-b"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] text-accent">
                    {item.index}
                  </span>
                  <h3 className="display text-[clamp(2rem,6vw,3rem)]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-base text-bone/85">{item.lead}</p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
                <div className="mt-5 flex items-start gap-4 border-t border-line/60 pt-4">
                  <span className="kicker shrink-0 text-accent">Entrega</span>
                  <span className="text-sm text-bone/80">{item.output}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
