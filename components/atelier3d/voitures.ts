import * as THREE from "three";
import type { Silhouette } from "@/lib/atelier/donnees";
import { Lot, matiere } from "./outils";

type P = [number, number];
type Forme = {
  L: number;
  W: number;
  roue: number;
  essieux: P;
  /** Dessus de la caisse, de l'arrière vers l'avant. */
  caisse: P[];
  /** Pavillon : arrière bas, arrière haut, avant haut, avant bas. */
  toit: P[] | null;
  rond?: boolean;
  /** Ailes séparées (2CV, Coccinelle). */
  ailes?: boolean;
  montants: number[];
  bande?: string;
  ronds?: boolean;
};

/* Silhouettes simplifiées, sans logo ni marque. */
const FORMES: Record<Silhouette, Forme> = {
  citadine: { L: 3.6, W: 1.58, roue: 0.29, essieux: [-1.16, 1.18], caisse: [[-1.78, 0.45], [-1.76, 0.86], [-1.64, 0.92], [0.7, 0.9], [1.5, 0.78], [1.76, 0.66], [1.8, 0.42]], toit: [[-1.68, 0.9], [-1.36, 1.37], [0.02, 1.39], [0.76, 0.89]], montants: [-0.72] },
  gti: { L: 3.7, W: 1.62, roue: 0.31, essieux: [-1.18, 1.22], caisse: [[-1.82, 0.45], [-1.82, 0.88], [-1.7, 0.94], [0.7, 0.91], [1.62, 0.82], [1.82, 0.7], [1.84, 0.42]], toit: [[-1.74, 0.92], [-1.42, 1.38], [0.0, 1.4], [0.74, 0.9]], montants: [-0.62], bande: "#22262A", ronds: true },
  deuxpattes: { L: 3.8, W: 1.4, roue: 0.32, essieux: [-1.2, 1.24], caisse: [[-1.86, 0.5], [-1.84, 0.74], [-1.6, 0.94], [0.66, 0.96], [1.42, 0.86], [1.66, 0.66], [1.7, 0.44]], toit: [[-1.62, 0.92], [-1.24, 1.36], [-0.5, 1.6], [0.24, 1.56], [0.7, 0.95]], rond: true, ailes: true, montants: [-0.86, -0.06], ronds: true },
  quatrelle: { L: 3.66, W: 1.5, roue: 0.29, essieux: [-1.18, 1.2], caisse: [[-1.8, 0.45], [-1.8, 0.88], [-1.72, 0.94], [0.66, 0.94], [1.54, 0.88], [1.74, 0.76], [1.8, 0.42]], toit: [[-1.76, 0.92], [-1.6, 1.48], [0.16, 1.5], [0.7, 0.93]], montants: [-1.0, -0.26], ronds: true },
  coccinelle: { L: 4.0, W: 1.4, roue: 0.32, essieux: [-1.18, 1.24], caisse: [[-1.94, 0.42], [-1.84, 0.66], [-1.4, 0.92], [0.6, 0.94], [1.26, 0.86], [1.66, 0.62], [1.76, 0.42]], toit: [[-1.5, 0.86], [-0.94, 1.34], [-0.3, 1.5], [0.2, 1.46], [0.62, 0.93]], rond: true, ailes: true, montants: [-0.44], ronds: true },
  coupe: { L: 4.15, W: 1.62, roue: 0.32, essieux: [-1.24, 1.26], caisse: [[-2.04, 0.45], [-2.02, 0.7], [-1.5, 0.86], [0.7, 0.84], [1.6, 0.72], [2.0, 0.54], [2.04, 0.38]], toit: [[-1.66, 0.82], [-0.7, 1.24], [-0.1, 1.29], [0.84, 0.83]], rond: true, montants: [-0.52], ronds: true },
  berline: { L: 4.7, W: 1.68, roue: 0.33, essieux: [-1.46, 1.6], caisse: [[-2.34, 0.42], [-2.3, 0.72], [-1.6, 0.9], [0.8, 0.9], [1.8, 0.76], [2.26, 0.56], [2.34, 0.38]], toit: [[-1.72, 0.87], [-0.96, 1.36], [0.06, 1.42], [0.84, 0.89]], rond: true, montants: [-0.98, -0.14] },
  mini: { L: 3.05, W: 1.4, roue: 0.25, essieux: [-0.98, 1.02], caisse: [[-1.5, 0.4], [-1.5, 0.76], [-1.36, 0.84], [0.62, 0.84], [1.3, 0.78], [1.48, 0.62], [1.52, 0.38]], toit: [[-1.36, 0.82], [-1.06, 1.31], [0.08, 1.34], [0.66, 0.83]], montants: [-0.46], ronds: true },
  plage: { L: 3.5, W: 1.5, roue: 0.31, essieux: [-1.12, 1.16], caisse: [[-1.74, 0.5], [-1.74, 0.94], [-0.2, 0.94], [0.1, 0.82], [0.66, 0.94], [1.52, 0.86], [1.72, 0.7], [1.74, 0.44]], toit: null, montants: [], ronds: true },
};

