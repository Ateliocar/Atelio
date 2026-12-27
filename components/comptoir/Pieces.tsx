"use client";

import { useState } from "react";
import { Icone } from "@/components/anime";
import { notifier } from "@/lib/bulles";
import { aCommander, changer, commande, enRoute, type Dossier, type Piece } from "@/lib/comptoir/dossiers";
import { sortir } from "@/lib/comptoir/factures";
import s from "./comptoir.module.css";

const ETAT: Record<Piece["etat"], string> = { voulue: "À commander", commandee: "En route", arrivee: "Arrivée" };

/**
 * Les pièces d'une voiture. Le garage appelle son magasin avec la plaque, et tout arrive à la prochaine tournée.
 * `ajout` : on peut encore compléter la liste. `devis` : le client n'a pas encore accepté, on prépare seulement.
 */
export default function Pieces({ d, ajout, devis }: { d: Dossier; ajout?: boolean; devis?: boolean }) {
  const [nom, setNom] = useState(""), l = d.pieces ?? [], voulues = aCommander(d), route = enRoute(d);
  const maj = (pieces: Piece[]) => changer(d.id, { pieces });
  const passer = (de: Piece["etat"], etat: Piece["etat"], id?: string) => maj(l.map((p) => (p.etat === de && (!id || p.id === id) ? { ...p, etat } : p)));
  const copier = async () => { const texte = commande(d); try { await navigator.clipboard.writeText(texte); notifier({ titre: "Pièces", texte: "Commande copiée. Collez-la dans un message à votre magasin." }); } catch { notifier({ titre: "Pièces", texte }); } };
  return (
    <div className={s.pieces}>
      {l.length ? <ul className={s.lignes}>{l.map((p) => (
        <li key={p.id}><span>{p.nom}</span>{devis && p.etat === "voulue" ? null : <small data-etat={p.etat}>{ETAT[p.etat]}</small>}
          {p.etat === "voulue" ? <button type="button" onClick={() => maj(l.filter((x) => x.id !== p.id))} aria-label={`Retirer ${p.nom}`}><Icone d="M6 6l12 12M18 6L6 18" taille={16} /></button> : null}
          {p.etat === "commandee" && route.length > 1 ? <button type="button" data-texte onClick={() => passer("commandee", "arrivee", p.id)} aria-label={`${p.nom} est arrivée`}>Reçue</button> : null}
        </li>
      ))}</ul> : null}
      {ajout ? <form className={s.ajout} onSubmit={(e) => { e.preventDefault(); const n = nom.trim(); if (n) { maj([...l, { id: `p${Date.now().toString(36)}`, nom: n, etat: "voulue" }]); setNom(""); } }}>
        <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Autre pièce" aria-label="Pièce à ajouter" maxLength={80} />
        <button type="submit" disabled={!nom.trim()}>Ajouter</button>
      </form> : null}
      {d.achats?.length && !devis ? <ul className={s.lignes}>{d.achats.map((a) => (
        <li key={a.id}><span>{a.magasin ? `Facture ${a.magasin}` : a.fichier}</span><small>{[a.date, a.montant && `${a.montant} HT`].filter(Boolean).join(" · ")}</small><button type="button" data-texte onClick={() => sortir(d.id, a.id)}>Déplacer</button></li>
      ))}</ul> : null}
      {voulues.length && !devis ? <div className={s.commande}>
        <p>À donner au magasin<b>{d.plaque}</b></p>
        <button type="button" className={s.second} onClick={() => passer("voulue", "commandee")}>C’est commandé</button>
        <button type="button" className={s.discret} onClick={copier}>Copier la commande</button>
      </div> : null}
      {route.length && !devis ? <button type="button" className={s.second} onClick={() => passer("commandee", "arrivee")}>{route.length > 1 ? "Tout est arrivé" : "La pièce est arrivée"}</button> : null}
    </div>
  );
}
