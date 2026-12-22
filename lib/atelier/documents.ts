"use client";

import { useSyncExternalStore } from "react";
import { classer, estType, TYPES, verifier, type Doc, type DocLu } from "./documents-regles";
import { SALLES, type SalleId } from "./salles";

/** Les documents déposés : on garde ce qui a été relevé, pas le fichier. Dans ce navigateur, en attendant la base de données. */
const CLE = "atelio-documents-v1";
const vide: Doc[] = [];
let courant: Doc[] | null = null;
const abonnes = new Set<() => void>();

export function lireDocuments(): Doc[] {
  if (courant) return courant;
  courant = vide;
  try {
    const b = JSON.parse(localStorage.getItem(CLE) || "null");
    if (Array.isArray(b)) courant = b.filter((d) => d && typeof d.id === "string" && estType(d.type) && SALLES.some((s) => s.id === d.salle) && Array.isArray(d.champs));
  } catch { /* illisible : on repart de rien */ }
  return courant!;
}
function ecrire(l: Doc[]) {
  courant = l;
  try { localStorage.setItem(CLE, JSON.stringify(l.slice(0, 60))); } catch { /* valable jusqu'à la fermeture de la page */ }
  abonnes.forEach((f) => f());
}
const abonner = (f: () => void) => { abonnes.add(f); return () => void abonnes.delete(f); };
export const useDocuments = () => useSyncExternalStore(abonner, lireDocuments, () => vide);
export const changerDocument = (id: string, x: Partial<Doc>) => ecrire(lireDocuments().map((d) => (d.id === id ? { ...d, ...x } : d)));
export function ranger(fichier: string, lu: DocLu, parIA: boolean): Doc {
  const d: Doc = { ...lu, id: `d${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, fichier: fichier.slice(0, 80), salle: TYPES[lu.type].salle, quand: Date.now(), lu: parIA };
  ecrire([d, ...lireDocuments()]);
  return d;
}

export const ACCEPTES = "application/pdf,image/jpeg,image/png,image/webp,text/plain,text/csv,.csv,.txt";
const LIMITE = 4_000_000;

/** Autre façon de faire lire un document (l'aperçu en ligne en fournit une). */
type Lecteur = (f: File, signal: AbortSignal) => Promise<unknown | null>;
let lecteur: Lecteur | null = null;
export const brancherLecteur = (l: Lecteur) => { lecteur = l; };

/** Fait lire un document par l'IA ; à défaut, le classe d'après son nom. */
export async function lireFichier(f: File, signal: AbortSignal): Promise<{ lu: DocLu; ia: boolean }> {
  if (f.size > LIMITE) throw new Error("Ce fichier dépasse 4 Mo. Essayez une photo plus légère ou une seule page.");
  try {
    let x: unknown = null;
    if (lecteur) x = await lecteur(f, signal);
    else {
      const corps = new FormData();
      corps.append("document", f);
      const r = await fetch("/api/agents/document", { method: "POST", body: corps, signal });
      if (r.ok) x = await r.json();
    }
    const lu = verifier(x);
    if (lu) return { lu, ia: true };
  } catch (e) {
    if (signal.aborted) throw e;
    console.warn("Lecture par IA indisponible", e);
  }
  const texte = /^text\/|\.(csv|txt)$/i.test(f.type || f.name) ? await f.text().catch(() => "") : "";
  return { lu: classer(f.name, texte), ia: false };
}
export const nomSalle = (id: SalleId) => SALLES.find((s) => s.id === id)!.nom;
