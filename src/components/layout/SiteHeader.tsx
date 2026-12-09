"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/ui/BrandMark";
import { HashLink } from "@/components/ui/HashLink";
import {
  Close,
  Download,
  Github,
  LinkedIn,
  Mail,
  Plus,
} from "@/components/ui/icons";
import { navItems, site } from "@/content/site";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      lockScroll();
      const focusTimer = window.setTimeout(
        () => closeButtonRef.current?.focus(),
        60,
      );
      return () => window.clearTimeout(focusTimer);
    }

    unlockScroll();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-line bg-ink/75 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[var(--header-height)] items-center justify-between gap-6">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Daniel Fabelo — Inicio"
          >
            <BrandMark
              priority
              className="group-hover:border-accent group-hover:ring-1 group-hover:ring-accent/25"
            />
            <span className="hidden leading-none sm:block">
              <span className="block text-[13px] font-medium tracking-[-0.01em]">
                Daniel Fabelo
              </span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Full Stack Developer
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => (
              <HashLink
                key={item.id}
                href={item.href}
                className="group inline-flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-bone"
              >
                <span className="text-[8px] text-accent/70">
                  {String(navItems.indexOf(item) + 1).padStart(2, "0")}
                </span>
                {item.label}
              </HashLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.cv}
              download
              className="btn btn-ghost hidden !min-h-0 h-10 !px-4 sm:inline-flex"
              aria-label="Descargar CV en PDF"
            >
              CV
              <Download className="h-3.5 w-3.5" />
            </a>
            <HashLink
              href="/#contacto"
              className="btn btn-primary hidden h-10 !min-h-0 !px-5 lg:inline-flex"
            >
              Hablemos
            </HashLink>
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-bone transition-colors hover:border-bone lg:hidden"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              Menú
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="fixed inset-0 z-[65] flex flex-col bg-ink lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="shell flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-line">
              <span className="kicker text-bone">Navegación</span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-bone transition-colors hover:border-bone"
              >
                Cerrar
                <Close className="h-3.5 w-3.5" />
              </button>
            </div>

            <nav className="shell flex flex-1 flex-col justify-center py-10">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 + index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-b border-line/60"
                >
                  <HashLink
                    href={item.href}
                    onNavigate={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="w-6 font-mono text-[10px] text-accent">
                      0{index + 1}
                    </span>
                    <span className="display text-[clamp(2.7rem,11vw,4.8rem)] transition-colors duration-300 group-hover:text-accent">
                      {item.label}
                    </span>
                  </HashLink>
                </motion.div>
              ))}
            </nav>

            <div className="shell flex shrink-0 flex-wrap items-center justify-between gap-5 border-t border-line py-6">
              <a
                href={site.emailHref}
                className="link-line inline-flex items-center gap-2 text-sm text-bone"
              >
                <Mail className="h-4 w-4 text-muted" />
                {site.email}
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn de Daniel Fabelo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedIn className="h-4 w-4" />
                </a>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub de Daniel Fabelo"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={site.cv}
                  download
                  className="btn btn-primary !min-h-0 h-10 !px-5"
                >
                  CV
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
