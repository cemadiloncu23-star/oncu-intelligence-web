import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import ConsentAwareAnalytics from "@/components/ConsentAwareAnalytics";
import CookieConsent from "@/components/CookieConsent";
import MarketingJsonLd from "@/components/MarketingJsonLd";
import { METIN } from "@/lib/site/metin";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: METIN.tr.baslik, template: "%s | ÖNC Intelligence" },
  description: METIN.tr.tanim,
  authors: [{ name: "Cem Adil Öncü" }],
  creator: "ÖNC Intelligence",
  referrer: "strict-origin-when-cross-origin",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "ÖNC Intelligence",
    title: METIN.tr.baslik,
    description: METIN.tr.tanim,
    images: [{ url: "/uydu/paylasim.jpg", width: 1200, height: 630, alt: METIN.tr.serit.resim }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/onc-logo.png", shortcut: "/onc-logo.png", apple: "/onc-logo.png" },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preload" href="/fonts/barlow-latin-600-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/barlow-latin-ext-600-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <MarketingJsonLd />
        {children}
        <CookieConsent />
        <ConsentAwareAnalytics />
      </body>
    </html>
  );
}
