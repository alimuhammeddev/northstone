import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { ButtonLink } from "../ui/ButtonLink";
import { ParallaxImage } from "../ui/ParallaxImage";
import { Reveal, RevealLines } from "../ui/Reveal";

type Props = {
  title?: React.ReactNode[];
  label?: string;
  text?: string;
  image?: string;
};

export function CTASection({
  title = [
    "Let's Build Something",
    <em key="e" className="text-bronze-light">
      Exceptional.
    </em>,
  ],
  label = "Let's Build Something Exceptional.",
  text = "Whether you're planning an extension, renovation or a completely new home, let's discuss how we can bring your vision to life.",
  image = img.brickHouse,
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-ivory">
      <div className="absolute inset-0 -z-10">
        <ParallaxImage src={image} alt="" sizes="100vw" strength={12} className="h-full w-full" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-charcoal/70" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/80 to-transparent" />

      <div className="container-x py-28 md:py-44">
        <div className="max-w-4xl">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-bronze-light">
              <span aria-hidden className="h-px w-10 bg-bronze" />
              Start your project
            </p>
          </Reveal>
          <RevealLines lines={title} label={label} className="display mt-7 text-[clamp(2.75rem,7vw,6.75rem)]" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">{text}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact#enquiry" variant="solid">
                Request a Free Quote
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost-light">
                Contact Our Team
              </ButtonLink>
            </div>
            <p className="mt-10 text-sm text-ivory/60">
              Prefer to talk? Call us on{" "}
              <a href={site.phone.href} className="text-ivory underline decoration-bronze underline-offset-4 hover:text-bronze-light">
                {site.phone.display}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
