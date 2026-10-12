import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ADDRESS, COMPANY_LINKS, PHONES, SITE, realLinks } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Zeshin — Technology that moves businesses forward", template: "%s — Zeshin" },
  description:
    `Zeshin is an engineering studio in ${ADDRESS.locality}, ${ADDRESS.region}. We build SaaS products, custom software, business websites and AI automation.`,
  openGraph: { type: "website", siteName: "Zeshin", locale: "en_IN", url: SITE.url },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  icons: { icon: "/brand/logo-mark-orange.svg" },
};

export const viewport: Viewport = { themeColor: "#F8F5F0", width: "device-width", initialScale: 1 };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: "Zeshin",
  url: SITE.url,
  logo: `${SITE.url}/brand/logo-mark-orange.png`,
  email: SITE.email,
  foundingDate: "2026-08-06",
  telephone: PHONES[0].tel,
  contactPoint: PHONES.map((p) => ({ "@type": "ContactPoint", telephone: p.tel, contactType: "customer support", areaServed: "IN", availableLanguage: ["en", "ta"] })),
  parentOrganization: { "@type": "Organization", name: "Blunar.Co" },
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.line1,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.countryCode,
  },
  sameAs: realLinks(COMPANY_LINKS)
    .map((l) => l.href)
    .filter((h) => h !== SITE.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
        <SmoothScroll>
          <Header />
          <main id="main" className="pt-[76px]">{children}</main>
          <Footer />
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
