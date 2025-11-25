import type React from "react";
import type { Metadata } from "next";
import Script from "next/script"; // <== AJOUT ICI

// 1. IMPORT all fonts from next/font/google
import { Poppins, Great_Vibes, Playfair_Display } from "next/font/google";
import "./globals.css";

import { NavigationWrapper } from "@/components/navigation-wrapper";
import { FooterWrapper } from "@/components/footer-wrapper";
import { BackToTopWrapper } from "@/components/back-to-top-wrapper";

// 2. CONFIGURE all font objects
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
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

// 3. ENHANCED Metadata (SEO optimized)
export const metadata: Metadata = {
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

  metadataBase: new URL("https://www.lesjumeaux.ma"),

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
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
    description:
      "Discover the finest authentic Moroccan pastries crafted with traditional recipes and premium ingredients.",
    url: "https://www.lesjumeaux.ma",
    siteName: "Pâtisserie Marocaine",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "A collection of authentic Moroccan pastries",
      },
    ],
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR", "ar_MA"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
    description: "Discover the finest authentic Moroccan pastries, crafted with tradition.",
    images: ["/og-image.png"],
    creator: "@YourTwitterHandle",
  },

  other: {
    "google-site-verification": "jBKfBDJBGbTvabo1H9e0ABvPm2Ix088d87xmeS7F1Yo",
    "bingbot-verification": "ADD_YOUR_BING_CODE",
    "revisit-after": "7 days",
    "rating": "General",
    "referrer": "origin-when-cross-origin",
    "theme-color": "#ffffff",
    "canonical": "https://www.lesjumeaux.ma",
    "category": "Food",
  },
};

// 4. ADD Structured Data (JSON-LD)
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${greatVibes.variable} ${playfairDisplay.variable} antialiased`}
    >
      <body>
        {/* Inject JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* ------------------------------------------------------ */}
        {/* ✅ Google Analytics (Next.js way) */}
        {/* ------------------------------------------------------ */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MY1ZY4KYZ0"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MY1ZY4KYZ0');
          `}
        </Script>

        <NavigationWrapper />
        <main>{children}</main>
        <FooterWrapper />
        <BackToTopWrapper />
      </body>
    </html>
  );
}
