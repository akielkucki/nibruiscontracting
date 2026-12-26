import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { AttributionTracker } from "@/components/AttributionTracker";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { services } from "@/lib/services";
import { site, towns } from "@/lib/site";
import "./globals.css";

// One typeface for the whole site: a sturdy grotesque that suits the NIBRUIS wordmark.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Drywall, Painting, Flooring, Electrical & HVAC in Bucks County, PA | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    title: `Drywall, Painting, Flooring, Electrical & HVAC in Bucks County | ${site.name}`,
    description: site.description,
  },
  // The preview picture itself is app/opengraph-image.jpg.
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#101010",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  telephone: site.phone.e164,
  email: site.email,
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    addressRegion: site.region,
    addressCountry: "US",
  },
  areaServed: [{ "@type": "AdministrativeArea", name: "Bucks County, PA" }, ...towns.map((t) => ({ "@type": "City", name: `${t}, PA` }))],
  openingHoursSpecification: site.openingHoursSpec.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Drywall, painting, flooring, electrical and HVAC",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={archivo.variable}
    >
      <body className="tone-light flex min-h-dvh flex-col bg-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-signal px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <AttributionTracker />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileCtaBar />
        </MotionProvider>
      </body>
    </html>
  );
}
