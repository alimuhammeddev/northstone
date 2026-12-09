"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...projectCategories];
const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectsGrid() {
  const [active, setActive] = useState<Filter>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);
  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

  return (
    <div>
      <LayoutGroup>
        <div role="group" aria-label="Filter projects by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
          {filters.map((f) => {
            const isActive = f === active;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={isActive}
                className={`relative shrink-0 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                  isActive ? "text-ivory" : "text-charcoal/70 hover:text-charcoal"
                }`}
              >
                {isActive && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 bg-charcoal" transition={{ duration: 0.5, ease }} />
                )}
                {!isActive && <span aria-hidden className="absolute inset-0 border border-charcoal/15" />}
                <span className="relative">
                  {f} <span className={isActive ? "text-bronze-light" : "text-bronze"}>({count(f)})</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        {active === "All" ? "" : ` in ${active}`}.
      </p>

      <motion.ul layout className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease }}
              className={i % 2 === 1 ? "md:mt-24" : ""}
            >
              <ProjectCard project={p} aspect={i % 4 === 0 || i % 4 === 3 ? "aspect-[4/5]" : "aspect-[4/3]"} sizes="(min-width: 768px) 50vw, 100vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
