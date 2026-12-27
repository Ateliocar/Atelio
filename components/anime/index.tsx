"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import s from "./anime.module.css";

const calme = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Marque un élément « en attente » tant qu'il est sous l'écran, puis le découvre au défilement. Sans JavaScript, il est visible. */
export function useVu<T extends HTMLElement>() {
  const el = useRef<T>(null);
  useLayoutEffect(() => {
    const e = el.current!;
    if (calme() || e.getBoundingClientRect().top < innerHeight * 0.92) { e.dataset.vu = ""; return; }
    e.dataset.attend = "";
    const o = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting && x.boundingClientRect.top > 0) return;
      delete e.dataset.attend;
      e.dataset.vu = "";
      o.disconnect();
    }, { rootMargin: "0px 0px -12% 0px" });
    o.observe(e);
    return () => o.disconnect();
  }, []);
  return el;
}

/** Un bloc qui monte à sa place quand il arrive à l'écran. */
export function Apparait({ children, delai = 0, className = "" }: { children: React.ReactNode; delai?: number; className?: string }) {
  return <div ref={useVu<HTMLDivElement>()} className={`${s.apparait} ${className}`} style={delai ? { transitionDelay: `${delai}ms` } : undefined}>{children}</div>;
}

/** Un titre dont les mots se posent l'un après l'autre, quand il arrive à l'écran. */
export function Mots({ children, delai = 0 }: { children: string; delai?: number }) {
  return <span ref={useVu<HTMLSpanElement>()} className={s.mots} aria-label={children} role="text">{children.split(" ").map((m, i) => <span key={i} aria-hidden="true"><span className={s.mot} style={{ animationDelay: `${delai + i * 65}ms` }}>{m}</span> </span>)}</span>;
}

/** L'ouverture : le logo se trace, l'aiguille monte, le nom s'élargit. Une fois par visite, et sans bloquer la page. */
export function Ouverture({ cle, texte }: { cle: "site" | "garage" | "client"; texte: string }) {
  const [la, setLa] = useState(true);
  useLayoutEffect(() => {
    const vu = `atelio-vu-${cle}`, passe = () => { try { return !!sessionStorage.getItem(vu); } catch { return false; } };
    if (calme() || passe()) { setLa(false); return; }
    const h = setTimeout(() => { setLa(false); try { sessionStorage.setItem(vu, "1"); } catch { /* rejouée à la page suivante */ } }, 1750);
    return () => clearTimeout(h);
  }, [cle]);
  if (!la) return null;
  return (
    <div className={s.ouverture} data-cle={cle} role="status">
      <svg width="84" height="84" viewBox="0 0 40 40" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="20" cy="20" r="18" stroke="var(--laiton)" strokeWidth="1.6" pathLength="1" />
        <path d="M12.5 29 L20 11.5 L27.5 29" stroke="var(--plein)" strokeWidth="3" pathLength="1" />
        <path className={s.aiguille} d="M20 23.5 V14" stroke="var(--laiton)" strokeWidth="1.8" />
        <circle className={s.axe} cx="20" cy="23.5" r="1.8" fill="var(--laiton)" />
      </svg>
      <b aria-hidden="true">Atelio</b>
      <span>{texte}</span>
      <i />
    </div>
  );
}

/** Un nombre qui monte jusqu'à sa valeur quand il apparaît. Garde le texte autour (« 38 420 € »). */
export function Compteur({ children }: { children: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const e = el.current!, m = children.match(/^(\D*?)(\d[\d\s\u202f\u00a0]*)(,\d+)?(.*)$/s);
    if (!m || calme()) return;
    const fin = +(m[2].replace(/\D/g, "") + (m[3] ?? "").replace(",", ".")), dec = m[3] ? m[3].length - 1 : 0;
    let im = 0;
    const o = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const pas = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100), v = fin * (1 - (1 - k) ** 4);
        e.textContent = k < 1 ? m[1] + v.toLocaleString("fr", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (/\s$/.test(m[2]) ? " " : "") + m[4] : children;
        if (k < 1) im = requestAnimationFrame(pas);
      };
      im = requestAnimationFrame(pas);
    });
    o.observe(e);
    return () => { o.disconnect(); cancelAnimationFrame(im); e.textContent = children; };
  }, [children]);
  return <span ref={el} className={s.nombre}>{children}</span>;
}

