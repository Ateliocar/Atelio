import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EQUIPE, GARDIENNAGE, situation, VOITURES, type LieuId, type PlaceVoiture, type PosteId, type Semaine, type Technicien } from "@/lib/atelier/donnees";
import { moment, type EtatArticle, type Moment } from "@/lib/atelier/suivi";
import { SALLES, type SalleId } from "@/lib/atelier/salles";
import { BAC, brasDePont, circuit, construireDecor, longueurCircuit, placeAttente, PLACES, POINTS, tableauPlanning, ZONES } from "./decor";
import { adouci } from "./outils";
import { Compagnon, GESTES, Personne, type Geste } from "./personnes";
import { creerCamionnette, creerVoiture } from "./voitures";

export type Vue = "ensemble" | "technicien" | "voiture" | SalleId;
export type Cible = { type: "salle" | "tech" | "voiture"; id: string };
export type Options = {
  /** decor : la scène accompagne une page, on ne la manipule pas. */
  mode: "complet" | "decor";
  vue?: Vue;
  auClic?: (c: Cible | null) => void;
  /** Une voiture a été déposée à la main sur un poste. */
  auDepot?: (voiture: string, poste: PosteId) => void;
  /** Part de l'écran cachée par un panneau : la scène se recentre à côté. */
  marge?: { droite?: number; bas?: number };
};

type Pt = [number, number];
const HAUT = { pont1: 1.35, pont2: 1.6, pont3: 0.75 } as const;
type PontId = keyof typeof HAUT;
const estPont = (p: string): p is PontId => p in HAUT;

/** Avance le long d'une ligne brisée à vitesse constante. */
class Trajet {
  private d = 0;
  private longueurs: number[] = [];
  readonly total: number;
  get fini() {
    return this.d >= this.total;
  }
  constructor(private pts: Pt[], private vitesse: number) {
    for (let i = 1; i < pts.length; i++) this.longueurs.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    this.total = this.longueurs.reduce((a, b) => a + b, 0);
  }
  avance(dt: number) {
    this.d = Math.min(this.total, this.d + dt * this.vitesse);
    let r = this.d;
    for (let i = 0; i < this.longueurs.length; i++) {
      const L = this.longueurs[i];
      if (r <= L || i === this.longueurs.length - 1) {
        const k = L ? r / L : 1;
        const [a, b] = [this.pts[i], this.pts[i + 1]];
        return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, cap: L ? Math.atan2(-(b[1] - a[1]), b[0] - a[0]) : null, fini: this.d >= this.total };
      }
      r -= L;
    }
    const f = this.pts[this.pts.length - 1];
    return { x: f[0], z: f[1], cap: null as number | null, fini: true };
  }
}

const tourne = (de: number, vers: number, k: number) => de + Math.atan2(Math.sin(vers - de), Math.cos(vers - de)) * Math.min(1, k);

type VoitureVive = { obj: THREE.Group; place: PlaceVoiture | null; cle: string; trajet: Trajet | null; capFinal: number; pont: PontId | null };
type Lieu = LieuId | "pause";
type TechVif = { p: Personne; lieu: string; trajet: Trajet | null; cap: number; geste: Geste; visible: boolean };
type AgentVif = { c: Compagnon; trajet: Trajet | null; cap: number; repos: Pt };

export class MoteurAtelier {
  private rendu: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(26, 1, 1, 400);
  private ctrl: OrbitControls;
  private voitures = new Map<string, VoitureVive>();
  private techs = new Map<string, TechVif>();
  private agents = new Map<SalleId, AgentVif>();
  private bras = {} as Record<PontId, { m: THREE.Object3D; h: number; vers: number }>;
  private passants: { o: THREE.Group; s: number; v: number; dec: number; sens: number }[] = [];
  private tableau = tableauPlanning();
  private etiquettes: Map<string, HTMLElement> = new Map();
  private cibles: THREE.Mesh[] = [];
  private etincelles: THREE.Points;
  private lueur = new THREE.PointLight("#FFE2A0", 0, 6, 1.6);
  private brume: THREE.Points;
  private surbrillance: THREE.Mesh;
  private t = 0;
  private avant = 0;
  private boucle = 0;
  private actif = false;
  private aVoir = true;
  private vue: Vue = "ensemble";
  private vol: { t: number; duree: number; p0: THREE.Vector3; p1: THREE.Vector3; c0: THREE.Vector3; c1: THREE.Vector3 } | null = null;
  private marge = { droite: 0, bas: 0 };
  private taille = { w: 1, h: 1 };
  private lent = 0;
  private dpr: number;
  private image = 0;
  private premiere = true;
  private observateurs: { disconnect(): void }[] = [];
  private nettoyage: (() => void)[] = [];
  private promenade = false;
  private soleil!: THREE.DirectionalLight;
  private ciel!: THREE.HemisphereLight;
  private lampes: THREE.PointLight[] = [];
  private bacs: THREE.Mesh[] = [];
  private nuit: THREE.Material[] = [];
  private pietons: { p: Personne; s: number; v: number; dec: number }[] = [];
  private oiseaux = new THREE.Group();
  private camion = creerCamionnette();
  private tournee: { t: Trajet; attente: number; retour: boolean } | null = null;
  private moment: Moment = "travail";
  private donnees: { semaine: Semaine; jour: number } | null = null;
  private reperes = new Map<PosteId, THREE.Mesh>();
  readonly calme: boolean;
  private leger: boolean;

