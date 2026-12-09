import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;
let scrollLocked = false;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;

  const target = document.getElementById(id);
  if (!target) return;

  if (scrollLocked) {
    unlockScroll();
  }

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, "", `#${id}`);
  }

  if (lenisInstance) {
    // Lenis already subtracts the document's scroll-padding-top.
    lenisInstance.scrollTo(target, {
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollToPosition(top: number) {
  if (typeof window === "undefined") return;

  if (scrollLocked) {
    unlockScroll();
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(top, {
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  window.scrollTo({ top, behavior: "smooth" });
}

export function lockScroll() {
  if (typeof document === "undefined") return;
  scrollLocked = true;
  lenisInstance?.stop();
  document.documentElement.classList.add("lenis-stopped");
  document.body.style.overflow = "hidden";
}

export function unlockScroll() {
  if (typeof document === "undefined") return;
  scrollLocked = false;
  lenisInstance?.start();
  document.documentElement.classList.remove("lenis-stopped");
  document.body.style.overflow = "";
}

export function getScrollLocked() {
  return scrollLocked;
}
