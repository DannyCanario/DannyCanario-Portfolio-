import Link from "next/link";

import { BrandMark } from "@/components/ui/BrandMark";
import { HashLink } from "@/components/ui/HashLink";
import { LocalClock } from "@/components/ui/LocalClock";
import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  LinkedIn,
  Mail,
} from "@/components/ui/icons";
import { navItems, site } from "@/content/site";

const footerNav = [...navItems, { label: "Contacto", href: "/#contacto", id: "contacto" }];

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-ink">
      <div className="shell py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label="Daniel Fabelo — Inicio"
            >
              <BrandMark />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Portfolio / 2026
              </span>
            </Link>

            <p className="display-tight mt-10 max-w-sm text-[clamp(2rem,3.4vw,3.1rem)]">
              Del flujo de mercancías al <span className="accent-italic">flujo de datos</span>.
            </p>

            <a
              href={site.emailHref}
              className="link-line mt-8 inline-flex items-center gap-3 text-sm text-bone"
            >
              <Mail className="h-4 w-4 text-muted" />
              {site.email}
            </a>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <span className="kicker">Navegación</span>
            <ul className="mt-6 space-y-3">
              {footerNav.map((item) => (
                <li key={item.id}>
                  <HashLink
                    href={item.href}
                    className="link-line text-sm text-muted transition-colors hover:text-bone"
                  >
                    {item.label}
                  </HashLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <span className="kicker">En línea</span>
            <ul className="mt-6 space-y-3">
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-line inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-bone"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-line inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-bone"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.cv}
                  download
                  className="link-line inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-bone"
                >
                  CV en PDF
                  <Download className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.certificate}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-line inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-bone"
                >
                  Certificación Full Stack
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="kicker">
            © 2026 {site.fullName}. Todos los derechos reservados.
          </p>
          <p className="kicker flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            Las Palmas · <LocalClock />
          </p>
          <HashLink
            href="/#inicio"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-bone"
          >
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </HashLink>
        </div>

        <div className="mt-8 grid gap-3 border-t border-line/50 pt-6 sm:grid-cols-2">
          <p className="kicker">
            Diseñado y desarrollado a mano · Next.js · Three.js · Tailwind CSS
          </p>
          <div className="flex items-center gap-4 sm:justify-end">
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-accent"
            >
              <LinkedIn className="h-4 w-4" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="text-muted transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={site.emailHref}
              aria-label="Enviar un correo a Daniel Fabelo"
              className="text-muted transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