const SOL = 0.26;

/** Prisme taillé dans le profil, centré en largeur (l'axe z). */
function profil(s: THREE.Shape, w: number, biseau: number) {
  const g = new THREE.ExtrudeGeometry(s, { depth: w - biseau * 2, bevelEnabled: biseau > 0, bevelSize: biseau, bevelThickness: biseau, bevelSegments: 3, curveSegments: 14 });
  g.translate(0, 0, -(w - biseau * 2) / 2);
  return g;
}

function contour(pts: P[], rond?: boolean): P[] {
  if (!rond) return pts;
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "catmullrom", 0.35);
  return c.getPoints(22).map((p) => [p.x, p.y] as P);
}

/** Coupe le pavillon entre deux abscisses pour ouvrir une vitre latérale. */
function fenetre(haut: P[], x0: number, x1: number, marge: number): THREE.Path | null {
  const bas = Math.min(haut[0][1], haut[haut.length - 1][1]) + 0.03;
  const y = (x: number) => {
    for (let i = 1; i < haut.length; i++) {
      const [ax, ay] = haut[i - 1];
      const [bx, by] = haut[i];
      if (x >= ax && x <= bx) return ay + ((by - ay) * (x - ax)) / (bx - ax || 1);
    }
    return bas;
  };
  const dessus: P[] = [];
  for (let i = 0; i <= 12; i++) {
    const x = x0 + ((x1 - x0) * i) / 12;
    const h = y(x) - marge;
    if (h > bas + 0.04) dessus.push([x, h]);
  }
  if (dessus.length < 3) return null;
  const p = new THREE.Path();
  p.moveTo(dessus[0][0], bas);
  dessus.forEach(([x, h]) => p.lineTo(x, h));
  p.lineTo(dessus[dessus.length - 1][0], bas);
  p.closePath();
  return p;
}

type Pieces = { peinture: THREE.BufferGeometry; details: THREE.BufferGeometry; vitres: THREE.BufferGeometry | null };
const cache = new Map<Silhouette, Pieces>();

