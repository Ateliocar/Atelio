"use client";

import { useState } from "react";
import { Pastille } from "@/components/anime";
import { basculerRubrique, donnerVisage, nommer, regler, reglagesDOrigine, useReglages } from "@/lib/atelier/reglages";
import { salle as trouverSalle, SALLES, type SalleId } from "@/lib/atelier/salles";
import s from "./atelier.module.css";

export function Portrait({ visage, taille }: { visage: SalleId; taille: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={s.portrait} src={`/atelier/portraits/${visage}.webp`} width={taille} height={taille} alt="" />;
}

/** Prénom, visage et rubriques de chaque bureau ; nom du garage. */
export default function Personnaliser({ salle, fermer }: { salle: SalleId | null; fermer: () => void }) {
  const r = useReglages();
  const [id, setId] = useState<SalleId>(salle ?? "planning");
  const x = trouverSalle(id);
  return (
    <div className={s.perso}>
      <label className={s.champ}>Nom du garage<input defaultValue={r.garage} maxLength={40} onBlur={(e) => { if (e.target.value.trim()) regler({ garage: e.target.value.trim() }); else e.target.value = r.garage; }} /></label>
      <div className={s.onglets} role="group" aria-label="Bureau à personnaliser" data-onglets="doux">
        {SALLES.map((y) => <button key={y.id} type="button" aria-pressed={y.id === id} onClick={() => setId(y.id)}><Portrait visage={r.visages[y.id]} taille={48} /><b>{r.noms[y.id]}</b><small>{y.nom}</small></button>)}
        <Pastille />
      </div>
      <div className={s.deux} key={id}>
        <section>
          <label className={s.champ}>Prénom<input defaultValue={r.noms[id]} maxLength={16} onChange={(e) => e.target.value.trim() && nommer(id, e.target.value)} onBlur={(e) => { if (!e.target.value.trim()) e.target.value = r.noms[id]; }} /></label>
          <h2>Visage</h2>
          <div className={s.visages}>{SALLES.map((y, i) => <button key={y.id} type="button" aria-pressed={r.visages[id] === y.id} aria-label={`Visage ${i + 1}`} onClick={() => donnerVisage(id, y.id)}><Portrait visage={y.id} taille={54} /></button>)}</div>
        </section>
        <section>
          <h2>Rubriques affichées</h2>
          {x.rubriques.map(([rub, nom]) => <label key={rub} className={s.coche}><input type="checkbox" role="switch" checked={!r.cachees.includes(rub)} onChange={() => basculerRubrique(rub)} />{nom}</label>)}
        </section>
      </div>
      <footer>
        <label className={s.coche}><input type="checkbox" role="switch" checked={r.voix} onChange={() => regler({ voix: !r.voix })} />Les agents parlent à voix haute</label>
        <button type="button" onClick={() => { reglagesDOrigine(); fermer(); }}>Tout remettre d’origine</button>
        <button type="button" className={s.fort} onClick={fermer}>Terminé</button>
      </footer>
    </div>
  );
}
