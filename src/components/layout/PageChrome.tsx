import { PageGuides } from "@/components/layout/PageGuides";

export function PageChrome() {
  return (
    <>
      <PageGuides />
      <div
        aria-hidden
        className="noise-overlay pointer-events-none fixed inset-0 z-[45]"
      />
    </>
  );
}
