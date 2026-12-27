import type { SalleId } from "./atelier/salles";

/**
 * Deux espaces, un bouton pour passer de l'un à l'autre : « Direction » (tout le monde y arrive, sur le tableau de bord)
 * et « Comptoir » (l'accueil : plaque, clés, facturation). Cinq entrées au plus dans chacun, et les réglages côté direction.
 * Tout ce qui sert moins d'une fois par semaine est rangé dans les réglages, jamais dans le menu.
 */
export type Espace = "direction" | "comptoir";
export type Entree = { id: string; nom: string; icone: string; onglets: [rubrique: string, nom: string][] };
const VOITURE = "M4 16v-4l2-6h12l2 6v4zM4 12h16M6 16v3M18 16v3", AGENDA = "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", PERSONNE = "M4 20c.8-4 4-6 8-6s7.2 2 8 6M16 7.5a4 4 0 1 1-8 0a4 4 0 1 1 8 0", PAPIER = "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5";
export const MENUS: Record<Espace, Entree[]> = {
  direction: [
    { id: "jour", nom: "Tableau de bord", icone: "M4 20V11M10 20V4M16 20v-7M21 20H3", onglets: [["dash", "Vue d’ensemble"], ["kpi", "Indicateurs"], ["money", "Rentabilité"], ["treso", "Trésorerie"]] },
    { id: "voitures", nom: "Voitures", icone: VOITURE, onglets: [["recep", "Au garage"], ["stock", "Pièces"]] },
    { id: "planning", nom: "Planning", icone: AGENDA, onglets: [["plan", "Semaine"], ["time", "Heures"]] },
    { id: "clients", nom: "Clients", icone: PERSONNE, onglets: [["clients", "Fiches"], ["rdv", "Rendez-vous"]] },
    { id: "factures", nom: "Factures", icone: PAPIER, onglets: [["docs", "Devis et factures"], ["relances", "À relancer"], ["pay", "Paiements"]] },
  ],
  comptoir: [
    { id: "accueil", nom: "Accueil", icone: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", onglets: [["accueil", "Accueil"]] },
    { id: "voitures", nom: "Voitures", icone: VOITURE, onglets: [["recep", "Au garage"], ["stock", "Pièces"], ["cles", "Étiquettes des clés"]] },
    { id: "rdv", nom: "Rendez-vous", icone: AGENDA, onglets: [["rdv", "Rendez-vous"]] },
    { id: "clients", nom: "Clients", icone: PERSONNE, onglets: [["clients", "Fiches"]] },
    { id: "factures", nom: "Factures", icone: PAPIER, onglets: [["docs", "Devis et factures"], ["relances", "À relancer"], ["pay", "Paiements"]] },
  ],
};
export const REGLAGES: Entree = { id: "reglages", nom: "Réglages", icone: "M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M10 15v4", onglets: [["reglages", "Réglages"]] };

/** Les réglages courants, puis le reste, rangé par sujet. */
export const COURANTS: [rubrique: string, nom: string, sous: string][] = [
  ["profile", "Garage et tarifs", "Activité, taux horaires, équipements"],
  ["team", "Équipe et accès", "Les codes des collaborateurs"],
  ["cles", "Étiquettes des clés", "Les QR codes à imprimer"],
  ["import", "Reprendre mes données", "Depuis un fichier ou un ancien logiciel"],
  ["help", "Aide", "Une question, un problème"],
];
export const AUTRES: [groupe: string, salle: SalleId, rubriques: [string, string][]][] = [
  ["Atelier", "atelier", [["or", "Ordres de réparation"], ["st", "Sous-traitants"], ["cat", "Barèmes de temps"], ["equip", "Entretien des équipements"], ["gard", "Gardiennage"]]],
  ["Argent", "facturation", [["einv", "Facture électronique"]]],
  ["Clients", "clients", [["vitrine", "Ma page publique"], ["autom", "SMS et e-mails"], ["reviews", "Avis"]]],
  ["Équipe", "equipe", [["skills", "Habilitations"], ["paie", "Variables de paie"], ["rh", "Frais et documents"]]],
  ["Obligations", "conformite", [["duerp", "Document unique"], ["waste", "Déchets et sécurité"], ["rgpd", "Données personnelles"]]],
  ["Plusieurs garages", "direction", [["sites", "Mes ateliers"]]],
];

/** L'entrée du menu qui porte une rubrique. Le reste vient des réglages. */
export const entreeDe = (rubrique: string, espace: Espace) => MENUS[espace].find((e) => e.onglets.some(([r]) => r === rubrique)) ?? REGLAGES;
const TOUTES = new Set([...MENUS.direction, ...MENUS.comptoir, REGLAGES].flatMap((e) => e.onglets.map(([r]) => r)).concat(COURANTS.map(([r]) => r), AUTRES.flatMap(([, , l]) => l.map(([r]) => r))));
export const rubriqueConnue = (r: string | null): r is string => !!r && TOUTES.has(r);
