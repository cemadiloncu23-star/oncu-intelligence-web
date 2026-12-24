import type { Metadata } from "next";
import Link from "next/link";
import Sayfa from "@/components/site/Sayfa";

export const metadata: Metadata = {
  title: "Paketler ve kapsam",
  description: "KutGöz teklifini belirleyen beş şey: saha, izlenecek konular, geçmiş, kullanıcılar ve ek veriler.",
  alternates: { canonical: "/paketler" },
};

const KAPSAM: [string, string][] = [
  ["Saha sayısı ve büyüklüğü", "Kaç saha izlenecek, toplam kaç hektar? Sınırı KML olarak gönderebilir ya da panelde çizebilirsiniz."],
  ["İzlenecek konular", "Ot, biçim, su birikmesi, kar, yapım ilerlemesi, yakındaki yangın. Hepsini ya da yalnız gerekenleri açabilirsiniz."],
  ["Geçmişe bakış", "İzleme başlarken sahanızın geçmiş görüntüleri de arşive alınır; karşılaştırma bu geçmişe göre yapılır."],
  ["Kullanıcılar", "Yönetici, işletme şefi, saha mühendisi, saha operatörü ve izleyici rolleri vardır. Kaç kişinin hangi rolle gireceğini siz belirlersiniz."],
  ["Ek veriler", "Üretim verisi yükleyerek string, invertör ve tracker arıza adaylarını; drone termal görüntüsü yükleyerek sıcak bölge adaylarını görebilirsiniz."],
];

export default function PaketlerSayfasi() {
  return (
    <Sayfa>
      <div className="kap ic-bas">
        <h1>Paketler ve kapsam</h1>
        <p>Fiyat, sahanıza göre hazırlanan yazılı teklifle paylaşılır. Teklifi şu beş şey belirler.</p>
      </div>
      <div className="kap ic-son">
        <dl className="sartname">
          {KAPSAM.map(([a, b]) => (
            <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
          ))}
        </dl>
        <div className="ic-dugme"><Link className="dugme" href="/iletisim">Teklif isteyin</Link></div>
      </div>
    </Sayfa>
  );
}