  constructor(private hote: HTMLElement, private o: Options) {
    this.calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.leger = matchMedia("(max-width: 820px)").matches || (navigator.hardwareConcurrency || 8) <= 4;
    this.rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.dpr = Math.min(devicePixelRatio || 1, this.leger ? 1.6 : 2);
    this.rendu.setPixelRatio(this.dpr);
    this.rendu.toneMapping = THREE.NeutralToneMapping;
    this.rendu.toneMappingExposure = 1.02;
    this.rendu.shadowMap.enabled = true;
    this.rendu.shadowMap.type = THREE.PCFShadowMap;
    this.rendu.shadowMap.autoUpdate = false;
    const cv = this.rendu.domElement;
    cv.style.cssText = "display:block;width:100%;height:100%;outline:none";
    cv.setAttribute("aria-hidden", "true");
    hote.appendChild(cv);

    const pm = new THREE.PMREMGenerator(this.rendu);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.36;
    pm.dispose();
    this.ciel = new THREE.HemisphereLight("#FFFDF5", "#A9B79A", 0.62);
    this.scene.add(this.ciel);
    const soleil = new THREE.DirectionalLight("#FFEFD0", 3.3);
    soleil.position.set(38, 44, 22);
    soleil.castShadow = true;
    soleil.shadow.mapSize.setScalar(this.leger ? 2048 : 4096);
    Object.assign(soleil.shadow.camera, { left: -48, right: 48, top: 40, bottom: -40, near: 10, far: 130 });
    soleil.shadow.bias = -0.0004;
    soleil.shadow.normalBias = 0.05;
    soleil.shadow.radius = 4;
    this.scene.add(soleil);
    this.soleil = soleil;
    // Lumières intérieures : éteintes le jour, elles prennent le relais le soir.
    for (const [x, z] of [[-9, 5], [3, 4], [-7, -8], [13, 5]]) {
      const l = new THREE.PointLight("#FFDDA6", 0, 26, 1.25);
      l.position.set(x, 5.4, z);
      this.lampes.push(l);
      this.scene.add(l);
    }

    const decor = construireDecor(this.leger);
    this.bacs = decor.bacs;
    this.nuit = decor.nuit;
    this.scene.add(decor.g, this.tableau.m);
    this.camion.visible = false;
    this.scene.add(this.camion);
    this.peuplerQuartier();
    for (const id of ["pont1", "pont2", "pont3"] as const) {
      const m = brasDePont(id);
      this.bras[id] = { m, h: 0, vers: 0 };
      this.scene.add(m);
    }
    GARDIENNAGE.forEach((v, i) => {
      const c = creerVoiture(v.silhouette, v.couleur);
      const col = i % 2, rang = Math.floor(i / 2);
      c.position.set(col ? 30 : 22.8, 0.04, 7.55 - rang * 2.9);
      c.rotation.y = col ? 0 : Math.PI;
      this.scene.add(c);
    });
    (["mini", "coccinelle", "gti", "quatrelle", "coupe", "deuxpattes"] as const).slice(0, this.leger ? 4 : 6).forEach((s, i) => {
      const c = creerVoiture(s, ["#E4BC6B", "#8FB8C4", "#F3EEDF", "#B7673E", "#3E6B4C", "#C4675B"][i]);
      const sens = i % 2 ? -1 : 1;
      this.passants.push({ o: c, s: i * 41, v: 5.5 * sens, dec: sens > 0 ? -1.3 : 1.3, sens });
      this.scene.add(c);
    });
    for (const t of EQUIPE) {
      const p = new Personne(t);
      p.corps.visible = false;
      this.scene.add(p.corps);
      this.techs.set(t.id, { p, lieu: "absent", trajet: null, cap: 0, geste: GESTES[t.metier], visible: false });
    }
    for (const s of SALLES) {
      const c = new Compagnon(s.couleur);
      const r = POINTS[s.id].agent;
      c.corps.position.set(r[0], 0.03, r[1]);
      c.corps.rotation.y = -1.05;
      this.scene.add(c.corps);
      this.agents.set(s.id, { c, trajet: null, cap: -1.05, repos: r });
      const z = ZONES[s.id];
      const zone = new THREE.Mesh(new THREE.BoxGeometry(z.w, 0.3, z.d), new THREE.MeshBasicMaterial({ visible: false }));
      zone.position.set(z.x, 0.1, z.z);
      zone.userData = { type: "salle", id: s.id };
      this.cibles.push(zone);
      this.scene.add(zone);
    }
    this.surbrillance = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#E4BC6B", transparent: true, opacity: 0, depthWrite: false }));
    this.surbrillance.rotation.x = -Math.PI / 2;
    this.surbrillance.position.y = 0.06;
    this.scene.add(this.surbrillance);

    const pts = (n: number, couleur: string, taille: number, op: number) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3).fill(-50), 3));
      const cv2 = document.createElement("canvas");
      cv2.width = cv2.height = 32;
      const c = cv2.getContext("2d")!;
      const d = c.createRadialGradient(16, 16, 0, 16, 16, 16);
      d.addColorStop(0, "rgba(255,255,255,1)");
      d.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = d;
      c.fillRect(0, 0, 32, 32);
      const p = new THREE.Points(g, new THREE.PointsMaterial({ color: couleur, size: taille, map: new THREE.CanvasTexture(cv2), transparent: true, opacity: op, depthWrite: false }));
      p.frustumCulled = false;
      p.visible = false;
      this.scene.add(p);
      return p;
    };
    this.etincelles = pts(46, "#FFC34D", 0.2, 1);
    this.brume = pts(34, "#F3F6EC", 0.75, 0.3);
    this.scene.add(this.lueur);

    this.ctrl = new OrbitControls(this.camera, cv);
    this.ctrl.enableDamping = !this.calme;
    this.ctrl.dampingFactor = 0.08;
    this.ctrl.enabled = o.mode === "complet";
    this.ctrl.minPolarAngle = 0.35;
    this.ctrl.maxPolarAngle = 1.18;
    this.ctrl.minAzimuthAngle = -0.75;
    this.ctrl.maxAzimuthAngle = 1.35;
    this.ctrl.minDistance = 16;
    this.ctrl.screenSpacePanning = false;
    this.ctrl.zoomToCursor = true;
    if (o.mode === "decor") {
      // La page garde le défilement au doigt et à la molette.
      cv.style.pointerEvents = "none";
      cv.style.touchAction = "auto";
    }
    this.ctrl.addEventListener("start", () => { this.vol = null; this.promenade = false; });
    this.ctrl.addEventListener("change", () => {
      this.ctrl.target.x = THREE.MathUtils.clamp(this.ctrl.target.x, -26, 28);
      this.ctrl.target.z = THREE.MathUtils.clamp(this.ctrl.target.z, -14, 20);
      if (this.calme) this.demande();
    });

    if (o.mode === "complet") this.brancherSouris(cv);
    this.marge = { droite: o.marge?.droite ?? 0, bas: o.marge?.bas ?? 0 };
    const ro = new ResizeObserver(() => this.retaille());
    ro.observe(hote);
    const io = new IntersectionObserver((e) => { this.aVoir = e[0].isIntersecting; this.relance(); });
    io.observe(hote);
    this.observateurs.push(ro, io);
    const vis = () => this.relance();
    document.addEventListener("visibilitychange", vis);
    this.nettoyage.push(() => document.removeEventListener("visibilitychange", vis));
    this.vue = o.vue ?? "ensemble";
    this.retaille();
    this.promenade = o.mode === "decor" && !this.calme;
    if (o.mode === "complet" && !this.calme) {
      // Arrivée : on descend du ciel vers l'atelier.
      this.camera.position.sub(this.ctrl.target).multiplyScalar(1.9).add(this.ctrl.target).add(new THREE.Vector3(0, 60, 0));
      this.viser(this.vue);
      if (this.vol) this.vol.duree = 2.8;
    }
  }

  /* ---------- Données ---------- */

  majPlanning(semaine: Semaine, jour: number) {
    this.donnees = { semaine, jour };
    const sit = situation(semaine, jour);
    this.tableau.maj(semaine, jour);
    const saut = this.premiere || this.calme;
    let attente = 0;
    const presentes = new Set<string>();
    for (const v of sit.voitures) {
      presentes.add(v.voiture.id);
      const rang = v.place === "attente" ? attente++ : 0;
      this.placerVoiture(v.voiture.id, v.place, rang, saut);
    }
    for (const [id, v] of this.voitures) if (!presentes.has(id)) { v.obj.visible = false; v.cle = ""; v.place = null; v.pont = null; v.trajet = null; }
    for (const id of ["pont1", "pont2", "pont3"] as const) {
      const occupe = sit.voitures.find((v) => v.place === id);
      const travail = this.moment === "travail" && sit.techniciens.some((t) => t.aff.lieu === id);
      this.bras[id].vers = occupe ? (travail ? HAUT[id] : 0.35) : 0;
      if (saut) this.bras[id].h = this.bras[id].vers;
    }
    const compte: Partial<Record<Lieu, number>> = {};
    for (const { tech, aff } of sit.techniciens) {
      const lieu: Lieu = aff.lieu === "absent" || this.moment === "avant" || this.moment === "apres" ? "absent" : this.moment === "pause" ? "pause" : aff.lieu;
      const n = (compte[lieu] = (compte[lieu] ?? 0) + 1) - 1;
      this.placerTech(tech.id, lieu, n, saut);
    }
    // Un client est reçu quand quelqu'un tient l'accueil.
    this.placerTech("client", this.moment === "travail" && compte.accueil ? "accueil" : "absent", 1, saut);
    this.premiere = false;
    this.demande();
  }

  private placerVoiture(id: string, place: PlaceVoiture, rang: number, saut: boolean) {
    let v = this.voitures.get(id);
    if (!v) {
      const d = VOITURES.find((x) => x.id === id)!;
      const obj = creerVoiture(d.silhouette, d.couleur);
      const boite = new THREE.Mesh(new THREE.BoxGeometry(4, 1.7, 1.9), new THREE.MeshBasicMaterial({ visible: false }));
      boite.position.y = 0.8;
      boite.userData = { type: "voiture", id };
      obj.add(boite);
      this.cibles.push(boite);
      this.scene.add(obj);
      v = { obj, place: null, cle: "", trajet: null, capFinal: 0, pont: null };
      this.voitures.set(id, v);
    }
    const cle = place + rang;
    if (v.cle === cle) return;
    const but = place === "attente" ? placeAttente(rang) : PLACES[place];
    const depuis = v.place;
    v.obj.visible = true;
    v.capFinal = but.cap;
    v.cle = cle;
    v.place = place;
    if (saut || !depuis) {
      v.obj.position.set(but.x, 0.04, but.z);
      v.obj.rotation.y = but.cap;
      v.trajet = null;
      v.pont = estPont(place) ? place : null;
      return;
    }
    // Les voitures passent par les portes, puis par la cour.
    const p = v.obj.position;
    const sortie = (q: string, x: number, z: number): Pt[] => (estPont(q) ? [[x, z], [x, 15.4]] : q === "cabine" ? [[x, z], [-10.1, z], [-10.1, 15.4]] : q === "attente" ? [[x, z], [-20, z], [-20, 15.4]] : [[x, z]]);
    v.pont = null;
    v.trajet = new Trajet([...sortie(depuis, p.x, p.z), ...sortie(place, but.x, but.z).reverse()], 7);
  }

  private placerTech(id: string, lieu: Lieu, n: number, saut: boolean) {
    const t = this.techs.get(id)!;
    const cle = lieu + n;
    if (t.lieu === cle) return;
    const VEST: Pt = id === "client" ? [13.4, 18.8] : [6.8, -5.4];
    const poste: Record<Exclude<Lieu, "absent">, { p: Pt; cap: number }> = {
      pont1: { p: [-12.3, 9 - n * 3], cap: Math.PI },
      pont2: { p: [-5.3, 9 - n * 3], cap: Math.PI },
      pont3: { p: [2.1, 7.4 + n * 1.3], cap: Math.PI },
      cabine: { p: [-13.6 + n * 1.4, 1.85], cap: Math.PI / 2 },
      etabli: { p: [-4.6 + n * 1.5, 1.25], cap: Math.PI / 2 },
      accueil: { p: [13.4 + n * 0.9, 8.5], cap: -1.2 },
      pause: { p: [8 + Math.cos(n * 1.26 + 0.5) * 1.5, -8.2 - Math.sin(n * 1.26 + 0.5) * 1.5], cap: n * 1.26 + 0.5 + Math.PI },
      cour: { p: [12.4 + n, 13.7], cap: -Math.PI / 2 },
    };
    const depuis = t.p.corps.visible ? ([t.p.corps.position.x, t.p.corps.position.z] as Pt) : VEST;
    t.lieu = cle;
    t.visible = lieu !== "absent";
    const but = lieu === "absent" ? { p: VEST, cap: 0 } : poste[lieu];
    t.cap = but.cap;
    if (saut) {
      t.p.corps.visible = t.visible;
      t.p.corps.position.set(but.p[0], 0.03, but.p[1]);
      t.p.corps.rotation.y = but.cap;
      t.trajet = null;
      t.p.geste = lieu === "pause" ? "attend" : t.geste;
      return;
    }
    if (!t.visible && !t.p.corps.visible) return;
    t.p.corps.visible = true;
    t.p.geste = "marche";
    t.trajet = new Trajet(chemin(depuis, but.p), 3.2);
  }

  /* ---------- Heure du jour ---------- */

  /** Règle la lumière et la présence de l'équipe sur l'heure donnée (7,5 à 20). */
  majHeure(h: number) {
    const lerp = THREE.MathUtils.lerp, borne = THREE.MathUtils.clamp;
    // 0 = plein jour, 1 = nuit tombée (coucher du soleil vers 17 h en décembre).
    const soir = borne((h - 16) / 2.6, 0, 1), aube = borne((9 - h) / 1.8, 0, 1);
    const n = Math.max(soir, aube * 0.55);
    const course = borne((h - 8) / 9, 0, 1);
    this.soleil.position.set(lerp(52, -10, course), lerp(24, 46, Math.sin(course * Math.PI)), lerp(16, 34, course));
    this.soleil.color.set("#FFEFD0").lerp(new THREE.Color("#FF9F5A"), borne(n * 1.7, 0, 1) * 0.75);
    if (n > 0.8) this.soleil.color.lerp(new THREE.Color("#8FA8D8"), (n - 0.8) * 5);
    this.soleil.intensity = lerp(3.3, 0.55, n);
    this.ciel.color.set("#FFFDF5").lerp(new THREE.Color("#7F94C4"), n);
    this.ciel.intensity = lerp(0.62, 0.5, n);
    this.scene.environmentIntensity = lerp(0.36, 0.1, n);
    this.lampes.forEach((l) => (l.intensity = borne(n * 1.4 - 0.3, 0, 1) * 34));
    for (const m of this.nuit) {
      const k = borne(n * 1.6 - 0.35, 0, 1);
      if (m instanceof THREE.MeshStandardMaterial) m.emissiveIntensity = k * 1.8;
      else m.opacity = k * 0.55;
    }
    const nouveau = moment(h);
    if (nouveau !== this.moment) {
      this.moment = nouveau;
      if (this.donnees) this.majPlanning(this.donnees.semaine, this.donnees.jour);
    }
    this.demande();
    return n;
  }

  /** Couleur des bacs de la réserve selon le stock du jour. */
  majStock(l: EtatArticle[]) {
    const e = new Map(l.map((a) => [a.nom, a.etat]));
    for (const b of this.bacs) (b.material as THREE.MeshStandardMaterial).color.set(BAC[e.get(b.userData.article) ?? "ok"]);
    this.demande();
  }

  /** La camionnette entre dans la cour, livre, puis repart. */
  livraison() {
    if (this.tournee || this.calme) return;
    this.camion.position.set(-2, 0.04, 25.3);
    this.camion.rotation.y = 0;
    this.camion.visible = true;
    this.tournee = { t: new Trajet([[-2, 25.3], [5.6, 25.3], [6.4, 22], [6.6, 17.4], [9, 16.8], [18, 16.8]], 6), attente: 4.5, retour: false };
  }

  private peuplerQuartier() {
    const tenue = (id: string, cheveux: string, peau: string): Technicien => ({ id, nom: "", sub: "", metier: "direction", cheveux, peau });
    [tenue("p1", "#3A2C24", "#C68F6B"), tenue("lea", "#B98A4E", "#F0C9AC"), tenue("p3", "#8C8781", "#EBC3A3"), tenue("p4", "#1F1A18", "#A46E4C")].slice(0, this.leger ? 2 : 4).forEach((t, i) => {
      const p = new Personne(t, ["#3F6C87", "#9B2C2C", "#5C6F2E", "#C9A45C"][i]);
      p.geste = "marche";
      this.scene.add(p.corps);
      this.pietons.push({ p, s: 30 + i * 47, v: i % 2 ? -1.25 : 1.15, dec: i % 2 ? 3 : -3 });
    });
    const client = new Personne(tenue("client", "#5A3B28", "#EBC3A3"), "#3F6C87");
    client.corps.visible = false;
    this.scene.add(client.corps);
    this.techs.set("client", { p: client, lieu: "absent0", trajet: null, cap: 0, geste: "attend", visible: false });
    const aile = new THREE.BufferGeometry();
    aile.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0, -0.35, 0.06, 0.95, 0.25, 0, 0.12]), 3));
    aile.computeVertexNormals();
    const plume = new THREE.MeshBasicMaterial({ color: "#46524B", side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
      const o = new THREE.Group();
      const a = new THREE.Mesh(aile, plume), b = new THREE.Mesh(aile, plume);
      b.scale.z = -1;
      o.add(a, b);
      this.oiseaux.add(o);
    }
    this.scene.add(this.oiseaux);
  }

  private vieDuQuartier(dt: number, t: number) {
    for (const q of this.pietons) {
      q.s += q.v * dt;
      const c = circuit(q.s, q.dec);
      q.p.corps.position.set(c.x, 0.05, c.z);
      q.p.corps.rotation.y = c.cap + (q.v < 0 ? Math.PI : 0);
      q.p.anime(t * 0.62);
      q.p.corps.position.y += 0.02;
    }
    this.oiseaux.children.forEach((o, i) => {
      const a = t * 0.16 + i * 0.09;
      o.position.set(Math.cos(a) * (24 + i) - 4, 15 + Math.sin(t * 0.4 + i) * 0.8 + (i % 3), Math.sin(a) * 17 - 6 + i);
      o.rotation.y = -a - Math.PI / 2;
      const b = Math.sin(t * 9 + i * 1.7) * 0.6;
      o.children[0].rotation.x = -b;
      o.children[1].rotation.x = b;
    });
    const k = this.tournee;
    if (!k) return;
    if (k.t.fini) {
      k.attente -= dt;
      if (k.attente > 0) return;
      if (k.retour) { this.camion.visible = false; this.tournee = null; return; }
      k.retour = true;
      k.attente = 0;
      k.t = new Trajet([[18, 16.8], [18, 18], [9, 18], [6, 19.5], [5.4, 22.7], [1, 22.7], [-24, 22.7]], 6);
    }
    const q = k.t.avance(dt);
    this.camion.position.set(q.x, 0.04, q.z);
    if (q.cap !== null) this.camion.rotation.y = tourne(this.camion.rotation.y, q.cap, dt * 4);
  }

  /* ---------- Agents ---------- */

  /** Un agent traverse l'atelier pour aller voir un collègue, puis rentre. */
  async visite(de: SalleId, vers: SalleId, surPlace: () => Promise<void>) {
    const a = this.agents.get(de)!;
    const b = this.agents.get(vers)!;
    if (de !== vers && !this.calme) await this.mener(a, cheminAgent(de, vers), Math.atan2(-(b.repos[1] - POINTS[vers].visite[1]), b.repos[0] - POINTS[vers].visite[0]));
    a.c.parle = b.c.parle = true;
    await surPlace();
    a.c.parle = b.c.parle = false;
    if (de !== vers && !this.calme) await this.mener(a, cheminAgent(de, vers).reverse(), -1.05);
  }

  private mener(a: AgentVif, pts: Pt[], cap: number) {
    const p = a.c.corps.position;
    a.trajet = new Trajet([[p.x, p.z], ...pts.slice(1)], 5.2);
    a.cap = cap;
    return new Promise<void>((ok) => {
      const v = setInterval(() => { if (!a.trajet) { clearInterval(v); ok(); } }, 80);
      this.nettoyage.push(() => clearInterval(v));
    });
  }

  parle(id: SalleId, oui: boolean) {
    this.agents.get(id)!.c.parle = oui;
  }

  /* ---------- Caméra ---------- */

  regler(marge: { droite?: number; bas?: number }) {
    this.marge = { droite: marge.droite ?? 0, bas: marge.bas ?? 0 };
    this.decaler();
    this.viser(this.vue);
  }

  viser(vue: Vue, immediat = false) {
    this.vue = vue;
    const { c, p } = this.cadrage(vue);
    this.promenade = this.o.mode === "decor" && !this.calme;
    if (immediat || this.calme) {
      this.ctrl.target.copy(c);
      this.camera.position.copy(p);
      this.camera.lookAt(c);
      this.vol = null;
      this.demande();
      return;
    }
    this.vol = { t: 0, duree: 1.5, p0: this.camera.position.clone(), p1: p, c0: this.ctrl.target.clone(), c1: c };
  }

  private cadrage(vue: Vue) {
    let c = new THREE.Vector3(1.5, 0, 1.6), larg = 78, prof = 50, az = 0.5, el = 0.74;
    if (vue === "technicien") { c.set(-11.6, 0.9, 7.2); larg = 10.5; prof = 6; az = 1.02; el = 0.6; }
    else if (vue === "voiture") { c.set(12.6, 0.8, 11.6); larg = 15; prof = 9; az = 0.35; el = 0.5; }
    else if (vue !== "ensemble") {
      const z = ZONES[vue];
      c.set(z.x, 0.4, z.z);
      larg = z.w * 1.2 + 2; prof = z.d * 1.1 + 2; az = 0.42; el = 0.82;
    }
    if (vue === "ensemble" && this.o.mode === "complet" && this.taille.w < 560) c.set(-0.5, 0, 0.5); // téléphone : on cadre le bâtiment
    if (vue === "ensemble" && this.o.mode === "decor") c.set(1.5, -1, 2.2); // plateau entier, socle compris
    const w = this.taille.w * (1 - this.marge.droite), h = this.taille.h * (1 - this.marge.bas);
    const tan = Math.tan((this.camera.fov * Math.PI) / 360);
    // Encombrement vu de biais, ramené à la hauteur d'image disponible.
    const horiz = larg * Math.cos(az) + prof * Math.sin(az) * 0.8;
    const vert = (prof * Math.cos(az) + larg * Math.sin(az) * 0.6) * Math.sin(el) + 4;
    const dh = (horiz / 2 / tan) * (this.taille.h / w);
    const dv = (vert / 2 / tan) * (this.taille.h / h);
    // Sur un écran très étroit on accepte de couper les bords du plateau, pas le bâtiment.
    const d = Math.max(this.o.mode === "decor" && vue === "ensemble" ? dv * 1.48 : dv, vue === "ensemble" ? dh * (this.o.mode === "decor" ? (w < 560 ? 0.86 : 1.12) : w < 560 ? 0.47 : 0.97) : dh);
    const p = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(c);
    this.ctrl.maxDistance = Math.max(60, d * (vue === "ensemble" ? 1.15 : 4));
    return { c, p };
  }

  private decaler() {
    const { w, h } = this.taille;
    this.camera.setViewOffset(w, h, (w * this.marge.droite) / 2, (h * this.marge.bas) / 2, w, h);
  }

  private retaille() {
    const w = Math.max(1, this.hote.clientWidth), h = Math.max(1, this.hote.clientHeight);
    if (w === this.taille.w && h === this.taille.h) return;
    this.taille = { w, h };
    this.rendu.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.decaler();
    this.camera.updateProjectionMatrix();
    this.viser(this.vue, true);
    if (this.actif || this.calme) this.dessine(0);
  }

  /* ---------- Souris et étiquettes ---------- */

  suivre(id: string, el: HTMLElement | null) {
    if (el) this.etiquettes.set(id, el);
    else this.etiquettes.delete(id);
    this.demande();
  }

  survoler(id: SalleId | null) {
    const m = this.surbrillance.material as THREE.MeshBasicMaterial;
    if (!id) m.opacity = 0;
    else {
      const z = ZONES[id];
      this.surbrillance.position.set(z.x, 0.06, z.z);
      this.surbrillance.scale.set(z.w - 0.3, z.d - 0.3, 1);
      m.opacity = 0.2;
    }
    this.demande();
  }

  private brancherSouris(cv: HTMLCanvasElement) {
    const ray = new THREE.Raycaster();
    const vise = (e: PointerEvent): Cible | null => {
      const r = cv.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.camera);
      const h = ray.intersectObjects(this.cibles).find((x) => x.object.parent?.visible !== false);
      return h ? (h.object.userData as Cible) : null;
    };
    let bas: Pt | null = null;
    // Une voiture se prend à la souris ou au doigt et se dépose sur un poste.
    const sol = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.8);
    let prise: { id: string; obj: THREE.Object3D; depart: THREE.Vector3; cap: number; bouge: boolean } | null = null;
    const viseePoste = (x: number, z: number) => (["pont1", "pont2", "pont3", "cabine"] as const).find((p) => Math.abs(PLACES[p].x - x) < 3.1 && Math.abs(PLACES[p].z - z) < 3.6) ?? null;
    cv.addEventListener("pointerdown", (e) => {
      bas = [e.clientX, e.clientY];
      const c = vise(e);
      const v = c?.type === "voiture" ? this.voitures.get(c.id) : null;
      if (!v || v.trajet || !e.isPrimary) return;
      this.ctrl.enabled = false;
      this.vol = null;
      prise = { id: c!.id, obj: v.obj, depart: v.obj.position.clone(), cap: v.obj.rotation.y, bouge: false };
      cv.setPointerCapture(e.pointerId);
    }, { capture: true });
    cv.addEventListener("pointermove", (e) => {
      if (!prise || !bas) return;
      if (!prise.bouge && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 7) return;
      prise.bouge = true;
      this.enMain = prise.id;
      cv.style.cursor = "grabbing";
      const r = cv.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.camera);
      const q = ray.ray.intersectPlane(sol, new THREE.Vector3());
      if (!q) return;
      prise.obj.position.set(q.x, 1.1, q.z);
      this.montrerPostes(viseePoste(q.x, q.z));
      this.demande();
    });
    const lacher = (e: PointerEvent) => {
      if (!prise) return;
      const p = prise;
      prise = null;
      this.enMain = null;
      this.ctrl.enabled = true;
      cv.style.cursor = "grab";
      if (!p.bouge) return;
      const poste = e.type === "pointerup" ? viseePoste(p.obj.position.x, p.obj.position.z) : null;
      p.obj.position.copy(p.depart);
      p.obj.rotation.y = p.cap;
      this.montrerPostes(undefined);
      this.demande();
      if (poste && this.voitures.get(p.id)?.place !== poste) this.o.auDepot?.(p.id, poste);
    };
    cv.addEventListener("pointerup", lacher);
    cv.addEventListener("pointercancel", lacher);
    cv.addEventListener("pointerup", (e) => {
      if (bas && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) < 6) this.o.auClic?.(vise(e));
      bas = null;
    });
    cv.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || bas) return;
      const c = vise(e);
      cv.style.cursor = c ? "pointer" : "grab";
      this.survoler(c?.type === "salle" ? (c.id as SalleId) : null);
    });
    cv.addEventListener("pointerleave", () => this.survoler(null));
  }

  private enMain: string | null = null;

  /** Pendant un déplacement, montre où la voiture peut être posée. */
  private montrerPostes(vise: PosteId | null | undefined) {
    if (!this.reperes.size)
      for (const p of ["pont1", "pont2", "pont3", "cabine"] as const) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(p === "cabine" ? 6 : 4.4, p === "cabine" ? 3.8 : 6.4), new THREE.MeshBasicMaterial({ color: "#C9A45C", transparent: true, opacity: 0.3, depthWrite: false }));
        m.rotation.x = -Math.PI / 2;
        m.position.set(PLACES[p].x, 0.16, PLACES[p].z);
        this.scene.add(m);
        this.reperes.set(p, m);
      }
    for (const [p, m] of this.reperes) {
      m.visible = vise !== undefined;
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.color.set(p === vise ? "#2FA36B" : "#C9A45C");
      mat.opacity = p === vise ? 0.6 : 0.3;
    }
  }

  private ancre(id: string, v: THREE.Vector3): boolean {
    const [type, cle] = id.split(":");
    if (type === "salle") {
      const z = ZONES[cle as SalleId];
      v.set(z.x, cle === "atelier" ? 0.4 : 2.1, z.z + (cle === "atelier" ? 7 : -z.d * 0.24));
      if (cle === "atelier") v.x = -10;
      return true;
    }
    if (type === "agent") {
      v.copy(this.agents.get(cle as SalleId)!.c.corps.position);
      v.y = 2.5;
      return true;
    }
    if (type === "tech") {
      const o = this.techs.get(cle)?.p.corps;
      if (!o?.visible) return false;
      v.copy(o.position);
      v.y += 2.35;
      return true;
    }
    const o = this.voitures.get(cle)?.obj;
    if (!o?.visible) return false;
    v.copy(o.position);
    v.y += 1.7;
    return true;
  }

  private placerEtiquettes() {
    const v = new THREE.Vector3();
    for (const [id, el] of this.etiquettes) {
      const ok = this.ancre(id, v);
      if (ok) v.project(this.camera);
      const visible = ok && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.15 && v.z < 1;
      el.style.visibility = visible ? "visible" : "hidden";
      if (visible) el.style.transform = `translate(${(((v.x + 1) / 2) * this.taille.w).toFixed(1)}px,${(((1 - v.y) / 2) * this.taille.h).toFixed(1)}px)`;
    }
  }

  /* ---------- Boucle ---------- */

  private demande() {
    // En mode calme, rien ne bouge seul : on dessine seulement quand quelque chose change.
    if (!this.calme || this.boucle) return;
    this.boucle = requestAnimationFrame(() => { this.boucle = 0; this.dessine(0); });
  }

  private relance() {
    const doit = this.aVoir && !document.hidden;
    if (this.calme) return this.demande();
    if (doit && !this.actif) {
      this.actif = true;
      this.avant = 0;
      const tour = (ms: number) => {
        if (!this.actif) return;
        this.boucle = requestAnimationFrame(tour);
        const reel = this.avant ? (ms - this.avant) / 1000 : 0.016;
        this.avant = ms;
        this.adapter(reel);
        this.dessine(Math.min(0.05, reel));
      };
      this.boucle = requestAnimationFrame(tour);
    } else if (!doit && this.actif) {
      this.actif = false;
      cancelAnimationFrame(this.boucle);
      this.boucle = 0;
    }
  }

  /** Si l'appareil peine, on baisse la finesse de l'image plutôt que la fluidité. */
  private adapter(dt: number) {
    this.lent = this.lent * 0.96 + (dt > 0.03 ? 0.04 : 0);
    if (this.lent > 0.7 && this.dpr > 0.8) {
      this.dpr = Math.max(0.8, this.dpr * 0.8);
      this.rendu.setPixelRatio(this.dpr);
      this.lent = 0;
    }
  }

  private dessine(dt: number) {
    this.t += dt;
    const t = this.t;
    for (const id of ["pont1", "pont2", "pont3"] as const) {
      const b = this.bras[id];
      const arrive = [...this.voitures.values()].some((v) => v.place === id && v.trajet);
      const but = arrive ? 0 : b.vers;
      b.h += Math.sign(but - b.h) * Math.min(Math.abs(but - b.h), dt * 0.8);
      b.m.position.y = 0.08 + b.h;
    }
    for (const [id, v] of this.voitures) {
      if (id === this.enMain) continue;
      if (v.trajet) {
        const q = v.trajet.avance(dt);
        v.obj.position.set(q.x, Math.max(0.04, v.obj.position.y - dt * 1.4), q.z);
        // Marche arrière en sortie de poste, puis le nez suit la route.
        if (q.cap !== null) v.obj.rotation.y = tourne(v.obj.rotation.y, Math.abs(Math.sin(q.cap)) > 0.7 ? -Math.PI / 2 : q.cap, dt * 5);
        if (q.fini) { v.trajet = null; v.pont = v.place && estPont(v.place) ? v.place : null; }
      } else {
        v.obj.rotation.y = tourne(v.obj.rotation.y, v.capFinal, dt * 4);
        v.obj.position.y = v.pont ? this.bras[v.pont].h + 0.04 : v.obj.position.y + (0.04 - v.obj.position.y) * Math.min(1, dt * 3);
      }
    }
    for (const p of this.passants) {
      p.s = (p.s + p.v * dt) % longueurCircuit(p.dec);
      const q = circuit(p.s, p.dec);
      p.o.position.set(q.x, 0.05, q.z);
      p.o.rotation.y = q.cap + (p.sens < 0 ? Math.PI : 0);
    }
    for (const v of this.techs.values()) {
      const c = v.p.corps;
      if (!c.visible) continue;
      if (v.trajet) {
        const q = v.trajet.avance(dt);
        c.position.x = q.x;
        c.position.z = q.z;
        if (q.cap !== null) c.rotation.y = tourne(c.rotation.y, q.cap, dt * 9);
        if (q.fini) { v.trajet = null; v.p.geste = v.lieu.startsWith("pause") ? "attend" : v.geste; if (!v.visible) c.visible = false; }
      } else c.rotation.y = tourne(c.rotation.y, v.cap, dt * 6);
      v.p.anime(t);
    }
    for (const a of this.agents.values()) {
      const c = a.c.corps;
      if (a.trajet) {
        const q = a.trajet.avance(dt);
        c.position.x = q.x;
        c.position.z = q.z;
        if (q.cap !== null) c.rotation.y = tourne(c.rotation.y, q.cap, dt * 8);
        if (q.fini) a.trajet = null;
      } else c.rotation.y = tourne(c.rotation.y, a.cap, dt * 5);
      a.c.anime(t);
    }
    this.effets(t);
    this.vieDuQuartier(dt, t);
    if (this.vol) {
      this.vol.t = Math.min(1, this.vol.t + dt / this.vol.duree);
      const k = adouci(this.vol.t);
      this.camera.position.lerpVectors(this.vol.p0, this.vol.p1, k);
      this.ctrl.target.lerpVectors(this.vol.c0, this.vol.c1, k);
      if (this.vol.t >= 1) this.vol = null;
    } else if (this.promenade && dt) {
      // Très lent va-et-vient, pour sentir le volume.
      const d = this.camera.position.clone().sub(this.ctrl.target);
      d.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.cos(t * 0.16) * 0.0165 * dt);
      this.camera.position.copy(this.ctrl.target).add(d);
    }
    if (this.ctrl.enabled && !this.vol) this.ctrl.update();
    else this.camera.lookAt(this.ctrl.target);
    this.camera.updateMatrixWorld();
    if (this.image++ % (this.leger ? 3 : 1) === 0 || this.calme) this.rendu.shadowMap.needsUpdate = true;
    this.rendu.render(this.scene, this.camera);
    this.placerEtiquettes();
  }

  private effets(t: number) {
    const auPoste = (g: Geste) => [...this.techs.values()].find((v) => v.p.corps.visible && !v.trajet && v.geste === g && /^(pont|cabine|etabli)/.test(v.lieu));
    const s = auPoste("soude");
    const arc = !!s && !this.calme && t % 3.4 < 2.1;
    this.etincelles.visible = arc;
    this.lueur.intensity = arc ? 9 + Math.sin(t * 70) * 5 : 0;
    if (s && arc) {
      const c = s.p.corps;
      const ox = c.position.x + Math.cos(c.rotation.y) * 0.75, oz = c.position.z - Math.sin(c.rotation.y) * 0.75;
      this.lueur.position.set(ox, 1.5, oz);
      const a = this.etincelles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < a.count; i++) {
        const k = (t * 1.7 + i * 0.618) % 1, an = i * 2.4;
        a.setXYZ(i, ox + Math.cos(an) * k * (0.35 + (i % 5) * 0.16), 1.5 + k * 0.5 - k * k * 1.9, oz + Math.sin(an) * k * (0.35 + (i % 4) * 0.16));
      }
      a.needsUpdate = true;
    }
    const p = auPoste("peint");
    this.brume.visible = !!p && !this.calme && p.lieu.startsWith("cabine");
    if (p && this.brume.visible) {
      const c = p.p.corps.position;
      const a = this.brume.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < a.count; i++) {
        const k = (t * 0.55 + i * 0.618) % 1;
        a.setXYZ(i, c.x + Math.sin(t * 1.4) * 0.6 + Math.sin(i * 5) * k * 0.9, 1.5 + Math.sin(i * 3) * k * 0.5, c.z - 0.6 - k * 1.1);
      }
      a.needsUpdate = true;
    }
  }

  detruire() {
    this.actif = false;
    cancelAnimationFrame(this.boucle);
    this.observateurs.forEach((x) => x.disconnect());
    this.nettoyage.forEach((f) => f());
    this.ctrl.dispose();
    this.rendu.dispose();
    this.rendu.forceContextLoss();
    this.rendu.domElement.remove();
  }
}

