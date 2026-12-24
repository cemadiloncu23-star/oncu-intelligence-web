"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { METIN, type Dil } from "@/lib/site/metin";
import { getPanelLink } from "@/lib/site-config";

export default function Ust({ dil }: { dil: Dil }) {
  const m = METIN[dil].gez;
  const panel = getPanelLink();
  const yol = usePathname();
  const [acik, setAcik] = useState(false);
  const dugme = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!acik) return;
    const tus = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAcik(false);
      dugme.current?.focus();
    };
    document.addEventListener("keydown", tus);
    return () => document.removeEventListener("keydown", tus);
  }, [acik]);

  return (
    <header className="ust">
      <div className="kap ust-ic">
        <Link href={dil === "tr" ? "/" : "/en"} className="ust-logo" onClick={() => setAcik(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/onc-logo-yatay-acik.svg" alt="ÖNC Intelligence" width={92} height={44} />
        </Link>
        <nav className="ust-gez" id="ana-gezinme" aria-label={m.ad} data-acik={acik ? "1" : undefined}>
          {m.ogeler.map(([ad, h]) => (
            <Link key={h} href={h} aria-current={yol === h ? "page" : undefined} onClick={() => setAcik(false)}>
              {ad}
            </Link>
          ))}
          <a className="ust-gez-panel" href={panel.href}>{m.panel}</a>
        </nav>
        <div className="ust-sag">
          <Link className="ust-dil" href={m.dilYol} hrefLang={dil === "tr" ? "en" : "tr"} lang={dil === "tr" ? "en" : "tr"}>
            {m.dil}
          </Link>
          <a className="dugme dugme-cizgi dugme-kucuk ust-panel" href={panel.href}>{m.panel}</a>
          <button ref={dugme} type="button" className="ust-menu" aria-expanded={acik} aria-controls="ana-gezinme" onClick={() => setAcik((v) => !v)}>
            {acik ? m.kapat : m.menu}
          </button>
        </div>
      </div>
    </header>
  );
}
