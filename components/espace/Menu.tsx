"use client";

import { Icone, Pastille } from "@/components/anime";
import Marque from "@/components/Marque";
import { useReglages } from "@/lib/atelier/reglages";
import { entreeDe, MENUS, REGLAGES, type Espace } from "@/lib/menu";
import { useAFaire } from "./Journee";
import s from "./espace.module.css";

type Props = { rubrique: string; espace: Espace; aller: (r: string) => void };

/** Le passage de la direction au comptoir, toujours visible. */
function Bascule({ espace, aller }: Omit<Props, "rubrique">) {
  const f = useAFaire(), n = f.depart.length + f.factures.length;
  return (
    <div className={s.bascule} role="group" aria-label="Choisir son espace" data-onglets>
      <button type="button" aria-pressed={espace === "direction"} onClick={() => aller("dash")}>Direction</button>
      <button type="button" aria-pressed={espace === "comptoir"} onClick={() => aller("accueil")}>Comptoir{n && espace === "direction" ? <i aria-label={`${n} à traiter`}>{n}</i> : null}</button>
      <Pastille />
    </div>
  );
}

/** Le menu du garage : à gauche sur un ordinateur, en bas sur un téléphone. */
export default function Menu({ rubrique, espace, aller }: Props) {
  const { garage } = useReglages(), ici = entreeDe(rubrique, espace);
  return (
    <aside className={s.menu}>
      <div className={s.garage}><Marque taille={30} /><b>{garage}</b></div>
      <Bascule espace={espace} aller={aller} />
      <nav key={espace} aria-label="Menu" data-onglets>
        {[...MENUS[espace], ...(espace === "direction" ? [REGLAGES] : [])].map((e) => (
          <button key={e.id} type="button" aria-current={e === ici ? "page" : undefined} data-bas={e === REGLAGES} onClick={() => aller(e.onglets[0][0])}><Icone d={e.icone} /><span>{e.id === "jour" ? <>Tableau<em> de bord</em></> : e.nom}</span></button>
        ))}
        <Pastille />
      </nav>
    </aside>
  );
}

/** Sous le menu : les onglets de l'entrée, ou le retour vers les réglages. */
export function Onglets({ rubrique, espace, aller }: Props) {
  const ici = entreeDe(rubrique, espace);
  if (ici === REGLAGES) return rubrique === "reglages" ? null : <button type="button" className={s.retour} onClick={() => aller(espace === "direction" ? "reglages" : "accueil")}><Icone d="M15 5l-7 7 7 7" taille={16} />{espace === "direction" ? "Réglages" : "Accueil"}</button>;
  if (ici.onglets.length < 2) return null;
  return <nav className={s.onglets} data-onglets aria-label={ici.nom}>{ici.onglets.map(([r, nom]) => <button key={r} type="button" aria-current={r === rubrique ? "page" : undefined} onClick={() => aller(r)}>{nom}</button>)}<Pastille /></nav>;
}
