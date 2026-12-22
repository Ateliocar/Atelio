import * as THREE from "three";
import { ARTICLES, EQUIPE, JOURS, voiture, type Semaine } from "@/lib/atelier/donnees";
import type { Resume } from "@/lib/atelier/resumes";
import type { SalleId } from "@/lib/atelier/salles";
import { enseigne } from "./dehors";
import type { Eclairage } from "./eclairage";
import { hasard, Lot, texture } from "./outils";
import { BAIES, ZONES } from "./reperes";
import { modele, type Plan } from "./ressources";

/** Couleur d'un bac selon l'état de l'article : normal, sous le seuil, commandé, tout juste livré. */
export const BAC = { ok: "#c9a978", bas: "#b3271f", commande: "#e0a22e", recu: "#3f8a63" };
const premiere = (o: THREE.Object3D) => { let x!: THREE.Mesh; o.traverse((k) => { if (!x && (k as THREE.Mesh).isMesh) x = k as THREE.Mesh; }); return x; };
const salleDe = (x: number, z: number) => (Object.keys(ZONES) as SalleId[]).find((s) => { const q = ZONES[s]; return Math.abs(x - q.x) <= q.w / 2 && Math.abs(z - q.z) <= q.d / 2; }) ?? "atelier";

export type Porte = { salle: SalleId | "rue"; x: number; z: number; o: THREE.Object3D; ouvre: number; vers: number; regle: (k: number) => void };

export class Decor {
  readonly g = new THREE.Group();
  /** Murs hauts, plafonds, suspensions : visibles seulement quand on est dedans. */
  readonly haut = new THREE.Group();
  readonly bacs: THREE.Mesh[] = [];
  readonly portes: Porte[] = [];
  readonly ampoules = new THREE.MeshBasicMaterial({ color: "#ffd9a0" });
  private facade: THREE.MeshStandardMaterial;
  private pieces = new Map<string, THREE.Group>();
  private fins = new Set<SalleId>();

  constructor(private e: Eclairage, private plan: Plan) {
    this.g.add(this.haut);
    this.ampoules.clippingPlanes = [e.coupe];
    this.facade = e.matiere(new THREE.MeshStandardMaterial({ map: enseigne("Atelier"), roughness: 0.4 }), "dehors", "facade-garage", true);
  }

  async batiment() {
    const { e, plan } = this;
    const noms = Object.entries(plan.matieres);
    const [bat, ...mats] = await Promise.all([modele("batiment/batiment"), ...noms.map(([, [n]]) => modele(`matieres/${n}`))]);
    const riche = new Map<string, THREE.MeshStandardMaterial>();
    noms.forEach(([n, [, , teinte]], i) => {
      const m = (premiere(mats[i].scene).material as THREE.MeshStandardMaterial).clone();
      m.name = n;
      m.color.setRGB(...teinte);
      for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
      if (n === "sol-beton") m.roughness = 0.5;
      // Un enduit propre : le relief de la matière, sans ses taches.
      if (n === "enduit") { m.map = null; m.color.set("#e9e1d1"); }
      if (n === "brique") for (const t of [m.map, m.normalMap, m.roughnessMap]) t?.repeat.set(2, 2);
      if (n === "brique") m.color.multiply(new THREE.Color(1.05, 1.3, 1.36));
      if (n.startsWith("sol-ch") || n === "sol-noyer") m.roughness = 0.75;
      riche.set(n, m);
    });
    const led: Record<string, THREE.Material> = { led: this.lueur("#ffdca6", 1.6), "led-verte": this.lueur("#a9f2d0", 1.25) };
    for (const groupe of [...bat.scene.children]) {
      const genre = groupe.name === "bas" ? "bas" : groupe.name === "haut" ? "haut" : "sonde";
      const coupe = groupe.name.endsWith("haut");
      const copie = groupe.clone();
      copie.traverse((x) => {
        const m = x as THREE.Mesh;
        if (!m.isMesh) return;
        const src = m.material as THREE.MeshStandardMaterial;
        if (led[src.name]) {
          m.material = coupe ? this.lueur(src.name === "led" ? "#ffdca6" : "#a9f2d0", 1.6, true) : led[src.name];
          return;
        }
        if (src.name === "vert") src.color.set("#14503a");
        m.material = e.matiere(riche.get(src.name) ?? src, genre, src.name, coupe);
        const verre = src.name === "verre";
        m.castShadow = !verre && src.name !== "tapis";
        m.receiveShadow = !verre;
        if (verre) (m.material as THREE.Material).depthWrite = false;
      });
      (coupe ? this.haut : this.g).add(copie);
    }
    this.equipements();
    this.fermetures();
  }

