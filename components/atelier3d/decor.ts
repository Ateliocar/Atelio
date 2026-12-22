import * as THREE from "three";
import { ARTICLES, EQUIPE, JOURS, voiture, type Semaine } from "@/lib/atelier/donnees";
import type { SalleId } from "@/lib/atelier/salles";
import { hasard, Lot, matiere, plan, texture } from "./outils";

/* Repère : x vers l'est, z vers la rue (sud), y vers le haut. En mètres. */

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

/** Place de l'agent dans sa salle, et du visiteur qui vient le voir. */
export const POINTS: Record<SalleId, { agent: [number, number]; visite: [number, number]; porte: [number, number] }> = {
  planning: { agent: [-14.9, -7.6], visite: [-13.5, -6.6], porte: [-13.2, -4] },
  direction: { agent: [-8.6, -7], visite: [-7.1, -6.2], porte: [-6.6, -4] },
  facturation: { agent: [-2, -7], visite: [-0.5, -6.2], porte: [-0.1, -4] },
  equipe: { agent: [4.6, -6.6], visite: [6.2, -6.1], porte: [6.8, -4] },
  atelier: { agent: [3.9, 2.7], visite: [5.3, 2.4], porte: [6.4, 2.4] },
  pieces: { agent: [10.9, -0.6], visite: [10, 0.5], porte: [8, 0.2] },
  conformite: { agent: [11.4, 3.3], visite: [10, 4.3], porte: [8, 4.4] },
  clients: { agent: [11.6, 8.4], visite: [10.2, 9.4], porte: [8, 9.2] },
};

export const PLACES = {
  pont1: { x: -13.6, z: 7.4, cap: -Math.PI / 2 },
  pont2: { x: -6.6, z: 7.4, cap: -Math.PI / 2 },
  pont3: { x: 0.6, z: 7.4, cap: -Math.PI / 2 },
  cabine: { x: -13.9, z: 0.4, cap: Math.PI },
  cour: { x: 12.5, z: 15.2, cap: Math.PI },
} as const;
export const placeAttente = (i: number) => ({ x: -23.6, z: 9.4 - i * 3, cap: Math.PI });

const C = {
  mur: "#F7F2E7", tete: "#1E5B44", bois: "#C79B66", boisClair: "#E0C190", fonce: "#2F3A36", vert: "#1E5B44", vertPale: "#BBD3C5", laiton: "#C9A45C",
  creme: "#FBF8F1", gris: "#AEB5AF", grisClair: "#D9DCD5", rouge: "#9B2C2C", bleu: "#3F6C87", brique: "#B7673E", violet: "#7A6A9A", olive: "#6B7F3A",
};

const RUE = { x: 37.2, z0: -20.5, z1: 24, r: 9 };
const ZC = (RUE.z0 + RUE.z1) / 2;
const DZ = (RUE.z1 - RUE.z0) / 2;

/** Profondeur ajoutée au nord du plateau. */
const NORD = 11;

function rectRond(w: number, h: number, r: number) {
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

function socle(g: THREE.Group) {
  const extr = (s: THREE.Shape, y: number, h: number, couleur: string, trou?: THREE.Shape) => {
    if (trou) s.holes.push(trou);
    const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: h > 0.5, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 4, curveSegments: 20 });
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: couleur, roughness: 0.95 }));
    m.position.set(0, y, ZC);
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  // Le plateau déborde au nord pour accueillir les maisons du quartier.
  extr(rectRond(43, DZ + 5.5 + NORD / 2, 13), -2.2, 1.6, "#94B286").position.z -= NORD / 2;
  extr(rectRond(42.6, DZ + 5.1 + NORD / 2, 12.6), -3.6, 1.4, "#C9A97C").position.z -= NORD / 2;
  // Trottoir puis chaussée.
  extr(rectRond(RUE.x + 3.4, DZ + 3.4, RUE.r + 3.4), -0.1, 0.12, "#E9E3D5", rectRond(RUE.x - 3.4, DZ - 3.4, RUE.r - 3.4));
  extr(rectRond(RUE.x + 2.6, DZ + 2.6, RUE.r + 2.6), -0.05, 0.1, "#6F7A76", rectRond(RUE.x - 2.6, DZ - 2.6, RUE.r - 2.6));
  const l = new Lot();
  const tour = longueurCircuit(0);
  for (let s = 0; s < tour; s += 3.2) {
    const p = circuit(s, 0);
    l.boite("#F5F0E4", p.x, 0.04, p.z, 1.5, 0.03, 0.14, { ry: p.cap, r: 0 });
  }
  // Cour, stationnement d'attente à l'ouest, gardiennage à l'est.
  const dalle = "#D8D0BE";
  l.boite(dalle, 3, -0.06, 15.8, 62, 0.1, 7.6, { r: 0 });
  for (let x = -26; x < 34; x += 4) l.boite("#CBC2AF", x, -0.055, 15.8, 0.07, 0.1, 7.6, { r: 0 });
  l.boite("#CBC2AF", 3, -0.055, 15.8, 62, 0.1, 0.07, { r: 0 });
  for (const x of [-13.6, -6.6, 0.6]) l.boite("#CFC7B5", x, -0.05, 15.8, 4.4, 0.1, 7.6, { r: 0 });
  // Sortie vers la rue.
  l.boite("#7D8783", 6.2, -0.045, 20.6, 7, 0.1, 3, { r: 0 });
  l.boite(dalle, -23.6, -0.06, 1, 8.8, 0.1, 22, { r: 0 });
  l.boite(dalle, 26.6, -0.06, 1.6, 14.8, 0.1, 21, { r: 0 });
  for (let i = 0; i < 8; i++) l.boite("#FBF8F1", -23.6, 0.04, 10.9 - i * 3, 5.2, 0.02, 0.1, { r: 0 });
  for (const x of [22.8, 30]) for (let i = 0; i < 7; i++) l.boite("#FBF8F1", x, 0.04, 9 - i * 2.9, 5, 0.02, 0.1, { r: 0 });
  // Passage piéton devant l'entrée.
  for (let i = 0; i < 6; i++) l.boite("#F5F0E4", 12.6 + i * 0.9, 0.05, RUE.z1, 0.5, 0.02, 4.4, { r: 0 });
  const m = l.maille(matiere.mat, false);
  g.add(m);
}

