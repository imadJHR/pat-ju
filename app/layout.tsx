import type React from "react";
import type { Metadata } from "next";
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

// 3. ENHANCE the Metadata object for full SEO coverage
export const metadata: Metadata = {
  // Use a template for dynamic page titles
  title: {
    template: "%s | Pâtisserie Marocaine",
    default: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
  },
  description:
    "Discover the finest authentic Moroccan pastries crafted with traditional recipes and premium ingredients. Order online with cash on delivery.",
  // Keywords are largely ignored by Google but can be kept for other search engines.
  keywords: ["Moroccan pastries", "pâtisserie marocaine", "traditional sweets", "baklava", "chebakia", "authentic desserts"],
  authors: [{ name: "Pâtisserie Marocaine", url: "https://www.lesjumeaux.ma" }],
  creator: "Pâtisserie Marocaine",
  
  // CORRECTED: The URL is now valid.
  metadataBase: new URL("https://www.lesjumeaux.ma"),

  // ADDED: Control over search engine crawlers.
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

  // ADDED: Favicon and app icon configuration.
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  
  // ADDED: Path to the manifest file for PWA capabilities.
  manifest: "/site.webmanifest",

  // ENHANCED: Open Graph for better social sharing on Facebook, LinkedIn, etc.
  openGraph: {
    title: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
    description: "Discover the finest authentic Moroccan pastries crafted with traditional recipes and premium ingredients.",
    url: "https://www.lesjumeaux.ma",
    siteName: "Pâtisserie Marocaine",
    // ADDED: A representative image is crucial for engagement.
    images: [
      {
        url: "/og-image.png", // Must be an absolute URL, metadataBase handles this
        width: 1200,
        height: 630,
        alt: "A collection of authentic Moroccan pastries",
      },
    ],
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR", "ar_MA"],
  },

  // ADDED: Twitter Card for better sharing on Twitter.
  twitter: {
    card: "summary_large_image",
    title: "Pâtisserie Marocaine | Authentic Moroccan Pastries",
    description: "Discover the finest authentic Moroccan pastries, crafted with tradition.",
    images: ["/og-image.png"], // Must be an absolute URL, metadataBase handles this
    creator: "@YourTwitterHandle", // Optional: Add your Twitter handle
  },
};

// 4. ADD Structured Data (JSON-LD) for Rich Snippets
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Pâtisserie Marocaine",
  "url": "https://www.lesjumeaux.ma",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.lesjumeaux.ma/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 5. COMBINE all font variables for global access
    <html lang="en" className={`${poppins.variable} ${greatVibes.variable} ${playfairDisplay.variable} antialiased`}>
      {/* The <head> tag is automatically managed by Next.js using the Metadata object. No need to add it manually. */}
      <body>
        {/* ADDED: Inject JSON-LD structured data script */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NavigationWrapper />
        <main>{children}</main>
        <FooterWrapper />
        <BackToTopWrapper />
      </body>
    </html>
  );
}