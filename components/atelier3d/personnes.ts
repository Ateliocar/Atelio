import * as THREE from "three";
import type { Metier, Technicien } from "@/lib/atelier/donnees";
import { Lot, matiere } from "./outils";

export type Geste = "marche" | "soude" | "peint" | "visse" | "accueille" | "attend";
export const GESTES: Record<Metier, Geste> = { tolerie: "soude", peinture: "peint", mecanique: "visse", direction: "accueille" };

const TENUES: Record<Metier, [haut: string, bas: string]> = {
  tolerie: ["#1E5B44", "#1E5B44"],
  peinture: ["#F4F1EA", "#F4F1EA"],
  mecanique: ["#1E5B44", "#1E5B44"],
  direction: ["#C9A45C", "#38423D"],
};

/** Un membre de l'équipe : silhouette simple, bras et jambes articulés. */
export class Personne {
  readonly corps = new THREE.Group();
  private brasG: THREE.Object3D;
  private brasD: THREE.Object3D;
  private jambeG: THREE.Object3D;
  private jambeD: THREE.Object3D;
  private buste = new THREE.Group();
  geste: Geste = "attend";
  private phase = Math.random() * 6;

  constructor(t: Technicien, veste?: string) {
    const [tenue, bas] = TENUES[t.metier];
    const haut = veste ?? tenue;
    const membre = (x: number, y: number, z: number, fn: (l: Lot) => void) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const l = new Lot();
      fn(l);
      g.add(l.maille(matiere.mat));
      return g;
    };
    const jambe = (l: Lot) => {
      l.boite(bas, 0, -0.74, 0, 0.19, 0.78, 0.17, { r: 0.07 });
      l.boite("#2B2A27", 0.045, -0.83, 0, 0.3, 0.12, 0.17, { r: 0.05 });
    };
    this.jambeG = membre(0, 0.83, 0.12, jambe);
    this.jambeD = membre(0, 0.83, -0.12, jambe);
    const tronc = new Lot();
    tronc.boite(haut, 0, 0.76, 0, 0.3, 0.68, 0.48, { r: 0.13 });
    if (t.metier !== "direction") tronc.boite("#C9A45C", 0, 0.9, 0, 0.315, 0.06, 0.485, { r: 0.02 });
    tronc.tube(t.peau, 0, 1.4, 0, 0.07, 0.12, { n: 10 });
    tronc.boule(t.peau, 0.01, 1.64, 0, 0.185, 1.12);
    tronc.boule(t.cheveux, -0.035, 1.7, 0, 0.195, 0.98);
    if (t.casquette) {
      tronc.boule("#0F3B2C", -0.015, 1.77, 0, 0.215, 0.72);
      tronc.boite("#0F3B2C", 0.2, 1.75, 0, 0.18, 0.035, 0.24, { r: 0.015 });
    } else if (t.id === "lea") {
      tronc.boule(t.cheveux, -0.23, 1.76, 0, 0.1);
    }
    this.buste.add(tronc.maille(matiere.mat));
    const bras = (l: Lot) => {
      l.boite(haut, 0, -0.42, 0, 0.14, 0.46, 0.14, { r: 0.06 });
      l.boule(t.peau, 0, -0.5, 0, 0.075);
    };
    this.brasG = membre(0, 1.38, 0.31, bras);
    this.brasD = membre(0, 1.38, -0.31, bras);
    this.buste.add(this.brasG, this.brasD);
    this.corps.add(this.jambeG, this.jambeD, this.buste);
    this.corps.scale.setScalar(1.12);
  }

  anime(t: number) {
    const p = t + this.phase;
    let g = 0, d = 0, jg = 0, jd = 0, penche = 0, torsion = 0;
    if (this.geste === "marche") {
      const s = Math.sin(p * 8);
      jg = s * 0.6; jd = -s * 0.6; g = -s * 0.5; d = s * 0.5;
      this.corps.position.y = Math.abs(Math.cos(p * 8)) * 0.04;
    } else {
      this.corps.position.y = 0;
      if (this.geste === "soude") { penche = 0.22; g = 1.05 + Math.sin(p * 1.3) * 0.12; d = 1.15 + Math.sin(p * 1.3 + 0.5) * 0.16; }
      if (this.geste === "peint") { torsion = Math.sin(p * 1.4) * 0.45; d = 1.35 + Math.sin(p * 2.8) * 0.2; g = 0.25; }
      if (this.geste === "visse") { penche = 0.12; g = 1.7; d = 1.55 + Math.sin(p * 5) * 0.3; torsion = Math.sin(p * 0.6) * 0.15; }
      if (this.geste === "accueille") { d = 0.9 + Math.sin(p * 2.2) * 0.35; g = 0.15; torsion = Math.sin(p * 0.7) * 0.2; }
      if (this.geste === "attend") torsion = Math.sin(p * 0.5) * 0.25;
    }
    this.brasG.rotation.z = g;
    this.brasD.rotation.z = d;
    this.jambeG.rotation.z = jg;
    this.jambeD.rotation.z = jd;
    this.buste.rotation.set(0, torsion, -penche);
  }
}

/** L'agent d'une salle : un petit compagnon qui flotte, à la couleur de sa salle. */
export class Compagnon {
  readonly corps = new THREE.Group();
  private flotte = new THREE.Group();
  private anneau: THREE.Mesh;
  parle = false;
  private phase = Math.random() * 6;

  constructor(couleur: string) {
    const l = new Lot();
    const oeuf = new THREE.SphereGeometry(0.42, 24, 18);
    oeuf.scale(0.92, 1.12, 1);
    l.forme(oeuf, "#FBF8F1", 0, 0.92, 0);
    l.boule("#FBF8F1", 0.02, 1.62, 0, 0.34, 0.86);
    l.boule("#17332A", 0.13, 1.63, 0, 0.268, 0.72);
    for (const z of [-0.1, 0.1]) l.boule("#F6D58A", 0.375, 1.65, z, 0.045, 1.35);
    l.forme(new THREE.TorusGeometry(0.4, 0.055, 10, 28), couleur, 0, 1.08, 0, { rx: Math.PI / 2 });
    for (const z of [-0.46, 0.46]) l.boule(couleur, 0.04, 0.92, z, 0.12, 1.4);
    l.tube(couleur, 0, 1.88, 0, 0.02, 0.17, { n: 8 });
    l.boule("#C9A45C", 0, 2.08, 0, 0.065);
    this.flotte.add(l.maille(matiere.satin));
    this.anneau = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 36), new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity: 0.4, depthWrite: false }));
    this.anneau.rotation.x = -Math.PI / 2;
    this.anneau.position.y = 0.05;
    this.corps.add(this.flotte, this.anneau);
  }

  anime(t: number) {
    const p = t + this.phase;
    this.flotte.position.y = Math.sin(p * 2) * 0.07;
    this.flotte.rotation.z = this.parle ? Math.sin(p * 6) * 0.05 : 0;
    const e = this.parle ? 1 + ((p * 0.9) % 1) * 0.9 : 1;
    this.anneau.scale.setScalar(e);
    (this.anneau.material as THREE.MeshBasicMaterial).opacity = this.parle ? 0.6 * (1.9 - e) : 0.35;
  }
}