/** Mur droit le long de x ou de z, percé de portes (positions le long du mur). */
function mur(l: Lot, x0: number, z0: number, x1: number, z1: number, h: number, portes: [number, number][] = [], ep = 0.24) {
  const enX = Math.abs(x1 - x0) > Math.abs(z1 - z0);
  const [a, b] = enX ? [x0, x1] : [z0, z1];
  let c = a;
  const bouts: [number, number][] = [];
  portes.sort((p, q) => p[0] - q[0]).forEach(([p, w]) => {
    bouts.push([c, p - w / 2]);
    c = p + w / 2;
  });
  bouts.push([c, b]);
  for (const [d, f] of bouts) {
    const len = f - d;
    if (len < 0.05) continue;
    const m = (d + f) / 2;
    const [x, z, w, p] = enX ? [m, z0, len + 0.02, ep] : [x0, m, ep, len + 0.02];
    l.boite(C.mur, x, 0, z, w, h, p, { r: 0.03 });
    l.boite(C.tete, x, h, z, w + 0.03, 0.09, p + 0.05, { r: 0.03 });
  }
}

function batiment(g: THREE.Group) {
  // Sols : résine claire à l'atelier, parquet dans les bureaux, dalles ailleurs.
  const resine = texture(256, 256, (c) => {
    c.fillStyle = "#E3E6DE"; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = "#D3D8CF"; c.lineWidth = 3; c.strokeRect(0, 0, 256, 256);
    const r = hasard(7);
    for (let i = 0; i < 220; i++) { c.fillStyle = r() > 0.5 ? "rgba(255,255,255,.35)" : "rgba(120,135,125,.12)"; c.fillRect(r() * 256, r() * 256, 2, 2); }
  }, 10, 6);
  const parquet = (rx: number, ry: number) => texture(256, 256, (c) => {
    const r = hasard(11);
    c.fillStyle = "#B98F5E"; c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 3; x++) {
      const v = 200 + r() * 22;
      c.fillStyle = `rgb(${v + 12},${v - 18},${v - 62})`;
      c.fillRect(x * 128 + (y % 2) * 64, y * 32, 126, 30);
    }
  }, rx, ry);
  const dalles = texture(128, 128, (c) => {
    c.fillStyle = "#EFE8D9"; c.fillRect(0, 0, 128, 128);
    c.fillStyle = "#E4DBC8"; c.fillRect(0, 0, 64, 64); c.fillRect(64, 64, 64, 64);
  }, 5, 3);
  const mt = (map: THREE.Texture, rough = 0.6) => new THREE.MeshStandardMaterial({ map, roughness: rough });
  const parq = mt(parquet(3, 3));
  const sols: [SalleId, THREE.Material][] = [["planning", parq], ["direction", parq], ["facturation", parq], ["equipe", mt(dalles)], ["atelier", mt(resine, 0.35)], ["pieces", mt(resine, 0.5)], ["conformite", mt(resine, 0.5)], ["clients", mt(parquet(4, 3))]];
  for (const [id, m] of sols) { const z = ZONES[id]; g.add(plan(z.w, z.d, m, z.x, 0.03, z.z)); }

  const l = new Lot();
  l.boite("#CFC7B5", -5.5, -0.3, 0, 26, 0.31, 24.6, { r: 0.05 });
  l.boite("#CFC7B5", 13, -0.3, 4, 10.6, 0.31, 16.6, { r: 0.05 });
  l.boite("#CFC7B5", 8.2, -0.3, -8, 4.2, 0.31, 8.6, { r: 0.05 });
  const H = 3, B = 1.25;
  // Murs du fond, hauts ; murs vers la caméra, bas.
  mur(l, -18, -12, 10, -12, H);
  mur(l, -18, -12, -18, 12, H);
  mur(l, 10, -12, 10, -4, B);
  mur(l, 10, -4, 18, -4, H - 0.6);
  mur(l, 18, -4, 18, 12, B);
  mur(l, -18, 12, 18, 12, 0.7, [[-13.6, 4.6], [-6.6, 4.6], [0.6, 4.6], [13.4, 2.6]]);
  mur(l, -18, -4, 10, -4, B, [[-13.2, 1.7], [-6.6, 1.7], [-0.1, 1.7], [6.8, 1.7]]);
  for (const x of [-11, -4.5, 2]) mur(l, x, -12, x, -4, 1.7);
  mur(l, 8, -4, 8, 12, B, [[0.2, 1.7], [4.4, 1.7], [9.2, 1.9]]);
  for (const z of [1.3, 6]) mur(l, 8, z, 18, z, B);
  // Poteaux des portes sectionnelles.
  for (const x of [-15.95, -11.25, -8.95, -4.25, -1.75, 2.95]) { l.boite(C.vert, x, 0, 12, 0.34, 2.9, 0.34, { r: 0.05 }); }
  for (const x of [-13.6, -6.6, 0.6]) { l.boite(C.vert, x, 2.9, 12, 5.04, 0.3, 0.42, { r: 0.08 }); l.boite(C.creme, x, 2.62, 12, 4.5, 0.26, 0.12, { r: 0.04 }); }
  // Fenêtres hautes du fond.
  for (const x of [-15, -8.2, -1.6, 5.4]) l.boite("#CFE3E6", x, 1.15, -11.86, 2.6, 1.25, 0.08, { r: 0.04 });
  for (const z of [-8, 8.6]) l.boite("#CFE3E6", -17.86, 1.1, z, 0.08, 1.3, 2.8, { r: 0.04 });
  g.add(l.maille(matiere.mat));
}

