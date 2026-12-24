"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import veri from "@/lib/uydu/yil.json";
import { METIN, type Dil } from "@/lib/site/metin";

type Kare = { t: string; u: string; s: string; b: number; h: number; n: number };
const KARELER = veri.kareler as Kare[];
const GUNLER = veri.gunler as [string, number][];
const SERI = veri.seri as [string, number, number, number][];
const ILK = Date.UTC(2025, 10, 15);
const SON = Date.UTC(2026, 11, 25);
const TOPLAM = Math.round((SON - ILK) / 864e5);
const gun = (t: string) => Math.round((Date.parse(`${t}T00:00:00Z`) - ILK) / 864e5);
const yer = (t: string) => (gun(t) / TOPLAM) * 1000;
const BASLANGIC = KARELER.findIndex((k) => k.t === "2026-04-20");
const yolu = (t: string) => `/uydu/yil/${t}.webp`;

const uzunTarih = (t: string, dil: Dil) =>
  new Intl.DateTimeFormat(dil === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${t}T00:00:00Z`));

export default function SahaYili({ dil }: { dil: Dil }) {
  const m = METIN[dil].yil;
  const [i, setI] = useState(BASLANGIC);
  const [resim, setResim] = useState(KARELER[BASLANGIC].t);
  const [konum, setKonum] = useState(gun(KARELER[BASLANGIC].t));
  const istenen = useRef(KARELER[BASLANGIC].t);
  const k = KARELER[i];
  const say = (n: number, b = 1) => n.toLocaleString(dil === "tr" ? "tr-TR" : "en-GB", { minimumFractionDigits: b, maximumFractionDigits: b });
  const oran = (n: number) => (dil === "tr" ? `%${say(n, n >= 99.95 ? 0 : 1)}` : `${say(n, n >= 99.95 ? 0 : 1)}%`);

  // Yeni kare hazır olana kadar eskisi durur; komşular önceden iner.
  useEffect(() => {
    istenen.current = k.t;
    const y = new Image();
    y.src = yolu(k.t);
    const goster = () => {
      if (istenen.current === k.t) setResim(k.t);
    };
    y.decode().then(goster, goster);
    for (const j of [i - 1, i + 1]) if (KARELER[j]) new Image().src = yolu(KARELER[j].t);
  }, [i, k.t]);

  const sec = (j: number) => {
    const n = Math.min(KARELER.length - 1, Math.max(0, j));
    setI(n);
    setKonum(gun(KARELER[n].t));
  };
  const enYakin = (g: number) => KARELER.reduce((a, x, j) => (Math.abs(gun(x.t) - g) < Math.abs(gun(KARELER[a].t) - g) ? j : a), 0);
  const tus = (e: KeyboardEvent<HTMLInputElement>) => {
    const yon = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -5, PageUp: 5 }[e.key];
    if (yon === undefined && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    sec(e.key === "Home" ? 0 : e.key === "End" ? KARELER.length - 1 : i + (yon ?? 0));
  };

  const cizim = useMemo(() => {
    let acik = "";
    let kapali = "";
    for (const [t, n] of GUNLER) {
      const x = yer(t).toFixed(1);
      if (n === 2) acik += `M${x} 104V126`;
      else kapali += `M${x} 117V126`;
    }
    const egri = SERI.map(([t, b], j) => `${j ? "L" : "M"}${yer(t).toFixed(1)} ${(92 - b * 0.84).toFixed(1)}`).join("");
    const aylar: [string, number][] = [];
    for (let y = 2025, a = 11; Date.UTC(y, a, 1) < SON; a === 11 ? ((a = 0), y++) : a++) aylar.push([m.aylar[a], ((Date.UTC(y, a, 1) - ILK) / 864e5 / TOPLAM) * 100]);
    return { acik, kapali, egri, aylar };
  }, [m.aylar]);

  const bicimGunu = k.t === "2026-04-20";
  const [bas, metin] = bicimGunu ? m.bicim : k.t <= "2026-04-28" ? m.eski : k.t >= "2026-11-01" ? m.yeni : [m.yokBas, m.yok];
  const varMi = bicimGunu || k.t <= "2026-04-28" || k.t >= "2026-11-01";
  const bicim = veri.bulgular.find((b) => b.tur === "bicim");

  return (
    <section className="yil" aria-label={METIN[dil].serit.son.h}>
      <div className="kap">
        <div className="yil-giris"><p>{m.giris}</p></div>
        <div className="yil-ekran">
          <div className="yil-resim">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={yolu(resim)} alt={m.resim(uzunTarih(resim, dil))} width={1200} height={800} loading="lazy" decoding="async" />
            <svg viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true">
              <path className="cizim-koyu" d={veri.sinir} />
              <path className="cizim-sinir" d={veri.sinir} />
              {bicimGunu && resim === k.t && typeof bicim?.cizim === "string" ? (
                <>
                  <path className="cizim-koyu" d={bicim.cizim} />
                  <path className="cizim-bulgu" d={bicim.cizim} />
                </>
              ) : null}
            </svg>
            <span className="yil-olcek" aria-hidden="true">{m.olcek}</span>
          </div>
          <div className="yil-yan">
            <h3 aria-live="polite">{uzunTarih(k.t, dil)}</h3>
            <dl>
              <div><dt>{m.ot}</dt><dd>{oran(k.b)}</dd></div>
              <div><dt>{m.ndvi}</dt><dd>{say(k.n, 2)}</dd></div>
              <div><dt>{m.uydu}</dt><dd>{k.u}</dd></div>
              <div><dt>{m.saat}</dt><dd>{k.s}</dd></div>
            </dl>
            <p className="yil-bulgu" data-var={varMi ? "1" : undefined}>
              <strong>{bas}</strong>
              {metin}
            </p>
            <div className="yil-dugme">
              <button type="button" className="dugme dugme-cizgi dugme-kucuk" onClick={() => sec(i - 1)} disabled={i === 0}>{m.onceki}</button>
              <button type="button" className="dugme dugme-cizgi dugme-kucuk" onClick={() => sec(i + 1)} disabled={i === KARELER.length - 1}>{m.sonraki}</button>
            </div>
          </div>
        </div>
        <div className="yil-zaman">
          <div className="yil-cizelge">
            <svg viewBox="0 0 1000 128" preserveAspectRatio="none" aria-hidden="true">
              {veri.bulgular.filter((b) => b.tur === "ot").map((b) => (
                <rect key={b.ilk} x={yer(b.ilk)} y={0} width={yer(b.son) - yer(b.ilk)} height={92} fill="#f7ead9" />
              ))}
              {bicim ? <rect x={yer(bicim.ilk)} y={0} width={yer(bicim.kapanis ?? bicim.son) - yer(bicim.ilk)} height={92} fill="#efcfab" /> : null}
              <path className="ince" d="M0 8H1000M0 50H1000M0 92H1000" />
              <path className="egri" d={cizim.egri} />
              <path className="kapali" d={cizim.kapali} />
              <path className="acik" d={cizim.acik} />
              <path className="imlec" d={`M${(konum / TOPLAM) * 1000} 0V128`} />
            </svg>
            <span className="yil-esik" style={{ top: "6.2%" }} aria-hidden="true">{dil === "tr" ? "%100" : "100%"}</span>
            <span className="yil-esik" style={{ top: "39%" }} aria-hidden="true">{dil === "tr" ? "%50" : "50%"}</span>
            <span className="yil-bicim" style={{ left: `${yer("2026-04-22") / 10}%` }} aria-hidden="true">{m.bicim[0]}</span>
          </div>
          <input
            className="yil-kaydir"
            type="range"
            min={0}
            max={TOPLAM}
            step={1}
            value={konum}
            aria-label={m.kaydir}
            aria-valuetext={uzunTarih(k.t, dil)}
            onChange={(e) => {
              const g = Number(e.target.value);
              setKonum(g);
              setI(enYakin(g));
            }}
            onPointerUp={() => setKonum(gun(k.t))}
            onKeyDown={tus}
          />
          <div className="yil-aylar" aria-hidden="true">
            {cizim.aylar.map(([a, x], j) => (
              <span key={j} style={{ left: `${x}%` }}>{a}</span>
            ))}
          </div>
          <div className="anahtar">
            <span><b />{m.egri}</span>
            <span><i />{m.acik}</span>
            <span><i className="kisa" />{m.kapali}</span>
            <span><em />{m.donem}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