  private lueur(c: string, force: number, coupe = false) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(force) });
    if (coupe) m.clippingPlanes = [this.e.coupe];
    return m;
  }

  /** Meubles : version légère partout ; la version fine remplace celle de la pièce où l'on entre. */
  async meubler(fin = false, salle?: SalleId) {
    const par = new Map<string, Plan["meubles"]>();
    for (const m of this.plan.meubles) {
      const s = salleDe(m[1], m[3]);
      if (salle && s !== salle) continue;
      const cle = `${s}|${m[0]}|${m[6] ?? ""}`;
      par.set(cle, [...(par.get(cle) ?? []), m]);
    }
    const noms = [...new Set([...par.values()].map((l) => l[0][0]))];
    const mod = new Map(await Promise.all(noms.map(async (n) => [n, (await modele(`meubles/${n}${fin ? "" : "-l"}`)).scene] as const)));
    const lot = new Map<string, THREE.Group>();
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
    for (const [cle, l] of par) {
      const [s, nom, haut] = cle.split("|");
      const src = mod.get(nom)!;
      src.updateMatrixWorld(true);
      const cg = s + (haut ? "|haut" : "");
      if (!lot.has(cg)) lot.set(cg, new THREE.Group());
      src.traverse((x) => {
        const m = x as THREE.Mesh;
        if (!m.isMesh) return;
        const mat = this.e.matiere(m.material as THREE.MeshStandardMaterial, "sonde", undefined, !!haut);
        if (haut && mat.transparent) mat.opacity = 0.35;
        const inst = new THREE.InstancedMesh(m.geometry, mat, l.length);
        l.forEach(([, px, py, pz, ry, k], i) => inst.setMatrixAt(i, M.compose(new THREE.Vector3(px, py + (haut ? 0 : 0.03), pz), q.setFromAxisAngle(Y, ry), new THREE.Vector3(k, k, k)).multiply(m.matrixWorld)));
        inst.castShadow = !mat.transparent;
        inst.receiveShadow = !mat.transparent;
        inst.computeBoundingSphere();
        lot.get(cg)!.add(inst);
      });
    }
    for (const [cle, g] of lot) {
      this.pieces.get(cle)?.removeFromParent();
      this.pieces.set(cle, g);
      (cle.endsWith("|haut") ? this.haut : this.g).add(g);
    }
    if (!fin && !salle) {
      const b = new THREE.InstancedMesh(new THREE.SphereGeometry(0.055, 12, 10), this.ampoules, this.plan.lampes.length);
      this.plan.lampes.forEach(([x, y, z], i) => b.setMatrixAt(i, M.makeTranslation(x, y + 0.06, z)));
      this.haut.add(b);
    }
  }
  affiner(s: SalleId) {
    if (this.fins.has(s)) return;
    this.fins.add(s);
    this.meubler(true, s).catch(() => this.fins.delete(s));
  }

  /** Bacs de la réserve, moniteurs, enseigne de façade. */
  private equipements() {
    const r = hasard(21);
    let n = 0;
    const bac = new THREE.BoxGeometry(0.36, 1, 0.44);
    for (const z of [-3.45, -1.75]) for (const x of [12.0, 14.05, 16.1]) for (let i = 0; i < 4; i++) {
      const h = 0.2 + r() * 0.1;
      const m = this.e.matiere(new THREE.MeshStandardMaterial({ color: BAC.ok, roughness: 0.45 }), "sonde");
      const b = new THREE.Mesh(bac, m);
      b.scale.y = h;
      b.position.set(x - 0.69 + i * 0.46, 1.31 + h / 2, z);
      b.castShadow = b.receiveShadow = true;
      b.userData.article = ARTICLES[n++ % ARTICLES.length][0];
      this.bacs.push(b);
      this.g.add(b);
    }
    const vues = [0, 1, 2].map((k) => new THREE.MeshBasicMaterial({ map: interfaceEcran(k), color: "#cfcfcf" }));
    this.plan.ecrans.forEach(([x, y, z, ry, w, h], i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), vues[i % 3]);
      m.position.set(x, y + 0.002, z);
      m.rotation.y = ry;
      this.g.add(m);
    });
    const e = new THREE.Mesh(new THREE.BoxGeometry(6.6, 1.65, 0.1), this.facade);
    e.position.set(-6.6, 4.45, 12.2);
    this.haut.add(e);
  }

  /** Peint le nom du garage sur la façade. */
  nommer(garage = "Atelier Rétro Mécanique") {
    this.facade.map?.dispose();
    this.facade.map = enseigne(garage);
  }

  /** Portes vitrées des salles, portes sectionnelles de l'atelier, entrée des clients. */
  private fermetures() {
    const cadre = this.e.matiere(new THREE.MeshStandardMaterial({ color: "#141a18", roughness: 0.4, metalness: 0.3 }), "sonde", "cadre");
    const verre = this.e.matiere(new THREE.MeshPhysicalMaterial({ color: "#dff0ea", transparent: true, opacity: 0.18, roughness: 0.04, side: THREE.DoubleSide, depthWrite: false }) as THREE.MeshStandardMaterial, "sonde", "vitre");
    const laiton = this.e.matiere(new THREE.MeshStandardMaterial({ color: "#c29a50", roughness: 0.25, metalness: 0.9 }), "sonde", "laiton-porte");
    const vantail = (w: number, h: number) => {
      const g = new THREE.Group();
      const b = (x: number, y: number, l: number, k: number, m = cadre, z = 0, p = 0.045) => { const c = new THREE.Mesh(new THREE.BoxGeometry(l, k, p), m); c.position.set(x, y, z); c.castShadow = true; g.add(c); };
      b(0.03, h / 2, 0.06, h); b(w - 0.03, h / 2, 0.06, h); b(w / 2, 0.06, w, 0.12); b(w / 2, h - 0.03, w, 0.06); b(w / 2, h * 0.42, w, 0.035);
      b(w - 0.13, 1.05, 0.03, 0.34, laiton, 0.05, 0.03); b(w - 0.13, 1.05, 0.03, 0.34, laiton, -0.05, 0.03);
      const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), verre);
      v.position.set(w / 2, h / 2, 0);
      g.add(v);
      return g;
    };
    const simple = (salle: SalleId, x: number, z: number, w: number, axe: "x" | "z") => {
      const o = vantail(w - 0.04, 2.33);
      const base = axe === "x" ? 0 : -Math.PI / 2, sens = axe === "x" ? 1 : 1;
      o.position.set(axe === "x" ? x - w / 2 + 0.02 : x, 0.02, axe === "x" ? z : z - w / 2 + 0.02);
      this.g.add(o);
      const regle = (k: number) => { o.rotation.y = base + sens * k * 1.5; };
      regle(0);
      this.portes.push({ salle, x, z, o, ouvre: 0, vers: 0, regle });
    };
    simple("planning", -13.2, -4, 1.5, "x"); simple("direction", -6.6, -4, 1.5, "x"); simple("facturation", -0.1, -4, 1.5, "x"); simple("equipe", 6.8, -4, 1.5, "x");
    simple("pieces", 8, 0.2, 1.5, "z"); simple("conformite", 8, 4.4, 1.5, "z"); simple("clients", 8, 9.2, 1.7, "z");
    // Entrée des clients : deux vantaux coulissants.
    const a = vantail(1.08, 2.46), b = vantail(1.08, 2.46);
    b.rotation.y = Math.PI;
    this.g.add(a, b);
    const glisse = (k: number) => { a.position.set(12.3 - k * 1.0, 0.02, 12.05); b.position.set(14.5 + k * 1.0, 0.02, 11.95); };
    glisse(0);
    this.portes.push({ salle: "rue", x: 13.4, z: 12, o: a, ouvre: 0, vers: 0, regle: glisse });
    const lames = texture(256, 256, (c) => {
      c.fillStyle = "#1b5540"; c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 5; y++) { c.fillStyle = "rgba(0,0,0,.4)"; c.fillRect(0, y * 51.2, 256, 3); c.fillStyle = "rgba(255,255,255,.14)"; c.fillRect(0, y * 51.2 + 3, 256, 2); for (let k = 1; k < 5; k++) { c.fillStyle = "rgba(0,0,0,.09)"; c.fillRect(0, y * 51.2 + k * 10, 256, 2); } }
      for (let x = 0; x < 5; x++) { const g = c.createLinearGradient(0, 108, 0, 150); g.addColorStop(0, "#b9cfd2"); g.addColorStop(1, "#6d8a90"); c.fillStyle = "#0d1a15"; c.fillRect(8 + x * 49, 106, 43, 44); c.fillStyle = g; c.fillRect(11 + x * 49, 109, 37, 38); }
    });
    const mp = this.e.matiere(new THREE.MeshStandardMaterial({ map: lames, roughness: 0.45, metalness: 0.15 }), "dehors", "porte", true);
    BAIES.forEach((x) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.4, 0.07).translate(0, -1.7, 0), mp);
      m.position.set(x, 3.42, 11.85);
      m.castShadow = true;
      this.haut.add(m);
      this.portes.push({ salle: "rue", x, z: 12, o: m, ouvre: 0, vers: 0, regle: (k) => { m.scale.y = 1 - k * 0.93; } });
    });
  }

  animer(dt: number) {
    for (const p of this.portes) {
      if (p.ouvre === p.vers) continue;
      const v = (p.salle === "rue" ? 0.75 : 1.5) * dt;
      p.ouvre += Math.sign(p.vers - p.ouvre) * Math.min(Math.abs(p.vers - p.ouvre), v);
      p.regle(p.ouvre * p.ouvre * (3 - 2 * p.ouvre));
    }
  }
}