function plante(l: Lot, x: number, z: number, s = 1) {
  l.tube(C.creme, x, 0.03, z, 0.2 * s, 0.4 * s, { r2: 0.26 * s });
  for (const [dx, dy, dz, r] of [[0, 0.75, 0, 0.32], [0.16, 0.98, 0.1, 0.24], [-0.15, 1.02, -0.1, 0.22]]) l.boule("#5E8F62", x + dx * s, dy * s, z + dz * s, r * s, 1.2);
}
function bureau(l: Lot, x: number, z: number, w = 2.2, couleur = C.bois) {
  l.boite(couleur, x, 0.76, z, w, 0.08, 1, { r: 0.03 });
  for (const s of [-1, 1]) l.boite(C.creme, x + s * (w / 2 - 0.1), 0.03, z, 0.08, 0.74, 0.86, { r: 0.02 });
  l.boite(C.fonce, x, 1.02, z - 0.1, 0.8, 0.5, 0.05, { r: 0.02 });
  l.boite("#CDE4DA", x, 1.05, z - 0.068, 0.72, 0.43, 0.02, { r: 0 });
  l.boite(C.gris, x, 0.84, z - 0.1, 0.09, 0.2, 0.06, { r: 0 });
  l.boite(C.creme, x, 0.84, z + 0.24, 0.6, 0.03, 0.2, { r: 0.01 });
}
function chaise(l: Lot, x: number, z: number, ry: number, couleur = C.vert) {
  const c = Math.cos(ry), s = Math.sin(ry);
  l.boite(couleur, x, 0.44, z, 0.5, 0.1, 0.5, { r: 0.04, ry });
  l.boite(couleur, x - 0.23 * c, 0.52, z + 0.23 * s, 0.08, 0.5, 0.48, { r: 0.04, ry });
  l.tube(C.gris, x, 0.03, z, 0.05, 0.42, { n: 8 });
  l.tube(C.gris, x, 0.03, z, 0.24, 0.05, { n: 12 });
}

/** Couleur d'un bac selon l'état de l'article : normal, sous le seuil, commandé, tout juste livré. */
export const BAC = { ok: "#E0BE86", bas: "#C4403A", commande: "#E9B44C", recu: "#5E9C7F" };

