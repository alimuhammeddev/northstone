import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/lib/services";
import { Reveal } from "../ui/Reveal";
import { SectionIntro } from "../ui/SectionIntro";
import { ButtonLink } from "../ui/ButtonLink";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.1}>
      <Link href={`/services#${service.slug}`} className="group block" aria-label={`${service.title} — learn more`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-stone">
          <Image
            src={service.image}
            alt={service.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-editorial)] group-hover:scale-[1.06]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
          <span className="absolute left-5 top-5 font-serif text-2xl text-ivory">{service.number}</span>
          <span
            aria-hidden
            className="absolute bottom-5 right-5 flex size-12 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-all duration-500 ease-[var(--ease-editorial)] group-hover:rotate-45 group-hover:border-bronze group-hover:bg-bronze"
          >
            <ArrowUpRight className="size-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
          </span>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6 border-t border-charcoal/15 pt-5">
          <div>
            <h3 className="display text-[1.85rem] leading-tight md:text-[2.1rem]">{service.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">{service.short}</p>
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            Learn more
          </span>
        </span>
      </Link>
    </Reveal>
  );
}

export function ServicesSection() {
  return (
    <section className="relative bg-stone/45 py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionIntro eyebrow="What we do" lines={["Complete Construction", "Solutions."]} className="lg:col-span-7" />
          <Reveal delay={0.15} className="lg:col-span-5 lg:pb-3">
            <p className="max-w-md text-base leading-relaxed text-ink-muted md:text-[1.0625rem]">
              One experienced team for every stage of your home — whether you are adding space, reimagining what you
              have or starting from the ground up.
            </p>
            <ButtonLink href="/services" variant="ghost-dark" className="mt-8">
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2 lg:grid-cols-3 lg:pb-24 lg:[&>*:nth-child(3n+2)]:translate-y-24">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
