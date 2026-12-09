import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { CTASection } from "@/components/sections/CTASection";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore residential extensions, home renovations, new builds and interior transformations. Sample portfolio for the Northstone Construction demonstration website.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects | Northstone Construction", url: "/projects", images: [img.modernNewBuild] },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our portfolio"
        label="Crafted spaces, lasting impressions."
        lines={[
          "Crafted spaces,",
          <>
            lasting <em className="text-bronze-light">impressions.</em>
          </>,
        ]}
        image={img.modernNewBuild}
        imageAlt="Contemporary new-build home with timber cladding"
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      >
        <DemoBadge label="Sample portfolio" />
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70">
          These case studies and photographs are illustrative examples for this website concept. They are not real Northstone
          Construction projects.
        </p>
      </PageHero>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <ProjectsGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
