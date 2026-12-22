import * as THREE from "three";
import type { SalleId } from "@/lib/atelier/salles";
import type { Vec3 } from "./ressources";

/* Repère : x vers l'est, z vers la rue (sud), y vers le haut. En mètres.
   Le bâtiment lui-même est décrit dans scripts/atelier3d/batiment.py : garder les deux d'accord. */

export type Zone = { x: number; z: number; w: number; d: number };
export const ZONES: Record<SalleId, Zone> = {
  planning: { x: -14.5, z: -8, w: 7, d: 8 },
  direction: { x: -7.75, z: -8, w: 6.5, d: 8 },
  facturation: { x: -1.25, z: -8, w: 6.5, d: 8 },
  equipe: { x: 6, z: -8, w: 8, d: 8 },
  atelier: { x: -5, z: 4, w: 26, d: 16 },
  pieces: { x: 13, z: -1.35, w: 10, d: 5.3 },
  conformite: { x: 13, z: 3.65, w: 10, d: 4.7 },
  clients: { x: 13, z: 9, w: 10, d: 6 },
};

/** Place de l'agent dans sa salle, du visiteur qui vient le voir, et porte de la salle. */
export const POINTS: Record<SalleId, { agent: [number, number]; visite: [number, number]; porte: [number, number] }> = {
  planning: { agent: [-15.2, -7.5], visite: [-13.6, -6.5], porte: [-13.2, -4] },
  direction: { agent: [-8.5, -7.4], visite: [-7.1, -6.2], porte: [-6.6, -4] },
  facturation: { agent: [-1.9, -7.5], visite: [-0.5, -6.4], porte: [-0.1, -4] },
  equipe: { agent: [3.9, -7.2], visite: [4.6, -5.4], porte: [6.8, -4] },
  atelier: { agent: [1.7, 2.5], visite: [3.4, 2.4], porte: [6.4, 2.4] },
  pieces: { agent: [11.6, -0.5], visite: [10.1, 0.4], porte: [8, 0.2] },
  conformite: { agent: [11.7, 3.7], visite: [10.1, 4.5], porte: [8, 4.4] },
  clients: { agent: [11.4, 9.4], visite: [10.1, 9.9], porte: [8, 9.2] },
};

/** À pied : point d'approche devant la porte, puis place du visiteur et direction de son regard. */
export const VUES: Record<SalleId, { chemin: Vec3[]; oeil: Vec3; cible: Vec3 }> = {
  planning: { chemin: [[-9.7, 1.65, -2.2], [-12.9, 1.65, -2.7], [-13.2, 1.65, -3.7]], oeil: [-12.9, 1.62, -5.3], cible: [-15.0, 1.3, -9.4] },
  direction: { chemin: [[-6.6, 1.65, 0.6], [-6.6, 1.65, -3.4]], oeil: [-6.3, 1.62, -5.3], cible: [-8.4, 1.3, -9.4] },
  facturation: { chemin: [[-0.1, 1.65, 0.6], [-0.1, 1.65, -3.4]], oeil: [0.2, 1.62, -5.3], cible: [-1.9, 1.3, -9.4] },
  equipe: { chemin: [[6.8, 1.65, 0.6], [6.8, 1.65, -3.4]], oeil: [5.6, 1.62, -5.05], cible: [4.5, 1.25, -9.2] },
  atelier: { chemin: [[2.5, 1.7, 17], [2.5, 1.7, 10], [3.6, 1.7, 5]], oeil: [5.0, 1.68, 2.5], cible: [-3.2, 1.35, 4.2] },
  pieces: { chemin: [[4.4, 1.65, 0.3], [7.4, 1.65, 0.2]], oeil: [9.15, 1.62, 0.6], cible: [13.4, 1.2, -1.6] },
  conformite: { chemin: [[4.4, 1.65, 4.4], [7.4, 1.65, 4.4]], oeil: [9.15, 1.62, 4.95], cible: [13.4, 1.15, 3.2] },
  clients: { chemin: [[4.4, 1.65, 9.2], [7.4, 1.65, 9.2]], oeil: [9.1, 1.62, 10.5], cible: [14, 1.15, 8.5] },
};

/** Écran flottant de chaque agent : position, et cap de sa face. */
export const ECRANS: Record<SalleId, { p: Vec3; cap: number }> = {
  planning: { p: [-16.6, 1.68, -7.0], cap: 0.95 },
  direction: { p: [-9.95, 1.66, -6.9], cap: 0.95 },
  facturation: { p: [-3.3, 1.66, -6.95], cap: 0.95 },
  equipe: { p: [5.5, 1.7, -8.2], cap: -0.1 },
  atelier: { p: [1.3, 1.65, 1.1], cap: 1.3 },
  pieces: { p: [12.1, 1.7, 0.5], cap: -1.6 },
  conformite: { p: [12.9, 1.65, 4.5], cap: -1.75 },
  clients: { p: [12.3, 1.7, 10.6], cap: -1.75 },
};

export const PLACES = {
  pont1: { x: -13.6, z: 7.4, cap: -Math.PI / 2 },
  pont2: { x: -6.6, z: 7.4, cap: -Math.PI / 2 },
  pont3: { x: 0.6, z: 7.4, cap: -Math.PI / 2 },
  cabine: { x: -13.9, z: 0.1, cap: Math.PI },
  cour: { x: 12.5, z: 15.2, cap: Math.PI },
} as const;
export const BAIES = [-13.6, -6.6, 0.6];
export const placeAttente = (i: number) => ({ x: -23.6, z: 9.4 - i * 3, cap: Math.PI });

export const RUE = { x: 37.2, z0: -20.5, z1: 24, r: 9 };
export const ZC = (RUE.z0 + RUE.z1) / 2;
export const DZ = (RUE.z1 - RUE.z0) / 2;

/** Profondeur ajoutée au nord du plateau. */
export const NORD = 11;

export function rectRond(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  s.lineTo(w, h - r);
  s.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  s.lineTo(-w + r, h);
  s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-w, -h + r);
  s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Position et cap sur la route qui fait le tour, à la distance s (dec = file). */
export function circuit(s: number, dec: number) {
  const w = RUE.x + dec, h = DZ + dec, r = RUE.r + dec;
  const a = 2 * (w - r), b = 2 * (h - r), q = (Math.PI / 2) * r;
  const tour = 2 * a + 2 * b + 4 * q;
  let t = ((s % tour) + tour) % tour;
  const droit = (x: number, z: number, dx: number, dz: number) => ({ x: x + dx * t, z: ZC + z + dz * t, cap: Math.atan2(-dz, dx) });
  const coin = (cx: number, cz: number, a0: number) => {
    const an = a0 - t / r;
    return { x: cx + Math.cos(an) * r, z: ZC + cz - Math.sin(an) * r, cap: an - Math.PI / 2 };
  };
  if (t < a) return droit(-w + r, -h, 1, 0);
  t -= a;
  if (t < q) return coin(w - r, -h + r, Math.PI / 2);
  t -= q;
  if (t < b) return droit(w, -h + r, 0, 1);
  t -= b;
  if (t < q) return coin(w - r, h - r, 0);
  t -= q;
  if (t < a) return droit(w - r, h, -1, 0);
  t -= a;
  if (t < q) return coin(-w + r, h - r, -Math.PI / 2);
  t -= q;
  if (t < b) return droit(-w, h - r, 0, -1);
  t -= b;
  return coin(-w + r, -h + r, Math.PI);
}
export const longueurCircuit = (dec: number) => 4 * (RUE.x - RUE.r) + 4 * (DZ - RUE.r) + 2 * Math.PI * (RUE.r + dec);
