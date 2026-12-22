import type { SalleId } from "./atelier/salles";

/** Toutes les notifications du site : une bulle qui descend du haut de l'écran, comme sur un téléphone. */
export type Bulle = {
  cle: number;
  /** Qui parle : prénom de l'agent, ou nom du garage. */
  titre: string;
  texte: string;
  /** Bureau d'où vient la bulle : son agent s'affiche. Sans lui, c'est le logo d'Atelio. */
  salle?: SalleId;
  auClic?: () => void;
  actions?: { libelle: string; faire: () => void; fort?: boolean }[];
  /** Millisecondes avant de repartir ; 0 : reste jusqu'à une réponse. */
  duree: number;
};

let liste: Bulle[] = [];
let n = 0;
const abonnes = new Set<() => void>();
const publier = (l: Bulle[]) => { liste = l; abonnes.forEach((f) => f()); };

export function notifier(b: Omit<Bulle, "cle" | "duree"> & { duree?: number }) {
  const cle = ++n;
  // Trois bulles au plus : les plus anciennes laissent la place.
  publier([{ duree: b.actions ? 0 : 5200, ...b, cle }, ...liste].slice(0, 3));
  return cle;
}
export const retirer = (cle: number) => publier(liste.filter((b) => b.cle !== cle));
export const toutRetirer = () => publier([]);
export const lireBulles = () => liste;
export const abonnerBulles = (f: () => void) => { abonnes.add(f); return () => void abonnes.delete(f); };