function salles(g: THREE.Group, bacs: THREE.Mesh[]) {
  const l = new Lot();
  // Planning : table de réunion devant le tableau.
  l.boite(C.boisClair, -14.4, 0.72, -9.1, 3, 0.1, 1.2, { r: 0.05 });
  for (const x of [-15.6, -13.2]) l.boite(C.creme, x, 0.03, -9.1, 0.12, 0.7, 0.9, { r: 0.03 });
  for (const x of [-15.3, -14.4, -13.5]) chaise(l, x, -8, Math.PI / 2 , C.laiton);
  l.boite("#FFFFFF", -14.6, 0.83, -9.15, 0.6, 0.02, 0.42, { r: 0, ry: 0.2 });
  l.boite(C.vertPale, -13.7, 0.83, -9.05, 0.4, 0.02, 0.5, { r: 0, ry: -0.3 });
  plante(l, -17.3, -4.8, 1.1);
  // Direction : grand bureau, écran d'indicateurs, bibliothèque.
  bureau(l, -8.2, -9.2, 2.8, "#8E6540");
  chaise(l, -8.2, -10.3, -Math.PI / 2, C.fonce);
  for (const x of [-9, -7.4]) chaise(l, x, -8, Math.PI / 2, C.vert);
  l.boite(C.bois, -10.6, 0.03, -8.3, 0.45, 1.5, 2.6, { r: 0.03 });
  for (let i = 0; i < 9; i++) l.boite([C.vert, C.laiton, C.rouge, C.bleu][i % 4], -10.55, 1.53, -9.3 + i * 0.24, 0.3, 0.32 + (i % 3) * 0.06, 0.17, { r: 0.01 });
  l.boite("#E6D6B4", -7.8, 0.04, -7.2, 4, 0.03, 3.2, { r: 0 });
  plante(l, -5.1, -11.2, 1.2);
  // Facturation : deux bureaux, classeurs, coffre.
  bureau(l, -2.5, -9.4, 2, C.boisClair); chaise(l, -2.5, -10.4, -Math.PI / 2, C.bleu);
  bureau(l, 0.2, -9.4, 2, C.boisClair); chaise(l, 0.2, -10.4, -Math.PI / 2, C.bleu);
  for (let i = 0; i < 4; i++) { l.boite(C.grisClair, -4 , 0.03, -8 + i * 0.72, 0.6, 1.2, 0.66, { r: 0.03 }); for (const y of [0.3, 0.68, 1.02]) l.boite(C.bleu, -3.69, y, -8 + i * 0.72, 0.03, 0.05, 0.3, { r: 0 }); }
  l.boite(C.fonce, 1.4, 0.03, -11.3, 0.8, 0.95, 0.8, { r: 0.06 }); l.tube(C.laiton, 1.4, 0.5, -10.88, 0.14, 0.05, { rx: Math.PI / 2 });
  for (const [x, z] of [[-2.9, -9.2], [0.6, -9.2]]) l.boite("#FFFFFF", x - 0.2, 0.85, z, 0.3, 0.12, 0.4, { r: 0.01 });
  // Équipe : vestiaires, table, coin café.
  for (let i = 0; i < 6; i++) { l.boite(i % 2 ? C.olive : "#8FA15A", 3 + i * 0.72, 0.03, -11.5, 0.68, 1.95, 0.6, { r: 0.04 }); l.boite(C.creme, 3.2 + i * 0.72, 1.05, -11.18, 0.05, 0.16, 0.03, { r: 0 }); }
  l.tube(C.boisClair, 8, 0.72, -8.2, 0.95, 0.08, { n: 28 }); l.tube(C.creme, 8, 0.03, -8.2, 0.12, 0.7);
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.5; chaise(l, 8 + Math.cos(a) * 1.35, -8.2 - Math.sin(a) * 1.35, a + Math.PI, C.olive); }
  for (const [x, z] of [[7.7, -8.4], [8.3, -8]]) l.tube("#FFFFFF", x, 0.8, z, 0.07, 0.1, { n: 10 });
  l.boite(C.creme, 9.4, 0.03, -10.6, 0.8, 0.92, 2, { r: 0.03 }); l.boite(C.fonce, 9.45, 0.95, -10.9, 0.4, 0.45, 0.4, { r: 0.05 });
  plante(l, 2.7, -4.8);
  // Pièces : rayonnages ; un bac rouge signale un article sous le seuil.
  const r = hasard(21);
  let n = 0;
  for (const z of [-3.4, -1.9]) {
    for (const x of [12.05, 14.05, 16.05]) {
      for (const dx of [-0.95, 0.95]) for (const dz of [-0.28, 0.28]) l.boite(C.vert, x + dx, 0.03, z + dz, 0.07, 2, 0.07, { r: 0 });
      for (const y of [0.18, 0.8, 1.42]) {
        l.boite(C.grisClair, x, y, z, 1.96, 0.05, 0.64, { r: 0 });
        for (let i = 0; i < 4; i++) {
          const art = ARTICLES[n++ % ARTICLES.length];
          const h = 0.24 + r() * 0.2;
          if (y > 1) {
            const b = new THREE.Mesh(new THREE.BoxGeometry(0.38, h, 0.46), new THREE.MeshStandardMaterial({ color: BAC.ok, roughness: 0.8 }));
            b.position.set(x - 0.69 + i * 0.46, y + 0.05 + h / 2, z);
            b.castShadow = true;
            b.userData.article = art[0];
            bacs.push(b);
            g.add(b);
            continue;
          }
          l.boite(["#D8B27A", "#E7CFA2", C.vertPale, "#C79B66"][Math.floor(r() * 4)], x - 0.69 + i * 0.46, y + 0.05, z, 0.38, h, 0.46, { r: 0.03 });
        }
      }
    }
  }
  l.boite(C.bois, 11, 0.03, -0.1 + 0.55, 2.4, 0.95, 0.6, { r: 0.04 });
  l.boite(C.brique, 11, 0.98, 0.45, 2.5, 0.07, 0.72, { r: 0.03 });
  l.boite("#D8B27A", 11.7, 1.05, 0.45, 0.5, 0.36, 0.4, { r: 0.02 });
  for (let i = 0; i < 4; i++) l.forme(new THREE.TorusGeometry(0.27, 0.12, 10, 22), "#30363A", 16.9, 0.17 + i * 0.23, 0.35, { rx: Math.PI / 2 });
  // Conformité : cuves de déchets, extincteurs, bureau, armoire de sécurité.
  ([[C.vert, 16.9, 2.4], [C.laiton, 16.9, 3.4], [C.bleu, 16.9, 4.4], [C.brique, 15.9, 2.4], [C.gris, 15.9, 3.4]] as [string, number, number][]).forEach(([c, x, z]) => { l.tube(c, x, 0.03, z, 0.38, 1.05); l.tube(C.fonce, x, 0.42, z, 0.39, 0.04); l.tube(C.fonce, x, 0.76, z, 0.39, 0.04); l.tube(C.creme, x, 1.08, z, 0.34, 0.04); });
  bureau(l, 12.6, 2.3, 2, C.boisClair); 
  l.boite("#E3B93C", 14.4, 0.03, 5.5, 1.3, 1.15, 0.6, { r: 0.04 }); l.boite(C.fonce, 14.4, 0.1, 5.19, 0.03, 0.98, 0.02, { r: 0 });
  for (const z of [5.4, 5.75]) { l.tube("#C4302B", 9 + (z - 5.4) * 1.6, 0.03, 5.55, 0.12, 0.55, { n: 12 }); l.tube(C.fonce, 9 + (z - 5.4) * 1.6, 0.58, 5.55, 0.05, 0.12, { n: 8 }); }
  // Clients : comptoir d'accueil, canapés, café, table basse.
  l.boite(C.vert, 12.4, 0.03, 7.2, 3.2, 1, 0.7, { r: 0.1 }); l.boite(C.boisClair, 12.4, 1.03, 7.2, 3.4, 0.08, 0.86, { r: 0.04 }); l.boite(C.laiton, 12.4, 0.5, 7.56, 2.9, 0.05, 0.02, { r: 0 });
  l.boite(C.fonce, 13.2, 1.11, 7.15, 0.6, 0.4, 0.05, { r: 0.02 });
  l.boite("#E8DCC0", 15.5, 0.04, 9.7, 4, 0.03, 3.4, { r: 0 });
  l.boite(C.rouge, 17.1, 0.12, 9.6, 0.9, 0.36, 2.6, { r: 0.14 }); l.boite(C.rouge, 17.45, 0.3, 9.6, 0.28, 0.62, 2.6, { r: 0.12 });
  l.boite(C.rouge, 15.3, 0.12, 11.2, 2, 0.36, 0.85, { r: 0.14 }); l.boite(C.rouge, 15.3, 0.3, 11.52, 2, 0.6, 0.26, { r: 0.12 });
  l.tube(C.boisClair, 15.5, 0.34, 9.6, 0.62, 0.07, { n: 26 }); l.tube(C.laiton, 15.5, 0.05, 9.6, 0.07, 0.3, { n: 10 });
  l.boite("#FFFFFF", 15.4, 0.42, 9.5, 0.3, 0.02, 0.4, { r: 0, ry: 0.4 });
  plante(l, 17.4, 6.7, 1.1); plante(l, 8.7, 11.3, 1.1);
  g.add(l.maille(matiere.mat));
}

