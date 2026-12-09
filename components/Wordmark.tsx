/** Typographic wordmark: NORTHSTONE / CONSTRUCTION with a bronze rule. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 leading-none ${className}`}>
      <span aria-hidden className="flex size-9 items-center justify-center border border-bronze/80 font-serif text-lg text-bronze">
        N
      </span>
      <span className="flex flex-col">
        <span className="text-[0.95rem] font-semibold tracking-[0.32em]">NORTHSTONE</span>
        <span className="mt-1.5 flex items-center gap-2 text-[0.55rem] font-medium tracking-[0.42em] opacity-70">
          <span aria-hidden className="h-px w-4 bg-bronze" />
          CONSTRUCTION
        </span>
      </span>
    </span>
  );
}