/** La pastille qui glisse sous l'onglet choisi. À poser en dernier dans un groupe de boutons marqué « data-onglets ». */
export function Pastille() {
  const el = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const p = el.current!, g = p.parentElement!;
    let avant: number[] | null = null;
    const place = () => {
      const b = g.querySelector<HTMLElement>(':scope > :is([aria-pressed="true"], [aria-selected="true"], [aria-current])');
      p.style.opacity = b ? "1" : "0";
      if (!b) { avant = null; return; }
      const a = [b.offsetLeft, b.offsetTop, b.offsetWidth, b.offsetHeight];
      if (avant && avant.every((x, i) => x === a[i])) return;
      // Elle s'étire dans le sens de la marche avant de reprendre sa taille.
      if (avant && !calme()) {
        const v = Math.abs(a[1] - avant[1]) > Math.abs(a[0] - avant[0]);
        p.animate([{ scale: "1 1" }, { scale: v ? "0.94 1.18" : "1.18 0.86", offset: 0.35 }, { scale: "1 1" }], { duration: 620, easing: "ease-out" });
      } else p.style.transition = "none";
      p.style.translate = `${a[0]}px ${a[1]}px`; p.style.width = `${a[2]}px`; p.style.height = `${a[3]}px`;
      if (!avant) { void p.offsetWidth; p.style.transition = ""; }
      avant = a;
    };
    place();
    const m = new MutationObserver(place), r = new ResizeObserver(place);
    m.observe(g, { attributes: true, subtree: true, childList: true, attributeFilter: ["aria-pressed", "aria-selected", "aria-current"] });
    r.observe(g);
    document.fonts?.ready.then(place);
    return () => { m.disconnect(); r.disconnect(); };
  }, []);
  return <i ref={el} className="pastille" aria-hidden="true" />;
}

/** Un « j'aime » qui se remplit comme un verre. */
export function CoeurLiquide({ nom, plein, auClic, texte }: { nom: string; plein?: boolean; auClic?: (oui: boolean) => void; texte?: [non: string, oui: string] }) {
  const [oui, setOui] = useState(!!plein);
  return (
    <button type="button" className={s.coeur} aria-pressed={oui} aria-label={nom} onClick={() => { setOui(!oui); auClic?.(!oui); }}>
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <defs><clipPath id="coeur-forme"><path d="M12 20.3 4.6 13a4.9 4.9 0 0 1 0-7 5 5 0 0 1 7 0l.4.5.4-.5a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 7z" /></clipPath></defs>
        <g clipPath="url(#coeur-forme)"><g className={s.niveau}><path className={s.vague} d="M-24 6q3-2.4 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0v26h-60z" /></g></g>
        <path d="M12 20.3 4.6 13a4.9 4.9 0 0 1 0-7 5 5 0 0 1 7 0l.4.5.4-.5a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 7z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
      {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ "--a": `${i * 60}deg` } as React.CSSProperties} />)}
      {texte ? <span>{oui ? texte[1] : texte[0]}</span> : null}
    </button>
  );
}

/** Un bouton qui devient sa propre barre de progression, puis dit que c'est fait. */
export function BoutonBarre({ children, fini, faire, dejaFait, duree = 1300, className = "", style }: { children: React.ReactNode; fini: string; faire: () => void | Promise<unknown>; dejaFait?: boolean; duree?: number; className?: string; style?: React.CSSProperties }) {
  const [e, setE] = useState<"pret" | "cours" | "fait">(dejaFait ? "fait" : "pret");
  const la = useRef(true);
  useEffect(() => { la.current = true; return () => { la.current = false; }; }, []);
  useEffect(() => { setE((x) => (dejaFait ? "fait" : x === "fait" ? "pret" : x)); }, [dejaFait]);
  const go = async () => {
    if (e !== "pret") return;
    setE("cours");
    try { await new Promise((ok) => setTimeout(ok, calme() ? 0 : duree)); await faire(); if (la.current) setE("fait"); }
    catch { if (la.current) setE("pret"); }
  };
  return (
    <button type="button" className={`${s.barre} ${className}`} data-etat={e} aria-busy={e === "cours"} onClick={go} style={{ "--duree": `${duree}ms`, ...style } as React.CSSProperties}>
      <span className={s.lib}>{children}</span>
      <span className={s.fait}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.6 4.5L19 7.5" pathLength="1" /></svg>{e === "fait" ? fini : ""}</span>
      <i />
    </button>
  );
}

