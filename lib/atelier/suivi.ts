"use client";

import { useSyncExternalStore } from "react";
import { ARTICLES, JOURS } from "./donnees";

/**
 * Les actions faites par le responsable (commandes, relances, contrôles…), communes
 * à l'atelier 3D et à l'espace Direction. Gardées dans ce navigateur, comme le planning.
 */
export type Suivi = {
  /** Article commandé → jour de la commande. */
  commandes: Record<string, number>;
  relances: Record<string, boolean>;
  controles: Record<string, boolean>;
  rappels: Record<string, boolean>;
  conge: "attente" | "accepte" | "refuse";
};
const CLE = "atelio-suivi-v1";
const vide: Suivi = { commandes: {}, relances: {}, controles: {}, rappels: {}, conge: "attente" };
let courant: Suivi | null = null;
const abonnes = new Set<() => void>();

export function lireSuivi(): Suivi {
  if (courant) return courant;
  try {
    const b = JSON.parse(localStorage.getItem(CLE) || "null");
    courant = b && typeof b === "object" ? { ...vide, ...b } : vide;
  } catch {
    courant = vide;
  }
  return courant!;
}
export function abonnerSuivi(f: () => void) {
  abonnes.add(f);
  return () => void abonnes.delete(f);
}
export const useSuivi = () => useSyncExternalStore(abonnerSuivi, lireSuivi, () => vide);

function ecrire(s: Suivi) {
  courant = s;
  try {
    localStorage.setItem(CLE, JSON.stringify(s));
  } catch {
    /* stockage indisponible : valable jusqu'à la fermeture de la page */
  }
  abonnes.forEach((f) => f());
}
export const commander = (article: string, jour = 0) => ecrire({ ...lireSuivi(), commandes: { ...lireSuivi().commandes, [article]: jour } });
export const noter = (quoi: "relances" | "controles" | "rappels", id: string) => ecrire({ ...lireSuivi(), [quoi]: { ...lireSuivi()[quoi], [id]: true } });
export const deciderConge = (conge: Suivi["conge"]) => ecrire({ ...lireSuivi(), conge });
export const toutEffacer = () => ecrire(vide);
export const suiviModifie = (s: Suivi) => s !== vide && JSON.stringify(s) !== JSON.stringify(vide);

/** Délai de livraison en jours et quantité à commander, par article. */
export const REAPPRO: Record<string, [fournisseur: string, delai: number, quantite: number]> = {
  "Liquide de frein DOT 4 (1 L)": ["Site de pièces", 2, 6],
  "Plaquettes AV 4L": ["Spécialiste Renault", 3, 4],
  "Disques abrasifs P180 (× 50)": ["Fournisseur peinture", 1, 3],
};
export type EtatArticle = { nom: string; prix: string; dispo: number; seuil: number; etat: "ok" | "bas" | "commande" | "recu"; livraison: number | null };

/** Le stock tel qu'il sera le jour affiché : une commande arrive après le délai du fournisseur. */
export function stock(s: Suivi, jour: number): EtatArticle[] {
  return ARTICLES.map(([nom, , prix, q, reserve, seuil]) => {
    const libre = q - reserve;
    const cmd = s.commandes[nom];
    const [, delai, quantite] = REAPPRO[nom] ?? ["", 2, seuil];
    if (cmd === undefined) return { nom, prix, dispo: libre, seuil, etat: libre < seuil ? "bas" : "ok", livraison: null };
    const livraison = cmd + delai;
    if (livraison <= jour) return { nom, prix, dispo: libre + quantite, seuil, etat: "recu", livraison };
    return { nom, prix, dispo: libre, seuil, etat: jour < cmd ? "bas" : "commande", livraison };
  });
}
export const livraisonsDuJour = (s: Suivi, jour: number) => stock(s, jour).filter((a) => a.livraison === jour).map((a) => a.nom);
export const quandLivre = (j: number) => (j < JOURS.length ? JOURS[j] : "la semaine prochaine");

export const FACTURES: { id: string; ref: string; client: string; montant: string; etat: string; retard: boolean }[] = [
  { id: "f079", ref: "F-079", client: "Hélène D.", montant: "1 240 €", etat: "En retard de 9 jours", retard: true },
  { id: "f083", ref: "F-083", client: "Julien R.", montant: "1 288 €", etat: "Échéance le 10 déc.", retard: false },
  { id: "f090", ref: "F-090", client: "Marin B.", montant: "312 €", etat: "Échéance le 15 déc.", retard: false },
];
export const DEVIS: typeof FACTURES = [
  { id: "d110", ref: "D-110", client: "Patrick L.", montant: "3 900 €", etat: "Sans réponse depuis 21 jours", retard: true },
  { id: "d115", ref: "D-115", client: "Claire M.", montant: "1 380 €", etat: "Sans réponse depuis 14 jours", retard: true },
  { id: "d118", ref: "D-118", client: "Marin B.", montant: "577 €", etat: "Envoyé il y a 2 jours", retard: false },
];
export const CONTROLES: { id: string; nom: string; quoi: string; quand: string; retard: boolean }[] = [
  { id: "e4", nom: "Cabine de peinture", quoi: "Filtres de toit et de sol", quand: "En retard depuis le 1er déc.", retard: true },
  { id: "e1", nom: "Pont 1", quoi: "Vérification périodique", quand: "Avant le 12 déc.", retard: false },
  { id: "e2", nom: "Pont 2", quoi: "Vérification périodique", quand: "Avant le 12 déc.", retard: false },
];
export const RAPPELS: { id: string; nom: string; pourquoi: string }[] = [
  { id: "bernard", nom: "Bernard F.", pourquoi: "A noté 5 sur 10" },
  { id: "helene", nom: "Hélène D.", pourquoi: "Facture en retard, Golf en attente de pièces" },
];

/* ---- Horaires de la journée ---- */
export const OUVERTURE = 7.5;
export const FERMETURE = 20;
export type Moment = "avant" | "travail" | "pause" | "apres";
export const moment = (h: number): Moment => (h < 8 ? "avant" : h < 12 ? "travail" : h < 13.5 ? "pause" : h < 18 ? "travail" : "apres");
export const heureLisible = (h: number) => `${Math.floor(h + 1e-6)} h ${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`;
