import { PageHero } from "./PageHero";

type Props = {
  title: string;
  sections: { heading: string; body: string }[];
};

/** Template legal page. Content is a starting point only and must be reviewed by the company. */
export function LegalPage({ title, sections }: Props) {
  return (
    <>
      <PageHero eyebrow="Legal" label={title} lines={[title]} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <p className="border-l-2 border-bronze bg-white p-5 text-sm leading-relaxed text-ink-muted">
              <strong className="font-semibold text-charcoal">Template text.</strong> This page is a placeholder for the
              website concept and has not been reviewed by a legal adviser.
            </p>
          </aside>
          <div className="max-w-3xl space-y-12 lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className="display text-3xl">
                  <span className="mr-3 text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                <p className="mt-4 leading-relaxed text-ink-muted">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
