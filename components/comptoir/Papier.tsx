"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { APRES, aAccepter, CONTROLES_FIN, euros, reste, total, type Dossier, type Passage } from "@/lib/comptoir/dossiers";
import s from "./comptoir.module.css";

const jour = (t?: number) => (t ? new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "");

/** Une feuille invisible à l'écran, seule visible à l'impression. La fenêtre d'impression s'ouvre toute seule. */
function Feuille({ fini, children }: { fini: () => void; children: React.ReactNode }) {
  useEffect(() => {
    addEventListener("afterprint", fini);
    // Laisse le temps aux photos et signatures de s'afficher.
    const t = setTimeout(() => window.print(), 150);
    return () => { clearTimeout(t); removeEventListener("afterprint", fini); };
  }, [fini]);
  return createPortal(<article className={s.papier}>{children}</article>, document.body);
}

/** Le dossier d'un passage au garage. */
export function Papier({ d, garage, fini }: { d: Dossier; garage: string; fini: () => void }) {
  const photos = Object.entries(d.photos).sort(([a], [b]) => +APRES.includes(a) - +APRES.includes(b));
  const signatures = [["État à l’arrivée", d.signatureEtat], ...d.accords.map((a) => [`Devis de ${euros(a.eur)}, ${jour(a.le)}`, a.signature ?? (a.telephone ? "tel" : undefined)]), ["Remise des clés", d.signatureCles]].filter((x) => x[1]) as [string, string][];
  return (
    <Feuille fini={fini}>
      <header><b>{garage}</b><span>Ce dossier n’est pas une facture</span></header>
      <h1>{d.voiture}</h1>
      <p>{d.plaque} · {d.client}{d.cree ? ` · arrivée le ${jour(d.cree)}` : ""}{d.rendue ? ` · rendue le ${jour(d.rendue)}` : ""}</p>
      <p>{[d.km && `Arrivée : ${d.km}`, d.kmSortie && `Départ : ${d.kmSortie}`, d.carburant && `Carburant : ${d.carburant}`].filter(Boolean).join(" · ")}</p>
      {d.demande ? <><h2>Demande</h2><p>{d.demande}</p></> : null}
      {d.degats ? <><h2>Déjà abîmé à l’arrivée</h2><p>{d.degats}</p></> : null}
      {d.objets ? <><h2>Objets laissés</h2><p>{d.objets}</p></> : null}
      <h2>Travaux</h2>
      <table><tbody>
        {d.lignes.filter((l) => l.ok).map((l) => <tr key={l.id}><td>{l.nom}</td><td>{euros(l.eur)}</td></tr>)}
        <tr><th>Total TTC</th><th>{euros(total(d))}</th></tr>
        {d.acompte ? <tr><td>Acompte</td><td>− {euros(d.acompte)}</td></tr> : null}
        {d.paiement ? <tr><td>Réglé ({d.paiement.mode.toLowerCase()})</td><td>− {euros(d.paiement.eur)}</td></tr> : null}
        <tr><th>Reste</th><th>{euros(reste(d))}</th></tr>
        {aAccepter(d) ? <tr><td>En attente d’accord</td><td>{euros(aAccepter(d))}</td></tr> : null}
      </tbody></table>
      {CONTROLES_FIN[d.metier].some((c) => d.controles[c]) ? <><h2>Contrôle final</h2><p>{CONTROLES_FIN[d.metier].filter((c) => d.controles[c]).join(", ")}</p></> : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photos.length ? <><h2>Photos</h2><div>{photos.map(([a, p]) => <figure key={a}><img src={p} alt="" /><figcaption>{a}</figcaption></figure>)}</div></> : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {signatures.length ? <><h2>Accords du client</h2><div>{signatures.map(([n, i]) => <figure key={n}>{i === "tel" ? <i>Accord donné au téléphone</i> : <img src={i} alt="" />}<figcaption>{n}</figcaption></figure>)}</div></> : null}
    </Feuille>
  );
}

/** Le justificatif d'entretien, à montrer quand on revend sa voiture : ni prix, ni nom du propriétaire. */
export function Justificatif({ voiture, plaque, garage, liste, fini }: { voiture: string; plaque: string; garage: string; liste: Passage[]; fini: () => void }) {
  return (
    <Feuille fini={fini}>
      <header><b>{garage}</b><span>Établi le {jour(Date.now())}</span></header>
      <h1>Justificatif d’entretien</h1>
      <p>{voiture} · {plaque}</p>
      <h2>Travaux réalisés</h2>
      <table><tbody>{liste.map((x, i) => <tr key={i}><td>{x.quand}</td><td>{x.quoi}</td><td>{x.km}</td></tr>)}</tbody></table>
      <p className={s.mention}>Ce document liste les travaux enregistrés par {garage} dans Atelio. Il ne garantit pas l’état général du véhicule et ne remplace pas le contrôle technique.</p>
    </Feuille>
  );
}
