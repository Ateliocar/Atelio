"use client";

import { Icone } from "@/components/anime";
import { horsVue, useReglages } from "@/lib/atelier/reglages";
import { AUTRES, COURANTS } from "@/lib/menu";
import s from "./espace.module.css";

/** Une seule page pour tout ce qui ne sert pas chaque jour. */
export default function Reglages({ aller, avis }: { aller: (r: string) => void; avis: () => void }) {
  const cachees = horsVue(useReglages());
  return (
    <div>
      <h1>Réglages</h1>
      <ul className={s.lignes}>{COURANTS.map(([r, nom, sous]) => <li key={r}><button type="button" onClick={() => aller(r)}><span><b>{nom}</b><small>{sous}</small></span><Icone d="M9 5l7 7-7 7" taille={16} /></button></li>)}</ul>
      <details className={s.autres}>
        <summary>Autres outils</summary>
        <div>{AUTRES.map(([g, , l]) => <section key={g}><h2>{g}</h2>{l.filter(([r]) => !cachees.includes(r)).map(([r, nom]) => <button key={r} type="button" onClick={() => aller(r)}>{nom}</button>)}</section>)}</div>
      </details>
      <p className={s.liens}><a href="/atelier">Voir l’atelier vu de dessus</a><button type="button" onClick={avis}>Donner mon avis sur Atelio</button></p>
    </div>
  );
}
