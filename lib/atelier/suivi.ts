"use client";

import { useSyncExternalStore } from "react";
import { piecesDe, type Piece, type Suivi } from "./suivi-regles";

export type { EtatArticle, Moment, Piece, Suivi } from "./suivi-regles";
export { CONTROLES, DEVIS, FACTURES, FERMETURE, heureLisible, lireListe, livraisonsDuJour, moment, OUVERTURE, quandLivre, RAPPELS, stock } from "./suivi-regles";

/** Lecture et écriture des actions dans ce navigateur. */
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
/** Annule les actions, jamais le stock saisi par le garage. */
export const toutEffacer = () => ecrire({ ...vide, pieces: lireSuivi().pieces });
export const suiviModifie = (s: Suivi) => JSON.stringify({ ...s, pieces: undefined }) !== JSON.stringify(vide);

/* ---- Le stock de pièces ---- */
const cle = (nom: string) => nom.trim().replace(/\s+/g, " ").toLowerCase();
/** Range des pièces : une pièce déjà connue s'ajoute à sa ligne. La première saisie remplace le stock d'exemple. */
export function ranger(arrivage: { nom: string; q: number; seuil?: number }[]) {
  const s = lireSuivi(), commandes = { ...s.commandes }, m = new Map<string, Piece>((s.pieces ?? []).map((p) => [cle(p.nom), p]));
  for (const a of arrivage) {
    const p = m.get(cle(a.nom)) ?? { nom: a.nom.trim().replace(/\s+/g, " "), q: 0, reserve: 0, seuil: 1 };
    m.set(cle(a.nom), { ...p, q: p.q + a.q, seuil: a.seuil ?? p.seuil });
    delete commandes[p.nom];
  }
  ecrire({ ...s, commandes, pieces: [...m.values()] });
}
export const compter = (nom: string, n: number) => ecrire({ ...lireSuivi(), pieces: piecesDe(lireSuivi()).map((p) => (p.nom === nom ? { ...p, q: Math.max(p.reserve, p.q + n) } : p)) });
export const retirer = (nom: string) => ecrire({ ...lireSuivi(), pieces: piecesDe(lireSuivi()).filter((p) => p.nom !== nom) });
