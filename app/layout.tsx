import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import { Antonio, Great_Vibes, Manrope } from "next/font/google";

import { ClerkProvider } from "@clerk/nextjs";
import { NavigationWrapper } from "@/components/navigation-wrapper";
import { FooterWrapper } from "@/components/footer-wrapper";
import { BackToTopWrapper } from "@/components/back-to-top-wrapper";
import { clerkAppearance } from "@/components/clerk-appearance";
import { SITE_URL } from "@/lib/site";
import { BUSINESS_INFO } from "@/data/business";

// Read MAINTENANCE_MODE at request time so Vercel environment changes do not
// leave the regular site chrome inside a statically generated layout.
export const dynamic = "force-dynamic";

// =======================
// 1. Load Google Fonts
// =======================
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
  display: "swap",
});

// =======================
// 2. METADATA (SEO)
// =======================
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  verification: {
    other: {
      "facebook-domain-verification": "uj08s91yarbdjwq96xjoperpffueod",
    },
  },

  title: {
    template: "%s | Pâtisserie Les Jumeaux",
    default: "Pâtisserie Les Jumeaux | Casablanca",
  },

  description: "Consultez le catalogue de Pâtisserie Les Jumeaux à Casablanca et les informations disponibles sur ses pâtisseries, gâteaux et produits de boulangerie.",

  keywords: [
    "Moroccan pastries",
    "pâtisserie marocaine",
    "traditional sweets",
    "baklava",
    "chebakia",
    "authentic desserts",
    "Moroccan cakes",
    "Moroccan bakery",
  ],

  authors: [{ name: BUSINESS_INFO.name, url: SITE_URL }],
  creator: BUSINESS_INFO.name,
  publisher: BUSINESS_INFO.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // =======================
  // 🔥 Correct ICONS
  // =======================
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
    other: [
      { rel: "icon", url: "/favicon.ico", sizes: "512x512" },
      { rel: "icon", url: "/favicon.ico", sizes: "192x192" },
    ],
  },

  manifest: "/site.webmanifest",

  // =======================
  // 🔥 Canonical URL (fix)
  // =======================
  // =======================
  // OpenGraph (Meta Facebook)
  // =======================
  openGraph: {
    title: "Pâtisserie Les Jumeaux | Casablanca",
    description: "Pâtisserie Les Jumeaux à Casablanca : consultez le catalogue et les informations disponibles sur les produits.",
    type: "website",
    siteName: BUSINESS_INFO.name,
    locale: "fr_MA",
    images: [
      {
        url: "/a1.jpg",
        width: 1200,
        height: 630,
        alt: "Sélection de pâtisseries Les Jumeaux",
      },
    ],
  },

  // =======================
  // Twitter Cards
  // =======================
  twitter: {
    card: "summary_large_image",
    title: "Pâtisserie Les Jumeaux | Casablanca",
    description: "Consultez le catalogue de Pâtisserie Les Jumeaux à Casablanca.",
    images: ["/a1.jpg"],
  },

  // =======================
  // Extra Meta Tags
  // =======================
  other: {
    "google-site-verification": "jBKfBDJBGbTvabo1H9e0ABvPm2Ix088d87xmeS7F1Yo",
    "theme-color": "#ffffff",
    rating: "General",
    category: "Food",
    referrer: "origin-when-cross-origin",
  },
};

// =======================
// 3. JSON-LD Structured Data
// =======================
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_INFO.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: BUSINESS_INFO.contact.email,
      telephone: BUSINESS_INFO.contact.phone,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: BUSINESS_INFO.name,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    ...BUSINESS_INFO.locations.map((location) => ({
      "@type": "Bakery",
      "@id": `${SITE_URL}/#location-${location.number}`,
      name: location.name,
      telephone: location.phone,
      address: {
        "@type": "PostalAddress",
        ...location.postalAddress,
      },
      openingHoursSpecification: location.openingHours.map((hours) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: hours.days.map((day) => `https://schema.org/${day}`),
        opens: hours.opens,
        closes: hours.closes,
      })),
      hasMap: location.mapUrl,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    })),
  ],
};

// =======================
// 4. Root Layout Component
// =======================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const maintenanceEnabled = process.env.MAINTENANCE_MODE === "true";

  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html
        lang="fr"
        className={`${manrope.variable} ${greatVibes.variable} ${antonio.variable} antialiased`}
      >
        <body suppressHydrationWarning>
        {/* ========= STRUCTURED DATA ========= */}
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* ========= GOOGLE ANALYTICS ========= */}
        <Script
          async
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-MY1ZY4KYZ0"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('js', new Date());
            gtag('config', 'G-MY1ZY4KYZ0');
          `}
        </Script>
        {/* ========= LAYOUT STRUCTURE ========= */}
        {!maintenanceEnabled ? (
          <div data-site-chrome="navigation">
            <NavigationWrapper />
          </div>
        ) : null}
        <main>{children}</main>
        {!maintenanceEnabled ? (
          <div data-site-chrome="footer">
            <FooterWrapper />
          </div>
        ) : null}
        {!maintenanceEnabled ? (
          <div data-site-chrome="back-to-top">
            <BackToTopWrapper />
          </div>
        ) : null}
        </body>
      </html>
    </ClerkProvider>
  );
}
