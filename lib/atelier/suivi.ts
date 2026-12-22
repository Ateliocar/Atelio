"use client";

import { useSyncExternalStore } from "react";
import type { Suivi } from "./suivi-regles";

export type { EtatArticle, Moment, Suivi } from "./suivi-regles";
export { CONTROLES, DEVIS, FACTURES, FERMETURE, heureLisible, livraisonsDuJour, moment, OUVERTURE, quandLivre, RAPPELS, REAPPRO, stock } from "./suivi-regles";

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
export const toutEffacer = () => ecrire(vide);
export const suiviModifie = (s: Suivi) => s !== vide && JSON.stringify(s) !== JSON.stringify(vide);
