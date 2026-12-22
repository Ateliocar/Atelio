import type { Contexte } from "./agents";
import { EQUIPE, GARDIENNAGE, JOURS, occupation, situation } from "./donnees";
import type { SalleId } from "./salles";
import { CONTROLES, FACTURES, stock } from "./suivi-regles";

/** Ce que montre l'écran flottant de chaque salle : un seul chiffre, une phrase. */
export type Resume = { titre: string; valeur: string; detail: string; barres: number[]; alerte?: boolean };

const s = (n: number) => (n > 1 ? "s" : "");

export function resumes({ semaine, jour, suivi }: Contexte): Record<SalleId, Resume> {
  const sit = situation(semaine, jour);
  const actives = sit.voitures.filter((v) => v.techs.length).length;
  const la = JOURS.map((_, j) => situation(semaine, j).techniciens.filter((t) => t.aff.lieu !== "absent").length);
  const enCours = JOURS.map((_, j) => situation(semaine, j).voitures.filter((v) => v.techs.length).length);
  const reserve = stock(suivi, jour), bas = reserve.filter((a) => a.etat === "bas").length;
  const retards = FACTURES.filter((f) => f.retard && !suivi.relances[f.id]).length;
  const controles = CONTROLES.filter((c) => !suivi.controles[c.id]).length;
  const taux = occupation(semaine).taux;
  return {
    atelier: { titre: "En travaux", valeur: `${actives} voiture${s(actives)}`, detail: "205 GTI : 11 h pointées pour 8 h prévues", barres: enCours.map((n) => n / 6), alerte: false },
    planning: { titre: "Semaine", valeur: `${taux} %`, detail: sit.conflits.length ? "Un poste est prévu deux fois ce jour-là" : "des ponts et de la cabine sont occupés", barres: enCours.map((n) => n / 6), alerte: sit.conflits.length > 0 },
    pieces: { titre: "Réserve", valeur: bas ? `${bas} à commander` : "Tout est là", detail: bas ? "sous le seuil de sécurité" : "aucun article sous le seuil", barres: reserve.map((a) => Math.min(1, a.dispo / (a.seuil * 2))), alerte: bas > 0 },
    facturation: { titre: "À encaisser", valeur: "2 840 €", detail: retards ? `${retards} facture${s(retards)} en retard` : "Les retards sont relancés", barres: [0.42, 0.3, 0.55, 0.61, 0.44, 0.72], alerte: retards > 0 },
    clients: { titre: "Satisfaction", valeur: "93 %", detail: "de clients satisfaits ce mois-ci", barres: [0.78, 0.82, 0.8, 0.88, 0.9, 0.93] },
    equipe: { titre: "Présents", valeur: `${la[jour]} sur ${EQUIPE.length}`, detail: suivi.conge === "attente" ? "Un congé attend votre réponse" : "Aucune demande en attente", barres: la.map((n) => n / EQUIPE.length) },
    conformite: { titre: "Contrôles", valeur: controles ? `${controles} à faire` : "À jour", detail: `${GARDIENNAGE.length} voitures en gardiennage`, barres: [0.9, 0.7, 0.85, 0.6, 0.95], alerte: controles > 0 },
    direction: { titre: "Ce mois-ci", valeur: "38 420 €", detail: "12 % de plus qu’en novembre", barres: [0.52, 0.6, 0.57, 0.7, 0.76, 0.88] },
  };
}
