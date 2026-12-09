"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { ButtonLink } from "../ui/ButtonLink";
import { RevealLines } from "../ui/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] overflow-hidden bg-charcoal text-ivory">
      {/* Background image: slow settle on load + scroll parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.14 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 2.6, ease }}
        >
          <Image
            src={img.heroHouse}
            alt="Contemporary family home with large glazing and a manicured lawn at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_50%]"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/70 via-charcoal/10 to-transparent" />
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      {/* Vertical location text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="eyebrow absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-180 text-ivory/55 [writing-mode:vertical-rl] md:block xl:right-10"
      >
        {site.location.locality} · {site.location.region} · United Kingdom
      </motion.p>

      <motion.div style={{ y: contentY, opacity: fade }} className="container-x relative flex w-full flex-col justify-end pb-28 pt-36 md:pb-32">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease }}
              className="eyebrow flex items-center gap-4 text-bronze-light"
            >
              <span aria-hidden className="h-px w-10 bg-bronze" />
              Craftsmanship • Quality • Experience
            </motion.p>
            <RevealLines
              as="h1"
              immediate
              delay={0.45}
              label="Building Better Homes. Creating Spaces for Life."
              className="display mt-7 text-[clamp(3.1rem,9vw,8.75rem)]"
              lines={[
                "Building Better Homes.",
                <>
                  <em className="text-bronze-light">Creating</em> Spaces for Life.
                </>,
              ]}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 1, ease }}
            className="lg:col-span-4 lg:pb-4"
          >
            <p className="max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
              From bespoke extensions and new builds to complete property renovations, we deliver exceptional
              construction solutions built around your vision.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
              <ButtonLink href="/projects" variant="solid">
                Explore Our Projects
              </ButtonLink>
              <ButtonLink href="/contact#enquiry" variant="ghost-light">
                Request a Free Quote
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom rail: numbering, scroll cue, credentials */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute inset-x-0 bottom-0"
      >
        <div className="container-x flex items-center justify-between border-t border-ivory/15 py-5 text-[0.6875rem] uppercase tracking-[0.22em] text-ivory/60">
          <span className="flex items-center gap-3">
            <span className="font-serif text-base normal-case tracking-normal text-ivory">01</span>
            <span aria-hidden className="h-px w-8 bg-ivory/30" />
            <span className="hidden sm:inline">Residential Construction</span>
          </span>
          <a href="#introduction" className="group flex items-center gap-3 hover:text-ivory" aria-label="Scroll to introduction">
            <span className="hidden sm:inline">Scroll</span>
            <span aria-hidden className="relative h-8 w-px overflow-hidden bg-ivory/20">
              <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-bronze" />
            </span>
          </a>
          <span className="flex items-center gap-3">
            <span className="hidden sm:inline">London, UK</span>
            <span aria-hidden className="hidden h-px w-8 bg-ivory/30 sm:block" />
            <span>{site.yearsExperience}+ Years</span>
          </span>
        </div>
      </motion.div>
    </section>
  );
}
