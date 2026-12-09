import Link from "next/link";
import { Award, CalendarCheck, Hammer, Handshake, ShieldCheck, BadgeCheck, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "../ui/Reveal";
import { SectionIntro } from "../ui/SectionIntro";

export const strengths = [
  {
    icon: Award,
    title: `Over ${site.yearsExperience} Years of Experience`,
    text: "More than fifteen years of practical, on-site knowledge across every type of residential project.",
  },
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    text: "Careful workmanship and attention to the details that make a finish feel right.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Insured Services",
    text: "Work carried out with appropriate insurance cover in place for your peace of mind.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent Quotations",
    text: "Clear, itemised quotes with no hidden extras, so you know exactly what to expect before work begins.",
  },
  {
    icon: Handshake,
    title: "Customer-Focused Approach",
    text: "Clear communication and honest advice, with your goals at the centre of every decision.",
  },
  {
    icon: CalendarCheck,
    title: "Reliable Project Delivery",
    text: "Well-planned programmes, tidy sites and a team that does what it says it will.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-ivory py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionIntro
              eyebrow="Why Northstone"
              label="Experience You Can Build On."
              lines={[
                "Experience You",
                <>
                  Can <em className="text-bronze">Build On.</em>
                </>,
              ]}
            >
              Choosing a builder is about trust. Here is what you can expect when you work with us.
            </SectionIntro>

            <Reveal delay={0.2} className="mt-12">
              <div className="relative border border-charcoal/15 bg-white p-8">
                <p className="eyebrow text-ink-muted">Accreditations</p>
                <div className="mt-6 flex items-center gap-6">
                  <span className="flex size-20 shrink-0 items-center justify-center border border-bronze font-serif text-3xl text-bronze">
                    N
                  </span>
                  <div>
                    <p className="display text-2xl leading-tight">Demonstration placeholder</p>
                    <p className="mt-1 text-sm text-ink-muted">Fictional company — no memberships claimed</p>
                  </div>
                </div>
                <Link
                  href="/about"
                  className="group mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze"
                >
                  More about our standards
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="grid border-l border-t border-charcoal/12 sm:grid-cols-2 lg:col-span-7">
          {strengths.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="border-b border-r border-charcoal/12">
              <Reveal delay={(i % 2) * 0.1} className="group flex h-full flex-col p-8 transition-colors duration-700 hover:bg-charcoal hover:text-ivory md:p-10">
                <div className="flex items-start justify-between">
                  <Icon aria-hidden strokeWidth={1.25} className="size-9 text-bronze" />
                  <span className="font-serif text-lg text-charcoal/30 transition-colors group-hover:text-ivory/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="display mt-14 text-[1.75rem] leading-tight md:mt-20">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted transition-colors group-hover:text-ivory/65">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
