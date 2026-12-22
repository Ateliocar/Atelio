import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Opt = { r?: number; ry?: number; rx?: number; rz?: number };

/**
 * Fusionne beaucoup de petites formes colorées en un seul maillage : la scène garde
 * peu d'objets à dessiner et reste fluide sur un téléphone.
 */
export class Lot {
  private geos: THREE.BufferGeometry[] = [];

  forme(g: THREE.BufferGeometry, couleur: string, x = 0, y = 0, z = 0, o: Opt = {}) {
    let geo = g.index ? g.toNonIndexed() : g;
    for (const n of Object.keys(geo.attributes)) if (n !== "position" && n !== "normal") geo.deleteAttribute(n);
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0));
    m.setPosition(x, y, z);
    geo.applyMatrix4(m);
    const c = new THREE.Color(couleur);
    const n = geo.attributes.position.count;
    const cols = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) cols.set([c.r, c.g, c.b], i * 3);
    geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    this.geos.push(geo);
    return this;
  }

  /** Boîte aux arêtes douces, posée sur y (y = dessous). */
  boite(couleur: string, x: number, y: number, z: number, w: number, h: number, d: number, o: Opt = {}) {
    const r = Math.min(o.r ?? 0.05, w / 2.01, h / 2.01, d / 2.01);
    const g = r > 0.012 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
    return this.forme(g, couleur, x, y + h / 2, z, o);
  }

  /** Cylindre vertical posé sur y. */
  tube(couleur: string, x: number, y: number, z: number, r: number, h: number, o: Opt & { r2?: number; n?: number } = {}) {
    return this.forme(new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.n ?? 18), couleur, x, y + h / 2, z, o);
  }

  boule(couleur: string, x: number, y: number, z: number, r: number, ey = 1) {
    const g = new THREE.SphereGeometry(r, 16, 12);
    g.scale(1, ey, 1);
    return this.forme(g, couleur, x, y, z);
  }

  maille(mat: THREE.Material, ombre = true) {
    const m = new THREE.Mesh(mergeGeometries(this.geos), mat);
    this.geos.forEach((g) => g.dispose());
    this.geos = [];
    m.castShadow = ombre;
    m.receiveShadow = true;
    return m;
  }
}

export const matiere = {
  mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 }),
  satin: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.15 }),
  verre: new THREE.MeshPhysicalMaterial({ color: "#DCEDEA", transparent: true, opacity: 0.26, roughness: 0.08, side: THREE.DoubleSide, depthWrite: false }),
  vitre: new THREE.MeshPhysicalMaterial({ color: "#23323A", roughness: 0.08, metalness: 0.1, clearcoat: 1 }),
};

/** Texture dessinée à la main dans un canvas. */
export function texture(l: number, h: number, dessin: (c: CanvasRenderingContext2D) => void, repx = 1, repy = 1) {
  const cv = document.createElement("canvas");
  cv.width = l;
  cv.height = h;
  dessin(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repx, repy);
  return t;
}

export function plan(w: number, d: number, mat: THREE.Material, x: number, y: number, z: number) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  m.receiveShadow = true;
  return m;
}

/** Suite pseudo-aléatoire stable : les arbres ne bougent pas d'une visite à l'autre. */
export function hasard(graine: number) {
  let s = graine;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

export const adouci = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
