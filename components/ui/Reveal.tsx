"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/** Fades and lifts content into view once, when it enters the viewport. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type RevealLinesProps = {
  lines: React.ReactNode[];
  /** Accessible text when lines contain markup. */
  label?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
  /** Animate on mount instead of on scroll (used in heroes). */
  immediate?: boolean;
};

/** Editorial headline reveal: each line slides up from behind a mask. */
export function RevealLines({
  lines,
  label,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h2",
  immediate = false,
}: RevealLinesProps) {
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className}>
      <span className="sr-only">{label ?? lines.filter((l) => typeof l === "string").join(" ")}</span>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: 0.12, delayChildren: delay }}
      >
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className={`block ${lineClassName ?? ""}`}
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 1.1, ease } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
