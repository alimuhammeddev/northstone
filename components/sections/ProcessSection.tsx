"use client";

import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { SectionIntro } from "../ui/SectionIntro";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  { n: "01", title: "Consultation", text: "Understanding the client's requirements, goals and expectations." },
  { n: "02", title: "Planning", text: "Discussing the project scope and preparing the necessary arrangements." },
  { n: "03", title: "Construction", text: "Delivering the project with attention to detail and quality workmanship." },
  { n: "04", title: "Completion", text: "Final checks, handover and customer satisfaction." },
];

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-stone py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionIntro
            eyebrow="Our process"
            label="From Vision to Completion."
            lines={[
              "From Vision",
              <>
                to <em className="text-bronze">Completion.</em>
              </>,
            ]}
            className="lg:col-span-7"
          />
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-3">
            <p className="max-w-md text-base leading-relaxed text-ink-muted md:text-[1.0625rem]">
              A clear, considered process keeps you informed at every stage — so you always know what is happening and
              what comes next.
            </p>
          </Reveal>
        </div>

        {/* Desktop: horizontal timeline */}
        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          className="relative mt-20 hidden grid-cols-4 gap-10 lg:grid"
        >
          <motion.span
            aria-hidden
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease } } }}
            className="absolute left-0 right-0 top-[7px] h-px origin-left bg-charcoal/30"
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.25 + i * 0.25 } },
              }}
              className="relative pt-14"
            >
              <span aria-hidden className="absolute left-0 top-0 flex size-[15px] items-center justify-center rounded-full border border-charcoal/40 bg-stone">
                <span className="size-[5px] rounded-full bg-bronze" />
              </span>
              <span className="display block text-7xl text-charcoal/15">{s.n}</span>
              <h3 className="display mt-4 text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">{s.text}</p>
            </motion.li>
          ))}
        </motion.ol>

        {/* Mobile / tablet: vertical timeline */}
        <ol className="relative mt-14 space-y-12 pl-10 lg:hidden">
          <motion.span
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-charcoal/30"
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.05 }}
              className="relative"
            >
              <span aria-hidden className="absolute -left-10 top-1.5 flex size-[15px] items-center justify-center rounded-full border border-charcoal/40 bg-stone">
                <span className="size-[5px] rounded-full bg-bronze" />
              </span>
              <span className="eyebrow text-bronze">Step {s.n}</span>
              <h3 className="display mt-2 text-3xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
