import type { Contexte } from "./agents";
import type { SalleId } from "./salles";
import { CONTROLES, DEVIS, FACTURES, RAPPELS, REAPPRO, stock, type Suivi } from "./suivi-regles";

export type Geste = { quoi: "commandes"; nom: string } | { quoi: "relances" | "controles" | "rappels"; id: string } | { quoi: "conge"; choix: Suivi["conge"] };
/** Ce qu'un agent peut proposer de faire. Le responsable confirme toujours d'un clic. */
export type Action = { id: string; salle: SalleId; libelle: string; fait: string; mots: RegExp; geste: Geste };

const exact = (s: string) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");

export function actionsPossibles({ suivi, jour }: Contexte): Action[] {
  const l: Action[] = [];
  stock(suivi, jour).filter((a) => a.etat === "bas").forEach((a, i) => l.push({ id: `commander-${i}`, salle: "pieces", libelle: `Commander ${REAPPRO[a.nom]?.[2] ?? a.seuil} × ${a.nom}`, fait: "Commande notée", mots: exact(a.nom), geste: { quoi: "commandes", nom: a.nom } }));
  for (const f of [...FACTURES, ...DEVIS]) if (f.retard && !suivi.relances[f.id]) l.push({ id: `relancer-${f.id}`, salle: "facturation", libelle: `Relancer ${f.client} (${f.ref})`, fait: "Relance notée", mots: exact(f.ref), geste: { quoi: "relances", id: f.id } });
  for (const c of CONTROLES) if (!suivi.controles[c.id]) l.push({ id: `controle-${c.id}`, salle: "conformite", libelle: `Marquer fait : ${c.nom}`, fait: "Contrôle marqué fait", mots: exact(c.nom), geste: { quoi: "controles", id: c.id } });
  for (const r of RAPPELS) if (!suivi.rappels[r.id]) l.push({ id: `rappel-${r.id}`, salle: "clients", libelle: `Marquer ${r.nom} comme rappelé`, fait: "Rappel noté", mots: exact(r.nom), geste: { quoi: "rappels", id: r.id } });
  if (suivi.conge === "attente") l.push({ id: "conge-oui", salle: "equipe", libelle: "Accepter le congé de Léa M.", fait: "Congé accepté", mots: /21 et 22/, geste: { quoi: "conge", choix: "accepte" } });
  return l;
}