function atelier(g: THREE.Group) {
  const l = new Lot();
  // Bandes au sol : emplacement de chaque pont et allée centrale.
  for (const x of [-13.6, -6.6, 0.6]) for (const s of [-1, 1]) l.boite(C.laiton, x + s * 2.35, 0.032, 7.6, 0.1, 0.012, 7.6, { r: 0 });
  for (const z of [3.1]) l.boite("#BBD3C5", -5, 0.032, z, 25, 0.01, 0.08, { r: 0 });
  // Établi, servantes d'atelier, compresseur, presse, moteur sur pied.
  l.boite(C.bois, -4.6, 0.92, 0.1, 5.2, 0.12, 1, { r: 0.03 });
  for (const x of [-7, -4.6, -2.2]) l.boite(C.vert, x, 0.03, 0.1, 0.5, 0.9, 0.86, { r: 0.03 });
  l.boite(C.vert, -4.6, 1.04, -0.38, 5.2, 0.9, 0.07, { r: 0.02 });
  for (let i = 0; i < 12; i++) l.boite(i % 3 ? C.grisClair : C.laiton, -6.9 + i * 0.42, 1.25 + (i % 2) * 0.12, -0.32, 0.07, 0.42 - (i % 3) * 0.08, 0.04, { r: 0.01 });
  l.boite(C.bleu, -6.4, 1.04, 0.2, 0.4, 0.3, 0.34, { r: 0.04 });
  l.boite(C.gris, -3.4, 1.04, 0.15, 0.8, 0.34, 0.5, { r: 0.06 }); l.boite(C.brique, -2.6, 1.04, 0.2, 0.3, 0.2, 0.3, { r: 0.03 });
  for (const [x, z] of [[-10.3, 5.2], [-3.4, 5.2], [-16.8, 5.1]]) { l.boite("#B5352E", x, 0.12, z, 0.62, 0.9, 0.95, { r: 0.05 }); for (const y of [0.3, 0.5, 0.7]) l.boite(C.grisClair, x + 0.315, y, z, 0.02, 0.03, 0.7, { r: 0 }); l.boite(C.fonce, x, 1.02, z, 0.66, 0.05, 1, { r: 0.02 }); }
  l.forme(new THREE.CylinderGeometry(0.42, 0.42, 1.7, 20), C.vert, 1.6, 0.72, -0.4, { rz: Math.PI / 2 }); l.boite(C.fonce, 1.6, 1.12, -0.4, 0.7, 0.45, 0.5, { r: 0.06 }); for (const x of [1, 2.2]) l.boite(C.fonce, x, 0.03, -0.4, 0.1, 0.36, 0.6, { r: 0 });
  l.boite(C.laiton, 3.9, 0.03, -0.6, 0.14, 2, 0.14, { r: 0 }); l.boite(C.laiton, 4.9, 0.03, -0.6, 0.14, 2, 0.14, { r: 0 }); l.boite(C.laiton, 4.4, 1.9, -0.6, 1.2, 0.18, 0.2, { r: 0.02 }); l.boite(C.gris, 4.4, 0.7, -0.6, 1.1, 0.14, 0.4, { r: 0.02 }); l.tube(C.gris, 4.4, 1.3, -0.6, 0.1, 0.6);
  l.boite(C.gris, 5.4, 0.62, 10.2, 0.75, 0.5, 0.6, { r: 0.08 }); l.boite("#7E8783", 5.4, 1.1, 10.2, 0.5, 0.2, 0.5, { r: 0.05 }); l.tube(C.fonce, 5.4, 0.1, 10.2, 0.06, 0.55, { n: 8 }); l.boite(C.brique, 5.4, 0.05, 10.2, 0.9, 0.08, 0.7, { r: 0.02 });
  for (const [x, z] of [[4.6, 11.2], [5.3, 11.3], [-9.9, 11.2]]) for (let i = 0; i < 3; i++) l.forme(new THREE.TorusGeometry(0.26, 0.115, 10, 22), "#30363A", x, 0.16 + i * 0.22, z, { rx: Math.PI / 2 });
  // Pont 3, quatre colonnes : fixe. Les ponts 1 et 2 ont leurs colonnes ici, leurs bras bougent.
  for (const x of [-13.6, -6.6]) for (const s of [-1, 1]) { l.boite(C.vert, x + s * 1.45, 0.03, 7.4, 0.36, 3, 0.46, { r: 0.06 }); l.boite(C.laiton, x + s * 1.45, 2.95, 7.4, 0.4, 0.12, 0.5, { r: 0.03 }); l.boite("#9AA7A0", x + s * 1.45, 0.03, 7.4, 0.7, 0.06, 0.9, { r: 0 }); }
  for (const sx of [-1, 1]) for (const z of [5.2, 9.7]) { l.boite(C.vert, 0.6 + sx * 1.45, 0.03, z, 0.26, 2.3, 0.26, { r: 0.04 }); l.boite(C.laiton, 0.6 + sx * 1.45, 2.3, z, 0.3, 0.1, 0.3, { r: 0.03 }); }
  // Cabine de peinture : châssis.
  const cz = PLACES.cabine;
  l.boite("#E9EEEA", cz.x, 0.03, cz.z, 6.6, 0.1, 4.2, { r: 0.02 });
  l.boite(C.creme, cz.x, 0.03, cz.z - 2.05, 6.6, 2.4, 0.12, { r: 0.03 });
  for (const x of [-3.25, 3.25]) for (const z of [-2.05, 2.05]) l.boite(C.vert, cz.x + x, 0.03, cz.z + z, 0.16, 2.5, 0.16, { r: 0.03 });
  for (const z of [-2.05, 2.05]) l.boite(C.vert, cz.x, 2.45, cz.z + z, 6.66, 0.14, 0.18, { r: 0.03 });
  for (const x of [-3.25, 3.25]) l.boite(C.vert, cz.x + x, 2.45, cz.z, 0.18, 0.14, 4.2, { r: 0.03 });
  l.tube(C.grisClair, cz.x - 2.4, 0.13, cz.z - 1.95 + 0.25, 0.14, 2.9, { n: 12 });
  for (let i = 0; i < 4; i++) l.tube([C.brique, "#7FA65A", C.bleu, C.laiton][i], cz.x + 3.75, 0.03, cz.z - 1.5 + i * 0.36, 0.14, 0.32, { n: 14 });
  g.add(l.maille(matiere.satin));
  const verre = (w: number, h: number, x: number, y: number, z: number, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matiere.verre); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };
  verre(6.4, 2.3, cz.x, 1.3, cz.z + 2.05);
  verre(4, 2.3, cz.x - 3.25, 1.3, cz.z, Math.PI / 2);
  // Rampes lumineuses de la cabine.
  const neon = new THREE.MeshBasicMaterial({ color: "#FFF9E6" });
  for (const z of [-1.4, 1.4]) { const m = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 0.16), neon); m.position.set(cz.x, 2.5, cz.z + z); g.add(m); }
  // Numéros peints au sol.
  ([["1", -13.6], ["2", -6.6], ["3", 0.6]] as [string, number][]).forEach(([n, x]) => {
    const t = texture(128, 128, (c) => { c.fillStyle = "#1E5B44"; c.font = "800 116px Archivo, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(n, 64, 70); });
    g.add(plan(1.3, 1.3, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), x - 1.55, 0.05, 10.9));
  });
}

