import { projects } from "@/lib/projects";
import { ProjectCard } from "../ProjectCard";
import { Reveal } from "../ui/Reveal";
import { SectionIntro } from "../ui/SectionIntro";
import { ButtonLink } from "../ui/ButtonLink";

// One featured example from each category, in an asymmetric editorial layout.
const featured = ["garden-room-extension", "period-cottage-renovation", "contemporary-new-build", "kitchen-living-transformation"]
  .map((slug) => projects.find((p) => p.slug === slug)!)
  .filter(Boolean);

const layout = [
  { col: "lg:col-span-7", aspect: "aspect-[4/3]", offset: "" },
  { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "lg:mt-40" },
  { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "" },
  { col: "lg:col-span-7", aspect: "aspect-[16/11]", offset: "lg:mt-56" },
];

export function ProjectsSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-ivory md:py-36">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionIntro
            eyebrow="Our portfolio"
            tone="light"
            label="Crafted Spaces. Lasting Impressions."
            lines={[
              "Crafted Spaces.",
              <>
                Lasting <em className="text-bronze-light">Impressions.</em>
              </>,
            ]}
            className="lg:col-span-8"
          />
          <Reveal delay={0.15} className="lg:col-span-4 lg:pb-3">
            <p className="text-sm leading-relaxed text-ivory/60">
              The projects below are illustrative sample case studies created for this website concept. They are
              not real Northstone Construction projects.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-24 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.12} className={`${layout[i].col} ${layout[i].offset}`}>
              <ProjectCard
                project={project}
                aspect={layout[i].aspect}
                tone="dark"
                index={i}
                sizes={i % 3 === 0 ? "(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex justify-center md:mt-28">
          <ButtonLink href="/projects" variant="ghost-light">
            View the full portfolio
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
