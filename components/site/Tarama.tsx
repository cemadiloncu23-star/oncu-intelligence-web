"use client";

import { useEffect, useRef } from "react";

type P = { enlemler: number[]; saniyeler: number[]; kuzey: string; ondalik: string };

const ara = (d: number[], f: number) => {
  const x = Math.min(1, Math.max(0, f)) * (d.length - 1);
  const i = Math.min(d.length - 2, Math.floor(x));
  return d[i] + (d[i + 1] - d[i]) * (x - i);
};

/** Ekranın ortasındaki satır: uydunun o an taradığı çizgi. Kaydırdıkça saat ve enlem gerçek değerinden okunur. */
export default function Tarama({ enlemler, saniyeler, kuzey, ondalik }: P) {
  const iz = useRef<HTMLDivElement>(null);
  const satir = useRef<HTMLDivElement>(null);
  const cizgi = useRef<HTMLDivElement>(null);
  const saat = useRef<HTMLSpanElement>(null);
  const yer = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let sira = 0;
    const olc = () => {
      sira = 0;
      const a = iz.current?.getBoundingClientRect();
      if (!a || !satir.current || !saat.current || !yer.current) return;
      const f = (window.innerHeight * 0.58 - a.top) / a.height;
      const acik = f > 0.19 && f < 0.985;
      satir.current.dataset.acik = acik ? "1" : "0";
      if (cizgi.current) cizgi.current.dataset.acik = satir.current.dataset.acik;
      if (!acik) return;
      const s = Math.round(ara(saniyeler, f));
      const iki = (n: number) => String(n).padStart(2, "0");
      saat.current.textContent = `${iki(Math.floor(s / 3600))}:${iki(Math.floor((s % 3600) / 60))}:${iki(s % 60)}`;
      yer.current.textContent = `${ara(enlemler, f).toFixed(2).replace(".", ondalik)}° ${kuzey}`;
    };
    const iste = () => {
      if (!sira) sira = requestAnimationFrame(olc);
    };
    olc();
    window.addEventListener("scroll", iste, { passive: true });
    window.addEventListener("resize", iste);
    return () => {
      window.removeEventListener("scroll", iste);
      window.removeEventListener("resize", iste);
      if (sira) cancelAnimationFrame(sira);
    };
  }, [enlemler, saniyeler, kuzey, ondalik]);

  return (
    <>
      <div className="tarama-iz" ref={iz} aria-hidden="true">
        <div className="tarama tarama-cizgi" ref={cizgi} />
      </div>
      <div className="tarama-iz tarama-on" aria-hidden="true">
        <div className="tarama" ref={satir}>
          <div className="tarama-ic">
            <span ref={saat} />
            <span ref={yer} />
          </div>
        </div>
      </div>
    </>
  );
}
