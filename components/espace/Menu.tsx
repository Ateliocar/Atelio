"use client";

import { Icone, Pastille } from "@/components/anime";
import Marque from "@/components/Marque";
import { useReglages } from "@/lib/atelier/reglages";
import { entreeDe, MENU, REGLAGES } from "@/lib/menu";
import s from "./espace.module.css";

/** Le menu du garage : à gauche sur un ordinateur, en bas sur un téléphone. */
export default function Menu({ rubrique, aller }: { rubrique: string; aller: (r: string) => void }) {
  const { garage } = useReglages(), ici = entreeDe(rubrique);
  return (
    <aside className={s.menu}>
      <div className={s.garage}><Marque taille={30} /><b>{garage}</b></div>
      <nav aria-label="Menu" data-onglets>
        {[...MENU, REGLAGES].map((e) => (
          <button key={e.id} type="button" aria-current={e === ici ? "page" : undefined} data-bas={e === REGLAGES} onClick={() => aller(e.onglets[0][0])}><Icone d={e.icone} /><span>{e.nom}</span></button>
        ))}
        <Pastille />
      </nav>
    </aside>
  );
}

/** Sous le menu : les deux onglets de l'entrée, ou le retour vers les réglages. */
export function Onglets({ rubrique, aller }: { rubrique: string; aller: (r: string) => void }) {
  const ici = entreeDe(rubrique);
  if (ici === REGLAGES) return rubrique === "reglages" ? null : <button type="button" className={s.retour} onClick={() => aller("reglages")}><Icone d="M15 5l-7 7 7 7" taille={16} />Réglages</button>;
  if (ici.onglets.length < 2) return null;
  return <nav className={s.onglets} data-onglets aria-label={ici.nom}>{ici.onglets.map(([r, nom]) => <button key={r} type="button" aria-current={r === rubrique ? "page" : undefined} onClick={() => aller(r)}>{nom}</button>)}<Pastille /></nav>;
}
