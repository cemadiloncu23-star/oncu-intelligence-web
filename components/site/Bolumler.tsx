import Link from "next/link";
import cizim from "@/lib/uydu/cizim.json";
import { METIN, type Dil } from "@/lib/site/metin";
import { getTurnstileSiteKey } from "@/lib/site-config";
import IletisimFormu from "./IletisimFormu";

export function Bulgular({ dil }: { dil: Dil }) {
  const m = METIN[dil].bulgu;
  return (
    <section className="bolum bulgular" id="neleri-bulur" aria-labelledby="bulgu-basligi">
      <div className="kap">
        <div className="bolum-bas">
          <h2 id="bulgu-basligi">{m.h}</h2>
          <p>{m.p}</p>
        </div>
        <div className="bulgu-liste">
          {m.liste.map((b) => (
            <article className="bulgu" key={b.id}>
              <div className="bulgu-yazi">
                <h3>{b.ad}</h3>
                <p>{b.metin}</p>
                <dl>
                  {[...b.bilgi, [m.ornek, b.yer]].map(([a, d]) => (
                    <div key={a}><dt>{a}</dt><dd>{d}</dd></div>
                  ))}
                </dl>
              </div>
              <div className="bulgu-resim" style={{ "--adet": b.kareler.length } as React.CSSProperties}>
                {b.kareler.map((k) => (
                  <figure key={k.dosya}>
                    <div className="bulgu-kare">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/uydu/ornek/${k.dosya}.webp`} alt={`${b.yer}, ${k.tarih}. ${k.not}`} width={960} height={640} loading="lazy" decoding="async" />
                      {k.cizim ? (
                        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                          <path className="cizim-koyu" d={cizim[k.cizim]} />
                          <path className="cizim-bulgu" d={cizim[k.cizim]} />
                        </svg>
                      ) : null}
                    </div>
                    <figcaption><strong>{k.tarih}</strong>{k.not}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Panel({ dil }: { dil: Dil }) {
  const m = METIN[dil].panel;
  return (
    <section className="bolum panel-bolum" id="panel" aria-labelledby="panel-basligi">
      <div className="kap">
        <div className="bolum-bas">
          <h2 id="panel-basligi">{m.h}</h2>
          <p>{m.p}</p>
        </div>
        <figure className="panel-resim">
          <picture>
            <source media="(max-width: 719px)" type="image/avif" srcSet="/panel/panel-dar-780.avif 780w, /panel/panel-dar-1170.avif 1170w" sizes="calc(100vw - 40px)" width={1170} height={1936} />
            <source media="(max-width: 719px)" type="image/webp" srcSet="/panel/panel-dar-1170.webp" width={1170} height={1936} />
            <source type="image/avif" srcSet="/panel/panel-1360.avif 1360w, /panel/panel-2496.avif 2496w" sizes="(min-width: 1380px) 1248px, 90vw" />
            <img src="/panel/panel-2496.webp" alt={m.alt} width={2496} height={1560} loading="lazy" decoding="async" />
          </picture>
          <figcaption>{m.not}</figcaption>
        </figure>
        <div className="panel-alt">
          {m.ozellik.map(([a, b], i) => (
            <div key={a}>
              <h3>{a}</h3>
              <p>{b}</p>
              {i === 2 ? <Link className="metin-bag" href="/ornek-rapor">{m.bag}</Link> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Arazi({ dil }: { dil: Dil }) {
  const m = METIN[dil].arazi;
  return (
    <section className="bolum" id="arazi" aria-labelledby="arazi-basligi">
      <div className="kap iki">
        <div className="bolum-bas">
          <h2 id="arazi-basligi">{m.h}</h2>
          <p>{m.p}</p>
          <Link className="metin-bag" href="/ornek-rapor#fizibilite">{m.bag}</Link>
        </div>
        <table className="tablo">
          <thead>
            <tr><th scope="col">{m.bas[0]}</th><th scope="col">{m.bas[1]}</th><th scope="col" className="say">{m.bas[2]}</th></tr>
          </thead>
          <tbody>
            {m.satir.map(([a, b, c]) => (
              <tr key={a}><th scope="row">{a}</th><td>{b}</td><td className="say" data-ad={m.bas[2]}>{c}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Sinirlar({ dil }: { dil: Dil }) {
  const m = METIN[dil].sinir;
  return (
    <section className="sinir" id="sinirlar" aria-labelledby="sinir-basligi">
      <div className="kap">
        <figure className="sinir-resim">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/uydu/ornek/bulut.webp" alt={m.alt} width={1920} height={800} loading="lazy" decoding="async" />
            <svg viewBox="0 0 1920 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path className="cizim-koyu" d={cizim.bulut} />
              <path className="cizim-sinir" d={cizim.bulut} />
            </svg>
          </div>
          <figcaption>{m.not}</figcaption>
        </figure>
        <div className="bolum-bas">
          <h2 id="sinir-basligi">{m.h}</h2>
          <p>{m.p}</p>
        </div>
        <dl className="sinir-liste">
          {m.liste.map(([a, b]) => (
            <div key={a}><dt>{a}</dt><dd>{b}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function VeriKaynaklari({ dil }: { dil: Dil }) {
  const m = METIN[dil].veri;
  return (
    <section className="bolum" id="veri" aria-labelledby="veri-basligi">
      <div className="kap iki">
        <div className="bolum-bas">
          <h2 id="veri-basligi">{m.h}</h2>
          <p>{m.p}</p>
        </div>
        <table className="tablo">
          <thead>
            <tr><th scope="col">{m.bas[0]}</th><th scope="col">{m.bas[1]}</th><th scope="col" className="say">{m.bas[2]}</th></tr>
          </thead>
          <tbody>
            {m.satir.map(([a, b, c]) => (
              <tr key={a}><th scope="row">{a}</th><td>{b}</td><td className="say" data-ad={m.bas[2]}>{c}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Basla({ dil }: { dil: Dil }) {
  const m = METIN[dil].basla;
  return (
    <section className="bolum basla" id="iletisim" aria-labelledby="basla-basligi">
      <div className="kap iki">
        <div>
          <div className="bolum-bas">
            <h2 id="basla-basligi">{m.h}</h2>
            <p>{m.p}</p>
          </div>
          <ol className="adimlar">
            {m.adim.map(([a, b], i) => (
              <li key={a}>
                <span className="no" aria-hidden="true">{i + 1}</span>
                <div><strong>{a}</strong><span>{b}</span></div>
              </li>
            ))}
          </ol>
        </div>
        <IletisimFormu dil={dil} turnstileSiteKey={getTurnstileSiteKey()} />
      </div>
    </section>
  );
}
