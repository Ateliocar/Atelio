"use client";

import { useEffect, useRef, useState } from "react";
import type { Action } from "@/lib/atelier/actions";
import { regler } from "@/lib/atelier/reglages";
import { salle as trouverSalle, type SalleId } from "@/lib/atelier/salles";
import { Portrait } from "./Personnaliser";
import s from "./atelier.module.css";

export type Message = { cle: number; de: "moi" | "agent"; texte: string; action?: Action | null; fait?: string };
type Props = {
  salle: SalleId; nom: string; visage: SalleId; voix: boolean; fil: Message[]; etat: "repos" | "pense" | "parle";
  poser: (q: string) => void; couper: () => void; confirmer: (cle: number, a: Action) => void; fermer: () => void;
};

/** Le face-à-face avec un agent : sa réponse en grand, comme un sous-titre, et de quoi lui répondre. */
export default function Conversation({ salle, nom, visage, voix, fil, etat, poser, couper, confirmer, fermer }: Props) {
  const [texte, setTexte] = useState("");
  const [tout, setTout] = useState(false);
  const champ = useRef<HTMLInputElement>(null);
  const x = trouverSalle(salle);
  const dernier = fil[fil.length - 1];
  const question = fil[fil.length - 2];
  useEffect(() => { if (matchMedia("(hover: hover)").matches) champ.current?.focus({ preventScroll: true }); }, []);
  return (
    <section className={s.face} style={{ "--salle": x.couleur } as React.CSSProperties} aria-label={`Conversation avec ${nom}`}>
      <header>
        <Portrait visage={visage} taille={44} />
        <span><b>{nom}</b><small>{etat === "pense" ? "réfléchit…" : etat === "parle" ? "vous parle" : `${x.nom}, à votre écoute`}</small></span>
        {fil.length > 2 ? <button type="button" onClick={() => setTout(!tout)} aria-expanded={tout}>{tout ? "Replier" : "Relire"}</button> : null}
        <button type="button" aria-pressed={voix} onClick={() => { if (voix) couper(); regler({ voix: !voix }); }}>{voix ? "Couper le son" : "Activer le son"}</button>
        <button type="button" onClick={fermer}>Terminer</button>
      </header>
      {tout ? (
        <div className={s.fil}>{fil.slice(0, -2).map((m) => <p key={m.cle} className={m.de === "moi" ? s.moi : s.lui}>{m.texte}</p>)}</div>
      ) : null}
      <div className={s.replique} aria-live="polite" aria-busy={etat === "pense"}>
        {question ? <small>{question.texte}</small> : null}
        {!dernier ? <p>Que voulez-vous savoir ?</p> : dernier.texte ? <p>{dernier.texte}</p> : <p className={s.points}><i /><i /><i /></p>}
        {etat !== "pense" && dernier?.action ? <button type="button" className={s.fort} onClick={() => confirmer(dernier.cle, dernier.action!)}>{dernier.action.libelle}</button> : null}
        {dernier?.fait ? <em>✓ {dernier.fait}</em> : null}
      </div>
      <div className={s.idees}>{x.questions.filter((q) => !fil.some((m) => m.texte === q)).map((q) => <button key={q} type="button" onClick={() => poser(q)}>{q}</button>)}</div>
      <form className={s.saisie} onSubmit={(e) => { e.preventDefault(); if (texte.trim()) { poser(texte.trim()); setTexte(""); } }}>
        <input ref={champ} value={texte} onChange={(e) => setTexte(e.target.value)} placeholder={`Demandez à ${nom}`} aria-label={`Votre question à ${nom}`} maxLength={300} enterKeyHint="send" />
        <button type="submit" disabled={!texte.trim()}>Envoyer</button>
      </form>
    </section>
  );
}
