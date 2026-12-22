import { DESSIN, type Boite } from "@/lib/atelier/plan";

/** Pixels par mètre dans l'élément du plan, avant le zoom. */
export const U = 20;
/** `k` : pixels d'écran par mètre ; `x`, `y` : place du coin du dessin ; `tourne` : plan couché sur le côté (téléphone). */
export type Camera = { k: number; x: number; y: number; tourne: boolean };

/** Cadre un morceau du plan dans une zone de l'écran. `couvrir` : quitte à en laisser dépasser. */
export function cadrer(b: Boite, zone: Boite, tourne = false, couvrir = false): Camera {
  const [lb, hb] = tourne ? [b.h, b.w] : [b.w, b.h];
  const k = (couvrir ? Math.max : Math.min)(zone.w / lb, zone.h / hb);
  const gauche = zone.x + (zone.w - lb * k) / 2, haut = zone.y + (zone.h - hb * k) / 2;
  return tourne
    ? { k, tourne, x: gauche + k * (b.y + b.h - DESSIN.y), y: haut - k * (b.x - DESSIN.x) }
    : { k, tourne, x: gauche - k * (b.x - DESSIN.x), y: haut - k * (b.y - DESSIN.y) };
}
/** Du plan (mètres) à l'écran (pixels). */
export const projeter = ({ k, x, y, tourne }: Camera, px: number, py: number): [number, number] =>
  tourne ? [x - k * (py - DESSIN.y), y + k * (px - DESSIN.x)] : [x + k * (px - DESSIN.x), y + k * (py - DESSIN.y)];
/** De l'écran au plan. */
export const retrouver = ({ k, x, y, tourne }: Camera, ex: number, ey: number): [number, number] =>
  tourne ? [(ey - y) / k + DESSIN.x, (x - ex) / k + DESSIN.y] : [(ex - x) / k + DESSIN.x, (ey - y) / k + DESSIN.y];
export const enCss = (c: Camera) => `translate(${c.x}px, ${c.y}px) rotate(${c.tourne ? 90 : 0}deg) scale(${c.k / U})`;
