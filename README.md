# Northstone Construction — demonstration website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start   # production build
```

Optionally set `NEXT_PUBLIC_SITE_URL` (used for canonical URLs, sitemap, robots and structured data).

## Structure

- `app/` — routes: `/`, `/about`, `/services`, `/projects`, `/projects/[slug]`, `/contact`, `/privacy`, `/terms`, plus `sitemap.ts`, `robots.ts`, `not-found.tsx`, `error.tsx`, `template.tsx` (page transitions)
- `components/sections/` — homepage sections (Hero, About, Services, Projects, WhyChooseUs, Process, Testimonials, CTA)
- `components/ui/` — design-system primitives (Reveal, ParallaxImage, ButtonLink, SectionIntro, DemoBadge, Placeholder)
- `lib/site.ts` — **all business details in one place**
- `lib/services.ts`, `lib/projects.ts`, `lib/images.ts` — content

## Content status

**Northstone Construction is a fictional company.** All business details are dummy data, kept in `lib/site.ts`:

- Email: hello@northstone-demo.co.uk
- Phone: +44 20 7946 0123 (Ofcom range reserved for drama/fiction)
- Address: 7 Northstone Mews, London, EC9 4NS (fictional street; EC9 is not a real postcode district)
- Business hours: Monday – Friday, 8:00 AM – 5:00 PM
- Experience: 15+ years

**Clearly labelled demonstration content:**
- No accreditations or memberships are claimed; accreditation panels show a labelled placeholder
- Projects are **sample case studies** with stock photography → `lib/projects.ts`
- Testimonials are **placeholders**, not real reviews → `components/sections/Testimonials.tsx`
- Privacy Policy and Terms are template text → `app/privacy`, `app/terms`
- All photography is Unsplash stock → `lib/images.ts`

**Contact form:** validates on the client only. It is not connected to any email or CRM service and says so in its success state.

**Map:** not embedded, since the company and its location are fictional.
