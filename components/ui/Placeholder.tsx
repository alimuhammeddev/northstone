/** Visibly flags business details that could not be verified. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span className="border-b border-dashed border-bronze/70 italic text-bronze" title="Placeholder — demonstration content">
      {children}
    </span>
  );
}
