import type { Metadata } from "next";
import Sayfa from "@/components/site/Sayfa";
import { EPOSTA } from "@/lib/site/metin";

export const metadata: Metadata = {
  title: "Veri ve güvenlik",
  description: "KutGöz hangi veriyi kullanır, kim neyi görür, parolalar ve bağlantı nasıl korunur.",
  alternates: { canonical: "/guven" },
};

const KONULAR: [string, string][] = [
  ["Sahaya kurulum yok", "KutGöz sahanıza cihaz kurmaz ve SCADA sisteminize bağlanmaz. Uydu görüntüsü kamuya açık kaynaklardan gelir. Üretim verisi ve drone görüntüsü yalnız siz yüklerseniz işlenir."],
  ["Kim neyi görür", "Her firma yalnız kendi sahalarını görür. Ekip üyeleri yönetici, işletme şefi, saha mühendisi, saha operatörü ya da izleyici rolüyle girer; yapabildikleri role göre değişir."],
  ["Parola", "Parolalar düz metin olarak tutulmaz; bcrypt özeti saklanır. Parola sıfırlama bağlantısı süreli ve tek kullanımlıktır."],
  ["Bağlantı", "Site, panel ve sunucu arasındaki trafik HTTPS ile şifrelenir."],
  ["Kayıtların izi", "Her bulgunun görüntü tarihi, alanı ve kaynağı yazılıdır. Bir bulgu için verdiğiniz karar ve bağladığınız görev, sonraki ölçümlerde değişmez."],
];

export default function GuvenSayfasi() {
  return (
    <Sayfa>
      <div className="kap ic-bas">
        <h1>Veri ve güvenlik</h1>
        <p>KutGöz hangi veriyi kullanır, kim neyi görür. Barındırma, saklama süresi ve sözleşme sorularınız için <a href={`mailto:${EPOSTA}`}>{EPOSTA}</a> adresine yazın.</p>
      </div>
      <div className="kap ic-son">
        <dl className="sartname">
          {KONULAR.map(([a, b]) => (
            <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
          ))}
        </dl>
      </div>
    </Sayfa>
  );
}
