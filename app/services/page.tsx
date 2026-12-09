import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { img } from "@/lib/images";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Construction Services",
  description:
    "New builds, house extensions, renovations, loft and garage conversions, kitchen and bathroom installations and property maintenance in London.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Construction Services | Northstone Construction", url: "/services", images: [img.gardenExtension] },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        label="Complete construction solutions."
        lines={[
          "Complete construction",
          <>
            <em className="text-bronze-light">solutions.</em>
          </>,
        ]}
        intro="One experienced team for every stage of your home — from the first foundations to the final finishing touches."
        image={img.gardenExtension}
        imageAlt="Modern rear extension opening onto a garden"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Service index */}
      <nav aria-label="Services" className="sticky top-[68px] z-30 hidden border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md lg:block">
        <ul className="container-x flex justify-between gap-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`#${s.slug}`} className="transition-colors hover:text-bronze">
                <span className="mr-2 text-bronze">{s.number}</span>
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-ivory">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <section
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className="scroll-mt-28 border-b border-charcoal/10 py-20 md:py-32 lg:scroll-mt-36"
            >
              <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <Reveal className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <ParallaxImage src={s.image} alt={s.alt} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] md:aspect-[5/4]" />
                </Reveal>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <Reveal>
                    <p className="flex items-center gap-4 font-serif text-2xl text-bronze">
                      {s.number}
                      <span aria-hidden className="h-px w-12 bg-bronze/60" />
                    </p>
                  </Reveal>
                  <div id={`${s.slug}-title`}>
                    <RevealLines lines={[s.title]} as="h2" className="display mt-5 text-[clamp(2.4rem,4.5vw,4rem)]" />
                  </div>
                  <Reveal delay={0.1}>
                    <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-[1.0625rem]">{s.description}</p>
                    <ul className="mt-8 grid gap-3 border-t border-charcoal/10 pt-8 sm:grid-cols-2">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ButtonLink href={`/contact?service=${s.slug}#enquiry`} variant="dark" className="mt-10">
                      Request a quote
                    </ButtonLink>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection image={img.duskFamilyHome} />
    </>
  );
}