/** Bras mobiles d'un pont : on règle la hauteur, la voiture suit. */
export function brasDePont(id: "pont1" | "pont2" | "pont3") {
  const p = PLACES[id];
  const l = new Lot();
  if (id === "pont3") {
    for (const s of [-1, 1]) l.boite("#8FA39A", s * 0.62, 0, 0.05, 0.52, 0.13, 4.6, { r: 0.03 });
    for (const z of [-2.2, 2.3]) l.boite(C.laiton, 0, -0.03, z, 2.9, 0.12, 0.2, { r: 0.03 });
  } else {
    for (const s of [-1, 1]) {
      l.boite(C.laiton, s * 1.24, -0.02, 0, 0.3, 0.3, 0.5, { r: 0.04 });
      for (const z of [-1, 1]) { l.boite(C.laiton, s * 0.88, 0, z * 0.52, 0.9, 0.1, 0.14, { r: 0.03, ry: s * z * 0.95 }); l.tube(C.fonce, s * 0.58, 0.08, z * 0.98, 0.1, 0.07, { n: 12 }); }
    }
  }
  const m = l.maille(matiere.satin);
  m.position.set(p.x, 0.08, p.z);
  return m;
}

function dehors(g: THREE.Group, leger: boolean, nuit: THREE.Material[]) {
  const l = new Lot();
  const r = hasard(5);
  const arbre = (x: number, z: number, s: number, type: number) => {
    if (type < 0.3) {
      l.tube("#8A6544", x, -0.5, z, 0.16 * s, 1.1 * s, { n: 8 });
      for (let i = 0; i < 3; i++) l.forme(new THREE.ConeGeometry((1.35 - i * 0.32) * s, 1.7 * s, 9), ["#3F6F52", "#4B7F5D", "#5A8F69"][i], x, (1.3 + i * 0.95) * s - 0.3, z);
    } else {
      l.tube("#8A6544", x, -0.5, z, 0.17 * s, 1.9 * s, { n: 8 });
      const c = type < 0.42 ? ["#D9A94E", "#E4BC6B"] : ["#6FA06B", "#83B27A"];
      const b = (dx: number, dy: number, dz: number, t: number, k: number) => l.forme(new THREE.IcosahedronGeometry(t * s, leger ? 1 : 2), c[k], x + dx * s, dy * s, z + dz * s);
      b(0, 2.3, 0, 1.15, 0); b(0.6, 2.75, 0.25, 0.78, 1); b(-0.55, 2.9, -0.2, 0.72, 1);
    }
  };
  const poses: [number, number][] = [];
  const libre = (x: number, z: number) => {
    const surRoute = Math.abs(x) > RUE.x - 4 || z < RUE.z0 + 4 || z > RUE.z1 - 4;
    const dedans = x > -29.5 && x < 35 && z > -13.5 && z < 22;
    const patio = x > 11 && x < 17 && z < -5.5 && z > -12;
    return !surRoute && !dedans && !patio && poses.every(([a, b]) => Math.hypot(a - x, b - z) > 2.5);
  };
  for (let i = 0; i < 900 && poses.length < (leger ? 34 : 52); i++) {
    const x = (r() * 2 - 1) * 33, z = RUE.z0 + 4 + r() * (RUE.z1 - RUE.z0 - 8);
    if (libre(x, z)) { poses.push([x, z]); arbre(x, z, 0.8 + r() * 0.55, r()); }
  }
  // Alignement d'arbres sur le bord du plateau, derrière la route.
  for (let i = 0; i < 40; i++) {
    const p = circuit((i / 40) * longueurCircuit(4.4), 4.4);
    if (p.z > 18 || (p.x > 34 && p.z > 4) || (p.z < RUE.z0 && Math.abs(p.x) < 34)) continue; // on laisse la vue dégagée côté caméra
    arbre(p.x, p.z, 0.75 + r() * 0.3, r());
  }
  // Haies, massifs, lampadaires.
  const globes: [number, number][] = [];
  for (const [x, z, w, d] of [[-28.6, 1, 0.8, 21], [34.6, 1.6, 0.7, 20], [-12, 20.1, 28, 0.8], [22.5, 20.1, 22, 0.8]]) l.boite("#7FAE77", x, -0.2, z, w, 1, d, { r: 0.25 });
  for (let i = 0; i < 26; i++) l.boule(["#E4BC6B", "#C4675B", "#F3EEDF"][i % 3], -24 + i * 0.95, 0.86, 20.1 + (r() - 0.5) * 0.5, 0.11);
  for (let i = 0; i < 14; i++) {
    const p = circuit((i / 14) * longueurCircuit(-3) + 6, -3);
    if (p.z > 18 && Math.abs(p.x - 6.2) < 5) continue; // sortie de la cour
    l.tube(C.vert, p.x, 0, p.z, 0.07, 3.6, { n: 8 });
    globes.push([p.x, p.z]);
    l.tube(C.laiton, p.x, 3.86, p.z, 0.16, 0.1, { r2: 0.05, n: 10 });
  }
  // Globes et halos au sol : ils s'allument le soir.
  const globe = new THREE.MeshStandardMaterial({ color: "#FFF3CF", emissive: "#FFD98A", emissiveIntensity: 0 });
  const halo = new THREE.MeshBasicMaterial({ map: texture(64, 64, (c) => { const d = c.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, "rgba(255,214,130,.85)"); d.addColorStop(1, "rgba(255,214,130,0)"); c.fillStyle = d; c.fillRect(0, 0, 64, 64); }), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  nuit.push(globe, halo);
  for (const [x, z] of globes) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), globe);
    b.position.set(x, 3.72, z);
    const h = plan(9, 9, halo, x, 0.09, z);
    h.receiveShadow = false;
    g.add(b, h);
  }
  // Patio de l'équipe : table, parasol.
  l.boite("#D9C39A", 14, -0.03, -8.3, 7.6, 0.1, 7.6, { r: 0.04 });
  l.tube(C.creme, 14, 0.07, -8.4, 0.07, 2.5, { n: 10 }); l.forme(new THREE.ConeGeometry(1.8, 0.7, 8), C.vert, 14, 2.75, -8.4); l.forme(new THREE.ConeGeometry(0.7, 0.29, 8), C.laiton, 14, 3.0, -8.4);
  l.tube(C.boisClair, 14, 0.7, -8.4, 0.9, 0.07, { n: 24 });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6; chaise(l, 14 + Math.cos(a) * 1.4, -8.4 - Math.sin(a) * 1.4, a + Math.PI, C.laiton); }
  arbre(11.6, -11, 0.95, 0.6); arbre(16.8, -11.2, 1.05, 0.35);
  // Abri du gardiennage : poteaux et poutres, toiture vitrée.
  for (const x of [20.2, 32.6]) for (const z of [-8.6, 0.2, 9.2]) l.boite(C.vert, x, 0, z, 0.24, 3, 0.24, { r: 0.04 });
  for (const z of [-8.6, 0.2, 9.2]) l.boite(C.vert, 26.4, 3, z, 12.7, 0.2, 0.24, { r: 0.04 });
  for (const x of [20.2, 32.6]) l.boite(C.vert, x, 3, 0.3, 0.24, 0.2, 18, { r: 0.04 });
  // Enseigne près de l'entrée.
  l.boite(C.creme, 19.3, 0, 18.6, 0.24, 2.1, 0.24, { r: 0.04 }); l.boite(C.creme, 22.7, 0, 18.6, 0.24, 2.1, 0.24, { r: 0.04 });
  l.boite("#0F3B2C", 21, 1.2, 18.6, 4, 1.15, 0.22, { r: 0.1 });
  g.add(l.maille(matiere.mat));
  const vit = plan(12.6, 17.9, matiere.verre, 26.4, 3.2, 0.3);
  vit.receiveShadow = false;
  g.add(vit);
  const t = texture(512, 128, (c) => {
    c.fillStyle = "#0F3B2C"; c.fillRect(0, 0, 512, 128);
    c.strokeStyle = "#C9A45C"; c.lineWidth = 6; c.beginPath(); c.arc(78, 64, 36, 0, 7); c.stroke();
    c.lineCap = "round"; c.beginPath(); c.moveTo(62, 82); c.lineTo(78, 44); c.lineTo(94, 82); c.stroke();
    c.fillStyle = "#F5F0E4"; c.font = "700 62px Archivo, Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("ATELIO", 142, 68);
  });
  const ens = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 0.93), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }));
  ens.position.set(21, 1.78, 18.72);
  g.add(ens);
}

