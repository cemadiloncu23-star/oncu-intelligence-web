import type { CSSProperties } from "react";
import gecis from "@/lib/uydu/gecis.json";
import { METIN, type Dil } from "@/lib/site/metin";
import IlSecici from "./IlSecici";
import Tarama from "./Tarama";

const K = "/uydu/gecis/";
const PARCA = [0, 1, 2, 3, 4, 5, 6, 7];

/** Yer adları gerçek koordinatlarından hesaplandı: [ad, x, y, telefon x, telefon y] yüzde olarak. */
const YERLER: [string, number, number, number | null, number | null][] = [
  ["Zonguldak", 17.61, 24.03, null, null],
  ["Kastamonu", 74.08, 20.03, 46.7, 24.05],
  ["Bolu", 18.71, 33.7, null, null],
  ["Çankırı", 77.1, 30.48, 52.89, 33.98],
  ["Ankara", 62.15, 40.99, 22.14, 43.96],
  ["Afyonkarahisar", 5.23, 61.48, null, null],
  ["Akşehir", 34.59, 64.54, null, null],
  ["Konya", 70.88, 68.04, 40.1, 69.65],
  ["Isparta", 14.28, 74.15, null, null],
  ["Antalya", 26.49, 84.89, null, null],
  ["Alanya", 68.5, 86.24, 35.2, 86.93],
];

const yuzde = (x: number, y: number, tx: number | null, ty: number | null, oy?: number) =>
  ({ "--x": `${x}%`, "--y": `${y}%`, "--tx": `${tx ?? x}%`, "--ty": `${ty ?? y}%`, ...(oy ? { "--oy": `${oy}%` } : {}) }) as CSSProperties;

function Ag({ sinif, kutu }: { sinif: string; kutu: string }) {
  return (
    <svg className={`gecis-ag ${sinif}`} viewBox={kutu} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id={`${sinif}-f`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="70" /></filter>
        <mask id={`${sinif}-m`} maskUnits="userSpaceOnUse" x="0" y="-448" width="2880" height="8896">
          <rect x="0" y="-448" width="2880" height="8896" fill="#fff" />
          <rect x="-200" y="-600" width={sinif.endsWith("tel") ? 3300 : 1840} height={sinif.endsWith("tel") ? 900 : 1700} fill="#000" filter={`url(#${sinif}-f)`} />
          <rect x={sinif.endsWith("tel") ? 1200 : 960} y={sinif.endsWith("tel") ? 7880 : 7850} width={1500} height={300} fill="#000" filter={`url(#${sinif}-f)`} />
        </mask>
      </defs>
      <g mask={`url(#${sinif}-m)`}>
        {[...gecis.ag.enlem, ...gecis.ag.boylam].map(([d, yol], i) => (
          <path key={`${d}-${i}`} d={String(yol)} />
        ))}
      </g>
    </svg>
  );
}

export default function Gecis({ dil }: { dil: Dil }) {
  const { ust, serit } = METIN[dil];
  const on = dil === "tr" ? "" : "/en";
  return (
    <section className="gecis" aria-labelledby="sayfa-basligi">
      <div className="gecis-ust">
        <div className="kap">
          <h1 id="sayfa-basligi">{ust.h1}</h1>
          <p>{ust.p}</p>
          <div className="gecis-dugmeler">
            <a className="dugme dugme-beyaz" href="#iletisim">{ust.istek}</a>
            <a href={`${on}#ornek-saha`}>{ust.ornek}</a>
          </div>
        </div>
      </div>

      <div className="gecis-govde">
        <div className="gecis-resim" role="img" aria-label={serit.resim}>
          {PARCA.map((i) => (
            <picture key={i} style={{ top: `${i * 12.5}%` }}>
              <source media="(max-width: 719px)" type="image/avif" srcSet={`${K}t${i}-780.avif 780w, ${K}t${i}-1170.avif 1170w`} sizes="100vw" />
              <source media="(max-width: 719px)" srcSet={`${K}t${i}-1170.webp`} />
              <source type="image/avif" srcSet={`${K}m${i}-1440.avif 1440w, ${K}m${i}-1920.avif 1920w, ${K}m${i}-2880.avif 2880w`} sizes="max(100vw, 1200px)" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${K}m${i}-1920.webp`} alt="" width={2880} height={1056} loading={i < 2 ? "eager" : "lazy"} fetchPriority={i < 2 ? "high" : "auto"} decoding="async" />
            </picture>
          ))}
          <Ag sinif="gecis-ag-gen" kutu="0 0 2880 8448" />
          <Ag sinif="gecis-ag-tel" kutu="1480 -448 1400 8896" />
          {gecis.kenar.map(([derece, x, y, tur]) => (
            <span key={`${tur}${derece}`} className="gecis-derece" aria-hidden="true" style={{ top: `${y}%`, ...(Number(x) > 50 ? { right: 14 } : { left: 14 }) }}>
              {derece}° {tur === "enlem" ? serit.kuzey : serit.dogu}
            </span>
          ))}
          <div aria-hidden="true">
            {YERLER.map(([ad, x, y, tx, ty]) => (
              <span key={ad} className={`yer${tx === null ? " yer-gen" : ""}${x < 28 ? " yer-sol" : ""}`} style={yuzde(x, y, tx, ty)}>{ad}</span>
            ))}
            <span className="yer yer-su yer-deniz" style={yuzde(74, 6.2, 62, 11.2)}>{serit.karadeniz}</span>
            <span className="yer yer-su yer-tuz" style={yuzde(86.6, 54.7, 72.4, 57)}>{dil === "tr" ? "Tuz Gölü" : "Lake Tuz"}</span>
            <span className="yer yer-su yer-gen" style={yuzde(42.3, 73.6, null, null)}>{dil === "tr" ? "Beyşehir Gölü" : "Lake Beyşehir"}</span>
            <span className="yer yer-su yer-deniz" style={yuzde(66, 91.4, 30, 91.6)}>{serit.akdeniz}</span>
          </div>
          <span className="not-kare" aria-hidden="true" />
          <div className="gecis-perde" />
        </div>

        <Tarama enlemler={gecis.enlemler} saniyeler={gecis.saniyeler} kuzey={serit.kuzey} ondalik={dil === "tr" ? "," : "."} />

        <div className="not-sira" style={yuzde(0, 24.6, 0, 27.5, 24.6)}>
          <div className="kap">
            <div className="not not-sag">
              <h2>{serit.tek.h}</h2>
              <p>{serit.tek.p}</p>
              <p className="kucuk yalniz-genis">{serit.tek.k}</p>
            </div>
          </div>
        </div>

        <div className="not-sira" style={yuzde(0, 42.4, 0, 47.5, 43)}>
          <div className="kap">
            <IlSecici dil={dil} />
          </div>
        </div>

        <span className="not-cizgi" aria-hidden="true" />
        <div className="not-sira not-alttan" style={yuzde(0, 72.6, 0, 71.6, 72.4)}>
          <div className="kap">
            <div className="not not-sag">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/uydu/ornek/kiyi.webp" alt={serit.piksel.alt} width={900} height={600} loading="lazy" decoding="async" />
              </figure>
              <h2>{serit.piksel.h}</h2>
              <p>{serit.piksel.p}</p>
            </div>
          </div>
        </div>

        <div className="gecis-son" id="ornek-saha">
          <div className="kap">
            <h2>{serit.son.h}</h2>
            <p>{serit.son.p}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
