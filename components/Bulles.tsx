"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReglages } from "@/lib/atelier/reglages";
import { abonnerBulles, lireBulles, retirer, type Bulle } from "@/lib/bulles";
import Marque from "./Marque";
import s from "./bulles.module.css";

const aucune: Bulle[] = [];

/** Les notifications, affichées une seule fois pour tout le site (voir app/layout.tsx). */
export default function Bulles() {
  const l = useSyncExternalStore(abonnerBulles, lireBulles, () => aucune);
  return <div className={s.pile} role="status" aria-live="polite">{l.map((b, i) => <Une key={b.cle} b={b} rang={i} />)}</div>;
}

function Une({ b, rang }: { b: Bulle; rang: number }) {
  const r = useReglages();
  const [sort, setSort] = useState(false);
  const [tire, setTire] = useState(0);
  const pris = useRef<number | null>(null);
  const survol = useRef(false);
  const partir = () => { setSort(true); setTimeout(() => retirer(b.cle), 320); };
  useEffect(() => {
    if (!b.duree) return;
    // Le compte à rebours s'arrête tant qu'on la lit.
    let reste = b.duree;
    const t = setInterval(() => { if (!survol.current && !document.hidden && (reste -= 200) <= 0) { clearInterval(t); partir(); } }, 200);
    return () => clearInterval(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={s.bulle} data-sort={sort} style={{ "--rang": rang, "--tire": `${tire}px`, zIndex: 3 - rang } as React.CSSProperties} data-tire={tire !== 0}
      onPointerEnter={() => { survol.current = true; }} onPointerLeave={() => { survol.current = false; }}
      onPointerDown={(e) => { pris.current = e.clientY; }}
      onPointerMove={(e) => { if (pris.current === null) return; const d = e.clientY - pris.current; if (Math.abs(d) > 5) { e.currentTarget.setPointerCapture(e.pointerId); setTire(d < 0 ? d : d ** 0.7); } }}
      onPointerUp={() => { pris.current = null; if (tire < -28) partir(); setTire(0); }} onPointerCancel={() => { pris.current = null; setTire(0); }}>
      <button type="button" className={s.corps} onClick={() => { if (Math.abs(tire) < 6) { b.auClic?.(); partir(); } }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className={s.icone}>{b.salle ? <img src={`/atelier/portraits/${r.visages[b.salle]}.webp`} alt="" width={40} height={40} /> : <Marque taille={26} />}</span>
        <span className={s.texte}><b>{b.titre}</b><span>{b.texte}</span></span>
        <small>maintenant</small>
      </button>
      {b.actions ? <div className={s.actions}>{b.actions.map((a) => <button key={a.libelle} type="button" data-fort={a.fort} onClick={() => { a.faire(); partir(); }}>{a.libelle}</button>)}</div> : null}
    </div>
  );
}