/** Bras mobiles d'un pont : on règle la hauteur, la voiture suit. */
export function brasDePont(id: "pont1" | "pont2" | "pont3", p: { x: number; z: number }, e: Eclairage) {
  const l = new Lot();
  const jaune = "#c08a1c", noir = "#141716";
  if (id === "pont3") {
    for (const s of [-1, 1]) l.boite("#1a4a38", s * 0.66, 0, 0.05, 0.5, 0.11, 4.7, { r: 0.015 });
    for (const z of [-2.4, 2.5]) l.boite(jaune, 0, -0.03, z, 3.0, 0.11, 0.18, { r: 0.015 });
  } else {
    for (const s of [-1, 1]) {
      l.boite(jaune, s * 1.42, -0.02, 0, 0.16, 0.42, 0.46, { r: 0.02 });
      for (const z of [-1, 1]) { l.boite(jaune, s * 1.0, 0, z * 0.5, 0.98, 0.09, 0.12, { r: 0.015, ry: s * z * 0.85 }); l.tube(noir, s * 0.62, 0.07, z * 0.9, 0.08, 0.07, { n: 16 }); }
    }
  }
  const m = l.maille(e.matiere(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.15 }), "sonde", "bras"));
  m.position.set(p.x, 0.08, p.z);
  return m;
}