/** Un bouton rond qui se déplie en menu. */
export function BoutonMenu({ nom, choix, children }: { nom: string; choix: { nom: string; icone: string; faire: () => void }[]; children: React.ReactNode }) {
  const [o, setO] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!o) return;
    const f = (e: PointerEvent) => { if (!el.current?.contains(e.target as Node)) setO(false); };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopImmediatePropagation(); setO(false); } };
    addEventListener("pointerdown", f); addEventListener("keydown", k, true);
    return () => { removeEventListener("pointerdown", f); removeEventListener("keydown", k, true); };
  }, [o]);
  return (
    <div ref={el} className={s.menu} data-ouvert={o} style={{ "--n": choix.length } as React.CSSProperties}>
      <div className={s.fond} />
      <button type="button" className={s.rond} aria-expanded={o} aria-label={nom} onClick={() => setO(!o)}>{children}</button>
      <ul inert={!o}>{choix.map((c, i) => <li key={c.nom} style={{ "--i": i } as React.CSSProperties}><button type="button" onClick={() => { setO(false); c.faire(); }}><Icone d={c.icone} />{c.nom}</button></li>)}</ul>
    </div>
  );
}

/** Une loupe qui se déplie en champ de recherche. */
export function RechercheDepliee({ nom, chercher }: { nom: string; chercher: (q: string) => { nom: string; sous: string; icone?: string; faire: () => void }[] }) {
  const [o, setO] = useState(false);
  const [q, setQ] = useState("");
  const champ = useRef<HTMLInputElement>(null), el = useRef<HTMLFormElement>(null);
  const l = o && q.trim() ? chercher(q.trim()).slice(0, 6) : [];
  const fermer = () => { setO(false); setQ(""); champ.current?.blur(); };
  useEffect(() => {
    if (!o) return;
    const f = (e: PointerEvent) => { if (!el.current?.contains(e.target as Node)) fermer(); };
    addEventListener("pointerdown", f);
    return () => removeEventListener("pointerdown", f);
  }, [o]);
  return (
    <form ref={el} role="search" className={s.recherche} data-ouvert={o} onSubmit={(e) => { e.preventDefault(); if (l[0]) { l[0].faire(); fermer(); } }} onKeyDown={(e) => { if (e.key === "Escape" && o) { e.stopPropagation(); e.nativeEvent.stopImmediatePropagation(); fermer(); } }}>
      <button type="button" className={s.rond} aria-expanded={o} aria-label={o ? "Fermer la recherche" : nom} onClick={() => { if (o) fermer(); else { setO(true); setTimeout(() => champ.current?.focus(), 60); } }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
      </button>
      <input ref={champ} value={q} onChange={(e) => setQ(e.target.value)} placeholder={nom} aria-label={nom} tabIndex={o ? 0 : -1} enterKeyHint="search" />
      {o && q.trim() ? <ul>{l.length ? l.map((x, i) => <li key={x.nom + x.sous} style={{ "--i": i } as React.CSSProperties}><button type="button" onClick={() => { x.faire(); fermer(); }}>{x.icone ? <Icone d={x.icone} /> : null}<span><b>{x.nom}</b><small>{x.sous}</small></span></button></li>) : <li className={s.rien}>Rien à ce nom.</li>}</ul> : null}
    </form>
  );
}

export function Icone({ d, taille = 20 }: { d: string; taille?: number }) {
  return <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

/** Le squelette d'un contenu qui arrive. */
export function Squelette({ lignes = 4 }: { lignes?: number }) {
  return <div className={s.squelette} role="status" aria-label="Chargement">{Array.from({ length: lignes }, (_, i) => <i key={i} style={{ width: `${[62, 100, 88, 74, 94][i % 5]}%`, animationDelay: `${i * 90}ms` }} />)}</div>;
}