function pieces(s: Silhouette): Pieces {
  const deja = cache.get(s);
  if (deja) return deja;
  const f = FORMES[s];
  const b = 0.06;
  const [ar, av] = f.essieux;
  const caisse = contour(f.caisse, f.rond);
  const arche = f.roue + 0.07;

  const bas = new THREE.Shape();
  bas.moveTo(caisse[0][0], SOL);
  caisse.forEach(([x, y]) => bas.lineTo(x, y));
  bas.lineTo(caisse[caisse.length - 1][0], SOL);
  for (const x of [av, ar]) {
    const dx = Math.sqrt(Math.max(0, arche * arche - (SOL - f.roue) ** 2));
    bas.lineTo(x + dx, SOL);
    const a = Math.atan2(SOL - f.roue, dx);
    bas.absarc(x, f.roue, arche, a, Math.PI - a, false);
  }
  bas.closePath();

  const peint = new Lot();
  const largeurCaisse = f.ailes ? f.W - 0.24 : f.W;
  peint.forme(profil(bas, largeurCaisse, b), "#FFFFFF");
  const det = new Lot();
  let vitres: THREE.BufferGeometry | null = null;

  if (f.toit) {
    const haut = contour(f.toit, f.rond);
    const wt = f.W - 0.26;
    const forme = () => {
      const h = new THREE.Shape();
      haut.forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y)));
      h.closePath();
      return h;
    };
    const g = profil(forme(), wt - 0.06, 0.02);
    for (const n of Object.keys(g.attributes)) if (n !== "position" && n !== "normal") g.deleteAttribute(n);
    vitres = g;
    // Encadrement des vitres, de chaque côté.
    const x0 = haut[0][0];
    const x1 = haut[haut.length - 1][0];
    const bornes = [x0 + 0.1, ...f.montants, x1 - 0.12];
    for (const cote of [-1, 1]) {
      const cadre = forme();
      for (let i = 1; i < bornes.length; i++) {
        const t = fenetre(haut, bornes[i - 1] + 0.035, bornes[i] - 0.035, 0.075);
        if (t) cadre.holes.push(t);
      }
      const e = new THREE.ExtrudeGeometry(cadre, { depth: 0.035, bevelEnabled: false });
      peint.forme(e, "#FFFFFF", 0, 0, cote * (wt / 2 - 0.015) - 0.0175);
    }
    // Pavillon : la partie haute du profil, posée comme une coque.
    const ymax = Math.max(...haut.map((p) => p[1]));
    const dessus = haut.filter(([, y]) => y > ymax - (f.rond ? 0.2 : 0.08));
    for (let i = 1; i < dessus.length; i++) {
      const [ax, ay] = dessus[i - 1];
      const [bx, by] = dessus[i];
      const len = Math.hypot(bx - ax, by - ay);
      peint.forme(new THREE.BoxGeometry(len + 0.03, 0.05, wt + 0.02), "#FFFFFF", (ax + bx) / 2, (ay + by) / 2 + 0.012, 0, { rz: Math.atan2(by - ay, bx - ax) });
    }
  } else {
    // Voiture de plage : sièges, pare-brise et arceaux.
    for (const z of [-0.32, 0.32]) {
      det.boite("#3A3F3C", 0.0, 0.7, z, 0.5, 0.2, 0.46, { r: 0.08 });
      det.boite("#3A3F3C", -0.26, 0.8, z, 0.14, 0.5, 0.46, { r: 0.06 });
    }
    det.boite("#2A2E2C", 0.62, 0.92, 0, 0.05, 0.42, 1.24, { rz: 0.25, r: 0.02 });
    det.boite("#F3EEDF", -0.5, 1.42, 0, 1.9, 0.05, 1.3, { r: 0.02 });
    for (const x of [-1.4, 0.4]) for (const z of [-0.6, 0.6]) det.tube("#2A2E2C", x, 0.9, z, 0.022, 0.54, { n: 8 });
  }

  if (f.ailes) {
    for (const x of [ar, av])
      for (const z of [-1, 1]) {
        const aile = new THREE.Shape();
        aile.absarc(0, 0, arche + 0.11, 0, Math.PI, false);
        aile.absarc(0, 0, arche - 0.02, Math.PI, 0, true);
        aile.closePath();
        peint.forme(profil(aile, 0.24, 0.04), "#FFFFFF", x, f.roue, z * (f.W / 2 - 0.1));
      }
  }

  // Roues : pneu, jante, enjoliveur.
  for (const x of [ar, av])
    for (const z of [-1, 1]) {
      const zz = z * (f.W / 2 - 0.12);
      det.forme(new THREE.CylinderGeometry(f.roue, f.roue, 0.19, 22), "#262A2B", x, f.roue, zz, { rx: Math.PI / 2 });
      det.forme(new THREE.CylinderGeometry(f.roue * 0.62, f.roue * 0.62, 0.2, 18), "#D5D3CB", x, f.roue, zz, { rx: Math.PI / 2 });
      det.forme(new THREE.CylinderGeometry(f.roue * 0.24, f.roue * 0.24, 0.215, 12), "#8E918C", x, f.roue, zz, { rx: Math.PI / 2 });
    }
  // Pare-chocs, calandre, phares, feux.
  const xav = caisse[caisse.length - 1][0];
  const xar = caisse[0][0];
  const chocs = f.bande ?? "#C9C9C2";
  det.boite(chocs, xav + 0.05, 0.36, 0, 0.12, 0.13, f.W - 0.04, { r: 0.05 });
  det.boite(chocs, xar - 0.05, 0.38, 0, 0.12, 0.13, f.W - 0.04, { r: 0.05 });
  if (f.bande) for (const z of [-1, 1]) det.boite(f.bande, 0.02, 0.44, z * (f.W / 2 + 0.002), 1.5, 0.09, 0.03, { r: 0 });
  det.boite("#23292A", xav + 0.02, 0.52, 0, 0.05, 0.13, f.W * 0.5, { r: 0.02 });
  for (const z of [-1, 1]) {
    const zp = z * (f.ailes ? f.W / 2 - 0.16 : f.W / 2 - 0.26);
    if (f.ronds) det.forme(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 16), "#FFF6DC", xav + (f.ailes ? 0.02 : 0.03), f.ailes ? 0.72 : 0.59, zp, { rz: Math.PI / 2 });
    else det.boite("#FFF6DC", xav + 0.02, 0.52, zp, 0.07, 0.14, 0.26, { r: 0.03 });
    det.boite("#B5352E", xar - 0.02, 0.58, z * (f.W / 2 - 0.24), 0.06, 0.16, 0.2, { r: 0.02 });
  }
  det.boite("#E9E4D4", xar - 0.045, 0.52, 0, 0.03, 0.09, 0.42, { r: 0 });
  const p: Pieces = { peinture: peint.maille(matiere.mat).geometry, details: det.maille(matiere.mat).geometry, vitres };
  cache.set(s, p);
  return p;
}

