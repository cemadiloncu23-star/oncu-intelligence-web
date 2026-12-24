import type { ReactNode } from "react";
import { METIN, type Dil } from "@/lib/site/metin";
import Alt from "./Alt";
import Ust from "./Ust";

/** Bütün sayfaların ortak iskeleti: atlama bağlantısı, üst şerit, içerik, alt bölüm. */
export default function Sayfa({ dil = "tr", children }: { dil?: Dil; children: ReactNode }) {
  return (
    <div lang={dil}>
      <a className="atla" href="#icerik">{METIN[dil].atla}</a>
      <Ust dil={dil} />
      <main id="icerik">{children}</main>
      <Alt dil={dil} />
    </div>
  );
}
