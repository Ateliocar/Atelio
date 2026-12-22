import * as THREE from "three";
import { adouci } from "./outils";
import type { Vec3 } from "./ressources";

export type Cle = { p: THREE.Vector3; c: THREE.Vector3 };
export const cle = (p: Vec3 | THREE.Vector3, c: Vec3 | THREE.Vector3): Cle => ({ p: p instanceof THREE.Vector3 ? p.clone() : new THREE.Vector3(...p), c: c instanceof THREE.Vector3 ? c.clone() : new THREE.Vector3(...c) });

/**
 * Déplacement de caméra le long d'une courbe. La vitesse baisse près du sol :
 * on plane de haut, puis on marche en arrivant à hauteur d'homme.
 */
export class Voyage {
  t = 0;
  fini = false;
  private pos: THREE.CatmullRomCurve3;
  private vis: THREE.CatmullRomCurve3;
  private cumul: number[] = [0];
  private readonly N = 160;
  constructor(cles: Cle[], readonly duree: number, private fov0: number, private fov1: number, readonly fin?: () => void) {
    this.pos = new THREE.CatmullRomCurve3(cles.map((k) => k.p), false, "centripetal");
    this.vis = new THREE.CatmullRomCurve3(cles.map((k) => k.c), false, "centripetal");
    let a = this.pos.getPoint(0), va = this.vis.getPoint(0);
    for (let i = 1; i <= this.N; i++) {
      const b = this.pos.getPoint(i / this.N), vb = this.vis.getPoint(i / this.N);
      const poids = 1 / (1 + Math.max(0, (a.y + b.y) / 2 - 2) * 0.28);
      const da = a.clone().sub(va).normalize().angleTo(b.clone().sub(vb).normalize());
      this.cumul.push(this.cumul[i - 1] + a.distanceTo(b) * poids + da * 1.6 + 1e-4);
      a = b;
      va = vb;
    }
  }
  avance(dt: number, cam: THREE.PerspectiveCamera, cible: THREE.Vector3) {
    this.t = Math.min(1, this.t + dt / this.duree);
    const k = this.t * 0.35 + adouci2(this.t) * 0.65;
    const but = (this.t >= 1 ? 1 : k) * this.cumul[this.N];
    let i = 1;
    while (i < this.N && this.cumul[i] < but) i++;
    const u = (i - 1 + (but - this.cumul[i - 1]) / (this.cumul[i] - this.cumul[i - 1])) / this.N;
    const q = Math.min(1, u * amorce(this.t));
    this.pos.getPoint(q, cam.position);
    this.vis.getPoint(q, cible);
    const f = this.fov0 + (this.fov1 - this.fov0) * adouci(this.t);
    if (Math.abs(f - cam.fov) > 0.01) { cam.fov = f; cam.updateProjectionMatrix(); }
    if (this.t >= 1 && !this.fini) { this.fini = true; this.fin?.(); }
  }
}
const adouci2 = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** Départ et arrivée sans à-coup. */
const amorce = (t: number) => (t < 0.15 ? Math.sin((t / 0.15) * Math.PI * 0.5) * 0.5 + 0.5 : 1);
