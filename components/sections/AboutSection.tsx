import Image from "next/image";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { ParallaxImage } from "../ui/ParallaxImage";
import { Reveal } from "../ui/Reveal";
import { SectionIntro } from "../ui/SectionIntro";
import { TextLink } from "../ui/ButtonLink";

const pillars = ["Residential construction", "Extensions", "Refurbishments", "Property improvements"];

export function AboutSection() {
  return (
    <section id="introduction" className="relative scroll-mt-20 bg-ivory py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <SectionIntro eyebrow="Who we are" lines={["Building with Purpose.", "Delivering with Pride."]} />

          <Reveal delay={0.1} className="mt-10 space-y-5 text-base leading-relaxed text-ink-muted md:text-[1.0625rem]">
            <p>
              Northstone Construction is a London-based building company with more than {site.yearsExperience} years of
              hands-on experience in the trade. We specialise in residential construction — the homes people live in,
              grow in and care about.
            </p>
            <p>
              From extensions and complete refurbishments to new builds and everyday property improvements, every
              project is approached with the same principles: honest advice, careful planning and workmanship that
              stands the test of time.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-charcoal/10 pt-8 text-sm">
              {pillars.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span aria-hidden className="size-1.5 rotate-45 bg-bronze" />
                  {p}
                </li>
              ))}
            </ul>
            <TextLink href="/about" className="mt-10 text-charcoal">
              More about us
            </TextLink>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal y={40}>
            <ParallaxImage
              src={img.timberExtension}
              alt="Two-storey timber-clad residential extension with large windows"
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[4/5] w-full md:aspect-[5/6] lg:ml-auto lg:w-[88%]"
            />
          </Reveal>

          <Reveal
            delay={0.2}
            className="relative -mt-24 ml-auto w-[78%] bg-charcoal p-8 text-ivory sm:w-[60%] md:p-10 lg:absolute lg:bottom-16 lg:left-0 lg:mt-0 lg:ml-0 lg:w-[46%]"
          >
            <p className="display text-[clamp(4.5rem,9vw,8rem)] leading-none text-bronze-light">
              {site.yearsExperience}
              <span className="text-[0.5em] align-top">+</span>
            </p>
            <p className="mt-4 eyebrow text-ivory/80">Years of Experience</p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/60">
              Fifteen years of practical knowledge brought to every home we work on.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="absolute -top-8 right-0 hidden w-40 md:block lg:-right-4 lg:w-48">
            <div className="relative aspect-square overflow-hidden border-8 border-ivory">
              <Image src={img.plans} alt="Architect's hand drafting building plans" fill sizes="200px" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