function interfaceEcran(k: number) {
  return texture(256, 150, (c) => {
    c.fillStyle = "#f4f0e6"; c.fillRect(0, 0, 256, 150);
    c.fillStyle = "#0F3B2C"; c.fillRect(0, 0, 46, 150);
    c.fillStyle = "#C9A45C"; c.beginPath(); c.arc(23, 18, 8, 0, 7); c.fill();
    c.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 6; i++) c.fillRect(10, 40 + i * 14, 26, 4);
    if (k === 0) for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { c.fillStyle = ["#7A2230", "#C8322B", "#7FA65A", "#5C86A6", "#d8ceb8"][(i * 3 + j) % 5]; c.beginPath(); c.roundRect(56 + i * 39, 24 + j * 29, 35, 22, 4); c.fill(); }
    if (k === 1) { [44, 62, 52, 78, 70, 92].forEach((h, i) => { c.fillStyle = i === 5 ? "#C9A45C" : "#1E5B44"; c.fillRect(62 + i * 30, 132 - h, 20, h); }); }
    if (k === 2) for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? "#e9e2d2" : "#ffffff"; c.fillRect(56, 18 + i * 18, 190, 16); c.fillStyle = "#59645e"; c.fillRect(62, 24 + i * 18, 60 + (i * 23) % 50, 4); c.fillStyle = i === 2 ? "#9B2C2C" : "#1E5B44"; c.fillRect(210, 23 + i * 18, 28, 6); }
  });
}

