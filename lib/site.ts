/**
 * Central business details.
 *
 * Northstone Construction is a FICTIONAL company used for demonstration.
 * All contact details below are dummy data (the phone number is from the
 * Ofcom range reserved for drama/fiction). No accreditations or memberships
 * are claimed.
 */

export const site = {
  name: "Northstone Construction",
  shortName: "Northstone",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.northstone-demo.co.uk",
  description:
    "Northstone Construction is a London-based residential builder delivering new builds, extensions, renovations, conversions and property improvements with over 15 years of experience.",
  yearsExperience: 15,
  phone: {
    display: "+44 20 7946 0123",
    href: "tel:+442079460123",
    e164: "+442079460123",
  },
  email: "hello@northstone-demo.co.uk" as string | null,
  emailPlaceholder: "[Email address to be confirmed]",
  location: {
    locality: "London",
    region: "United Kingdom",
    postcodeArea: "EC9",
    postalCode: "EC9 4NS",
    country: "GB",
    /** Fictional address: the street is invented and EC9 is not a real London postcode district. */
    streetAddress: "7 Northstone Mews" as string | null,
  },
  hours: {
    display: "Monday – Friday, 8:00 AM – 5:00 PM",
    schema: "Mo-Fr 08:00-17:00",
  },
  serviceArea: "London and the surrounding area",
  serviceAreaNote: "[Service area — demonstration content]",
  /** Demo site: no social profiles. */
  social: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
