import type { Metadata } from "next";
import AnaSayfa from "@/components/site/AnaSayfa";

export const metadata: Metadata = { alternates: { canonical: "/", languages: { tr: "/", en: "/en" } } };

export default function Page() {
  return <AnaSayfa dil="tr" />;
}
