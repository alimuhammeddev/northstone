"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-[var(--ease-editorial)] ${
        solid ? "bg-charcoal/95 py-3 shadow-[0_1px_0_rgba(246,245,240,0.08)] backdrop-blur-md" : "bg-transparent py-5 md:py-7"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2 focus:text-charcoal"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-x flex items-center justify-between gap-6 text-ivory">
        <Link href="/" aria-label={`${site.name} — home`} onClick={() => setOpen(false)} className="relative z-[51]">
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group relative py-2 text-[0.8125rem] font-medium tracking-[0.08em] text-ivory/80 transition-colors hover:text-ivory aria-[current=page]:text-ivory"
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 h-px bg-bronze transition-all duration-500 ease-[var(--ease-editorial)] ${
                    isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={site.phone.href} className="flex items-center gap-2 text-[0.8125rem] font-medium text-ivory/80 transition-colors hover:text-ivory">
            <Phone aria-hidden className="size-3.5 text-bronze" />
            {site.phone.display}
          </a>
          <Link
            href="/contact#enquiry"
            className="group inline-flex items-center gap-2 border border-bronze bg-bronze px-5 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-charcoal"
          >
            Request a Quote
            <ArrowUpRight aria-hidden className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-[51] -mr-2 flex size-11 items-center justify-center lg:hidden"
        >
          <span className="relative block h-3 w-7">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-ivory transition-transform duration-500 ease-[var(--ease-editorial)] ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 right-0 h-px bg-ivory transition-all duration-500 ease-[var(--ease-editorial)] ${
                open ? "w-full -translate-y-1.5 -rotate-45" : "w-4"
              }`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex flex-col bg-charcoal text-ivory lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="container-x flex flex-1 flex-col justify-between pb-10 pt-32">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
                className="space-y-1"
              >
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      variants={{ hidden: { y: "100%" }, show: { y: "0%", transition: { duration: 0.8, ease } } }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="group flex items-baseline gap-5 py-2"
                      >
                        <span className="text-xs tabular-nums text-bronze">0{i + 1}</span>
                        <span className="display text-5xl transition-colors group-hover:text-bronze-light group-aria-[current=page]:text-bronze-light sm:text-6xl">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7, ease }}
                className="space-y-6"
              >
                <div className="hairline" />
                <div className="flex flex-col gap-2 text-sm text-ivory/70">
                  <a href={site.phone.href} className="flex items-center gap-2 text-lg text-ivory">
                    <Phone aria-hidden className="size-4 text-bronze" /> {site.phone.display}
                  </a>
                  <span>
                    Based in {site.location.locality}, {site.location.region}
                  </span>
                </div>
                <Link
                  href="/contact#enquiry"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between bg-bronze px-6 py-5 text-sm font-semibold uppercase tracking-[0.14em]"
                >
                  Request a Quote <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
