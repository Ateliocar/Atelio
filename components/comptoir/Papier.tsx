"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { APRES, aAccepter, CONTROLES_FIN, euros, NOM_ETAT, reste, total, type Dossier, type Passage } from "@/lib/comptoir/dossiers";
import s from "./comptoir.module.css";

const jour = (t?: number) => (t ? new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "");

/** Une feuille montrée par-dessus la page, à imprimer ou à enregistrer en PDF. À l'impression, elle seule reste. */
export function Feuille({ fini, children }: { fini: () => void; children: React.ReactNode }) {
  const fermer = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    fermer.current?.focus();
    const touche = (e: KeyboardEvent) => { if (e.key === "Escape") fini(); };
    addEventListener("keydown", touche);
    return () => { removeEventListener("keydown", touche); avant?.focus?.(); };
  }, [fini]);
  return createPortal(
    <div className={s.papier} role="dialog" aria-modal="true" aria-label="Document">
      <div className={s.outils}><button type="button" ref={fermer} onClick={fini}>Fermer</button><button type="button" data-fort="true" onClick={() => window.print()}>Imprimer ou enregistrer en PDF</button></div>
      <article>{children}</article>
    </div>, document.body);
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

/**
 * Le dossier de revente : l'état relevé au dernier contrôle, puis tous les entretiens. Ni prix, ni nom du propriétaire.
 * Un état est toujours daté : c'est ce que le garage a constaté ce jour-là, pas une garantie.
 */
export function Justificatif({ voiture, plaque, garage, liste, fini }: { voiture: string; plaque: string; garage: string; liste: Passage[]; fini: () => void }) {
  const controles = liste.filter((x) => x.points), dernier = controles[0];
  return (
    <Feuille fini={fini}>
      <header><b>{garage}</b><span>Établi le {jour(Date.now())}</span></header>
      <h1>Dossier d’entretien</h1>
      <p>{voiture} · {plaque}</p>
      {dernier ? <>
        <h2>État constaté au dernier contrôle</h2>
        <p>Le {dernier.quand}{dernier.km ? `, à ${dernier.km}` : ""}, par {garage}</p>
        <table><tbody>{dernier.points!.map((p) => <tr key={p.nom}><td>{p.nom}</td><td>{NOM_ETAT[p.etat]}</td></tr>)}</tbody></table>
      </> : null}
      <h2>Entretiens et réparations</h2>
      <table><tbody>{liste.map((x, i) => <tr key={i}><td>{x.quand}</td><td>{x.quoi}</td><td>{x.km}</td></tr>)}</tbody></table>
      {controles.length > 1 ? <>
        <h2>Contrôles précédents</h2>
        <table><tbody>{controles.slice(1).map((x, i) => {
          const e = x.points!, noms = (etat: string) => e.filter((p) => p.etat === etat).map((p) => p.nom).join(", ");
          return <tr key={i}><td>{x.quand}</td><td>{[`${e.length} points vérifiés`, noms("fait") && `faits ce jour : ${noms("fait")}`, noms("changer") && `à faire : ${noms("changer")}`, noms("surveiller") && `à surveiller : ${noms("surveiller")}`].filter(Boolean).join(" ; ")}</td><td>{x.km}</td></tr>;
        })}</tbody></table>
      </> : null}
      <p className={s.mention}>Ce document reprend ce que {garage} a enregistré dans Atelio à chaque passage. Il décrit la voiture aux dates indiquées : il ne garantit pas son état aujourd’hui et ne remplace pas le contrôle technique.</p>
    </Feuille>
  );
}

/** La facture que le client retrouve sur son compte. Un modèle : il y manque ce que seul le vrai compte du garage apportera. */
export function Facture({ d, garage, fini }: { d: Dossier; garage: string; fini: () => void }) {
  const ttc = total(d), ht = Math.round((ttc / 1.2) * 100) / 100, recu = d.acompte + (d.paiement?.eur ?? 0);
  return (
    <Feuille fini={fini}>
      <header><b>{garage}</b><span>Modèle de facture, sans valeur comptable</span></header>
      <h1>Facture</h1>
      <p>{d.voiture} · {d.plaque} · {d.client}</p>
      <table><tbody>
        {d.lignes.filter((l) => l.ok).map((l) => <tr key={l.id}><td>{l.nom}</td><td>{euros(l.eur)}</td></tr>)}
        <tr><td>Total HT</td><td>{euros(ht)}</td></tr>
        <tr><td>TVA 20 %</td><td>{euros(Math.round((ttc - ht) * 100) / 100)}</td></tr>
        <tr><th>Total TTC</th><th>{euros(ttc)}</th></tr>
        <tr><td>Déjà réglé</td><td>{euros(recu)}</td></tr>
        <tr><th>Reste à régler</th><th>{euros(reste(d))}</th></tr>
      </tbody></table>
      <p className={s.mention}>À compléter avant la mise en service : numéro de facture, SIRET, adresse, numéro de TVA et mentions obligatoires du garage.</p>
    </Feuille>
  );
}
