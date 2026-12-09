/** Marks illustrative content that must be replaced with approved company material. */
export function DemoBadge({ label = "Sample content", className = "" }: { label?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-dashed border-bronze/70 bg-charcoal/70 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-bronze-light backdrop-blur-sm ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-bronze" />
      {label}
    </span>
  );
}
