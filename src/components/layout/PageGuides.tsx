export function PageGuides() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] hidden lg:block"
    >
      <div className="shell relative h-full">
        <div className="absolute inset-y-0 left-0 w-px bg-line/40" />
        <div className="absolute inset-y-0 left-1/4 w-px bg-line/30" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-line/30" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-line/30" />
        <div className="absolute inset-y-0 right-0 w-px bg-line/40" />
      </div>
    </div>
  );
}
