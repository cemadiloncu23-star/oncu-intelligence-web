"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const ANAHTAR = "kutgoz_cookie_consent";
type Deger = "all" | "essential";

const METIN = {
  tr: { ad: "Ziyaret ölçümü", p: "İzin verirseniz ziyaret sayısını ölçeriz. Site izinsiz de aynı çalışır.", bag: "Gizlilik", evet: "İzin ver", hayir: "İzin verme" },
  en: { ad: "Visit statistics", p: "With your permission we count visits. The site works the same without it.", bag: "Privacy (Turkish)", evet: "Allow", hayir: "Don't allow" },
};

export default function CookieConsent() {
  const [gorunur, setGorunur] = useState(false);
  const m = METIN[usePathname()?.startsWith("/en") ? "en" : "tr"];

  useEffect(() => {
    try {
      setGorunur(!localStorage.getItem(ANAHTAR));
    } catch {
      setGorunur(true);
    }
  }, []);

  const kaydet = (d: Deger) => {
    try {
      localStorage.setItem(ANAHTAR, d);
    } catch {
      /* depolama kapalıysa seçim yalnız bu ziyaret için geçerlidir */
    }
    window.dispatchEvent(new CustomEvent("kutgoz-consent", { detail: d }));
    setGorunur(false);
  };

  if (!gorunur) return null;
  return (
    <section className="cerez" aria-label={m.ad}>
      <div className="kap cerez-ic">
        <p>{m.p} <Link href="/gizlilik">{m.bag}</Link></p>
        <div>
          <button type="button" className="dugme dugme-cizgi dugme-kucuk" onClick={() => kaydet("essential")}>{m.hayir}</button>
          <button type="button" className="dugme dugme-cizgi dugme-kucuk" onClick={() => kaydet("all")}>{m.evet}</button>
        </div>
      </div>
    </section>
  );
}