const peintures = new Map<string, THREE.Material>();
export function peinture(couleur: string) {
  let m = peintures.get(couleur);
  if (!m) peintures.set(couleur, (m = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: 0.38, metalness: 0.12, clearcoat: 0.9, clearcoatRoughness: 0.12 })));
  return m;
}

/** Une voiture, nez vers +x, roues posées sur y = 0. */
export function creerVoiture(s: Silhouette, couleur: string) {
  const p = pieces(s);
  const g = new THREE.Group();
  const ajoute = (geo: THREE.BufferGeometry, mat: THREE.Material, ombre: boolean) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = ombre;
    m.receiveShadow = true;
    g.add(m);
  };
  ajoute(p.peinture, peinture(couleur), true);
  ajoute(p.details, matiere.satin, true);
  if (p.vitres) ajoute(p.vitres, matiere.vitre, false);
  return g;
}

/** La camionnette du livreur de pièces, nez vers +x. */
export function creerCamionnette() {
  const p = new Lot();
  p.boite("#F7F2E7", -0.75, 0.42, 0, 3.6, 2, 1.95, { r: 0.12 });
  p.boite("#C9A45C", 1.65, 0.42, 0, 1.3, 0.95, 1.9, { r: 0.14 });
  p.boite("#C9A45C", 1.35, 1.2, 0, 0.8, 0.75, 1.84, { r: 0.16 });
  p.boite("#23323A", 1.72, 1.32, 0, 0.12, 0.5, 1.6, { r: 0.04 });
  for (const z of [-1, 1]) {
    p.boite("#1E5B44", -0.75, 1.1, z * 0.985, 3, 0.36, 0.02, { r: 0 });
    p.boite("#FFF6DC", 2.29, 0.68, z * 0.66, 0.06, 0.16, 0.3, { r: 0.02 });
    p.boite("#23323A", 1.4, 1.34, z * 0.925, 0.52, 0.42, 0.02, { r: 0 });
    for (const x of [-1.6, 1.5]) {
      p.forme(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 20), "#262A2B", x, 0.36, z * 0.88, { rx: Math.PI / 2 });
      p.forme(new THREE.CylinderGeometry(0.2, 0.2, 0.26, 16), "#D5D3CB", x, 0.36, z * 0.88, { rx: Math.PI / 2 });
    }
  }
  p.boite("#5A625E", 0, 0.32, 0, 4.4, 0.16, 1.8, { r: 0.04 });
  const m = p.maille(matiere.satin);
  const g = new THREE.Group();
  g.add(m);
  return g;
}
