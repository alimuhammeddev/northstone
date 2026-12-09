import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { Wordmark } from "./Wordmark";
import { Placeholder } from "./ui/Placeholder";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="container-x pt-20 md:pt-28">
        <div className="grid gap-14 border-b border-ivory/10 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Wordmark />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-ivory/60">
              A London-based residential construction company delivering new builds, extensions, renovations and
              property improvements with over {site.yearsExperience} years of experience.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 border border-ivory/15 px-4 py-3 text-xs uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:border-bronze hover:text-ivory"
            >
              <span className="font-serif text-lg normal-case tracking-normal text-bronze">{site.yearsExperience}+</span>
              Years of residential experience
              <ArrowUpRight aria-hidden className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="eyebrow text-bronze">Explore</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-ivory/70 transition-colors hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-bronze">Services</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} className="text-ivory/70 transition-colors hover:text-ivory">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-bronze">Contact</h2>
              <ul className="mt-6 space-y-4 text-sm text-ivory/70">
                <li>
                  <a href={site.phone.href} className="flex items-start gap-3 transition-colors hover:text-ivory">
                    <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                    {site.phone.display}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                  {site.email ? (
                    <a href={`mailto:${site.email}`} className="hover:text-ivory">
                      {site.email}
                    </a>
                  ) : (
                    <Placeholder>{site.emailPlaceholder}</Placeholder>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                  <span>
                    {site.location.locality}, {site.location.region}
                    <br />
                    <span className="text-ivory/45">{site.location.streetAddress}, {site.location.postalCode}</span>
                  </span>
                </li>
              </ul>
              <h2 className="eyebrow mt-10 text-bronze">Follow</h2>
              <p className="mt-4 text-sm">
                {site.social.length ? (
                  site.social.map((s) => (
                    <a key={s.href} href={s.href} className="mr-4 text-ivory/70 hover:text-ivory">
                      {s.label}
                    </a>
                  ))
                ) : (
                  <Placeholder>[Social media links — demo placeholder]</Placeholder>
                )}
              </p>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="display pointer-events-none select-none whitespace-nowrap py-6 text-center text-[clamp(2.25rem,9.5vw,10.5rem)] leading-none text-ivory/[0.045]"
        >
          Northstone Construction
        </p>

        <div className="flex flex-col gap-4 border-t border-ivory/10 py-8 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="max-w-md md:text-center">
            Demonstration website. Northstone Construction is a fictional company; imagery is illustrative stock photography.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
