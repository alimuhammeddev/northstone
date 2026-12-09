import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-charcoal text-ivory">
      <div className="container-x py-40">
        <p className="eyebrow text-bronze-light">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)]">
          This page is <em className="text-bronze-light">still on the drawing board.</em>
        </h1>
        <p className="mt-6 max-w-md text-ivory/70">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/projects" variant="ghost-light">
            View projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
