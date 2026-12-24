import type { Metadata } from "next";
import Link from "next/link";
import Sayfa from "@/components/site/Sayfa";

export const metadata: Metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <Sayfa>
      <div className="kap ic-bas ic-tek">
        <h1>Bu adreste bir sayfa yok</h1>
        <p>Bağlantı değişmiş ya da yanlış yazılmış olabilir.</p>
        <div className="ic-dugme"><Link className="dugme" href="/">Ana sayfaya dönün</Link></div>
      </div>
    </Sayfa>
  );
}
