import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm, ContactFormWithParams } from "@/components/ContactForm";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quote",
  description: `Request a free quote from Northstone Construction. Call ${site.phone.display} to discuss your extension, renovation or new build in London.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Northstone Construction", url: "/contact", images: [img.brickDetached] },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        label="Let's talk about your project."
        lines={[
          "Let's talk about",
          <>
            your <em className="text-bronze-light">project.</em>
          </>,
        ]}
        intro="Tell us a little about what you have in mind and we'll arrange a time to discuss it — no obligation."
        image={img.brickDetached}
        imageAlt="Detached brick family home with a double garage"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-4" aria-label="Contact details">
            <Reveal>
              <h2 className="display text-4xl md:text-5xl">Get in touch</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                The quickest way to reach the team is by phone.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <a href={site.phone.href} className="group mt-10 block bg-charcoal p-8 text-ivory transition-colors hover:bg-bronze">
                <Phone aria-hidden className="size-5 text-bronze-light group-hover:text-ivory" />
                <p className="eyebrow mt-6 text-ivory/60">Call us</p>
                <p className="display mt-2 text-4xl">{site.phone.display}</p>
              </a>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10 text-sm">
                <div className="flex gap-4 py-6">
                  <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                  <div>
                    <dt className="eyebrow text-ink-muted">Email</dt>
                    <dd className="mt-2">
                      {site.email ? <a href={`mailto:${site.email}`} className="transition-colors hover:text-bronze">{site.email}</a> : <Placeholder>{site.emailPlaceholder}</Placeholder>}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4 py-6">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                  <div>
                    <dt className="eyebrow text-ink-muted">Address</dt>
                    <dd className="mt-2 leading-relaxed">
                      {site.location.streetAddress}, {site.location.locality}, {site.location.postalCode}
                      <br />
                      {site.location.locality}, {site.location.region}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4 py-6">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                  <div>
                    <dt className="eyebrow text-ink-muted">Areas we serve</dt>
                    <dd className="mt-2 leading-relaxed">
                      Residential projects across {site.serviceArea}.
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4 py-6">
                  <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                  <div>
                    <dt className="eyebrow text-ink-muted">Business hours</dt>
                    <dd className="mt-2">
                      {site.hours.display}
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          </aside>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-7 lg:col-start-6">
            <SectionIntro eyebrow="Request a free quote" lines={["Start your enquiry."]} className="mb-12" />
            <Reveal delay={0.1}>
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithParams />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>

      {/* No embedded map: Northstone Construction is fictional, so no real location is pinned. */}
      <section className="bg-charcoal py-20 text-ivory md:py-24">
        <div className="container-x grid items-center gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-bronze-light">Service area</p>
            <p className="display mt-4 text-[clamp(2rem,4vw,3.5rem)]">
              Proudly based in {site.location.locality}, working across the capital and the surrounding area.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="text-sm leading-relaxed text-ivory/60 md:col-span-4 md:col-start-9">
            Not sure whether we cover your area? Give us a call on{" "}
            <a href={site.phone.href} className="text-ivory underline decoration-bronze underline-offset-4">
              {site.phone.display}
            </a>{" "}
            and we&apos;ll let you know.
          </Reveal>
        </div>
      </section>
    </>
  );
}
