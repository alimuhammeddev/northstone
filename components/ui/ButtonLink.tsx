import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "solid" | "light" | "dark" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, string> = {
  solid: "bg-bronze text-ivory hover:bg-charcoal",
  light: "bg-ivory text-charcoal hover:bg-bronze hover:text-ivory",
  dark: "bg-charcoal text-ivory hover:bg-bronze",
  "ghost-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
  "ghost-dark": "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
};

export function ButtonLink({ href, children, variant = "solid", className = "", icon = true }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-3 whitespace-nowrap px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ease-[var(--ease-editorial)] ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}

/** Understated text link with an animated underline. */
export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] ${className}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}
