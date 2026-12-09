import { site } from "@/lib/site";

/**
 * LocalBusiness structured data for the fictional demonstration company.
 * All details are dummy data from lib/site.ts; no memberships are claimed.
 */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email,
    openingHours: site.hours.schema,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.location.streetAddress,
      addressLocality: site.location.locality,
      postalCode: site.location.postalCode,
      addressCountry: site.location.country,
    },
    areaServed: { "@type": "City", name: site.location.locality },
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be injected as a raw string; content is static and escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
