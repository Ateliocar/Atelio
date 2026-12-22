import * as THREE from "three";
import * as Skel from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Metier } from "@/lib/atelier/donnees";
import type { Eclairage } from "./eclairage";
import { modele } from "./ressources";

export type Geste = "marche" | "soude" | "peint" | "visse" | "accueille" | "attend" | "ecran" | "parle" | "ecoute" | "salue";
export const GESTES: Record<Metier, Geste> = { tolerie: "soude", peinture: "peint", mecanique: "visse", direction: "accueille" };

type D = [x: number, y: number, z: number];
const V = (d: D) => new THREE.Vector3(...d).normalize();
const lisse = (a: number, b: number, x: number) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const q1 = new THREE.Quaternion(), e1 = new THREE.Euler(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();

/**
 * Une personne : squelette dont tous les os sont au repos dans les axes du corps
 * (x vers sa gauche, y vers le haut, z devant). Les gestes sont calculés, pas enregistrés :
 * on donne la direction des bras et l'inclinaison du buste, le reste se fond en douceur.
 */
export class Personne {
  readonly corps = new THREE.Group();
  geste: Geste = "attend";
  /** Point que la personne regarde (repère de la scène). */
  regard: THREE.Vector3 | null = null;
  /** Force de la voix, de 0 à 1 : ouvre la bouche. */
  voix = 0;
  sourire = 0.12;
  private os: Record<string, THREE.Bone> = {};
  private but: Record<string, THREE.Quaternion> = {};
  private repos: Record<string, THREE.Vector3> = {};
  private visages: THREE.Mesh[] = [];
  private masque: THREE.Object3D | null = null;
  private hanche = 0;
  /** Ouverture des jambes dans la pose d'origine, à refermer pour se tenir naturellement. */
  private ecart: Record<string, number> = {};
  private phase = Math.random() * 9;
  private prochainClin = 1 + Math.random() * 3;
  private clin = 9;
  private pas = 0;
  private bouche = 0;
  taille = 1.75;

  static async creer(nom: string, e: Eclairage) {
    const g = await modele(`personnes/${nom}`);
    return new Personne(Skel.clone(g.scene) as THREE.Object3D, e);
  }

  private constructor(private modele: THREE.Object3D, e: Eclairage) {
    e.relier(modele, "sonde");
    const pivot = new THREE.Group();
    pivot.rotation.y = Math.PI / 2; // le modèle regarde +z, la scène compte les caps depuis +x
    pivot.add(modele);
    this.corps.add(pivot);
    modele.updateMatrixWorld(true);
    modele.traverse((o) => {
      const b = o as THREE.Bone, m = o as THREE.Mesh;
      if (b.isBone) { this.os[b.name] = b; this.but[b.name] = new THREE.Quaternion(); }
      if (m.isMesh) {
        m.frustumCulled = false;
        if (m.morphTargetInfluences?.length) this.visages.push(m);
        const mat = m.material as THREE.MeshStandardMaterial;
        if (mat.alphaTest) mat.side = THREE.DoubleSide;
      }
    });
    const pos = (n: string) => this.os[n].getWorldPosition(new THREE.Vector3());
    for (const c of ["L", "R"]) {
      this.repos["upperarm01_" + c] = pos("lowerarm01_" + c).sub(pos("upperarm01_" + c)).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2);
      this.repos["lowerarm01_" + c] = pos("wrist_" + c).sub(pos("lowerarm01_" + c)).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2);
    }
    for (const c of ["L", "R"]) { const j = pos("foot_" + c).sub(pos("upperleg01_" + c)).applyAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2); this.ecart[c] = Math.atan2(j.x, -j.y); }
    this.hanche = this.os.root.position.y;
    this.taille = pos("head").y + 0.2;
    this.poser(0, 1);
  }

  private r(n: string, x = 0, y = 0, z = 0) {
    this.but[n]?.setFromEuler(e1.set(x, y, z));
  }
  /** Oriente un bras : direction du haut du bras puis de l'avant-bras, dans les axes du buste. */
  private bras(c: "L" | "R", haut: D, bas: D, poignet: D = [0, 0, 0]) {
    const s = c === "L" ? 1 : -1;
    const h = this.but["upperarm01_" + c], b = this.but["lowerarm01_" + c];
    h.setFromUnitVectors(this.repos["upperarm01_" + c], V([haut[0] * s, haut[1], haut[2]]));
    q1.setFromUnitVectors(this.repos["lowerarm01_" + c], V([bas[0] * s, bas[1], bas[2]]));
    b.copy(h).invert().multiply(q1);
    this.r("wrist_" + c, poignet[0], poignet[1] * s, poignet[2] * s);
  }
  private doigts(k: number, vie = 0) {
    for (const [c, s] of [["L", 1], ["R", -1]] as const) {
      const w = (i: number) => vie * Math.max(0, Math.sin(this.pas * 11 + i * 2.1 + s));
      this.r("finger2-1_" + c, 0, 0, -s * (k + w(0)));
      this.r("finger2-2_" + c, 0, 0, -s * (k * 1.2 + w(1) * 0.6));
      this.r("finger1-1_" + c, 0, s * k * 0.4, 0);
    }
  }

  porteMasque(oui: boolean) {
    if (!this.masque) {
      if (!oui) return;
      const g = new THREE.Group();
      const coque = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 16, 0, Math.PI, 0.35, 1.9), new THREE.MeshStandardMaterial({ color: "#1c2b25", roughness: 0.35, side: THREE.DoubleSide }));
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.012), new THREE.MeshStandardMaterial({ color: "#0a120e", roughness: 0.05, metalness: 0.4 }));
      v.position.set(0, 0.035, 0.15);
      g.add(coque, v);
      g.position.set(0, 0.075, 0.035);
      g.scale.set(1, 1.15, 1);
      this.os.head.add(g);
      this.masque = g;
    }
    this.masque.visible = oui;
  }

  /** Avance l'animation. t en secondes ; dt = 0 fige sur la pose du moment. */
  anime(t: number, dt: number) {
    this.pas += dt;
    this.poser(t + this.phase, dt ? 1 - Math.exp(-dt * (this.geste === "marche" ? 16 : 7)) : 1);
    this.visage(dt);
  }

  private poser(t: number, k: number) {
    const s = Math.sin, a = THREE.MathUtils;
    let y = 0, flex = 0;
    const souffle = s(t * 1.5) * 0.012, balance = s(t * 0.55) * 0.022;
    // Repos : poids d'une jambe sur l'autre, bras le long du corps.
    this.r("root", 0, 0, balance * 0.7);
    this.r("spine05", 0.01, 0, -balance);
    this.r("spine03", 0.01 + souffle, 0, -balance * 0.4);
    this.r("spine01", souffle, 0, 0);
    this.r("neck01", 0.02, 0, 0);
    this.r("head", s(t * 0.7) * 0.02, s(t * 0.33) * 0.12, 0);
    for (const c of ["L", "R"]) { this.r("upperleg01_" + c, 0, 0, -balance * 0.7 + (c === "L" ? 0.02 : -0.02)); this.r("lowerleg01_" + c, 0.03); this.r("foot_" + c, -0.03); this.r("clavicle_" + c); }
    this.bras("L", [0.2, -1, 0.02], [0.1, -1, 0.22]);
    this.bras("R", [0.2, -1, -0.02], [0.1, -1, 0.2]);
    this.doigts(0.28);
    switch (this.geste) {
      case "marche": {
        const p = this.pas * 6.4;
        for (const [c, d] of [["L", 0], ["R", Math.PI]] as const) {
          const q = p + d, av = s(q);
          const plie = Math.max(0, Math.cos(q)) * 0.95 + 0.08;
          this.r("upperleg01_" + c, -av * 0.46 - 0.05);
          this.r("lowerleg01_" + c, plie);
          this.r("foot_" + c, -plie * 0.3 + Math.max(0, -av) * 0.35);
          this.bras(c, [0.16, -1, -av * 0.42], [0.06, -1, 0.35 - av * 0.55]);
        }
        this.r("root", 0.03, s(p) * -0.07, 0);
        this.r("spine03", 0.03, s(p) * 0.1, 0);
        this.r("head", 0, s(p) * -0.03, 0);
        y = Math.abs(Math.cos(p)) * 0.028 - 0.03;
        break;
      }
      case "ecran": {
        const g = s(t * 0.8), d = s(t * 0.8 + 2), glisse = lisse(0.55, 1, s(t * 0.45));
        this.r("spine03", 0.05, g * 0.05, 0);
        this.r("head", -0.02 + g * 0.04, g * 0.2, 0);
        this.bras("L", [0.3, -0.85, 0.42], [-0.1 + g * 0.12, 0.35 + d * 0.12, 1], [-0.25, 0, 0]);
        this.bras("R", [0.3, -0.72, 0.55 + glisse * 0.2], [-0.25 + glisse * 0.75, 0.55 + g * 0.16, 1], [-0.3, 0, 0]);
        this.doigts(0.22, 0.35);
        break;
      }
      case "parle": {
        // Quatre gestes de conversation qui s'enchaînent.
        const cyc = t * 0.42, i = Math.floor(cyc) % 4, f = cyc % 1, m = lisse(0, 0.25, f) * (1 - lisse(0.72, 1, f)), b = s(t * 5.2) * 0.05 * m;
        this.r("spine03", 0.03 + 0.03 * m, s(t * 0.9) * 0.05, 0);
        this.r("head", s(t * 2.3) * 0.035 + 0.01, s(t * 1.1) * 0.08, s(t * 0.8) * 0.04);
        const repL: D[] = [[0.22, -1, 0.08], [0.05, -0.62, 0.8]];
        const mix = (p: D, q: D): D => [a.lerp(p[0], q[0], m), a.lerp(p[1], q[1], m), a.lerp(p[2], q[2], m)];
        const G: [D, D, D, D][] = [
          [[0.35, -0.9, 0.3], [0.35, 0.25 + b * 3, 0.9], [0.35, -0.9, 0.3], [0.35, 0.3 + b * 3, 0.9]],
          [[0.22, -1, 0.08], [0.05, -0.5, 0.85], [0.35, -0.75, 0.45], [0.2, 0.6 + b * 4, 0.8]],
          [[0.3, -0.9, 0.3], [-0.25, 0.1 + b * 3, 0.95], [0.3, -0.9, 0.3], [-0.2, 0.18 - b * 3, 0.95]],
          [[0.4, -0.8, 0.35], [0.6, 0.3 + b * 3, 0.75], [0.22, -1, 0.08], [0.05, -0.5, 0.85]],
        ];
        const g = G[i];
        this.bras("L", mix(repL[0], g[0]), mix(repL[1], g[1]), [0, 0, 0.1]);
        this.bras("R", mix(repL[0], g[2]), mix(repL[1], g[3]), [0, 0, 0.1]);
        this.doigts(0.2 + 0.1 * (1 - m));
        break;
      }
      case "ecoute":
        // Mains jointes devant soi, la tête acquiesce.
        this.r("spine03", 0.03, 0, 0);
        this.r("head", 0.02 + Math.max(0, s(t * 2.1)) * 0.07 * lisse(0.2, 0.8, s(t * 0.5)), 0, 0.05 * s(t * 0.4));
        this.bras("L", [0.1, -1, 0.16], [-0.42, -0.16, 0.75]);
        this.bras("R", [0.1, -1, 0.2], [-0.4, -0.1, 0.8]);
        this.doigts(0.4);
        break;
      case "salue":
        this.r("head", 0, 0, 0.05);
        this.bras("R", [0.75, -0.42, 0.35], [0.22 + s(t * 8.5) * 0.3, 1, 0.25], [0, 0, s(t * 8.5) * 0.2]);
        this.doigts(0.06);
        break;
      case "accueille":
        this.r("spine03", 0.02, s(t * 0.6) * 0.06, 0);
        this.r("head", 0.02, s(t * 0.6) * 0.14, 0);
        this.bras("L", [0.22, -1, 0.1], [-0.5, -0.05, 0.85]);
        this.bras("R", [0.32, -0.85, 0.35], [0.1 + 0.15 * s(t * 1.7), 0.25 + 0.2 * Math.max(0, s(t * 1.7)), 0.9]);
        break;
      case "soude":
        flex = 0.5;
        this.r("spine05", 0.22); this.r("spine03", 0.2, s(t * 0.7) * 0.05); this.r("spine01", 0.12); this.r("head", 0.2, s(t * 0.4) * 0.06);
        this.bras("L", [0.25, -0.75, 0.6], [-0.35, 0.02, 1]);
        this.bras("R", [0.2, -0.75, 0.6], [-0.25 + s(t * 1.3) * 0.05, 0.1 + s(t * 31) * 0.008, 1]);
        this.doigts(0.85);
        break;
      case "peint": {
        const w = s(t * 1.4);
        this.r("root", 0, w * 0.12, 0); this.r("spine03", 0.1, w * 0.3, 0); this.r("head", 0.08, w * 0.12, 0);
        this.bras("L", [0.22, -1, 0.05], [0.0, -0.45, 0.85]);
        this.bras("R", [0.25, -0.5, 0.8], [-0.1, 0.12 + s(t * 0.7) * 0.25, 1], [-0.2, 0, 0]);
        this.doigts(0.75);
        break;
      }
      case "visse": {
        const w = s(t * 3.1);
        flex = 0.12;
        this.r("spine03", 0.12, w * 0.05, 0); this.r("neck01", -0.05); this.r("head", -0.02, s(t * 0.5) * 0.08, 0);
        this.bras("L", [0.35, -0.2, 0.9], [-0.15, 0.35, 1]);
        this.bras("R", [0.3, -0.35, 0.85], [-0.2 + w * 0.12, 0.3 + w * 0.2, 1], [0, w * 0.3, 0]);
        this.doigts(0.8);
        break;
      }
    }
    if (flex) {
      for (const c of ["L", "R"]) { const o = c === "L" ? 1.15 : 0.85; this.r("upperleg01_" + c, -flex * o, 0, c === "L" ? 0.08 : -0.08); this.r("lowerleg01_" + c, flex * 2 * o); this.r("foot_" + c, -flex * o); }
      y -= (1 - Math.cos(flex)) * 0.85;
    }
    for (const c of ["L", "R"]) {
      const z = this.ecart[c] * (flex ? 0.4 : 0.72);
      this.but["upperleg01_" + c].premultiply(q1.setFromEuler(e1.set(0, 0, -z)));
      this.but["foot_" + c].premultiply(q1.setFromEuler(e1.set(0, 0, z)));
    }
    // Le regard : la tête suit, dans une limite naturelle.
    if (this.regard && this.geste !== "marche") {
      this.corps.updateMatrixWorld();
      this.os.head.getWorldPosition(v1);
      v2.copy(this.regard).sub(v1).applyAxisAngle(new THREE.Vector3(0, 1, 0), -this.corps.rotation.y - Math.PI / 2);
      const cap = a.clamp(Math.atan2(v2.x, v2.z), -1.1, 1.1), site = a.clamp(-Math.atan2(v2.y - 0.05, Math.hypot(v2.x, v2.z)), -0.45, 0.4);
      const h = this.but.head;
      e1.setFromQuaternion(h);
      this.r("neck01", site * 0.35, cap * 0.35, 0);
      this.r("head", site * 0.6 + e1.x * 0.8, cap * 0.55 + e1.y * 0.25, e1.z);
      for (const c of ["L", "R"]) this.r("eye_" + c, 0, cap * 0.1, 0);
    } else {
      const saut = Math.floor(t * 0.7);
      const e = (s(saut * 12.9) * 43758.5) % 1;
      for (const c of ["L", "R"]) this.r("eye_" + c, 0, e * 0.12, 0);
    }
    for (const n in this.os) this.os[n].quaternion.slerp(this.but[n], k);
    this.os.root.position.y = a.lerp(this.os.root.position.y, this.hanche + y, k);
  }

  private visage(dt: number) {
    if (!this.visages.length) return;
    this.prochainClin -= dt;
    if (this.prochainClin < 0) { this.prochainClin = 1.6 + Math.random() * 3.4; this.clin = 0; }
    this.clin += dt;
    const ferme = this.clin < 0.18 ? Math.sin((this.clin / 0.18) * Math.PI) : 0;
    const t = this.pas;
    const syl = this.voix ? this.voix * (0.35 + 0.65 * Math.abs(Math.sin(t * 9.3) * Math.sin(t * 5.1 + 1.3))) : 0;
    this.bouche += (syl - this.bouche) * Math.min(1, dt * 22);
    const rond = this.voix ? Math.max(0, Math.sin(t * 3.7)) * this.bouche : 0;
    for (const m of this.visages) {
      const i = m.morphTargetInfluences!;
      i[0] = ferme;
      i[1] += (this.sourire - i[1]) * Math.min(1, dt * 4 + 0.02);
      i[2] = this.bouche * 0.24;
      i[3] = rond * 0.45;
      i[4] = this.voix ? 0.25 + 0.3 * Math.sin(t * 1.9) : 0.05;
    }
  }

  /** Hauteur des yeux, pour cadrer la conversation. */
  yeux(v: THREE.Vector3) {
    this.os.head.getWorldPosition(v);
    v.y += 0.09;
    return v;
  }
}
