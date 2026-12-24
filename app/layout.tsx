import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";
import BagNotice from "@/components/BagNotice";
import Navbar from "@/components/layout/Navbar";
import ChristmasBanner from "@/components/layout/ChristmasBanner";
import { christmasPhase } from "@/lib/christmas";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/layout/CookieConsent";
import { CartProvider } from "@/lib/cart-context";
import { CurrencyProvider } from "@/lib/currency-context";
import { MARKET_COUNTRIES } from "@/lib/collections";
import { ldJson } from '@/lib/jsonld';

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-lexend",
});

const SITE = "https://eriusports.com";
const DESCRIPTION =
  "Retro football shirts, county GAA jerseys, GAA training vests and AFL jerseys. From €27.95. €5 delivery worldwide, free over €49.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Retro Football Shirts & GAA Jerseys | Ériu Sports",
    template: "%s | Ériu Sports",
  },
  description: DESCRIPTION,
  applicationName: "Ériu Sports",
  // Canonicals are set per page; there are no language/region variants of the site.
  openGraph: {
    type: "website",
    locale: "en_IE",
    alternateLocale: ["en_GB"],
    url: SITE,
    siteName: "Ériu Sports",
    title: "Retro Football Shirts & GAA Jerseys | Ériu Sports",
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ériu Sports: retro football shirts and GAA jerseys" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Retro Football Shirts & GAA Jerseys | Ériu Sports",
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    // app/favicon.ico is linked automatically; the SVG is for browsers that prefer it.
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
};

const storeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": `${SITE}/#store`,
    name: "Ériu Sports",
    url: SITE,
    logo: `${SITE}/icon-512.png`,
    image: `${SITE}/og-image.jpg`,
    description: DESCRIPTION,
    // Irish-run, delivering worldwide.
    areaServed: "Worldwide",
    email: "noel@eriusports.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Elevation Business Park",
      addressLocality: "Ennis",
      addressRegion: "Co. Clare",
      addressCountry: "IE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "noel@eriusports.com",
      availableLanguage: "English",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "15:00",
    },
    sameAs: ["https://www.instagram.com/eriusports/", "https://www.facebook.com/EriuSports"],
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: MARKET_COUNTRIES,
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 30,
      returnMethod: "https://schema.org/ReturnByMail",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: "Ériu Sports",
    url: SITE,
    inLanguage: "en-IE",
    publisher: { "@id": `${SITE}/#store` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE}/catalog?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  },
];

// Which Christmas banner the cached HTML carries; the browser switches to today's straight after loading.
const BUILT_PHASE = christmasPhase(Date.now());

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IE">
      <body className={`${lexend.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(storeJsonLd) }} />
        <CurrencyProvider>
          <CartProvider>
            <ChristmasBanner built={BUILT_PHASE} />
            <Navbar />
            <BagNotice />
            <main>{children}</main>
            <Footer />
            <CookieConsent />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
