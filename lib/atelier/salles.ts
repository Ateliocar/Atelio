/** Les huit salles de l'atelier : une par groupe de rubriques de l'espace Direction. */
export type SalleId = "atelier" | "planning" | "pieces" | "facturation" | "clients" | "equipe" | "conformite" | "direction";

export type Salle = {
  id: SalleId;
  nom: string;
  role: string;
  couleur: string;
  icone: string;
  /** Rubriques de l'espace Direction rangées dans cette salle. */
  rubriques: [string, string][];
  questions: string[];
};

export const SALLES: Salle[] = [
  {
    id: "atelier", nom: "Atelier", role: "Suit les voitures, les ponts et les heures", couleur: "#1E5B44",
    icone: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z",
    rubriques: [["or", "Ordres de réparation"], ["recep", "Réception et restitution"], ["time", "Pointage et temps"]],
    questions: ["Où en est la 205 GTI ?", "Quels travaux dépassent ?", "Les pièces de la Golf sont là ?"],
  },
  {
    id: "planning", nom: "Planning", role: "Répartit la semaine, tout le reste en découle", couleur: "#8F6C28",
    icone: "M3 10h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    rubriques: [["plan", "Planning"]],
    questions: ["Qui travaille ce jour-là ?", "Quel pont est libre ?", "Il y a des conflits ?"],
  },
  {
    id: "pieces", nom: "Pièces", role: "Tient le stock, les commandes et les sous-traitants", couleur: "#A5572F",
    icone: "M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7",
    rubriques: [["stock", "Stock et commandes"], ["cat", "Catalogue pièces et barèmes"], ["fourn", "Fournisseurs"], ["st", "Sous-traitants"]],
    questions: ["Que faut-il commander ?", "Où est la culasse de la 205 ?", "Quelle voiture attend des pièces ?"],
  },
  {
    id: "facturation", nom: "Facturation", role: "Suit les devis, les factures et les encaissements", couleur: "#3F6C87",
    icone: "M6 2h9l5 5v15H6zM14 2v6h6",
    rubriques: [["docs", "Devis et factures"], ["relances", "Relances"], ["pay", "Paiements en ligne"], ["einv", "Facture électronique et FEC"], ["treso", "Trésorerie et export"], ["money", "Rentabilité"]],
    questions: ["Qui n'a pas payé ?", "Quels devis attendent une signature ?", "Quelle est la marge de la 205 ?"],
  },
  {
    id: "clients", nom: "Clients", role: "Accueille, prévient et mesure la satisfaction", couleur: "#9B2C2C",
    icone: "M2 20c.8-3.5 3.6-5 7-5s6.2 1.5 7 5M12.5 8a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5",
    rubriques: [["clients", "Clients et véhicules"], ["rdv", "Rendez-vous en ligne"], ["vitrine", "Ma page vitrine"], ["autom", "SMS et e-mails automatiques"], ["reviews", "Avis clients"]],
    questions: ["Qui faut-il rappeler ?", "Les clients sont-ils contents ?", "Quand arrive la GT Turbo ?"],
  },
  {
    id: "equipe", nom: "Équipe", role: "Gère les accès, les habilitations et la paie", couleur: "#5C6F2E",
    icone: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    rubriques: [["team", "Collaborateurs et accès"], ["skills", "Habilitations et productivité"], ["paie", "Variables de paie"], ["rh", "Frais, entretiens, documents"]],
    questions: ["Quelle habilitation expire ?", "Qui est absent ?", "Des congés à valider ?"],
  },
  {
    id: "conformite", nom: "Conformité", role: "Surveille les équipements, les déchets et le gardiennage", couleur: "#7A6A9A",
    icone: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0",
    rubriques: [["equip", "Entretien des équipements"], ["waste", "Déchets et sécurité"], ["duerp", "Document unique (DUERP)"], ["rgpd", "RGPD et données clients"], ["gard", "Gardiennage"]],
    questions: ["Quel contrôle est en retard ?", "Quand vérifier les ponts ?", "Combien de voitures en gardiennage ?"],
  },
  {
    id: "direction", nom: "Direction", role: "Résume l'activité et les réglages du garage", couleur: "#0F3B2C",
    icone: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    rubriques: [["dash", "Tableau de bord"], ["kpi", "Indicateurs clés"], ["profile", "Profil et tarifs"], ["sites", "Mes ateliers"], ["import", "Import de données"], ["help", "Aide et support"]],
    questions: ["Résume-moi la journée", "Quel est le taux d'occupation ?", "Qu'est-ce qui est urgent ?"],
  },
];

export const salle = (id: SalleId) => SALLES.find((s) => s.id === id)!;
export const salleDeRubrique = (rub: string) => SALLES.find((s) => s.rubriques.some(([r]) => r === rub)) ?? salle("direction");
