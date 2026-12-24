import Link from "next/link";
import { EPOSTA, METIN, type Dil } from "@/lib/site/metin";
import { getMarketplaceLinks } from "@/lib/site-config";

export default function Alt({ dil }: { dil: Dil }) {
  const m = METIN[dil].alt;
  const pazar = getMarketplaceLinks();
  return (
    <footer className="alt">
      <div className="kap alt-ic">
        <div className="alt-kim">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/onc-logo-yatay-koyu.svg" alt="ÖNC Intelligence" width={112} height={54} loading="lazy" />
          <p>{m.kim}</p>
          <p><a href={`mailto:${EPOSTA}`}>{EPOSTA}</a></p>
        </div>
        {m.kollar.map(([ad, ogeler]) => (
          <div className="alt-kol" key={ad}>
            <h2>{ad}</h2>
            <ul className="alt-liste">
              {ogeler.map(([a, h]) => (
                <li key={h}><Link href={h}>{a}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="kap alt-son">
        <p>{m.veri}</p>
        <p>
          © {new Date().getFullYear()} ÖNC Intelligence
          {pazar.length ? (
            <>
              . {m.pazar}:{" "}
              {pazar.map((p, i) => (
                <span key={p.href}>
                  {i ? ", " : ""}
                  <a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a>
                </span>
              ))}
            </>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
