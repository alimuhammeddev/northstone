import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { strengths } from "@/components/sections/WhyChooseUs";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Over ${site.yearsExperience} years of residential construction experience. Learn about Northstone Construction, a London-based residential builder.`,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Northstone Construction", url: "/about", images: [img.siteTeam] },
};

const values = [
  { title: "Integrity", text: "Honest advice, transparent communication and realistic expectations from the very first conversation." },
  { title: "Craft", text: "Pride in the details — the straight line, the clean junction, the finish that still looks right years later." },
  { title: "Respect", text: "For your home, your neighbours and your time. Tidy, considerate sites and a team that turns up when it says it will." },
  { title: "Longevity", text: "Building homes to last, using the right methods and materials for each property." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Northstone Construction"
        label="Experience, built into every home."
        lines={[
          "Experience, built",
          <>
            into every <em className="text-bronze-light">home.</em>
          </>,
        ]}
        intro={`A London-based construction company with more than ${site.yearsExperience} years of experience in residential building.`}
        image={img.siteTeam}
        imageAlt="Construction team reviewing a large building site"
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        number={`${site.yearsExperience}+`}
      />

      {/* Introduction */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionIntro eyebrow="Who we are" lines={["Building with Purpose.", "Delivering with Pride."]} />
          </div>
          <Reveal delay={0.1} className="space-y-6 text-base leading-relaxed text-ink-muted md:text-lg lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p>
              Northstone Construction is a residential building company based in {site.location.locality},{" "}
              {site.location.region}. We focus on the homes people live in — designing around real family life,
              real budgets and real properties.
            </p>
            <p>
              Our work spans new builds, extensions, loft and garage conversions, complete renovations and refurbishments,
              kitchen and bathroom installations, roofing and general property maintenance.
            </p>
            <p>
              Whatever the size of the job, our approach is the same: listen carefully, plan thoroughly and build to a
              standard we are proud to put our name to.
            </p>
          </Reveal>
        </div>
      </section>

      {/* History & experience */}
      <section className="bg-stone/45 py-24 md:py-36">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-6">
            <Reveal>
              <ParallaxImage src={img.joinery} alt="Carpenter cutting timber on site" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" />
            </Reveal>
            <Reveal delay={0.2} className="absolute -bottom-10 right-4 hidden w-56 md:block lg:-right-10">
              <div className="relative aspect-[3/4] overflow-hidden border-8 border-ivory">
                <Image src={img.plans} alt="Building plans being drafted" fill sizes="240px" className="object-cover" />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionIntro eyebrow="Our experience" lines={[`${site.yearsExperience}+ years`, "in the trade."]} />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted md:text-[1.0625rem]">
              <p>
                Over more than fifteen years, our team has built up practical knowledge across a wide range of
                residential properties — from period cottages to contemporary family homes.
              </p>
              <p>
                That experience means fewer surprises. We know how buildings behave, where problems tend to hide, and how
                to plan a project so it runs smoothly from start to finish.
              </p>
              <p className="border-l-2 border-bronze pl-5 text-sm italic">
                Company history details such as founding year and milestones are not shown, as Northstone Construction is a fictional
                company created for demonstration purposes.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & values */}
      <section className="bg-charcoal py-24 text-ivory md:py-36">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionIntro tone="light" eyebrow="Mission & values" lines={["Better homes,", "built the right way."]} className="lg:col-span-7" />
            <Reveal delay={0.1} className="lg:col-span-5 lg:pt-16">
              <p className="text-base leading-relaxed text-ivory/70 md:text-lg">
                Our mission is simple: to create homes that work better for the people who live in them, delivered with
                care, skill and honesty.
              </p>
            </Reveal>
          </div>
          <ul className="mt-20 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="bg-charcoal">
                <Reveal delay={i * 0.08} className="flex h-full flex-col p-8 md:p-10">
                  <span className="font-serif text-lg text-bronze">0{i + 1}</span>
                  <h3 className="display mt-12 text-3xl">{v.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/60">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-x">
          <SectionIntro eyebrow="Why choose us" lines={["Six reasons homeowners", "choose Northstone."]} />
          <ul className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={(i % 3) * 0.08} className="border-t border-charcoal/15 pt-8">
                  <Icon aria-hidden strokeWidth={1.25} className="size-8 text-bronze" />
                  <h3 className="display mt-6 text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Accreditations */}
      <section className="border-y border-charcoal/10 bg-white py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro eyebrow="Accreditations & trust" lines={["Standards you", "can trust."]} />
          </div>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="flex flex-col gap-8 border border-charcoal/15 p-8 sm:flex-row sm:items-center md:p-10">
              <span className="flex size-24 shrink-0 items-center justify-center border border-bronze font-serif text-4xl text-bronze">N</span>
              <div>
                <h3 className="display text-3xl">Accreditations</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Demonstration placeholder. Northstone Construction is a fictional company, so no trade
                  memberships or certifications are claimed. Genuine accreditations would be shown here.
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze"
                >
                  Ask us about our standards
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessSection />
      <CTASection image={img.brickDetached} />
    </>
  );
}
