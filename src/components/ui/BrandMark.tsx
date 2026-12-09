import Image from "next/image";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  priority?: boolean;
};

export function BrandMark({ className, priority = false }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "relative block h-10 w-10 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface transition-colors duration-300",
        className,
      )}
    >
      <Image
        src={site.avatar}
        alt=""
        width={96}
        height={96}
        sizes="48px"
        priority={priority}
        className="h-full w-full object-cover object-center"
      />
      <span
        aria-hidden
        className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-accent ring-2 ring-ink"
      />
    </span>
  );
}
