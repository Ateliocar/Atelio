"use client";

import { actionsPossibles, type Action } from "./actions";
import { demander, type Contexte } from "./agents";
import { consigne } from "./consigne";
import { lireReglages } from "./reglages";
import { salle as trouver, type SalleId } from "./salles";
import { commander, deciderConge, noter } from "./suivi";

export type Tour = { de: "moi" | "agent"; texte: string };
export type Reponse = { texte: string; action: Action | null; ia: boolean };
type Demande = { salle: SalleId; question: string; fil: Tour[]; contexte: Contexte; auTexte: (t: string) => void; signal: AbortSignal };
export type Messages = { role: "user" | "assistant"; content: string }[];

/** Autre façon de joindre l'IA (l'aperçu en ligne en fournit une). Rend null si elle est indisponible. */
type Branchement = (systeme: string, messages: Messages, auTexte: (t: string) => void, signal: AbortSignal) => Promise<string | null>;
let branchement: Branchement | null = null;
export const brancherIA = (b: Branchement) => { branchement = b; };

let sansIA = false;

export const enMessages = (fil: Tour[], question: string): Messages => {
  // L'historique commence toujours par une question, et les rôles alternent.
  const l: Messages = [];
  for (const t of fil.slice(-10)) {
    const role = t.de === "moi" ? "user" : "assistant";
    if (!l.length && role === "assistant") continue;
    if (l.length && l[l.length - 1].role === role) l[l.length - 1].content += "\n" + t.texte;
    else l.push({ role, content: t.texte });
  }
  if (l.length && l[l.length - 1].role === "user") l.pop();
  return [...l, { role: "user", content: question }];
};

/** Retire la ligne d'action (« >> identifiant ») de ce qui est montré et prononcé. */
const visible = (t: string) => t.replace(/\n?\s*>+[^\n]*$/, "").replace(/[*_#`]/g, "").trimEnd();

async function parServeur(d: Demande): Promise<string | null> {
  const r = lireReglages();
  const { semaine, jour, suivi, documents } = d.contexte;
  const rep = await fetch("/api/agents", { method: "POST", signal: d.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ salle: d.salle, question: d.question, fil: d.fil.slice(-10), noms: r.noms, garage: r.garage, semaine, jour, suivi: { ...suivi, pieces: suivi.pieces?.toSorted((a, b) => a.q - a.reserve - a.seuil - (b.q - b.reserve - b.seuil)).slice(0, 80) }, documents }) });
  if (rep.status === 503 || rep.status === 404) sansIA = true;
  if (!rep.ok || !rep.body) return null;
  const lecteur = rep.body.pipeThrough(new TextDecoderStream()).getReader();
  let t = "";
  for (;;) {
    const { done, value } = await lecteur.read();
    if (done) return t;
    t += value;
    d.auTexte(visible(t));
  }
}

/** Pose une question à un agent : la vraie IA si elle répond, sinon les règles. */
export async function interroger(d: Demande): Promise<Reponse> {
  const possibles = actionsPossibles(d.contexte);
  if (!sansIA) {
    try {
      const r = lireReglages();
      const brut = branchement
        ? await branchement(consigne(d.salle, r.noms, r.garage, d.contexte), enMessages(d.fil, d.question), (t) => d.auTexte(visible(t)), d.signal)
        : await parServeur(d);
      if (brut?.trim()) {
        const id = brut.match(/>+\s*([a-z0-9-]+)\s*$/)?.[1];
        return { texte: visible(brut), action: possibles.find((a) => a.id === id) ?? null, ia: true };
      }
    } catch (e) {
      if (d.signal.aborted) throw e;
      console.warn("IA indisponible, réponse par règles", e);
    }
  }
  const e = demander(d.salle, d.question, d.contexte);
  const dit = e.repliques.map((x) => x.texte).join(" ");
  const nom = lireReglages().noms[e.vers];
  const texte = e.vers === d.salle ? dit : `J’ai demandé à ${nom}, côté ${trouver(e.vers).nom.toLowerCase()}. ${dit}`;
  await new Promise((ok) => setTimeout(ok, e.vers === d.salle ? 700 : 1500));
  d.signal.throwIfAborted();
  d.auTexte(texte);
  return { texte, action: possibles.find((a) => a.salle === e.vers && a.mots.test(dit)) ?? null, ia: false };
}

/** Fait ce que l'agent a proposé, une fois que le responsable a confirmé. */
export function executer({ geste: g }: Action, jour: number) {
  if (g.quoi === "commandes") commander(g.nom, jour);
  else if (g.quoi === "conge") deciderConge(g.choix);
  else noter(g.quoi, g.id);
}
