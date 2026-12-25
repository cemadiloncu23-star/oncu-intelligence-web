import type { Metadata } from "next";
import Link from "next/link";
import Sayfa from "@/components/site/Sayfa";

export const metadata: Metadata = {
  title: "Örnek rapor",
  description: "KutGöz saha raporunun gerçek bir örneği: son uydu görüntüsü, açık bulgular, bir yılın ot seyri, kapanan bulgular ve sınırlar. Arazi için ön fizibilite karnesinin bölümleri.",
  alternates: { canonical: "/ornek-rapor" },
};

const PDF = "/ornek/ornek-saha-raporu.pdf";

type Ikili = [string, string];

const SAYFALAR: { no: 1 | 2; alt: string; h: string; konu: Ikili[] }[] = [
  {
    no: 1,
    alt: "Örnek saha raporunun birinci sayfası: 19 Aralık 2026 uydu görüntüsü üzerinde saha sınırı, saha ölçüleri ve açık bulgu olan yoğun ot",
    h: "Birinci sayfa: bugün ne var",
    konu: [
      ["Önce sonuç", "İlk cümle bakılacak ne olduğunu, ne zamandan beri sürdüğünü ve son bulutsuz görüntünün tarihini söyler."],
      ["Son görüntü", "En son bulutsuz geçiş, saha sınırıyla birlikte. Bulgu sahanın bir bölümündeyse alanı numaralı çizilir ve koordinatı yazılır."],
      ["Açık bulgular", "Ne görüldüğü, ilk hangi görüntüde görüldüğü, hangi geçişte doğrulandığı, en yoğun bloklar ve öneri."],
    ],
  },
  {
    no: 2,
    alt: "Örnek saha raporunun ikinci sayfası: bir yılın ot seyri grafiği, dört mevsimin uydu görüntüleri, kapanan bulgular tablosu, yöntem ve sınırlar",
    h: "İkinci sayfa: buraya nasıl gelindi",
    konu: [
      ["Bir yılın seyri", "Belirgin ot görülen alanın sahaya oranı. Bulutsuz görüntü olmayan uzun aralar kesik çizilir, tahminle doldurulmaz."],
      ["Dört mevsim", "Aynı saha, üçer ay arayla dört görüntü."],
      ["Kapanan bulgular", "Geçmiş dönemler ve sahadan gelen sonuç. Sahaya bakılmadıysa öyle yazar."],
      ["Sınırlar", "Raporun neyi göremediği her raporun sonunda yazılıdır."],
    ],
  },
];

const KARNE: Ikili[] = [
  ["Puan", "Güneş kaynağı %45, eğim ve bakı %20, arazi örtüsü %20, saha büyüklüğü %15. Verisi olmayan ölçüm puanlanmaz, ağırlığı ötekilere dağıtılır ve karnede “veri yok” yazar."],
  ["Enerji hesabı", "Yatay ışınım, en uygun panel eğimi, sıcaklık ve tozlanma kaybı, özgül verim, alana sığan kurulu güç ve yıllık üretim."],
  ["Aylık üretim", "On iki ayın beklenen üretimi, MWh olarak."],
  ["Dikkat edilecekler", "Yüksek eğim, su ya da ıslak alan izi, tarım ya da orman niteliği olabilecek yoğun bitki örtüsü."],
  ["Yapılacaklar", "Trafo ve hat kapasitesi için dağıtım şirketine sorulacaklar, zemin etüdü, taşkın görüşü ve eksik veriyi tamamlayacak ölçümler."],
  ["Yöntem ve sınırlar", "Hesabın kaynağı ve varsayımları. Karne bir ön değerlendirmedir; yatırım kararı için sahada ölçüm, zemin etüdü ve şebeke görüşü gerekir."],
];

export default function OrnekRaporSayfasi() {
  return (
    <Sayfa>
      <div className="kap ic-bas">
        <h1>Örnek rapor</h1>
        <p>KutGöz’ün Kaliforniya’daki örnek santral için 25 Aralık 2026’da hazırladığı saha raporu, hiç değiştirilmeden. Santral müşterimiz değildir, rapordaki firma adı örnektir.</p>
        <p className="rapor-indir">
          <a className="dugme" href={PDF} download>PDF’yi indirin</a>
          <span>2 sayfa, 0,5 MB</span>
        </p>
      </div>
      <div className="rapor-zemin">
        <div className="kap">
          {SAYFALAR.map((s) => (
            <section className="rapor-sira" key={s.no} aria-labelledby={`rapor-${s.no}`}>
              <a className="rapor-kagit" href={PDF} aria-label={`Raporu aç, ${s.no}. sayfa`}>
                <picture>
                  <source type="image/avif" srcSet={`/ornek/rapor-${s.no}-800.avif 800w, /ornek/rapor-${s.no}-1500.avif 1500w`} sizes="(min-width: 1380px) 728px, (min-width: 1024px) 54vw, 90vw" />
                  <img src={`/ornek/rapor-${s.no}-1500.webp`} alt={s.alt} width={1500} height={2121} loading={s.no === 1 ? "eager" : "lazy"} decoding="async" />
                </picture>
              </a>
              <div className="rapor-yazi">
                <h2 id={`rapor-${s.no}`}>{s.h}</h2>
                <dl>
                  {s.konu.map(([a, b]) => (
                    <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
                  ))}
                </dl>
              </div>
            </section>
          ))}
        </div>
      </div>
      <section className="bolum" id="fizibilite" aria-labelledby="fizibilite-basligi">
        <div className="kap">
          <div className="bolum-bas">
            <h2 id="fizibilite-basligi">Arazi için ön fizibilite karnesi</h2>
            <p>Yatırım düşünülen arazi için hazırlanır. Para hesabı içermez; ölçülen ve hesaplanan değerler dayanağıyla birlikte yazılır.</p>
          </div>
          <dl className="sartname rapor-karne">
            {KARNE.map(([a, b]) => (
              <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
            ))}
          </dl>
          <div className="ic-dugme"><Link className="dugme" href="/iletisim">Kendi sahanız için isteyin</Link></div>
        </div>
      </section>
    </Sayfa>
  );
}
