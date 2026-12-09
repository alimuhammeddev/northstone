import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { DemoBadge } from "./ui/DemoBadge";

type Props = {
  project: Project;
  aspect?: string;
  sizes?: string;
  tone?: "dark" | "light";
  index?: number;
};

export function ProjectCard({
  project,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  tone = "light",
  index,
}: Props) {
  const muted = tone === "dark" ? "text-ivory/60" : "text-ink-muted";
  const rule = tone === "dark" ? "border-ivory/15" : "border-charcoal/15";

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className={`relative overflow-hidden bg-charcoal-soft ${aspect}`}>
        <Image
          src={project.hero}
          alt={project.heroAlt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-editorial)] group-hover:scale-[1.05]"
        />
        <div aria-hidden className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/30" />
        <DemoBadge className="absolute left-4 top-4" />
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-ivory text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-charcoal opacity-0 transition-all duration-700 ease-[var(--ease-editorial)] group-hover:scale-100 group-hover:opacity-100"
        >
          View Project
        </span>
      </div>
      <div className={`mt-5 flex items-start justify-between gap-6 border-t pt-5 ${rule}`}>
        <div>
          <p className={`eyebrow ${muted}`}>
            {index !== undefined && <span className="mr-3 text-bronze">{String(index + 1).padStart(2, "0")}</span>}
            {project.category}
          </p>
          <h3 className="display mt-3 text-[1.9rem] leading-tight md:text-[2.4rem]">{project.title}</h3>
          <p className={`mt-2 text-sm ${muted}`}>{project.location}</p>
          <p className={`mt-3 max-w-md text-sm leading-relaxed ${muted}`}>{project.summary}</p>
        </div>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-6 shrink-0 text-bronze transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