/** Trajet à pied : on rejoint l'allée centrale, on la suit, puis on va au poste. */
function chemin(a: Pt, b: Pt): Pt[] {
  const ALLEE = 3.1;
  const vers = ([x, z]: Pt): Pt[] => {
    if (z < -4) return [[x, z], [6.8, -4], [6.8, ALLEE]];
    if (x > 8) return z > 12 ? [[x, z], [13.4, 12.6], [13.4, 9.2], [8, 9.2], [6.8, 9.2], [6.8, ALLEE]] : [[x, z], [8, 9.2], [6.8, 9.2], [6.8, ALLEE]];
    return [[x, z], [x, ALLEE]];
  };
  return [...vers(a), ...vers(b).reverse()];
}

function cheminAgent(de: SalleId, vers: SalleId): Pt[] {
  const sortie = (id: SalleId, p: Pt): Pt[] => {
    const [px, pz] = POINTS[id].porte;
    if (pz === -4) return [p, [px, pz - 0.6], [px, -2.9]];
    return [p, [px + (px === 8 ? 0.6 : 0), pz], [6.8, pz]];
  };
  const a = sortie(de, POINTS[de].agent), b = sortie(vers, POINTS[vers].visite);
  const f = a[a.length - 1], g = b[b.length - 1];
  const coin: Pt[] = f[1] !== g[1] && f[0] !== g[0] ? [[6.8, -2.9]] : [];
  return [...a, ...coin, ...b.reverse()];
}
