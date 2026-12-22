"use client";

import { useSyncExternalStore } from "react";
import { EQUIPE, JOURS, semaineExemple, type Affectation, type Semaine } from "./donnees";

/**
 * Le planning de la semaine, partagé entre l'atelier 3D et l'espace Direction.
 * En attendant la base de données, il est gardé dans ce navigateur.
 */
const CLE = "atelio-planning-v1";
const exemple = semaineExemple();
let courant: Semaine | null = null;
const abonnes = new Set<() => void>();

function valide(s: any): s is Semaine {
  return !!s && EQUIPE.every((t) => Array.isArray(s[t.id]) && s[t.id].length === JOURS.length && s[t.id].every((a: any) => a && typeof a.lieu === "string" && typeof a.tache === "string"));
}

function lire(): Semaine {
  if (courant) return courant;
  try {
    const brut = JSON.parse(localStorage.getItem(CLE) || "null");
    courant = valide(brut) ? brut : exemple;
  } catch {
    courant = exemple;
  }
  return courant;
}

function publier(s: Semaine) {
  courant = s;
  abonnes.forEach((f) => f());
}

function abonner(f: () => void) {
  abonnes.add(f);
  const autreOnglet = (e: StorageEvent) => {
    if (e.key !== CLE) return;
    courant = null;
    f();
  };
  window.addEventListener("storage", autreOnglet);
  return () => {
    abonnes.delete(f);
    window.removeEventListener("storage", autreOnglet);
  };
}

export const usePlanning = () => useSyncExternalStore(abonner, lire, () => exemple);

export function affecter(tech: string, de: number, a: number, aff: Affectation) {
  const s = lire();
  const suivant = { ...s, [tech]: s[tech].map((x, j) => (j >= de && j <= a ? { ...aff } : x)) };
  try {
    localStorage.setItem(CLE, JSON.stringify(suivant));
  } catch {
    /* stockage indisponible : le planning reste valable jusqu'à la fermeture de la page */
  }
  publier(suivant);
}

export function reinitialiser() {
  try {
    localStorage.removeItem(CLE);
  } catch {
    /* rien à effacer */
  }
  publier(exemple);
}

export const estModifie = () => lire() !== exemple;
