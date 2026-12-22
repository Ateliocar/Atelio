import { situation, type PlaceVoiture, type Semaine } from "./donnees";
import type { SalleId } from "./salles";

/*
 * Le plan de l'atelier vu de dessus, en mètres : x vers la droite, y vers le bas, origine au coin
 * du bâtiment (40 x 22). Les images viennent de scripts/atelier/vue_dessus.py : garder les deux d'accord.
 */
export type Boite = { x: number; y: number; w: number; h: number };
const boite = (x0: number, y0: number, x1: number, y1: number): Boite => ({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 });

/** Ce que couvre l'image du plan, et le bâtiment avec un peu d'air autour. */
export const DESSIN = boite(-4, -3, 44, 27);
export const BATIMENT = boite(-0.6, -0.6, 40.6, 22.6);

export const ZONES: Record<SalleId, Boite> = {
  planning: boite(0.6, 0.6, 9.4, 7), direction: boite(10, 0.6, 18.2, 7), facturation: boite(18.8, 0.6, 26.2, 7), equipe: boite(26.8, 0.6, 39.4, 7),
  atelier: boite(0.6, 7.6, 28.2, 21.4), pieces: boite(28.8, 7.6, 39.4, 11.9), conformite: boite(28.8, 12.5, 39.4, 16.5), clients: boite(28.8, 17.1, 39.4, 21.4),
};
/** Où se tient chaque agent. */
export const AGENTS: Record<SalleId, [number, number]> = {
  planning: [5, 3.8], direction: [14.1, 3.9], facturation: [22.5, 4], equipe: [32.2, 4.1], atelier: [15.5, 9.9], pieces: [34.6, 9.2], conformite: [33.2, 13.9], clients: [33.9, 18.6],
};
const PORTES: Record<SalleId, [number, number]> = {
  planning: [7.9, 7.3], direction: [11.7, 7.3], facturation: [24.1, 7.3], equipe: [27.5, 7.3], atelier: [15.5, 9.9], pieces: [28.5, 9.7], conformite: [28.5, 14.5], clients: [28.5, 19.1],
};
/** Chemin d'un bureau à l'autre par les portes et l'allée. */
export function chemin(de: SalleId, vers: SalleId): [number, number][] {
  const a = PORTES[de], b = PORTES[vers], bas = (p: [number, number]): [number, number] => (p[1] < 8 ? [p[0], 9.9] : p[0] > 28 ? [27.6, p[1]] : p);
  const A = bas(a), B = bas(b);
  return [AGENTS[de], a, A, [B[0], A[1]], B, b, AGENTS[vers]];
}

const POSTES: Record<Exclude<PlaceVoiture, "attente">, [number, number]> = { cabine: [4.1, 14.75], pont1: [10, 15.1], pont2: [15.5, 15.1], pont3: [21, 15.1], cour: [15.5, 25] };
const ATTENTE: [number, number][] = [[25.55, 14.9], [21, 25], [10, 25], [4.5, 25]];
export type VoiturePosee = { id: string; nom: string; place: PlaceVoiture; x: number; y: number };

/** Où se trouve chaque voiture ce jour-là, d'après le planning. */
export function voituresPosees(semaine: Semaine, jour: number): VoiturePosee[] {
  let n = 0;
  return situation(semaine, jour).voitures.map(({ voiture: v, place }) => {
    const [x, y] = place === "attente" ? ATTENTE[Math.min(n++, ATTENTE.length - 1)] : POSTES[place];
    return { id: v.id, nom: v.nom, place, x, y };
  });
}
/** Le poste le plus proche d'un point du plan, si on y est vraiment. */
export function posteSous(x: number, y: number) {
  const l = (["cabine", "pont1", "pont2", "pont3"] as const).map((id) => ({ id, d: Math.hypot(POSTES[id][0] - x, (POSTES[id][1] - y) * 0.6) })).sort((a, b) => a.d - b.d)[0];
  return l.d < 2.6 ? l.id : null;
}
