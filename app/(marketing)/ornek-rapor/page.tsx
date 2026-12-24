import type { Metadata } from "next";
import Sayfa from "@/components/site/Sayfa";

export const metadata: Metadata = { title: "Örnek rapor", alternates: { canonical: "/ornek-rapor" } };

export default function Page() {
  return <Sayfa><div className="kap ic-bas"><h1>Örnek rapor</h1></div></Sayfa>;
}
