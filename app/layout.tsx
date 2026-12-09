import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { site } from "@/lib/site";
import { img } from "@/lib/images";

const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Northstone Construction | Residential Builders in London",
    template: "%s | Northstone Construction",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "builders London",
    "house extensions London",
    "property renovations",
    "new builds",
    "loft conversions",
    "residential construction",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: "Northstone Construction | Building Better Homes",
    description: site.description,
    images: [{ url: img.heroHouse, width: 2400, height: 1600, alt: "Contemporary residential home at dusk" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Northstone Construction | Building Better Homes",
    description: site.description,
    images: [img.heroHouse],
  },
};

export const viewport: Viewport = {
  themeColor: "#202421",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <LocalBusinessJsonLd />
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
