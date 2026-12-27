"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import s from "./scene.module.css";

const TEMPS = [
  { nom: "Arrivée", icone: "M4 16v-4l2-6h12l2 6v4zM4 12h16M6 16v3M18 16v3", qui: "Au comptoir", texte: "La voiture reçoit la clé 4" },
  { nom: "Devis", icone: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5", qui: "Patrick L.", texte: "Devis accepté au téléphone" },
  { nom: "Travaux", icone: "M14.5 6.5a4 4 0 0 0 5 5L11 20l-4-4zM4 20l3-4", qui: "Hugo, mécanicien", texte: "Clé 4 scannée, contrôle en cours" },
  { nom: "Départ", icone: "M5 12.5l4.6 4.5L19 7.5", qui: "Patrick L.", texte: "« Votre 4L GTL est prête »" },
];

/** Une voiture avance dans le garage, de l'arrivée au départ, et son dossier se remplit avec elle. */
export default function Scene() {
  const [t, setT] = useState(0), el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(3); return; }
    let vu = true;
    const o = new IntersectionObserver(([e]) => { vu = e.isIntersecting; });
    o.observe(el.current!);
    const h = setInterval(() => { if (vu && !document.hidden) setT((x) => (x + 1) % 4); }, 2900);
    return () => { clearInterval(h); o.disconnect(); };
  }, []);
  return (
    <div ref={el} className={s.scene} data-temps={t} role="img" aria-label="Une 4L avance dans le garage : arrivée, devis, travaux, départ. Son dossier se remplit à chaque étape.">
      <div className={s.dossier} aria-hidden="true">
        <header><div><b>4L GTL</b><small>Patrick L.</small></div><Cle n={4} /></header>
        <ol>{TEMPS.map((x, i) => <li key={x.nom} data-etat={i < t ? "fait" : i === t ? "ici" : "apres"}><i><Icone d={i < t ? "M5 12.5l4.6 4.5L19 7.5" : x.icone} taille={16} /></i>{x.nom}</li>)}</ol>
      </div>
      <div key={t} className={s.bulle} aria-hidden="true"><i><Icone d={TEMPS[t].icone} taille={19} /></i><div><b>{TEMPS[t].qui}</b><span>{TEMPS[t].texte}</span></div></div>
      <div className={s.piste} aria-hidden="true">
        {TEMPS.map((x, i) => <span key={x.nom} data-ici={i === t}>{x.nom}</span>)}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className={s.voiture}><img src="/atelier/plan/voiture-4l.webp" alt="" width={400} height={800} /></div>
      </div>
    </div>
  );
}