/** Le tableau mural de la salle Planning, redessiné à partir du vrai planning. */
export function tableauPlanning() {
  const cv = document.createElement("canvas");
  cv.width = 1536;
  cv.height = 640;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const m = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 2.29), new THREE.MeshBasicMaterial({ map: tex, color: "#e9e9e9" }));
  const dos = new THREE.Mesh(new THREE.BoxGeometry(5.62, 2.41, 0.05), new THREE.MeshStandardMaterial({ color: "#0c1512", roughness: 0.3 }));
  dos.position.z = -0.03;
  m.add(face, dos);
  m.position.set(-14.5, 1.75, -11.8);
  const maj = (s: Semaine, jour: number) => {
    const c = cv.getContext("2d")!;
    c.setTransform(1.5, 0, 0, 1.5, 0, 0);
    c.fillStyle = "#0b2a20"; c.fillRect(0, 0, 1024, 427);
    const X = 160, L = 168, Y = 66, H = 68;
    c.fillStyle = "rgba(201,164,92,.2)"; c.beginPath(); c.roundRect(X + jour * L, 14, L, 400, 14); c.fill();
    c.textBaseline = "middle";
    JOURS.forEach((j, i) => { c.font = "700 26px Archivo, Arial, sans-serif"; c.fillStyle = i === jour ? "#E9C987" : "#B9D3C6"; c.fillText(j, X + 14 + i * L, 40); });
    EQUIPE.forEach((t, i) => {
      c.fillStyle = "#EDF3EE"; c.font = "600 24px Inter, Arial, sans-serif"; c.fillText(t.nom, 26, Y + H / 2 + i * H);
      s[t.id].forEach((a, j) => {
        const v = voiture(a.voiture);
        c.fillStyle = a.lieu === "absent" ? "rgba(255,255,255,.07)" : v ? v.couleur : "#3d7a62";
        c.globalAlpha = a.attente ? 0.55 : 1;
        c.beginPath(); c.roundRect(X + 7 + j * L, Y + 7 + i * H, L - 14, H - 14, 10); c.fill();
        c.fillStyle = "rgba(255,255,255,.22)"; c.fillRect(X + 16 + j * L, Y + H - 18 + i * H, (L - 32) * 0.6, 3);
        c.globalAlpha = 1;
      });
    });
    tex.needsUpdate = true;
  };
  return { m, maj };
}

/** Ce qu'un écran flottant résume : un chiffre, une phrase, quelques barres. */
export type { Resume } from "@/lib/atelier/resumes";

/** Écran de lumière flottant à côté d'un agent. */
export class EcranFlottant {
  readonly o = new THREE.Group();
  private cv = document.createElement("canvas");
  private tex: THREE.CanvasTexture;
  private mat: THREE.MeshBasicMaterial;
  private ref = "";
  /** 0 = replié, 1 = déployé. */
  vers = 1;
  private k = 0;

  constructor(private couleur: string, p: [number, number, number], cap: number, large = 1.15) {
    this.cv.width = 768;
    this.cv.height = 512;
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    // Légère courbure, comme un écran panoramique.
    const R = large * 1.6, a = large / R;
    const geo = new THREE.CylinderGeometry(R, R, large * 0.667, 20, 1, true, Math.PI - a / 2, a).translate(0, 0, R);
    geo.scale(-1, 1, 1);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    this.o.add(new THREE.Mesh(geo, this.mat));
    this.o.position.set(...p);
    this.o.rotation.y = cap;
  }

  dessine(r: Resume) {
    const cle = JSON.stringify(r);
    if (cle === this.ref) return;
    this.ref = cle;
    const c = this.cv.getContext("2d")!;
    c.clearRect(0, 0, 768, 512);
    const f = c.createLinearGradient(0, 0, 0, 512);
    f.addColorStop(0, "rgba(9,44,33,.86)"); f.addColorStop(1, "rgba(9,44,33,.62)");
    c.fillStyle = f; c.beginPath(); c.roundRect(8, 8, 752, 496, 34); c.fill();
    c.strokeStyle = r.alerte ? "#F0A08C" : "#A9F2D0"; c.lineWidth = 4; c.stroke();
    c.fillStyle = "#A9F2D0"; c.font = "600 34px 'IBM Plex Mono', monospace"; c.fillText(r.titre.toUpperCase(), 48, 78);
    c.fillStyle = r.alerte ? "#FFC9B8" : "#FFF6E0"; c.font = "700 118px Archivo, Arial, sans-serif"; c.fillText(r.valeur, 44, 208, 680);
    c.fillStyle = "rgba(255,255,255,.86)"; c.font = "500 36px Inter, Arial, sans-serif";
    let ligne = "", y = 268;
    for (const m of r.detail.split(" ")) { if (c.measureText(ligne + m).width > 660) { c.fillText(ligne, 48, y); ligne = ""; y += 46; } ligne += m + " "; }
    c.fillText(ligne, 48, y);
    const n = r.barres.length, w = 660 / Math.max(1, n);
    r.barres.forEach((b, i) => { c.fillStyle = i === n - 1 ? "#E9C987" : "rgba(169,242,208,.6)"; const h = Math.max(6, b * 118); c.beginPath(); c.roundRect(48 + i * w, 468 - h, w - 12, h, 7); c.fill(); });
    this.tex.needsUpdate = true;
  }

  anime(t: number, dt: number) {
    this.k += (this.vers - this.k) * Math.min(1, dt * 5);
    this.o.visible = this.k > 0.02;
    this.o.scale.set(0.6 + 0.4 * this.k, this.k, 1);
    this.mat.opacity = this.k * (0.94 + Math.sin(t * 1.3) * 0.03);
  }
}
