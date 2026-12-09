import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ParallaxImage } from "./ui/ParallaxImage";
import { Reveal, RevealLines } from "./ui/Reveal";

type Props = {
  eyebrow: string;
  lines: React.ReactNode[];
  label: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  crumbs: { label: string; href?: string }[];
  number?: string;
  children?: React.ReactNode;
};

/** Hero used across inner pages: full-bleed image (optional), breadcrumb and editorial title. */
export function PageHero({ eyebrow, lines, label, intro, image, imageAlt = "", crumbs, number, children }: Props) {
  return (
    <section className={`relative isolate overflow-hidden bg-charcoal text-ivory ${image ? "min-h-[78svh]" : ""} flex items-end`}>
      {image && (
        <>
          <div className="absolute inset-0 -z-10">
            <ParallaxImage src={image} alt={imageAlt} sizes="100vw" priority strength={8} className="h-full w-full" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/40" />
        </>
      )}
      <div className="container-x relative w-full pb-16 pt-40 md:pb-24 md:pt-48">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-ivory/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight aria-hidden className="size-3" />}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-ivory">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ivory">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow flex items-center gap-4 text-bronze-light">
                <span aria-hidden className="h-px w-10 bg-bronze" />
                {eyebrow}
              </p>
            </Reveal>
            <RevealLines as="h1" immediate delay={0.15} lines={lines} label={label} className="display mt-6 text-[clamp(2.9rem,7.5vw,7.25rem)]" />
          </div>
          {(intro || children) && (
            <Reveal delay={0.4} className="lg:col-span-4 lg:pb-3">
              {intro && <p className="max-w-md text-base leading-relaxed text-ivory/75 md:text-lg">{intro}</p>}
              {children}
            </Reveal>
          )}
        </div>
      </div>
      {number && (
        <span aria-hidden className="display pointer-events-none absolute -right-4 top-24 hidden text-[16rem] leading-none text-ivory/[0.06] lg:block">
          {number}
        </span>
      )}
    </section>
  );
}
