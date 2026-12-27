"use client";

import { useState } from "react";
import { changer, remarquer, type Dossier, type Remarque } from "@/lib/comptoir/dossiers";
import s from "./comptoir.module.css";

/** Les mots laissés sur la voiture. Le comptoir et l'atelier lisent les mêmes ; le client ne les voit pas. */
export default function Remarques({ d, par, chiffrer, fige }: { d: Dossier; par: string; chiffrer?: (r: Remarque) => void; fige?: boolean }) {
  const [t, setT] = useState("");
  return (
    <div className={s.remarques}>
      {d.remarques.length ? <ul className={s.remarques}>{d.remarques.map((r) => (
        <li key={r.id}>
          <p>{r.texte}<small>{r.par}</small></p>
          {fige ? null : chiffrer && r.par !== par ? <button type="button" onClick={() => chiffrer(r)}>Ajouter au devis</button> : null}
          {!fige && (chiffrer || r.par === par) ? <button type="button" onClick={() => changer(d.id, { remarques: d.remarques.filter((x) => x.id !== r.id) })}>Effacer</button> : null}
        </li>
      ))}</ul> : null}
      {fige ? null : <form className={s.ajout} onSubmit={(e) => { e.preventDefault(); if (t.trim()) { remarquer(d, par, t.trim()); setT(""); } }}>
        <input value={t} onChange={(e) => setT(e.target.value)} placeholder={chiffrer ? "Une remarque pour l’atelier" : "Une remarque pour le comptoir"} aria-label="Remarque" maxLength={200} />
        <button type="submit" disabled={!t.trim()}>Noter</button>
      </form>}
    </div>
  );
}
