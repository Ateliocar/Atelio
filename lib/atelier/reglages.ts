"use client";

import { useSyncExternalStore } from "react";
import { SALLES, type SalleId } from "./salles";

/**
 * Ce que le responsable personnalise dans son atelier 3D : nom du garage, prénom et visage
 * des agents, informations montrées dans chaque salle. Gardé dans ce navigateur.
 */
export type Reglages = {
  garage: string;
  noms: Record<SalleId, string>;
  /** Salle → personnage qui la tient (les huit personnages portent le nom de leur salle d'origine). */
  visages: Record<SalleId, SalleId>;
  blocs: Record<SalleId, string[]>;
  voix: boolean;
};

/** Informations disponibles dans chaque salle. Les premières de `parDefaut` sont montrées au départ. */
export const BLOCS: Record<SalleId, [id: string, nom: string][]> = {
  atelier: [["voitures", "Voitures du jour"], ["heures", "Heures pointées"]],
  planning: [["jour", "Qui fait quoi ce jour-là"], ["semaine", "Planning de la semaine"], ["libres", "Postes libres"]],
  pieces: [["commander", "À commander et en route"], ["reserve", "Toute la réserve"], ["dehors", "Chez les sous-traitants"]],
  facturation: [["factures", "Factures à encaisser"], ["devis", "Devis à faire signer"], ["marges", "Marge par voiture"]],
  clients: [["rappels", "Clients à rappeler"], ["arrivees", "Voitures attendues"], ["satisfaction", "Satisfaction du mois"]],
  equipe: [["presences", "Présences"], ["conges", "Congés à valider"], ["habilitations", "Habilitations à renouveler"]],
  conformite: [["controles", "Contrôles à faire"], ["gardiennage", "Voitures en gardiennage"], ["dechets", "Déchets et sécurité"]],
  direction: [["priorites", "À traiter en premier"], ["chiffres", "Chiffres du mois"]],
};

const DEFAUT: Reglages = {
  garage: "Atelier Rétro Mécanique",
  noms: { atelier: "Marc", planning: "Camille", pieces: "Yanis", facturation: "Sophie", clients: "Inès", equipe: "Thomas", conformite: "Nadia", direction: "Paul" },
  visages: Object.fromEntries(SALLES.map((s) => [s.id, s.id])) as Record<SalleId, SalleId>,
  blocs: { atelier: ["voitures"], planning: ["jour"], pieces: ["commander"], facturation: ["factures"], clients: ["rappels"], equipe: ["presences"], conformite: ["controles"], direction: ["priorites"] },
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
        noms: par((id) => net(b.noms?.[id], 16, DEFAUT.noms[id])),
        visages: par((id) => (SALLES.some((s) => s.id === b.visages?.[id]) ? b.visages[id] : id)),
        blocs: par((id) => (Array.isArray(b.blocs?.[id]) ? BLOCS[id].map(([x]) => x).filter((x) => b.blocs[id].includes(x)) : DEFAUT.blocs[id])),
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
export const regler = (x: Partial<Pick<Reglages, "garage" | "voix">>) => ecrire({ ...lireReglages(), ...x });
export const nommer = (id: SalleId, nom: string) => ecrire({ ...lireReglages(), noms: { ...lireReglages().noms, [id]: nom.trim().slice(0, 16) || DEFAUT.noms[id] } });
export function basculerBloc(salle: SalleId, bloc: string) {
  const r = lireReglages(), l = r.blocs[salle];
  const suite = l.includes(bloc) ? l.filter((x) => x !== bloc) : [...l, bloc];
  ecrire({ ...r, blocs: { ...r.blocs, [salle]: BLOCS[salle].map(([x]) => x).filter((x) => suite.includes(x)) } });
}
/** Donne un visage à un agent. S'il est déjà pris, les deux agents échangent. */
export function donnerVisage(id: SalleId, v: SalleId) {
  const r = lireReglages(), autre = SALLES.find((s) => r.visages[s.id] === v)!.id;
  ecrire({ ...r, visages: { ...r.visages, [autre]: r.visages[id], [id]: v } });
}
export const reglagesDOrigine = () => ecrire(DEFAUT);
