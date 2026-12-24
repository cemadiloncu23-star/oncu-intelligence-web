import type { Metadata } from "next";
import Sayfa from "@/components/site/Sayfa";
import { EPOSTA } from "@/lib/site/metin";

export const metadata: Metadata = { title: "Gizlilik", alternates: { canonical: "/gizlilik" }, robots: { index: false, follow: true } };

export default function Page() {
  return (
    <Sayfa>
      <div className="kap ic-bas ic-tek">
        <h1>Gizlilik</h1>
        <p>
          Bu metin henüz yayımlanmadı. Gizlilik hakkındaki sorularınızı{" "}
          <a href={`mailto:${EPOSTA}`}>{EPOSTA}</a> adresine yazabilirsiniz.
        </p>
      </div>
    </Sayfa>
  );
}
