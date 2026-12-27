/**
 * Les chiffres d'exemple du garage, affichés sur le tableau de bord et dans ses onglets.
 * À remplacer par les vraies factures quand la base de données existera.
 */
export const CA_MOIS: [court: string, nom: string, eur: number][] = [
  ["Janv.", "Janvier", 27900], ["Févr.", "Février", 29600], ["Mars", "Mars", 33800], ["Avr.", "Avril", 35200],
  ["Mai", "Mai", 37100], ["Juin", "Juin", 39400], ["Juil.", "Juillet", 36800], ["Août", "Août", 22400],
  ["Sept.", "Septembre", 35600], ["Oct.", "Octobre", 37900], ["Nov.", "Novembre", 34300], ["Déc.", "Décembre", 38420],
];
export const OBJECTIF_CA = 45000;
export const TRESORERIE = { solde: 21640, prevu: 28290, au: "6 janv." };
export const A_ENCAISSER = { eur: 2840, factures: 3 };
export const MARGE = 41, DEVIS_ACCEPTES = 68, TEMPS = 104;

/** Ce que le responsable doit savoir, en plus des dossiers du comptoir. */
export const ALERTES: { id: string; nom: string; client: string; texte: string; detail: string; r: string }[] = [
  { id: "temps", nom: "205 GTI", client: "Samir T.", texte: "Temps dépassé", detail: "11 h pour 8 h prévues", r: "time" },
  { id: "st", nom: "Culasse de la 205 GTI", client: "Atelier de rectification", texte: "Retour en retard", detail: "Prévu hier", r: "st" },
  { id: "avis", nom: "Avis de Bernard F.", client: "Note de 5 sur 10", texte: "À rappeler", detail: "", r: "reviews" },
  { id: "clim", nom: "Attestation clim de Samir T.", client: "Équipe", texte: "Expire le 14 janv.", detail: "", r: "skills" },
];
