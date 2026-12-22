"use client";

import { useState } from "react";
import { changerDocument, nomSalle, useDocuments } from "@/lib/atelier/documents";
import { doute, TYPES, type Doc, type TypeDoc } from "@/lib/atelier/documents-regles";
import { useReglages } from "@/lib/atelier/reglages";
import { SALLES, type SalleId } from "@/lib/atelier/salles";
import { Portrait } from "./Personnaliser";
import s from "./atelier.module.css";

const quand = (t: number) => new Date(t).toLocaleString("fr", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

/** L'historique de ce que les agents ont rangé. Tout peut être corrigé, déplacé ou annulé. */
export default function Documents({ salle, choisi, deposer }: { salle?: SalleId | null; choisi?: string | null; deposer: () => void }) {
  const tous = useDocuments(), r = useReglages();
  const l = salle ? tous.filter((d) => d.salle === salle) : tous;
  const [ouvert, setOuvert] = useState<string | null>(choisi ?? null);
  if (!l.length) return <div className={s.vide}><p>Aucun document pour le moment. Déposez une facture, un bon de livraison ou une photo : l’agent concerné le range.</p><button type="button" className={s.fort} onClick={deposer}>Déposer un document</button></div>;
  return (
    <ul className={s.documents}>
      {l.map((d) => (
        <li key={d.id} data-annule={d.annule}>
          <button type="button" aria-expanded={ouvert === d.id} onClick={() => setOuvert(ouvert === d.id ? null : d.id)}>
            <Portrait visage={r.visages[d.salle]} taille={42} />
            <span><b>{d.resume || d.fichier}</b><small>{d.annule ? "Rangement annulé" : `${TYPES[d.type].nom}, rangé par ${r.noms[d.salle]} le ${quand(d.quand)}`}</small></span>
            {!d.annule && doute(d) ? <em>À vérifier</em> : null}
          </button>
          {ouvert === d.id ? <Detail d={d} /> : null}
        </li>
      ))}
    </ul>
  );
}

function Detail({ d }: { d: Doc }) {
  const avis = doute(d);
  return (
    <div className={s.detail}>
      {d.lu ? null : <p>Le document n’a pas pu être lu : il est classé d’après son nom. Complétez ce qui manque.</p>}
      <div>
        <label>Type<select value={d.type} onChange={(e) => { const type = e.target.value as TypeDoc; changerDocument(d.id, { type, salle: TYPES[type].salle, champs: TYPES[type].champs.map((nom) => ({ nom, valeur: d.champs.find((c) => c.nom === nom)?.valeur ?? "" })) }); }}>{(Object.keys(TYPES) as TypeDoc[]).map((t) => <option key={t} value={t}>{TYPES[t].nom}</option>)}</select></label>
        <label>Bureau<select value={d.salle} onChange={(e) => changerDocument(d.id, { salle: e.target.value as SalleId })}>{SALLES.map((x) => <option key={x.id} value={x.id}>{nomSalle(x.id)}</option>)}</select></label>
        {d.champs.map((c, i) => <label key={d.type + c.nom}>{c.nom}<input value={c.valeur} maxLength={80} inputMode={/Montant|TVA/.test(c.nom) ? "decimal" : undefined} onChange={(e) => changerDocument(d.id, { champs: d.champs.map((x, j) => (j === i ? { ...x, valeur: e.target.value } : x)) })} /></label>)}
      </div>
      <footer><span data-ok={!avis} role="status">{avis ?? "Tout est cohérent."}</span><button type="button" onClick={() => changerDocument(d.id, { annule: !d.annule })}>{d.annule ? "Ranger à nouveau" : "Annuler le rangement"}</button></footer>
    </div>
  );
}
