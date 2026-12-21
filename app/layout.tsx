import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Roboto, Roboto_Condensed, Source_Serif_4 } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartProvider } from "@/components/cart/cart-provider";
import { Analytics } from "@vercel/analytics/react";
import { siteConfig } from "@/lib/site";
import { SEO_KEYWORDS, jsonLdPayload, orgJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-roboto", display: "swap" });
const robotoCondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-condensed", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-serif", display: "swap" });

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "GPLMart - Software Reviews, AI Tool Comparisons & Tech Guides", template: "%s | GPLMart" },
  description: siteConfig.description,
  keywords: [...SEO_KEYWORDS],
  applicationName: siteConfig.name,
  authors: [{ name: "GPLMart", url: siteConfig.url }],
  creator: "GPLMart",
  publisher: "GPLMart",
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    title: "GPLMart - Software Reviews, AI Tool Comparisons & Tech Guides",
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GPLMart - software reviews and tech guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GPLMart - Software Reviews, AI Tool Comparisons & Tech Guides",
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
};

const globalJsonLd = jsonLdPayload(orgJsonLd(), websiteJsonLd());

export const viewport: Viewport = { themeColor: "#f6f7f5", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} ${robotoCondensed.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: globalJsonLd }} />
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </CartProvider>
        <Analytics />
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
          <Script
            id="adsense-loader"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <Script
          id="jivosite-widget"
          src="//code.jivosite.com/widget/DDqH4AQI9z"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
