import type { ProjectVisual as ProjectVisualType } from "@/content/projects";
import { cn } from "@/lib/utils";

const labels: Record<ProjectVisualType, string> = {
  reservas: "reservas.app / flujo",
  pokedex: "dataset.explorer / 151",
  portfolio: "webgl.scene / scroll",
};

function BrowserChrome({ variant }: { variant: ProjectVisualType }) {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-line/60 bg-ink/55 px-4 py-2.5 backdrop-blur-sm">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-bone/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
      </div>
      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
        {labels[variant]}
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
    </div>
  );
}

function ReservasVisual() {
  const days = Array.from({ length: 35 }, (_, index) => index - 2);

  return (
    <div className="grid h-full grid-cols-[1.25fr_1fr] gap-2.5 pt-1">
      <div className="flex flex-col rounded-lg border border-line/70 bg-ink/40 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-bone/80">
            Octubre
          </span>
          <span className="font-mono text-[8px] text-muted">‹ ›</span>
        </div>

        <div className="mt-3 grid grid-cols-7 gap-1 text-center">
          {["L", "M", "X", "J", "V", "S", "D"].map((day) => (
            <span
              key={day}
              className="font-mono text-[7px] uppercase text-muted/70"
            >
              {day}
            </span>
          ))}
          {days.map((day, index) => (
            <span
              key={index}
              className={cn(
                "grid aspect-square place-items-center rounded-[3px] font-mono text-[7px]",
                day < 1 || day > 31
                  ? "text-muted/20"
                  : "bg-bone/[0.03] text-bone/50",
                day === 12 && "bg-accent text-ink",
                day === 18 && "border border-accent/40 text-accent",
              )}
            >
              {day > 0 && day <= 31 ? day : ""}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line/60 pt-2">
          <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
            Disponibilidad
          </span>
          <span className="font-mono text-[7px] text-accent">86%</span>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-accent/25 bg-accent/[0.05] p-3">
        <div>
          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-accent">
            Nueva reserva
          </span>
          <p className="mt-1.5 text-[10px] leading-tight text-bone">
            Grupaje · 12 oct
          </p>
          <p className="font-mono text-[7px] text-muted">2 palés · 480 kg</p>
        </div>

        <div className="space-y-1.5">
          <div className="h-1 w-full rounded-full bg-bone/10">
            <div className="h-full w-4/5 rounded-full bg-accent/70" />
          </div>
          <div className="h-1 w-full rounded-full bg-bone/10">
            <div className="h-full w-2/3 rounded-full bg-bone/30" />
          </div>
          <div className="h-1 w-full rounded-full bg-bone/10">
            <div className="h-full w-1/3 rounded-full bg-bone/20" />
          </div>
        </div>

        <div className="rounded-[4px] bg-accent py-1.5 text-center font-mono text-[7px] uppercase tracking-[0.16em] text-ink">
          Confirmar
        </div>
      </div>
    </div>
  );
}

function PokedexVisual() {
  const stats = [
    { label: "HP", value: 78 },
    { label: "ATK", value: 84 },
    { label: "DEF", value: 63 },
    { label: "SPD", value: 96 },
  ];

  return (
    <div className="grid h-full grid-cols-[0.9fr_1.1fr] gap-2.5 pt-1">
      <div className="relative flex flex-col justify-between overflow-hidden rounded-lg border border-line/70 bg-ink/40 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-muted">
            Specimen
          </span>
          <span className="font-mono text-[7px] text-accent">#025</span>
        </div>

        <div className="relative mx-auto my-3 grid h-20 w-20 place-items-center">
          <div className="absolute inset-0 rounded-full border border-accent/20" />
          <div className="absolute inset-2 rounded-full border border-line" />
          <div className="absolute inset-5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e8ffb5,#c9ff4d_45%,#3a4a12_100%)] opacity-80 blur-[1px]" />
          <div className="absolute inset-0 animate-slow-spin rounded-full border border-dashed border-accent/30" />
          <span className="relative font-mono text-[8px] text-ink/70">CORE</span>
        </div>

        <div className="flex items-end justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
            Electric
          </span>
          <span className="h-1 w-8 rounded-full bg-accent/60" />
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-line/70 bg-ink/40 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-bone/80">
            Métricas
          </span>
          <span className="font-mono text-[7px] text-muted">MAX 120</span>
        </div>

        <div className="space-y-2">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
                  {stat.label}
                </span>
                <span className="font-mono text-[7px] text-bone/70">
                  {stat.value}
                </span>
              </div>
              <div className="mt-1 h-1 w-full rounded-full bg-bone/10">
                <div
                  className="h-full rounded-full bg-accent/70"
                  style={{ width: `${(stat.value / 120) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-line/60 pt-2">
          <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
            Comparativa
          </span>
          <svg
            viewBox="0 0 60 16"
            className="h-4 w-16 text-accent"
            fill="none"
            aria-hidden
          >
            <path
              d="M1 12 8 9l7 2 7-6 7 3 7-5 7 4 7-2 8 3"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PortfolioVisual() {
  return (
    <div className="relative h-full overflow-hidden pt-1">
      <div className="absolute inset-0 [perspective:520px]">
        <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 [transform:rotateX(62deg)]">
          {[0.25, 0.42, 0.6, 0.78, 0.96].map((scale, index) => (
            <div
              key={scale}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{
                width: `${scale * 100}%`,
                height: `${scale * 100}%`,
                borderColor:
                  index === 4
                    ? "rgba(201,255,77,0.5)"
                    : index === 0
                      ? "rgba(201,255,77,0.28)"
                      : "rgba(236,232,223,0.12)",
              }}
            />
          ))}
        </div>

        <div className="absolute left-1/2 top-1/2 h-40 w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-accent/50 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-px w-72 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-line to-transparent" />
        <div className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent/40 bg-ink/60">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_24px_rgba(201,255,77,0.85)]" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 to-transparent px-4 pb-3 pt-8">
        <div className="space-y-1">
          <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-accent">
            Scroll driven
          </p>
          <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
            R3F · Lenis · Tailwind
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className={cn(
                "h-1 rounded-full",
                item === 1 ? "w-5 bg-accent" : "w-1.5 bg-bone/25",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({
  variant,
  className,
}: {
  variant: ProjectVisualType;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-[#090c10]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,255,77,0.08),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(6,7,9,0.5))]" />
      <BrowserChrome variant={variant} />

      <div className="absolute inset-x-0 bottom-0 top-[2.4rem] p-3 sm:p-4">
        {variant === "reservas" ? <ReservasVisual /> : null}
        {variant === "pokedex" ? <PokedexVisual /> : null}
        {variant === "portfolio" ? <PortfolioVisual /> : null}
      </div>
    </div>
  );
}
