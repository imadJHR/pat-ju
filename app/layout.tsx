import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import { Poppins, Great_Vibes, Playfair_Display } from "next/font/google";

import { ClerkProvider } from "@clerk/nextjs";
import { NavigationWrapper } from "@/components/navigation-wrapper";
import { FooterWrapper } from "@/components/footer-wrapper";
import { BackToTopWrapper } from "@/components/back-to-top-wrapper";
import { clerkAppearance } from "@/components/clerk-appearance";

// Read MAINTENANCE_MODE at request time so Vercel environment changes do not
// leave the regular site chrome inside a statically generated layout.
export const dynamic = "force-dynamic";

// =======================
// 1. Load Google Fonts
// =======================
const poppins = Poppins({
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

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
  display: "swap",
});

// =======================
// 2. METADATA (SEO)
// =======================
export const metadata: Metadata = {
  metadataBase: new URL("https://www.lesjumeaux.ma"),

  title: {
    template: "%s | Pâtisserie Marocaine",
    default: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
  },

  description:
    "Discover the finest authentic Moroccan pastries crafted with traditional recipes and premium ingredients. Order online with cash on delivery.",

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

  authors: [{ name: "Pâtisserie Marocaine", url: "https://www.lesjumeaux.ma" }],
  creator: "Pâtisserie Marocaine",
  publisher: "Pâtisserie Marocaine",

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
  alternates: {
    canonical: "https://www.lesjumeaux.ma",
  },

  // =======================
  // OpenGraph (Meta Facebook)
  // =======================
  openGraph: {
    title: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
    description:
      "Discover the finest authentic Moroccan pastries crafted with premium ingredients.",
    type: "website",
    url: "https://www.lesjumeaux.ma",
    siteName: "Pâtisserie Marocaine",
    locale: "fr_FR",
    alternateLocale: ["ar_MA", "en_US"],
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A collection of authentic Moroccan pastries",
      },
    ],
  },

  // =======================
  // Twitter Cards
  // =======================
  twitter: {
    card: "summary_large_image",
    title: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
    description:
      "Discover the finest authentic Moroccan pastries, crafted with tradition.",
    images: ["/og-image.png"],
  },

  // =======================
  // Extra Meta Tags
  // =======================
  other: {
    "google-site-verification": "jBKfBDJBGbTvabo1H9e0ABvPm2Ix088d87xmeS7F1Yo",
    "bingbot-verification": "ADD_YOUR_BING_CODE",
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
  "@type": "WebSite",
  name: "Pâtisserie Marocaine",
  url: "https://www.lesjumeaux.ma",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://www.lesjumeaux.ma/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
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
        className={`${poppins.variable} ${greatVibes.variable} ${playfairDisplay.variable} antialiased`}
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
