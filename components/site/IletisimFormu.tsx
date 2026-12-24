"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { METIN, type Dil } from "@/lib/site/metin";

type Turnstile = {
  render: (el: HTMLElement, o: { sitekey: string; callback: (t: string) => void; "expired-callback"?: () => void }) => string;
  reset?: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

type Alan = "name" | "email" | "message";

export default function IletisimFormu({ dil, turnstileSiteKey = "" }: { dil: Dil; turnstileSiteKey?: string }) {
  const m = METIN[dil].form;
  const kok = useId();
  const [bekle, setBekle] = useState(false);
  const [sonuc, setSonuc] = useState<{ tur: "tamam" | "hata"; metin: string } | null>(null);
  const [hata, setHata] = useState<Partial<Record<Alan, string>>>({});
  const [belirtec, setBelirtec] = useState("");
  const kutu = useRef<HTMLDivElement>(null);
  const kutuNo = useRef<string | null>(null);

  useEffect(() => {
    if (!turnstileSiteKey || !kutu.current) return;
    let iptal = false;
    const ciz = () => {
      if (iptal || !kutu.current || !window.turnstile || kutuNo.current) return;
      kutuNo.current = window.turnstile.render(kutu.current, { sitekey: turnstileSiteKey, callback: setBelirtec, "expired-callback": () => setBelirtec("") });
    };
    let s = document.querySelector<HTMLScriptElement>('script[data-turnstile="1"]');
    if (!s) {
      s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.dataset.turnstile = "1";
      document.body.appendChild(s);
    }
    if (window.turnstile) ciz();
    else s.addEventListener("load", ciz, { once: true });
    return () => {
      iptal = true;
    };
  }, [turnstileSiteKey]);

  async function gonder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = new FormData(f);
    const al = (a: string) => String(d.get(a) ?? "").trim();
    const h: Partial<Record<Alan, string>> = {};
    if (al("name").length < 2) h.name = m.adHata;
    if (!/^\S+@\S+\.\S{2,}$/.test(al("email"))) h.email = m.epostaHata;
    if (al("message").length < 10) h.message = m.mesajHata;
    setHata(h);
    setSonuc(null);
    const ilk = (["name", "email", "message"] as Alan[]).find((a) => h[a]);
    if (ilk) {
      f.querySelector<HTMLElement>(`[name="${ilk}"]`)?.focus();
      return;
    }
    if (turnstileSiteKey && !belirtec) {
      setSonuc({ tur: "hata", metin: m.dogrula });
      return;
    }
    const konum = al("konum");
    setBekle(true);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: al("name"),
          email: al("email"),
          company: al("company"),
          phone: al("phone"),
          message: konum ? `${al("message")}\n\nSahanın konumu: ${konum}` : al("message"),
          company_website: al("company_website"),
          turnstileToken: belirtec,
        }),
      });
      const y = (await r.json().catch(() => ({}))) as { ok?: boolean };
      if (!r.ok || !y.ok) throw new Error("iletilemedi");
      setSonuc({ tur: "tamam", metin: m.tamam });
      f.reset();
    } catch {
      setSonuc({ tur: "hata", metin: m.hata });
    } finally {
      setBekle(false);
      setBelirtec("");
      if (kutuNo.current) window.turnstile?.reset?.(kutuNo.current);
    }
  }

  const ozellik = (a: Alan) => ({ id: `${kok}${a}`, name: a, "aria-invalid": hata[a] ? true : undefined, "aria-describedby": hata[a] ? `${kok}${a}-hata` : undefined });
  const uyari = (a: Alan) => (hata[a] ? <p className="hata" id={`${kok}${a}-hata`}>{hata[a]}</p> : null);

  return (
    <form className="form" onSubmit={gonder} noValidate>
      <div className="form-bal" aria-hidden="true">
        <label htmlFor={`${kok}web`}>Web</label>
        <input id={`${kok}web`} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor={`${kok}name`}>{m.ad}</label>
        <input {...ozellik("name")} autoComplete="name" required maxLength={120} />
        {uyari("name")}
      </div>
      <div>
        <label htmlFor={`${kok}email`}>{m.eposta}</label>
        <input {...ozellik("email")} type="email" inputMode="email" autoComplete="email" required maxLength={200} />
        {uyari("email")}
      </div>
      <div>
        <label htmlFor={`${kok}company`}>{m.sirket} <small>{m.istege}</small></label>
        <input id={`${kok}company`} name="company" autoComplete="organization" maxLength={200} />
      </div>
      <div>
        <label htmlFor={`${kok}phone`}>{m.telefon} <small>{m.istege}</small></label>
        <input id={`${kok}phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div className="form-tam">
        <label htmlFor={`${kok}konum`}>{m.konum} <small>{m.istege}</small></label>
        <input id={`${kok}konum`} name="konum" maxLength={400} aria-describedby={`${kok}konum-not`} />
        <p className="yardim" id={`${kok}konum-not`}>{m.konumNot}</p>
      </div>
      <div className="form-tam">
        <label htmlFor={`${kok}message`}>{m.mesaj}</label>
        <textarea {...ozellik("message")} required maxLength={4500} rows={5} />
        {uyari("message")}
      </div>
      {turnstileSiteKey ? <div className="form-tam" ref={kutu} style={{ minHeight: 65 }} /> : null}
      <div className="form-tam">
        <button className="dugme" type="submit" disabled={bekle}>{bekle ? m.gonderiliyor : m.gonder}</button>
      </div>
      <div className="form-tam" role="status">
        {sonuc ? <p className="form-sonuc" data-tur={sonuc.tur}>{sonuc.metin}</p> : null}
      </div>
    </form>
  );
}