/** Les maisons d'en face, avec jardins et fenêtres qui s'éclairent le soir. */
function quartier(g: THREE.Group, leger: boolean, nuit: THREE.Material[]) {
  const l = new Lot();
  const fen = new THREE.MeshStandardMaterial({ color: "#BFD6D8", emissive: "#FFC766", emissiveIntensity: 0, roughness: 0.3 });
  nuit.push(fen);
  const Z = RUE.z0 - 9;
  const toits = ["#B7673E", "#8C4B3A", "#5B6F72", "#A5572F", "#6F5A4A"];
  const murs = ["#F7F2E7", "#F1DDBB", "#E3E9DF", "#F4E6D6", "#EFE8D9"];
  [-28, -14.5, 0, 14.5, 28].forEach((x, i) => {
    const w = 7 + (i % 2) * 1.6, h = 3.4 + (i % 3) * 0.7, d = 5.6;
    l.boite(murs[i], x, -0.6, Z, w, h + 0.6, d, { r: 0.05 });
    const s = new THREE.Shape();
    s.moveTo(-d / 2 - 0.5, 0); s.lineTo(0, 2.5); s.lineTo(d / 2 + 0.5, 0); s.closePath();
    const t = new THREE.ExtrudeGeometry(s, { depth: w + 0.8, bevelEnabled: false });
    t.rotateY(Math.PI / 2);
    l.forme(t, toits[i], x - w / 2 - 0.4, h, Z);
    l.boite("#C9A08A", x + w * 0.28, h + 1.2, Z - 0.9, 0.7, 1.9, 0.7, { r: 0.03 });
    l.boite(i % 2 ? C.vert : C.brique, x + w * 0.2, -0.5, Z + d / 2, 1.1, 2.4, 0.12, { r: 0.03 });
    for (const fx of [-0.3, 0]) {
      l.boite("#FFFFFF", x + fx * w - 0.2, 0.95, Z + d / 2, 1.36, 1.36, 0.1, { r: 0.02 });
      const v = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.12), fen);
      v.position.set(x + fx * w - 0.2, 1.63, Z + d / 2 + 0.07);
      g.add(v);
    }
    l.boite("#D8D0BE", x + w * 0.2, -0.58, Z + d / 2 + 1.6, 1.3, 0.12, 3.2, { r: 0 });
    l.boite("#7FAE77", x - w * 0.22, -0.6, Z + d / 2 + 2.4, w * 0.5, 0.95, 0.5, { r: 0.18 });
    for (const [dx, dz, k] of [[w / 2 + 2.6, 0.6, 1], [w / 2 + 3.6, -2, 0.8]]) {
      if (i === 4 && dx > w / 2 + 3) continue;
      l.tube("#8A6544", x + dx, -0.6, Z + dz, 0.16 * k, 2 * k, { n: 8 });
      l.forme(new THREE.IcosahedronGeometry(1.25 * k, leger ? 1 : 2), i % 2 ? "#D9A94E" : "#6FA06B", x + dx, 2.1 * k, Z + dz);
      l.forme(new THREE.IcosahedronGeometry(0.8 * k, leger ? 1 : 2), i % 2 ? "#E4BC6B" : "#83B27A", x + dx + 0.5 * k, 2.7 * k, Z + dz + 0.3);
    }
  });
  g.add(l.maille(matiere.mat));
}

