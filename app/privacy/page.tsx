import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Northstone Construction handles personal information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        {
          heading: "Who we are",
          body: `This demonstration website is operated under the name ${site.name}, a fictional company with a dummy address at ${site.location.streetAddress}, ${site.location.locality}, ${site.location.postalCode}. Data protection enquiries: ${site.email} (dummy email address).`,
        },
        {
          heading: "Information we collect",
          body: "If you submit an enquiry, we may collect your name, email address, phone number, project location and details of your project. In this concept version, the enquiry form is not connected to any delivery service and no information is transmitted or stored.",
        },
        {
          heading: "How we use your information",
          body: "Information you provide will be used only to respond to your enquiry and to prepare quotations, in line with UK GDPR and the Data Protection Act 2018.",
        },
        {
          heading: "Your rights",
          body: "You have the right to access, correct or request deletion of your personal data, and to complain to the Information Commissioner's Office (ICO).",
        },
        {
          heading: "Cookies",
          body: "This website does not currently set marketing or analytics cookies. This section should be updated if analytics or third-party services are added.",
        },
      ]}
    />
  );
}
