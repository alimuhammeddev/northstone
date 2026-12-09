"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[80svh] items-center bg-charcoal text-ivory">
      <div className="container-x py-40">
        <p className="eyebrow text-bronze-light">Something went wrong</p>
        <h1 className="display mt-6 text-[clamp(2.75rem,7vw,6rem)]">We hit an unexpected snag.</h1>
        <p className="mt-6 max-w-md text-ivory/70">Please try again, or return to the homepage.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="bg-bronze px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-ivory hover:text-charcoal"
          >
            Try again
          </button>
          <Link
            href="/"
            className="border border-ivory/40 px-7 py-4 text-center text-[0.8125rem] font-semibold uppercase tracking-[0.14em] hover:bg-ivory hover:text-charcoal"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
