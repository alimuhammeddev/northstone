"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, CircleCheck, Phone } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState } from "react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  description: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const order: (keyof Fields)[] = ["name", "email", "phone", "service", "location", "description"];

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 13 || !/^[\d\s()+-]+$/.test(v.phone.trim()))
    e.phone = "Please enter a valid UK phone number.";
  if (!v.service) e.service = "Please choose the service you need.";
  if (v.location.trim().length < 2) e.location = "Please tell us where the project is (town or postcode).";
  if (v.description.trim().length < 20) e.description = "Please describe your project in a little more detail (at least 20 characters).";
  return e;
}

/** Reads ?service= from the URL to preselect a service. Wrap in <Suspense>. */
export function ContactFormWithParams() {
  const params = useSearchParams();
  const s = params.get("service") ?? "";
  return <ContactForm defaultService={services.some((x) => x.slug === s) ? s : ""} />;
}

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    location: "",
    description: "",
  });
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  const errors = validate(values);
  const show = (k: keyof Fields) => (touched[k] || submitted) && errors[k];
  const id = (k: string) => `${uid}-${k}`;

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k: keyof Fields) => () => setTouched((t) => ({ ...t, [k]: true }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const first = order.find((k) => errors[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    // No backend is connected: we do NOT send the enquiry anywhere.
    setDone(true);
  }

  function reset() {
    setValues({ name: "", email: "", phone: "", service: "", location: "", description: "" });
    setTouched({});
    setSubmitted(false);
    setDone(false);
  }

  const fieldBase =
    "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-charcoal outline-none transition-colors placeholder:text-charcoal/35 focus:border-bronze focus:ring-0";
  const border = (k: keyof Fields) => (show(k) ? "border-red-700" : "border-charcoal/25");
  const errorCount = Object.keys(errors).length;

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="border border-charcoal/15 bg-white p-8 md:p-12"
          >
            <CircleCheck aria-hidden strokeWidth={1.25} className="size-14 text-bronze" />
            <h3 className="display mt-6 text-4xl">Thank you, {values.name.trim().split(" ")[0]}.</h3>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Your enquiry details are complete and valid.
            </p>
            <div className="mt-6 border-l-2 border-bronze bg-ivory p-5 text-sm leading-relaxed">
              <strong className="font-semibold">Demonstration form:</strong> this redesign concept is not yet connected
              to an email or CRM service, so your enquiry has <strong>not</strong> been sent to Northstone Construction.
              Please call the team directly to discuss your project.
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.phone.href}
                className="inline-flex items-center justify-center gap-3 bg-charcoal px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze"
              >
                <Phone aria-hidden className="size-4" /> Call {site.phone.display}
              </a>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center gap-3 border border-charcoal/30 px-7 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-charcoal hover:text-ivory"
              >
                Start a new enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid gap-x-8 gap-y-9 sm:grid-cols-2"
            aria-describedby={`${id("note")}`}
          >
            {submitted && errorCount > 0 && (
              <div role="alert" className="flex items-start gap-3 border border-red-700/30 bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">
                <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
                Please correct {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
              </div>
            )}

            <Field label="Full name" htmlFor={id("name")} error={show("name")} errorId={id("name-err")}>
              <input
                id={id("name")}
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={set("name")}
                onBlur={blur("name")}
                aria-invalid={!!show("name")}
                aria-describedby={show("name") ? id("name-err") : undefined}
                className={`${fieldBase} ${border("name")}`}
                placeholder="Jane Smith"
                required
              />
            </Field>

            <Field label="Email address" htmlFor={id("email")} error={show("email")} errorId={id("email-err")}>
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={values.email}
                onChange={set("email")}
                onBlur={blur("email")}
                aria-invalid={!!show("email")}
                aria-describedby={show("email") ? id("email-err") : undefined}
                className={`${fieldBase} ${border("email")}`}
                placeholder="you@example.com"
                required
              />
            </Field>

            <Field label="Phone number" htmlFor={id("phone")} error={show("phone")} errorId={id("phone-err")}>
              <input
                id={id("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={values.phone}
                onChange={set("phone")}
                onBlur={blur("phone")}
                aria-invalid={!!show("phone")}
                aria-describedby={show("phone") ? id("phone-err") : undefined}
                className={`${fieldBase} ${border("phone")}`}
                placeholder="07700 900000"
                required
              />
            </Field>

            <Field label="Service required" htmlFor={id("service")} error={show("service")} errorId={id("service-err")}>
              <select
                id={id("service")}
                name="service"
                value={values.service}
                onChange={set("service")}
                onBlur={blur("service")}
                aria-invalid={!!show("service")}
                aria-describedby={show("service") ? id("service-err") : undefined}
                className={`${fieldBase} ${border("service")} cursor-pointer appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23a68a64' stroke-width='1.5'><path d='M1 1l5 5 5-5'/></svg>")] bg-[right_0.25rem_center] bg-no-repeat ${values.service ? "" : "text-charcoal/40"}`}
                required
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug} className="text-charcoal">
                    {s.title}
                  </option>
                ))}
                <option value="other" className="text-charcoal">
                  Something else
                </option>
              </select>
            </Field>

            <Field label="Project location" htmlFor={id("location")} error={show("location")} errorId={id("location-err")} wide>
              <input
                id={id("location")}
                name="location"
                autoComplete="address-level2"
                value={values.location}
                onChange={set("location")}
                onBlur={blur("location")}
                aria-invalid={!!show("location")}
                aria-describedby={show("location") ? id("location-err") : undefined}
                className={`${fieldBase} ${border("location")}`}
                placeholder="Town or postcode"
                required
              />
            </Field>

            <Field label="Project description" htmlFor={id("description")} error={show("description")} errorId={id("description-err")} wide>
              <textarea
                id={id("description")}
                name="description"
                rows={5}
                value={values.description}
                onChange={set("description")}
                onBlur={blur("description")}
                aria-invalid={!!show("description")}
                aria-describedby={show("description") ? id("description-err") : undefined}
                className={`${fieldBase} ${border("description")} resize-y`}
                placeholder="Tell us about your project, timescales and any plans or drawings you already have."
                required
              />
            </Field>

            <div className="flex flex-col gap-6 sm:col-span-2 md:flex-row md:items-center md:justify-between">
              <p id={id("note")} className="max-w-sm text-xs leading-relaxed text-ink-muted">
                All fields are required. This concept form validates your details but is not yet connected to a delivery
                service, so nothing is sent.
              </p>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-3 bg-bronze px-9 py-5 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-500 hover:bg-charcoal"
              >
                Send enquiry
                <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  errorId,
  wide,
  children,
}: {
  label: string;
  htmlFor: string;
  error: string | false | undefined;
  errorId: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={htmlFor} className="eyebrow block text-ink-muted">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 flex items-center gap-1.5 overflow-hidden text-xs text-red-700"
          >
            <CircleAlert aria-hidden className="size-3.5" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
