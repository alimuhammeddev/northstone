import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use for the Northstone Construction website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={[
        {
          heading: "Use of this website",
          body: "The content on this website is provided for general information about Northstone Construction's services. It does not form part of any contract.",
        },
        {
          heading: "Quotations",
          body: "Any quotation is subject to a site visit and written confirmation. Prices and timescales are not guaranteed until agreed in writing.",
        },
        {
          heading: "Imagery and case studies",
          body: "Some photography and case studies on this concept website are illustrative stock content and do not depict real projects. Northstone Construction is a fictional company created for demonstration purposes.",
        },
        {
          heading: "Liability",
          body: "While we aim to keep information accurate and up to date, we make no warranties about its completeness. Full terms would be supplied by the company before launch.",
        },
        {
          heading: "Governing law",
          body: "These terms are governed by the laws of England and Wales.",
        },
      ]}
    />
  );
}
