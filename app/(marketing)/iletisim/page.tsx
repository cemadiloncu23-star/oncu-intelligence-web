import type { Metadata } from "next";
import { Basla } from "@/components/site/Bolumler";
import Sayfa from "@/components/site/Sayfa";
import { EPOSTA } from "@/lib/site/metin";
import { getMeetingUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Sahanızın konumunu gönderin; geçmiş uydu görüntülerini ölçüp sonucu sizinle paylaşalım.",
  alternates: { canonical: "/iletisim" },
};

export default function IletisimSayfasi() {
  const gorusme = getMeetingUrl();
  return (
    <Sayfa>
      <div className="kap ic-bas ic-dar">
        <h1>İletişim</h1>
        <p>
          Formu doldurun ya da doğrudan <a href={`mailto:${EPOSTA}`}>{EPOSTA}</a> adresine yazın.
          {gorusme ? <> Görüşme saati seçmek isterseniz <a href={gorusme} target="_blank" rel="noopener noreferrer">takvimi açın</a>.</> : null}
        </p>
      </div>
      <Basla dil="tr" />
    </Sayfa>
  );
}
