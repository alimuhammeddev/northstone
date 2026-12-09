"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import { DemoBadge } from "../ui/DemoBadge";
import { SectionIntro } from "../ui/SectionIntro";

/**
 * PLACEHOLDER TESTIMONIALS — written to demonstrate the layout only.
 * They are not real customer reviews. Replace each entry with a genuine,
 * approved testimonial (and the client's permission to publish their name).
 */
const testimonials = [
  {
    quote:
      "This is where a genuine client testimonial will appear — for example, describing how the team handled an extension from first visit to final handover.",
    attribution: "Client name to be confirmed",
    project: "Residential extension",
  },
  {
    quote:
      "A second placeholder for an approved review, highlighting communication, tidiness on site and the quality of the finished work.",
    attribution: "Client name to be confirmed",
    project: "Home renovation",
  },
  {
    quote:
      "A third placeholder showing how longer feedback reads in this layout. Real testimonials can be added here once supplied and approved.",
    attribution: "Client name to be confirmed",
    project: "Kitchen installation",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  };
  const t = testimonials[index];

  return (
    <section className="bg-ivory py-24 md:py-36" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionIntro eyebrow="Testimonials" lines={["Built on Trust.", "Backed by", "Experience."]} />
          <DemoBadge label="Placeholder testimonials — not real reviews" className="mt-8" />
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6">
          <Quote aria-hidden strokeWidth={1} className="size-16 text-bronze md:size-20" />
          <div className="relative mt-6 min-h-[18rem] md:min-h-[16rem]" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="display text-[clamp(1.75rem,3.2vw,2.9rem)] leading-[1.15] text-charcoal">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 text-sm">
                  <span aria-hidden className="h-px w-10 bg-bronze" />
                  <span className="font-semibold italic text-bronze">[{t.attribution}]</span>
                  <span className="text-ink-muted">— {t.project}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-charcoal/15 pt-6">
            <p className="font-serif text-xl tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-charcoal/35"> / {String(testimonials.length).padStart(2, "0")}</span>
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex size-12 items-center justify-center rounded-full border border-charcoal/25 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <ArrowLeft aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex size-12 items-center justify-center rounded-full border border-charcoal/25 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <ArrowRight aria-hidden className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
