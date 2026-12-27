"use client";

import { Icone, useVu } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import s from "./reunis.module.css";

const PAPIERS = [
  ["Le carnet du comptoir", "4L, M. L., freins ?"],
  ["Le tableau de l’atelier", "Pont 3 : 4L"],
  ["Le mot sur le pare-brise", "Rappeler le client !"],
  ["La facture de pièces", "Plaquettes, 62,40 €"],
  ["Les SMS du téléphone", "« Elle est prête ? »"],
];

/** Ce qui est éparpillé dans un garage se range dans un seul dossier. */
export default function Reunis() {
  return (
    <div ref={useVu<HTMLDivElement>()} className={s.reunis}>
      {PAPIERS.map(([t, d], i) => <div key={t} className={s.papier} data-n={i}><small>{t}</small><p>{d}</p></div>)}
      <div className={s.dossier}>
        <header><div><b>4L GTL</b><small>FG-482-KL, Patrick L.</small></div><Cle n={4} /></header>
        <ul>{["Ce que le client a remarqué", "Le devis et son accord", "Les pièces et leur facture", "Les points de contrôle", "Les messages au client"].map((x) => <li key={x}><Icone d="M5 12.5l4.6 4.5L19 7.5" taille={17} />{x}</li>)}</ul>
      </div>
    </div>
  );
}
