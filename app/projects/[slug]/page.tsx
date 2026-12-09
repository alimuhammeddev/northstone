import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — ${project.category}`,
    description: `${project.summary} (Sample case study.)`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${project.slug}`, images: [project.hero] },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const facts = [
    { k: "Category", v: project.category },
    { k: "Location", v: project.location },
    { k: "Duration", v: project.duration },
    { k: "Status", v: "Sample case study" },
  ];

  return (
    <>
      <PageHero
        eyebrow={project.category}
        label={project.title}
        lines={[project.title]}
        intro={project.summary}
        image={project.hero}
        imageAlt={project.heroAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]}
        number={String(i + 1).padStart(2, "0")}
      >
        <DemoBadge label="Sample case study" className="mt-6" />
      </PageHero>

      <div role="note" className="border-b border-bronze/30 bg-bronze/10">
        <p className="container-x py-4 text-center text-xs leading-relaxed text-charcoal/80">
          <strong className="font-semibold">Demonstration content:</strong> this case study and its photography are
          illustrative and do not depict a real Northstone Construction project.
        </p>
      </div>

      {/* Overview + facts */}
      <section className="bg-ivory py-20 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <dl className="grid grid-cols-2 gap-px bg-charcoal/10 lg:grid-cols-1">
              {facts.map((f) => (
                <div key={f.k} className="bg-ivory py-5 pr-4">
                  <dt className="eyebrow text-ink-muted">{f.k}</dt>
                  <dd className="mt-2 font-serif text-2xl">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <h2 className="eyebrow flex items-center gap-4 text-bronze">
                <span aria-hidden className="h-px w-10 bg-bronze" />
                Project overview
              </h2>
              <p className="display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.2]">{project.overview}</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-14">
              <h2 className="eyebrow text-ink-muted">Project scope</h2>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {project.scope.map((s) => (
                  <li key={s} className="flex items-start gap-3 border-b border-charcoal/10 pb-4 text-sm">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-bronze" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery-heading" className="bg-ivory pb-20 md:pb-32">
        <h2 id="gallery-heading" className="sr-only">
          Image gallery
        </h2>
        <div className="container-x grid gap-4 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-8">
            <ParallaxImage src={project.gallery[0].src} alt={project.gallery[0].alt} sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[4/3]" />
          </Reveal>
          <div className="grid gap-4 md:col-span-4 md:gap-6">
            {project.gallery.slice(1).map((g, gi) => (
              <Reveal key={g.src} delay={0.1 * (gi + 1)} className="group relative aspect-[4/3] overflow-hidden md:aspect-auto">
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-editorial)] group-hover:scale-105"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & solutions */}
      <section className="bg-charcoal py-20 text-ivory md:py-32">
        <div className="container-x">
          <Reveal>
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
              Challenges <em className="text-bronze-light">&amp;</em> solutions
            </h2>
          </Reveal>
          <ol className="mt-14 divide-y divide-ivory/10 border-y border-ivory/10">
            {project.challenges.map((c, ci) => (
              <li key={c.challenge}>
                <Reveal delay={ci * 0.08} className="grid gap-6 py-10 md:grid-cols-12 md:gap-10">
                  <span className="font-serif text-2xl text-bronze md:col-span-1">0{ci + 1}</span>
                  <div className="md:col-span-5">
                    <p className="eyebrow text-ivory/50">Challenge</p>
                    <p className="mt-3 text-lg leading-relaxed">{c.challenge}</p>
                  </div>
                  <div className="md:col-span-6">
                    <p className="eyebrow text-bronze-light">Solution</p>
                    <p className="mt-3 text-lg leading-relaxed text-ivory/75">{c.solution}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcome */}
      <section className="bg-stone/50 py-20 md:py-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 className="eyebrow flex items-center gap-4 text-bronze">
              <span aria-hidden className="h-px w-10 bg-bronze" />
              The outcome
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8 lg:col-start-5">
            <p className="display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12]">{project.outcome}</p>
          </Reveal>
        </div>
      </section>

      {/* Prev / next */}
      <nav aria-label="More projects" className="grid border-t border-charcoal/10 bg-ivory md:grid-cols-2">
        {[
          { p: prev, label: "Previous project", Icon: ArrowLeft, align: "" },
          { p: next, label: "Next project", Icon: ArrowRight, align: "md:text-right md:items-end" },
        ].map(({ p, label, Icon, align }) => (
          <Link
            key={label}
            href={`/projects/${p.slug}`}
            className={`group flex flex-col gap-3 border-charcoal/10 p-10 transition-colors hover:bg-charcoal hover:text-ivory md:p-14 md:even:border-l ${align}`}
          >
            <span className="eyebrow flex items-center gap-3 text-bronze">
              <Icon aria-hidden className="size-4" /> {label}
            </span>
            <span className="display text-4xl">{p.title}</span>
            <span className="text-sm opacity-60">{p.category}</span>
          </Link>
        ))}
      </nav>

      <CTASection />
    </>
  );
}
