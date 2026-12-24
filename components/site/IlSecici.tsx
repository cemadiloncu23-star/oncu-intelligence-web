"use client";

import { useMemo, useState } from "react";
import veri from "@/lib/uydu/iller.json";
import { METIN, type Dil } from "@/lib/site/metin";

const ILLER = veri.iller as [string, string][];
const AY_GUN = [31, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30]; // Aralık 2025 – Kasım 2026

export default function IlSecici({ dil }: { dil: Dil }) {
  const m = METIN[dil].serit.il;
  const [il, setIl] = useState("Aksaray");
  const o = useMemo(() => {
    const g = (ILLER.find(([a]) => a === il) ?? ILLER[0])[1];
    let acik = "";
    let kapali = "";
    let son = -1;
    let bosluk = 0;
    let n = 0;
    let a = 0;
    for (let i = 0; i < g.length; i++) {
      if (g[i] === "0") continue;
      n++;
      if (g[i] === "2") {
        a++;
        bosluk = Math.max(bosluk, i - son);
        son = i;
        acik += `M${i + 0.5} 2V36`;
      } else {
        kapali += `M${i + 0.5} 24V36`;
      }
    }
    bosluk = Math.max(bosluk, g.length - son);
    return { n, a, bosluk, acik, kapali };
  }, [il]);
  let gun = 0;

  return (
    <div className="not not-genis">
      <h2>{m.h}</h2>
      <div className="il-alan">
        <label htmlFor="il-sec">{m.sec}</label>
        <select id="il-sec" className="secim" value={il} onChange={(e) => setIl(e.target.value)}>
          {ILLER.map(([a]) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </div>
      <p className="il-sonuc" aria-live="polite">{m.sonuc(il, o.n, o.a)}</p>
      <div className="barkod-kutu" role="img" aria-label={m.grafik}>
        <svg className="barkod" viewBox="0 0 365 36" preserveAspectRatio="none" aria-hidden="true">
          <path d={o.kapali} stroke="#9aa6b0" strokeWidth={0.9} />
          <path d={o.acik} stroke="#17232e" strokeWidth={0.95} />
        </svg>
        <div className="barkod-ay" aria-hidden="true">
          {AY_GUN.map((n, i) => {
            const sol = (gun / 365) * 100;
            gun += n;
            return <span key={i} style={{ left: `${sol}%` }}>{m.ay[i]}</span>;
          })}
        </div>
      </div>
      <div className="anahtar">
        <span><i />{m.acik}</span>
        <span><i className="kisa" />{m.bulutlu}</span>
      </div>
      <p className="kucuk">{m.ara(o.bosluk)} {m.k}</p>
    </div>
  );
}
