"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

import { scrollToSection } from "@/lib/scroll";

type HashLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  "aria-label"?: string;
};

export function HashLink({
  href,
  children,
  className,
  onNavigate,
  "aria-label": ariaLabel,
}: HashLinkProps) {
  const pathname = usePathname();
  const [path, hash] = href.split("#");

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    const isSamePage = !path || path === pathname;

    if (!isSamePage || !hash) {
      onNavigate?.();
      return;
    }

    event.preventDefault();
    onNavigate?.();

    window.setTimeout(() => scrollToSection(hash), onNavigate ? 80 : 0);
  }

  return (
    <Link href={href} onClick={handleClick} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
