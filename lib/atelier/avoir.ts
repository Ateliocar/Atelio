import { actionsPossibles, type Action } from "./actions";
import type { Contexte } from "./agents";
import { occupation, situation } from "./donnees";
import { SALLES, type SalleId } from "./salles";
import { DEVIS, FACTURES, stock } from "./suivi-regles";

/** Ce qui demande le regard du responsable, rubrique par rubrique. Vide : tout va bien, et on n'affiche rien. */
export type AVoir = { texte: string; urgent?: boolean };

export function aVoir(c: Contexte): Record<string, AVoir> {
  const { suivi, jour, semaine } = c, r: Record<string, AVoir> = {};
  const bas = stock(suivi, jour).filter((a) => a.etat === "bas").length;
  if (bas) r.stock = { texte: `${bas} article${bas > 1 ? "s" : ""} à commander` };
  r.st = { texte: "La culasse de la 205 est en retard" };
  if (situation(semaine, jour).conflits.length) r.plan = { texte: "Deux voitures sur le même poste", urgent: true };
  r.or = { texte: "205 GTI : 11 h pour 8 h prévues", urgent: true };
  const f = FACTURES.filter((x) => x.retard && !suivi.relances[x.id]);
  if (f.length) r.relances = { texte: `${f[0].client} doit ${f[0].montant}`, urgent: true };
  const d = DEVIS.filter((x) => x.retard && !suivi.relances[x.id]).length;
  if (d) r.docs = { texte: `${d} devis sans réponse` };
  if (!suivi.rappels.bernard) r.reviews = { texte: "Bernard F. à rappeler" };
  if (!suivi.controles.e4) r.equip = { texte: "Filtres de cabine en retard", urgent: true };
  if (suivi.conge === "attente") r.rh = { texte: "Un congé à valider" };
  return r;
}

export type Signal = "calme" | "voir" | "urgent";
export function signaux(v: Record<string, AVoir>): Record<SalleId, Signal> {
  return Object.fromEntries(SALLES.map((s) => {
    const l = s.rubriques.map(([id]) => v[id]).filter(Boolean);
    return [s.id, l.some((x) => x.urgent) ? "urgent" : l.length ? "voir" : "calme"];
  })) as Record<SalleId, Signal>;
}

/** Le chiffre du jour de quelques rubriques, pour ne pas avoir à les ouvrir. */
export const chiffre = (rub: string, c: Contexte): string | null =>
  rub === "kpi" ? "38 420 € ce mois" : rub === "dash" ? `Postes occupés à ${occupation(c.semaine).taux} %` : rub === "reviews" ? "93 % de satisfaits" : null;

export type Question = { salle: SalleId; texte: string; oui: string; action: Action };
const minuscule = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
/** Les questions que les agents ont à poser, la plus importante d'abord. Une seule par bureau. */
export function questions(c: Contexte): Question[] {
  const dit: Record<string, (a: Action) => [string, string]> = {
    relances: (a) => { const f = [...FACTURES, ...DEVIS].find((x) => a.geste.quoi === "relances" && x.id === a.geste.id)!; return [f.ref.startsWith("F") ? `${f.client} n’a pas réglé ${f.montant}. Je lui envoie une relance ?` : `${f.client} n’a pas répondu au devis de ${f.montant}. Je le relance ?`, "Relancer"]; },
    commandes: (a) => [`Il ne reste presque plus de ${a.geste.quoi === "commandes" ? minuscule(a.geste.nom.replace(/ \(.*/, "")) : ""}. Je passe commande ?`, "Commander"],
    controles: (a) => [`${a.libelle.replace("Marquer fait : ", "")} : un contrôle est à faire. Est-ce déjà fait ?`, "C’est fait"],
    rappels: (a) => [`${a.libelle.replace(/Marquer | comme rappelé/g, "")} attend votre appel. L’avez-vous rappelé ?`, "C’est fait"],
    conge: () => ["Léa M. demande ses 21 et 22 décembre. Vous êtes d’accord ?", "Accepter"],
  };
  const vues = new Set<SalleId>(), ordre: SalleId[] = ["facturation", "pieces", "equipe", "clients", "conformite"];
  return actionsPossibles(c).filter((a) => !vues.has(a.salle) && vues.add(a.salle)).sort((a, b) => ordre.indexOf(a.salle) - ordre.indexOf(b.salle)).map((a) => { const [texte, oui] = dit[a.geste.quoi](a); return { salle: a.salle, texte, oui, action: a }; });
}
