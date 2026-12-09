import Link from "next/link";

import { ArrowRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(201,255,77,0.1),transparent_55%)]"
      />
      <div className="technical-grid absolute inset-0 opacity-25" />

      <div className="shell relative py-32">
        <p className="kicker text-accent">Error 404</p>
        <h1 className="display mt-6 max-w-[16ch] text-[clamp(3rem,9vw,8rem)]">
          Esta página se perdió en el <span className="accent-italic">traslado</span>.
        </h1>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">
          La ruta que buscas no existe o ha cambiado de sitio. Vuelve al inicio
          y sigue explorando desde ahí.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Volver al inicio
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/#proyectos" className="btn btn-ghost">
            Ver proyectos
          </Link>
        </div>
      </div>
    </section>
  );
}
