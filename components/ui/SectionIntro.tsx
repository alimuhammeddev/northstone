import { RevealLines, Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  lines: React.ReactNode[];
  label?: string;
  tone?: "dark" | "light";
  className?: string;
  children?: React.ReactNode;
  as?: "h1" | "h2";
};

/** Eyebrow + large serif headline used to open each section. */
export function SectionIntro({ eyebrow, lines, label, tone = "dark", className = "", children, as = "h2" }: Props) {
  const muted = tone === "dark" ? "text-ink-muted" : "text-ivory/70";
  return (
    <div className={className}>
      <Reveal>
        <p className="eyebrow flex items-center gap-4 text-bronze">
          <span aria-hidden className="h-px w-10 bg-bronze" />
          {eyebrow}
        </p>
      </Reveal>
      <RevealLines
        as={as}
        lines={lines}
        label={label}
        className={`display mt-6 text-[clamp(2.5rem,5.6vw,5.25rem)] ${tone === "dark" ? "text-charcoal" : "text-ivory"}`}
      />
      {children && (
        <Reveal delay={0.15} className={`mt-6 max-w-xl text-base leading-relaxed md:text-lg ${muted}`}>
          {children}
        </Reveal>
      )}
    </div>
  );
}
