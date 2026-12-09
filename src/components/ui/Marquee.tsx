type MarqueeProps = {
  items: string[];
  className?: string;
};

export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={`mask-fade-x overflow-hidden border-y border-line py-5 ${className ?? ""}`}
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 items-center gap-10 pr-10 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
          >
            {items.map((item) => (
              <span key={`${group}-${item}`} className="flex items-center gap-10">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-accent/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
