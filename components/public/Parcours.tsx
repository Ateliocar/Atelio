"use client";

import { useEffect, useRef, useState } from "react";
import { Compteur, Icone } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import { Qr } from "@/components/comptoir/Etiquette";
import s from "./parcours.module.css";

const COCHE = "M5 12.5l4.6 4.5L19 7.5";
const TEMPS: { nom: string; texte: string; image: () => React.ReactNode }[] = [
  { nom: "Arrivée", texte: "Vous tapez la plaque et notez ce que le client a remarqué. Les clés reçoivent un numéro et un QR code.", image: Arrivee },
  { nom: "Devis", texte: "Le devis se fait sur place ou pendant l’appel. Les pièces à commander s’ajoutent toutes seules.", image: Devis },
  { nom: "Travaux", texte: "Le mécanicien scanne la clé, contrôle la voiture point par point et signale ce qui reste à faire.", image: Travaux },
  { nom: "Départ", texte: "Le client est prévenu, il paie, signe et reprend ses clés. Son dossier reste sur son compte.", image: Depart },
];
const DUREE = 6000;

/** Les quatre temps, montrés l'un après l'autre. Le défilé s'arrête dès qu'on en choisit un. */
export default function Parcours() {
  const [t, setT] = useState(0), [seul, setSeul] = useState(false), el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = new IntersectionObserver(([e]) => setSeul(e.isIntersecting), { threshold: 0.35 });
    o.observe(el.current!);
    return () => o.disconnect();
  }, []);
  const [choisi, setChoisi] = useState(false), marche = seul && !choisi;
  useEffect(() => {
    if (!marche) return;
    const h = setTimeout(() => setT((x) => (x + 1) % TEMPS.length), DUREE);
    return () => clearTimeout(h);
  }, [marche, t]);
  const Image = TEMPS[t].image;
  return (
    <div ref={el} className={s.parcours}>
      <ol>{TEMPS.map((x, i) => (
        <li key={x.nom} data-ici={i === t}>
          <button type="button" aria-expanded={i === t} onClick={() => { setT(i); setChoisi(true); }}><i>{i + 1}</i><b>{x.nom}</b></button>
          <div><p>{x.texte}</p></div>
          <u data-marche={marche && i === t} style={{ animationDuration: `${DUREE}ms` }} />
        </li>
      ))}</ol>
      <div className={s.ecran} aria-hidden="true"><div key={t} className={s.vue}><Image /></div></div>
    </div>
  );
}

function Arrivee() {
  return (
    <>
      <div className={s.carte}>
        <div className={s.plaque}><u>F</u><b>{"FG-482-KL".split("").map((c, i) => <span key={i} style={{ animationDelay: `${300 + i * 75}ms` }}>{c}</span>)}</b></div>
        <p className={s.legende}>Ce que le client a remarqué</p>
        <div className={s.puces}>{["Bruit", "Freinage", "Voyant allumé", "Fuite"].map((x, i) => <span key={x} data-oui={i === 1}>{x}</span>)}</div>
        <p className={s.saisie}>Elle tire à gauche quand je freine.</p>
      </div>
      <div className={s.etiquette}><Qr n={4} /><b>4</b></div>
    </>
  );
}

function Devis() {
  return (
    <div className={s.carte}>
      <header><b>Devis, 4L GTL</b><Cle n={4} /></header>
      <ul className={s.lignes}>{[["Plaquettes avant", "148 €"], ["Vidange et filtre", "89 €"], ["Géométrie", "81 €"]].map(([n, p], i) => <li key={n} style={{ animationDelay: `${250 + i * 160}ms` }}><span>{n}</span><b>{p}</b></li>)}</ul>
      <p className={s.total}><span>Total TTC</span><b><Compteur>318 €</Compteur></b></p>
      <p className={s.accord}><Icone d={COCHE} taille={18} />Accord donné au téléphone</p>
    </div>
  );
}

function Travaux() {
  const P = [["Disques avant", "Bon", "bon"], ["Plaquettes avant", "À faire", "changer"], ["Pneus arrière", "À surveiller", "surveiller"], ["Pare-brise", "Bon", "bon"], ["Éclairage", "Bon", "bon"]];
  return (
    <div className={s.telephone}>
      <header><div><b>4L GTL</b><small>Points de contrôle</small></div><Cle n={4} /></header>
      <ul>{P.map(([n, e, c], i) => <li key={n} data-etat={c} style={{ animationDelay: `${300 + i * 260}ms` }}><span>{n}</span><b>{e}</b></li>)}</ul>
    </div>
  );
}

function Depart() {
  return (
    <>
      <div className={s.carte}>
        <header><b>Remise des clés</b><Cle n={4} /></header>
        <p className={s.accord}><Icone d={COCHE} taille={18} />318 € payés par carte</p>
        <p className={s.accord}><Icone d={COCHE} taille={18} />Étiquette retirée du trousseau</p>
        <p className={s.legende}>Signature du client</p>
        <svg className={s.signature} viewBox="0 0 300 80" fill="none" strokeLinecap="round" strokeLinejoin="round"><path pathLength="1" d="M18 56c14-36 30-50 36-38s-16 44-22 44 24-30 38-30-2 26 10 26 14-24 24-24-4 24 8 24 12-38 24-50-8 50 6 50 16-24 28-24-6 22 6 22 26-14 60-28" /></svg>
      </div>
      <div className={s.message}><small>Message au client</small>Bonjour, votre 4L GTL est prête. Vous pouvez venir la chercher.</div>
    </>
  );
}
