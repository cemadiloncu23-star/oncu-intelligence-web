import type { Metadata } from "next";
import AnaSayfa from "@/components/site/AnaSayfa";
import { METIN } from "@/lib/site/metin";

export const metadata: Metadata = {
  title: { absolute: METIN.en.baslik },
  description: METIN.en.tanim,
  alternates: { canonical: "/en", languages: { tr: "/", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "ÖNC Intelligence",
    url: "/en",
    title: METIN.en.baslik,
    description: METIN.en.tanim,
    images: [{ url: "/uydu/paylasim.jpg", width: 1200, height: 630, alt: METIN.en.serit.resim }],
  },
};

export default function Page() {
  return <AnaSayfa dil="en" />;
}
