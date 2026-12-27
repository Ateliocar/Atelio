"use client";

import { useSyncExternalStore } from "react";
import { SALLES, type SalleId } from "./salles";

/**
 * Ce que le responsable personnalise dans son atelier : nom du garage, prénom et visage
 * des agents, rubriques cachées dans chaque bureau. Gardé dans ce navigateur.
 */
/** Ce que fait le garage : des voitures de collection, de l'entretien courant, ou les deux. */
export type Activite = "collection" | "generaliste" | "deux";
export const ACTIVITES: { id: Activite; nom: string; sous: string }[] = [
  { id: "collection", nom: "Collection", sous: "Restauration et voitures anciennes" },
  { id: "generaliste", nom: "Généraliste", sous: "Entretien et réparation de tous les jours" },
  { id: "deux", nom: "Les deux", sous: "Vous choisissez à chaque voiture" },
];
/** Rubriques sans objet pour une activité : elles ne s'affichent pas. */
const HORS_ACTIVITE: Record<Activite, string[]> = { collection: [], generaliste: ["gard"], deux: [] };

export type Reglages = {
  garage: string;
  activite: Activite;
  noms: Record<SalleId, string>;
  /** Salle → personnage qui la tient (les huit personnages portent le nom de leur salle d'origine). */
  visages: Record<SalleId, SalleId>;
  /** Rubriques que le garage n'utilise pas : elles ne s'affichent plus dans l'atelier. */
  cachees: string[];
  voix: boolean;
};

const DEFAUT: Reglages = {
  garage: "Atelier Rétro Mécanique",
  activite: "deux",
  noms: { atelier: "Marc", planning: "Camille", pieces: "Yanis", facturation: "Sophie", clients: "Inès", equipe: "Thomas", conformite: "Nadia", direction: "Paul" },
  visages: Object.fromEntries(SALLES.map((s) => [s.id, s.id])) as Record<SalleId, SalleId>,
  cachees: [],
  voix: true,
};
/** Voix grave ou claire de chaque personnage. */
export const GRAVE: Record<SalleId, boolean> = { atelier: true, pieces: true, equipe: true, direction: true, planning: false, facturation: false, clients: false, conformite: false };

const CLE = "atelio-reglages-v1";
let courant: Reglages | null = null;
const abonnes = new Set<() => void>();

const net = (v: unknown, max: number, repli: string) => (typeof v === "string" && v.trim() ? v.slice(0, max) : repli);

export function lireReglages(): Reglages {
  if (courant) return courant;
  courant = DEFAUT;
  try {
    const b = JSON.parse(localStorage.getItem(CLE) || "null");
    if (b && typeof b === "object") {
      const par = <T,>(f: (id: SalleId) => T) => Object.fromEntries(SALLES.map((s) => [s.id, f(s.id)])) as Record<SalleId, T>;
      courant = {
        garage: net(b.garage, 40, DEFAUT.garage),
        activite: ACTIVITES.some((a) => a.id === b.activite) ? b.activite : DEFAUT.activite,
        noms: par((id) => net(b.noms?.[id], 16, DEFAUT.noms[id])),
        visages: par((id) => (SALLES.some((s) => s.id === b.visages?.[id]) ? b.visages[id] : id)),
        cachees: (Array.isArray(b.cachees) ? b.cachees : []).filter((x: unknown) => SALLES.some((s) => s.rubriques.some(([r]) => r === x))),
        voix: b.voix !== false,
      };
    }
  } catch {
    /* réglages illisibles : on garde ceux d'origine */
  }
  return courant;
}
const abonner = (f: () => void) => {
  abonnes.add(f);
  return () => void abonnes.delete(f);
};
export const useReglages = () => useSyncExternalStore(abonner, lireReglages, () => DEFAUT);

function ecrire(r: Reglages) {
  courant = r;
  try {
    localStorage.setItem(CLE, JSON.stringify(r));
  } catch {
    /* stockage indisponible : valable jusqu'à la fermeture de la page */
  }
  abonnes.forEach((f) => f());
}
export const regler = (x: Partial<Pick<Reglages, "garage" | "activite" | "voix">>) => ecrire({ ...lireReglages(), ...x });
export const nommer = (id: SalleId, nom: string) => ecrire({ ...lireReglages(), noms: { ...lireReglages().noms, [id]: nom.trim().slice(0, 16) || DEFAUT.noms[id] } });
export function basculerRubrique(id: string) {
  const r = lireReglages();
  ecrire({ ...r, cachees: r.cachees.includes(id) ? r.cachees.filter((x) => x !== id) : [...r.cachees, id] });
}
/** Donne un visage à un agent. S'il est déjà pris, les deux agents échangent. */
export function donnerVisage(id: SalleId, v: SalleId) {
  const r = lireReglages(), autre = SALLES.find((s) => r.visages[s.id] === v)!.id;
  ecrire({ ...r, visages: { ...r.visages, [autre]: r.visages[id], [id]: v } });
}
export const reglagesDOrigine = () => ecrire(DEFAUT);
/** Rubriques à ne pas montrer : celles que le garage a cachées, et celles qui ne concernent pas son activité. */
export const horsVue = (r: Reglages) => [...r.cachees, ...HORS_ACTIVITE[r.activite]];
