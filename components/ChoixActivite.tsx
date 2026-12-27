"use client";

import { ACTIVITES, regler, useReglages } from "@/lib/atelier/reglages";
import s from "./comptoir/comptoir.module.css";

/** Ce que fait le garage. Le comptoir et les rubriques s'y adaptent. */
export default function ChoixActivite() {
  const { activite } = useReglages();
  return (
    <div className={s.activites} role="radiogroup" aria-label="Votre activité">
      {ACTIVITES.map((a) => <button key={a.id} type="button" role="radio" aria-checked={activite === a.id} onClick={() => regler({ activite: a.id })}><b>{a.nom}</b><span>{a.sous}</span></button>)}
    </div>
  );
}