/** Le tableau mural de la salle Planning, redessiné à partir du vrai planning. */
export function tableauPlanning() {
  const cv = document.createElement("canvas");
  cv.width = 1024;
  cv.height = 420;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.3), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.12 }));
  m.position.set(-14.5, 1.62, -11.83);
  const maj = (s: Semaine, jour: number) => {
    const c = cv.getContext("2d")!;
    c.fillStyle = "#0F3B2C"; c.fillRect(0, 0, 1024, 420);
    c.fillStyle = "#FBF8F1"; c.fillRect(12, 12, 1000, 396);
    const X = 160, L = 168, Y = 62, H = 66;
    c.fillStyle = "#F1E6CC"; c.fillRect(X + jour * L, 16, L, 388);
    c.textBaseline = "middle";
    c.font = "700 26px Archivo, Arial, sans-serif"; c.fillStyle = "#18241E";
    JOURS.forEach((j, i) => c.fillText(j, X + 12 + i * L, 40));
    EQUIPE.forEach((t, i) => {
      c.fillStyle = "#18241E"; c.font = "600 24px Inter, Arial, sans-serif"; c.fillText(t.nom, 26, Y + H / 2 + i * H);
      s[t.id].forEach((a, j) => {
        const v = voiture(a.voiture);
        c.fillStyle = a.lieu === "absent" ? "#E3DDD0" : v ? v.couleur : "#BBD3C5";
        c.globalAlpha = a.attente ? 0.55 : 1;
        c.beginPath(); c.roundRect(X + 6 + j * L, Y + 7 + i * H, L - 12, H - 14, 10); c.fill();
        c.globalAlpha = 1;
      });
    });
    tex.needsUpdate = true;
  };
  return { m, maj };
}

/** Écran mural de la Direction. */
function ecranDirection(g: THREE.Group) {
  const t = texture(512, 256, (c) => {
    c.fillStyle = "#17332A"; c.fillRect(0, 0, 512, 256);
    [90, 120, 105, 150, 138, 176].forEach((h, i) => { c.fillStyle = i === 5 ? "#E4BC6B" : "#5E9C7F"; c.beginPath(); c.roundRect(40 + i * 48, 220 - h, 32, h, 6); c.fill(); });
    c.strokeStyle = "#F5F0E4"; c.lineWidth = 16; c.beginPath(); c.arc(420, 120, 54, -1.57, 3.3); c.stroke();
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.7), new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.35, roughness: 0.4 }));
  m.position.set(-8, 1.72, -11.8);
  g.add(m);
}

export function construireDecor(leger: boolean) {
  const g = new THREE.Group();
  const bacs: THREE.Mesh[] = [];
  const nuit: THREE.Material[] = [];
  socle(g);
  batiment(g);
  salles(g, bacs);
  atelier(g);
  dehors(g, leger, nuit);
  quartier(g, leger, nuit);
  ecranDirection(g);
  g.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); });
  return { g, bacs, nuit };
}
