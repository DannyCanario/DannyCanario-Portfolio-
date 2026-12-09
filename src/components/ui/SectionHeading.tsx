import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  label: string;
  aside?: string;
  className?: string;
};

export function SectionHeading({
  index,
  label,
  aside,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          "flex items-baseline gap-4 border-b border-line pb-4",
          className,
        )}
      >
        <span className="font-mono text-[11px] tracking-[0.12em] text-accent">
          {index}
        </span>
        <span className="kicker text-bone">{label}</span>
        {aside ? (
          <span className="kicker ml-auto hidden text-muted sm:block">
            {aside}
          </span>
        ) : null}
      </div>
    </Reveal>
  );
}
