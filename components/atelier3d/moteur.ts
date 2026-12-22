import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { EQUIPE, GARDIENNAGE, situation, VOITURES, type LieuId, type PlaceVoiture, type PosteId, type Semaine } from "@/lib/atelier/donnees";
import { moment, type EtatArticle, type Moment } from "@/lib/atelier/suivi";
import { SALLES, type SalleId } from "@/lib/atelier/salles";
import { cle, Voyage, type Cle } from "./camera";
import { BAC, brasDePont, Decor, EcranFlottant, tableauPlanning, type Resume } from "./decor";
import { construireDehors } from "./dehors";
import { Eclairage } from "./eclairage";
import { adouci, texture } from "./outils";
import { GESTES, Personne, type Geste } from "./personnes";
import { circuit, ECRANS, longueurCircuit, placeAttente, PLACES, POINTS, VUES, ZONES } from "./reperes";
import { carteLumiere, exr, plan3d } from "./ressources";
import { creerVoiture } from "./voitures";

/** ensemble et survol-… se regardent d'en haut ; une salle seule se visite à pied. */
export type Vue = "ensemble" | "technicien" | "voiture" | SalleId | `survol-${SalleId}`;
export type Cible = { type: "salle" | "tech" | "voiture" | "agent"; id: string };
export type Options = {
  /** decor : la scène accompagne une page, on ne la manipule pas. */
  mode: "complet" | "decor";
  vue?: Vue;
  /** Personnage qui tient chaque salle. */
  visages?: Record<SalleId, SalleId>;
  /** Nom du garage, peint sur la façade. */
  garage?: string;
  /** Joue l'arrivée depuis la rue. */
  arrivee?: boolean;
  auClic?: (c: Cible | null) => void;
  /** Une voiture a été déposée à la main sur un poste. */
  auDepot?: (voiture: string, poste: PosteId) => void;
  /** La caméra vient de se poser dans une salle, ou de revenir dehors (null). */
  auLieu?: (s: SalleId | null) => void;
  auProgres?: (k: number) => void;
  /** Part de l'écran cachée par un panneau : la scène se recentre à côté. */
  marge?: { droite?: number; bas?: number };
};
export type Attitude = "ecran" | "ecoute" | "parle" | "pense" | "salue";

type Pt = [number, number];
const HAUT = { pont1: 1.35, pont2: 1.6, pont3: 0.75 } as const;
type PontId = keyof typeof HAUT;
const estPont = (p: string): p is PontId => p in HAUT;
const estSalle = (v: Vue): v is SalleId => v in ZONES;
const FOV = { haut: 26, dedans: 52, face: 34 };
const palier = (a: number, b: number, x: number) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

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

type VoitureVive = { obj: THREE.Group; ombre: THREE.Mesh; place: PlaceVoiture | null; cle: string; trajet: Trajet | null; capFinal: number; pont: PontId | null };
type Lieu = LieuId | "pause";
type TechVif = { p: Personne; lieu: string; trajet: Trajet | null; cap: number; geste: Geste; visible: boolean };
type AgentVif = { p: Personne; trajet: Trajet | null; cap: number; repos: Pt; attitude: Attitude; fin: boolean; depuis: number; visage: SalleId };
type Distribution = { techs: Map<string, Personne>; agents: Map<SalleId, Personne>; passants: Personne[] };
type Autos = { gardiennage: THREE.Group[]; route: THREE.Group[]; camion: THREE.Group; clients: Map<string, THREE.Group> };

const ombreRonde = () => texture(64, 64, (c) => { const d = c.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, "rgba(10,14,12,.75)"); d.addColorStop(0.55, "rgba(10,14,12,.4)"); d.addColorStop(1, "rgba(10,14,12,0)"); c.fillStyle = d; c.fillRect(0, 0, 64, 64); });

export class MoteurAtelier {
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV.haut, 1, 0.12, 900);
  private ctrl: OrbitControls;
  private voitures = new Map<string, VoitureVive>();
  private techs = new Map<string, TechVif>();
  private agents = new Map<SalleId, AgentVif>();
  private ecrans = new Map<SalleId, EcranFlottant>();
  private bras = {} as Record<PontId, { m: THREE.Object3D; h: number; vers: number }>;
  private passants: { o: THREE.Group; s: number; v: number; dec: number; sens: number }[] = [];
  private tableau = tableauPlanning();
  private etiquettes: Map<string, HTMLElement> = new Map();
  private cibles: THREE.Mesh[] = [];
  private etincelles!: THREE.Points;
  private lueur = new THREE.PointLight("#CFE4FF", 0, 7, 1.6);
  private brume!: THREE.Points;
  private surbrillance: THREE.Mesh;
  private t = 0;
  private avant = 0;
  private boucle = 0;
  private actif = false;
  private aVoir = true;
  private vue: Vue = "ensemble";
  private vol: Voyage | null = null;
  /** Salle où l'on se trouve à pied (dès le départ vers elle). */
  private dedans: SalleId | null = null;
  private pose = false;
  private face = false;
  private arrivee = false;
  /** Premier mouvement de caméra, à l'ouverture. */
  private intro = false;
  private coupe = 0;
  private marge = { droite: 0, bas: 0 };
  private margeVue = { droite: 0, bas: 0 };
  private taille = { w: 1, h: 1 };
  private lent = 0;
  private niveau: number;
  private image = 0;
  private premiere = true;
  private observateurs: { disconnect(): void }[] = [];
  private nettoyage: (() => void)[] = [];
  private promenade = false;
  private soleil: THREE.DirectionalLight;
  private nuit: THREE.Material[] = [];
  private pietons: { p: Personne; s: number; v: number; dec: number }[] = [];
  private oiseaux = new THREE.Group();
  private tournee: { t: Trajet; attente: number; retour: boolean } | null = null;
  private moment: Moment = "travail";
  private donnees: { semaine: Semaine; jour: number } | null = null;
  private reperes = new Map<PosteId, THREE.Mesh>();
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private brouillard = new THREE.Fog("#e6e2d4", 70, 330);
  private cielFond: THREE.Mesh | null = null;
  private n = 0;
  private solAmbre = { v: new THREE.Color() };
  private tacheMat = new THREE.MeshBasicMaterial({ map: ombreRonde(), transparent: true, depthWrite: false, opacity: 0.55 });
  private visiteN = 0;
  readonly calme: boolean;
  private leger: boolean;

  /** Télécharge les modèles, puis monte la scène. */
  static async creer(hote: HTMLElement, o: Options) {
    const leger = matchMedia("(max-width: 820px)").matches || (navigator.hardwareConcurrency || 8) <= 4;
    let fait = 0, total = 0;
    const suivi = <T,>(p: Promise<T>) => { total++; return p.then((x) => { fait++; o.auProgres?.(fait / total); return x; }); };
    const plan = await plan3d();
    const cartes = ["bas-ouvert", "bas-jour", "bas-lampes", "haut-jour", "haut-lampes", "sondes-ouvert", "sondes-jour", "sondes-lampes"] as const;
    const textures = Object.fromEntries(await Promise.all(cartes.map(async (n) => [n, await suivi(carteLumiere(n))] as const))) as Record<(typeof cartes)[number], THREE.Texture>;
    const e = new Eclairage(textures, plan);
    const decor = new Decor(e, plan);
    decor.nommer(o.garage);
    const techs = new Map<string, Personne>(), agents = new Map<SalleId, Personne>(), passants: Personne[] = [];
    const clients = new Map<string, THREE.Group>();
    const nr = leger ? 3 : 6, np = o.mode === "decor" ? 2 : leger ? 2 : 4;
    const [dehors, , , cielD, cielA, camion, gardiennage, route] = await Promise.all([
      suivi(construireDehors(e, { leger, horizon: o.mode === "complet" })),
      suivi(decor.batiment()),
      suivi(decor.meubler()),
      suivi(exr("dehors")),
      suivi(exr("atelier")),
      suivi(creerVoiture("camionnette", "#1E5B44", e)),
      Promise.all(GARDIENNAGE.map((v) => suivi(creerVoiture(v.silhouette, v.couleur, e)))),
      Promise.all((["mini", "coccinelle", "gti", "quatrelle", "coupe", "deuxpattes"] as const).slice(0, nr).map((s, i) => suivi(creerVoiture(s, ["#c98f2e", "#6f9aa8", "#e6dfcd", "#8f3f24", "#1f5238", "#9b3a30"][i], e)))),
      ...VOITURES.map(async (v) => { clients.set(v.id, await suivi(creerVoiture(v.silhouette, v.couleur, e))); }),
      ...EQUIPE.map(async (t) => { techs.set(t.id, await suivi(Personne.creer(t.id + "-l", e))); }),
      suivi(Personne.creer("client-l", e)).then((p) => techs.set("client", p)),
      ...SALLES.map(async (s) => { agents.set(s.id, await suivi(Personne.creer(`agent-${o.visages?.[s.id] ?? s.id}-l`, e))); }),
      ...["passante-l", "passant-l", "lea-l", "karim-l"].slice(0, np).map(async (n, i) => { passants[i] = await suivi(Personne.creer(n, e)); }),
    ] as const);
    return new MoteurAtelier(hote, o, leger, e, decor, dehors, { techs, agents, passants }, { gardiennage, route, camion, clients }, [cielD, cielA]);
  }

  private rendu: THREE.WebGLRenderer;
  private env: THREE.Texture[];
  private camion: THREE.Group;

  private constructor(private hote: HTMLElement, private o: Options, leger: boolean, private e: Eclairage, private decor: Decor, dehors: { g: THREE.Group; nuit: THREE.Material[] }, gens: Distribution, private autos: Autos, ciels: THREE.Texture[]) {
    this.calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.leger = leger;
    const complet = o.mode === "complet";
    this.niveau = leger ? 1 : 3;
    this.rendu = new THREE.WebGLRenderer({ antialias: !complet || leger, alpha: !complet, powerPreference: "high-performance" });
    this.rendu.localClippingEnabled = true;
    this.rendu.toneMapping = THREE.ACESFilmicToneMapping;
    this.rendu.shadowMap.enabled = true;
    this.rendu.shadowMap.type = THREE.PCFShadowMap;
    this.rendu.shadowMap.autoUpdate = false;
    const cv = this.rendu.domElement;
    cv.style.cssText = "display:block;width:100%;height:100%;outline:none";
    cv.setAttribute("aria-hidden", "true");
    hote.appendChild(cv);

    const pm = new THREE.PMREMGenerator(this.rendu);
    this.env = ciels.map((t) => pm.fromEquirectangular(t).texture);
    pm.dispose();
    this.scene.environment = this.env[0];
    const soleil = new THREE.DirectionalLight("#FFEFD0", 3.3);
    soleil.castShadow = true;
    soleil.shadow.mapSize.setScalar(leger ? 2048 : 4096);
    soleil.shadow.bias = -0.0003;
    soleil.shadow.normalBias = 0.03;
    soleil.shadow.radius = 3;
    this.scene.add(soleil, soleil.target);
    this.soleil = soleil;
    if (complet) {
      this.scene.fog = this.brouillard;
      this.cielFond = new THREE.Mesh(
        new THREE.SphereGeometry(800, 32, 16),
        new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { bas: { value: new THREE.Color("#e6e2d4") }, haut: { value: new THREE.Color("#8fb4cf") } }, vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }", fragmentShader: "varying vec3 d; uniform vec3 bas, haut; void main(){ float h = normalize(d).y; gl_FragColor = vec4( mix( bas, haut, pow( clamp( h * 1.5, 0.0, 1.0 ), 0.62 ) ), 1.0 );\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" }),
      );
      this.scene.add(this.cielFond);
    }

    this.nuit = dehors.nuit;
    this.scene.add(dehors.g, decor.g, this.tableau.m);
    decor.haut.visible = false;
    this.camion = autos.camion;
    this.camion.visible = false;
    this.scene.add(this.camion);
    this.peuplerQuartier(gens);
    for (const id of ["pont1", "pont2", "pont3"] as const) {
      const m = brasDePont(id, PLACES[id], e);
      this.bras[id] = { m, h: 0, vers: 0 };
      this.scene.add(m);
    }
    autos.gardiennage.forEach((c, i) => {
      const col = i % 2, rang = Math.floor(i / 2);
      c.position.set(col ? 30 : 22.8, 0, 7.55 - rang * 2.9);
      c.rotation.y = col ? 0 : Math.PI;
      c.add(this.tache(4.6, 2.3));
      this.scene.add(c);
    });
    autos.route.forEach((c, i) => {
      const sens = i % 2 ? -1 : 1;
      c.add(this.tache(4.6, 2.3));
      this.passants.push({ o: c, s: i * 41, v: 5.5 * sens, dec: sens > 0 ? -1.3 : 1.3, sens });
      this.scene.add(c);
    });
    for (const [id, p] of gens.techs) {
      const t = EQUIPE.find((x) => x.id === id);
      p.corps.visible = false;
      p.corps.add(this.tache(0.75, 0.75));
      this.scene.add(p.corps);
      this.techs.set(id, { p, lieu: id === "client" ? "absent0" : "absent", trajet: null, cap: 0, geste: t ? GESTES[t.metier] : "ecoute", visible: false });
    }
    for (const s of SALLES) {
      const r = POINTS[s.id].agent, ec = ECRANS[s.id];
      const f = new EcranFlottant(s.couleur, ec.p, ec.cap);
      this.ecrans.set(s.id, f);
      this.scene.add(f.o);
      const p = gens.agents.get(s.id)!;
      const cap = Math.atan2(-(ec.p[2] - r[1]), ec.p[0] - r[0]);
      p.corps.position.set(r[0], 0.03, r[1]);
      p.corps.rotation.y = cap;
      this.habiller(p, s.couleur, s.id);
      this.scene.add(p.corps);
      this.agents.set(s.id, { p, trajet: null, cap, repos: r, attitude: "ecran", fin: false, depuis: 0, visage: o.visages?.[s.id] ?? s.id });
      p.geste = "ecran";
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
    this.etincelles = this.points(46, "#FFC34D", 0.035, 1);
    this.brume = this.points(34, "#F3F6EC", 0.55, 0.22);
    this.scene.add(this.lueur);

    this.ctrl = new OrbitControls(this.camera, cv);
    this.ctrl.enableDamping = !this.calme;
    this.ctrl.dampingFactor = 0.08;
    this.ctrl.enabled = complet;
    this.ctrl.screenSpacePanning = false;
    this.reglerCommandes();
    if (!complet) {
      // La page garde le défilement au doigt et à la molette.
      cv.style.pointerEvents = "none";
      cv.style.touchAction = "auto";
    }
    this.ctrl.addEventListener("start", () => { if (!this.dedans) { this.arrivee = this.intro = false; this.vol = null; this.remettreFov(); } this.promenade = false; });
    this.ctrl.addEventListener("change", () => {
      if (!this.dedans) {
        this.ctrl.target.x = THREE.MathUtils.clamp(this.ctrl.target.x, -26, 28);
        this.ctrl.target.z = THREE.MathUtils.clamp(this.ctrl.target.z, -14, 20);
      }
      if (this.calme) this.demande();
    });
    if (complet) this.brancherSouris(cv);
    if (complet && !leger) {
      const cible = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
      this.composer = new EffectComposer(this.rendu, cible);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.13, 0.5, 1);
      this.composer.addPass(this.bloom);
      this.composer.addPass(new OutputPass());
    }
    this.finesse();
    this.marge = { droite: o.marge?.droite ?? 0, bas: o.marge?.bas ?? 0 };
    this.margeVue = { ...this.marge };
    const ro = new ResizeObserver(() => this.retaille());
    ro.observe(hote);
    const io = new IntersectionObserver((x) => { this.aVoir = x[0].isIntersecting; this.relance(); });
    io.observe(hote);
    this.observateurs.push(ro, io);
    const vis = () => this.relance();
    document.addEventListener("visibilitychange", vis);
    this.nettoyage.push(() => document.removeEventListener("visibilitychange", vis));
    const perdu = (x: Event) => x.preventDefault();
    cv.addEventListener("webglcontextlost", perdu);
    this.retaille();
    this.viser(o.vue ?? "ensemble", true);
    this.promenade = !complet && !this.calme;
    this.intro = complet && !this.calme && this.vue === "ensemble";
    if (complet && !this.calme && this.vue === "ensemble") (o.arrivee === false ? this.descendre() : this.arriver());
  }

  private points(n: number, couleur: string, taille: number, op: number) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3).fill(-50), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color: couleur, size: taille, map: texture(32, 32, (c) => { const d = c.createRadialGradient(16, 16, 0, 16, 16, 16); d.addColorStop(0, "rgba(255,255,255,1)"); d.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = d; c.fillRect(0, 0, 32, 32); }), transparent: true, opacity: op, depthWrite: false }));
    p.frustumCulled = false;
    p.visible = false;
    this.scene.add(p);
    return p;
  }

  /** Ombre douce de contact, sous les pieds et les roues. */
  private tache(w: number, d: number) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), this.tacheMat);
    m.position.y = 0.018;
    m.renderOrder = 1;
    return m;
  }

  /** Repère visuel des agents : un anneau de lumière au sol, à la couleur de leur salle. */
  private habiller(p: Personne, couleur: string, id: SalleId) {
    const c = new THREE.Color(couleur).lerp(new THREE.Color("#A9F2D0"), 0.55);
    const a = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.412, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c.multiplyScalar(1.3), transparent: true, opacity: 0.7, depthWrite: false }));
    a.position.y = 0.022;
    const boite = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.8, 8), new THREE.MeshBasicMaterial({ visible: false }));
    boite.position.y = 0.9;
    boite.userData = { type: "agent", id };
    this.cibles.push(boite);
    p.corps.add(this.tache(0.75, 0.75), a, boite);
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
    for (const [id, v] of this.voitures) if (!presentes.has(id)) { v.obj.visible = v.ombre.visible = false; v.cle = ""; v.place = null; v.pont = null; v.trajet = null; }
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
      const obj = this.autos.clients.get(id)!;
      const boite = new THREE.Mesh(new THREE.BoxGeometry(4, 1.7, 1.9), new THREE.MeshBasicMaterial({ visible: false }));
      boite.position.y = 0.8;
      boite.userData = { type: "voiture", id };
      obj.add(boite);
      this.cibles.push(boite);
      const ombre = this.tache(4.6, 2.3);
      this.scene.add(obj, ombre);
      v = { obj, ombre, place: null, cle: "", trajet: null, capFinal: 0, pont: null };
      this.voitures.set(id, v);
    }
    const c = place + rang;
    if (v.cle === c) return;
    const but = place === "attente" ? placeAttente(rang) : PLACES[place];
    const depuis = v.place;
    v.obj.visible = v.ombre.visible = true;
    v.capFinal = but.cap;
    v.cle = c;
    v.place = place;
    if (saut || !depuis) {
      v.obj.position.set(but.x, 0.03, but.z);
      v.obj.rotation.y = but.cap;
      v.trajet = null;
      v.pont = estPont(place) ? place : null;
      return;
    }
    // Les voitures passent par les portes, puis par la cour ; la cabine sort par une baie libre.
    const p = v.obj.position;
    const prises = new Set([...this.voitures.values()].map((x) => x.place));
    const baie = PLACES[(["pont3", "pont2", "pont1"] as const).find((x) => !prises.has(x)) ?? "pont3"].x;
    const sortie = (q: string, x: number, z: number): Pt[] => (estPont(q) ? [[x, z], [x, 15.4]] : q === "cabine" ? [[x, z], [-9.4, z], [-9.4, 2.6], [baie, 2.6], [baie, 15.4]] : q === "attente" ? [[x, z], [-20, z], [-20, 15.4]] : [[x, z]]);
    v.pont = null;
    v.trajet = new Trajet([...sortie(depuis, p.x, p.z), ...sortie(place, but.x, but.z).reverse()], 7);
  }

  private placerTech(id: string, lieu: Lieu, n: number, saut: boolean) {
    const t = this.techs.get(id)!;
    const c = lieu + n;
    if (t.lieu === c) return;
    const VEST: Pt = id === "client" ? [13.4, 18.8] : [6.8, -5.4];
    const poste: Record<Exclude<Lieu, "absent">, { p: Pt; cap: number }> = {
      pont1: { p: [-12.35, 9 - n * 3.1], cap: Math.PI },
      pont2: { p: [-5.35, 9 - n * 3.1], cap: Math.PI },
      pont3: { p: [1.85, 7.4 + n * 1.3], cap: Math.PI },
      cabine: { p: [-13.6 + n * 1.4, 1.5], cap: Math.PI / 2 },
      etabli: { p: [-4.6 + n * 1.5, -2.35], cap: Math.PI / 2 },
      accueil: id === "client" ? { p: [14.2, 8.55], cap: Math.PI / 2 } : { p: [13.9 - n * 1.1, 6.75], cap: -Math.PI / 2 },
      pause: { p: [7.6 + Math.cos(n * 1.26 + 0.5) * 1.35, -9.2 - Math.sin(n * 1.26 + 0.5) * 1.35], cap: n * 1.26 + 0.5 + Math.PI },
      cour: { p: [12.4 + n, 13.7], cap: -Math.PI / 2 },
    };
    const depuis = t.p.corps.visible ? ([t.p.corps.position.x, t.p.corps.position.z] as Pt) : VEST;
    t.lieu = c;
    t.visible = lieu !== "absent";
    const but = lieu === "absent" ? { p: VEST, cap: 0 } : poste[lieu];
    t.cap = but.cap;
    if (saut) {
      t.p.corps.visible = t.visible;
      t.p.corps.position.set(but.p[0], 0.03, but.p[1]);
      t.p.corps.rotation.y = but.cap;
      t.trajet = null;
      t.p.geste = lieu === "pause" ? "ecoute" : t.geste;
      return;
    }
    if (!t.visible && !t.p.corps.visible) return;
    if (!t.p.corps.visible) t.p.corps.position.set(VEST[0], 0.03, VEST[1]);
    t.p.corps.visible = true;
    t.p.geste = "marche";
    t.trajet = new Trajet(chemin(depuis, but.p), 2.2);
  }

  /* ---------- Heure du jour ---------- */

  /** Règle la lumière et la présence de l'équipe sur l'heure donnée (7,5 à 20). */
  majHeure(h: number) {
    const borne = THREE.MathUtils.clamp;
    // 0 = plein jour, 1 = nuit tombée (coucher du soleil vers 17 h en décembre).
    const soir = borne((h - 16) / 2.6, 0, 1), aube = borne((9 - h) / 1.8, 0, 1);
    this.n = Math.max(soir, aube * 0.55);
    this.course = borne((h - 8) / 9, 0, 1);
    this.eclairer();
    const nouveau = moment(h);
    if (nouveau !== this.moment) {
      this.moment = nouveau;
      if (this.donnees) this.majPlanning(this.donnees.semaine, this.donnees.jour);
    }
    this.demande();
    return this.n;
  }
  private course = 0.3;

  private eclairer() {
    const lerp = THREE.MathUtils.lerp, borne = THREE.MathUtils.clamp, n = this.n, c = this.course, d = this.e.u.uDedans.value;
    const dir = new THREE.Vector3(lerp(46, -16, c), lerp(25, 42, Math.sin(c * Math.PI)), lerp(22, 36, c));
    const z = this.dedans ? ZONES[this.dedans] : null;
    const cam = this.soleil.shadow.camera;
    // Dedans, l'ombre se concentre sur la pièce : elle est plus nette.
    const serre = z && this.pose ? Math.max(z.w, z.d) * 0.75 + 5 : 0;
    if (cam.userData.serre !== (serre && this.dedans)) {
      cam.userData.serre = serre && this.dedans;
      if (serre) Object.assign(cam, { left: -serre, right: serre, top: serre, bottom: -serre, near: 5, far: 130 });
      else Object.assign(cam, { left: -46, right: 46, top: 36, bottom: -40, near: 10, far: 140 });
      cam.updateProjectionMatrix();
      this.soleil.target.position.set(serre ? z!.x : 0, 0, serre ? z!.z : 0);
    }
    this.soleil.position.copy(dir).add(this.soleil.target.position);
    this.soleil.color.set("#FFE9C9").lerp(new THREE.Color("#FF8F47"), borne(n * 1.7, 0, 1) * 0.8);
    if (n > 0.8) this.soleil.color.lerp(new THREE.Color("#7F9BD0"), (n - 0.8) * 5);
    this.soleil.intensity = lerp(4.3, 0.35, n);
    const u = this.e.u;
    u.uCiel.value.set("#e9f1ff").lerp(new THREE.Color("#4a60a0"), n).multiplyScalar(lerp(0.95, 0.24, n));
    // Les lampes : le soir partout, et toujours un peu quand on est à l'intérieur.
    const lampes = Math.max(borne(n * 1.5 - 0.35, 0, 1) * 1.05, d * 0.85);
    u.uLampes.value.set("#ffffff").multiplyScalar(lampes);
    u.uReflet.value = lerp(lerp(0.9, 0.22, n), 0.8, d);
    this.decor.ampoules.color.set("#ffd9a0").multiplyScalar(1.7);
    this.rendu.toneMappingExposure = lerp(lerp(0.88, 1.15, n), 1.12, d);
    const dedansEnv = d > 0.5;
    this.scene.environment = this.env[dedansEnv ? 1 : 0];
    for (const m of this.nuit) {
      const k = borne(n * 1.6 - 0.35, 0, 1);
      if (m instanceof THREE.MeshStandardMaterial) m.emissiveIntensity = k * 2.2;
      else m.opacity = k * 0.5;
    }
    const bas = this.solAmbre.v.set("#e9e3d2").lerp(new THREE.Color("#c98a5e"), borne(n * 2, 0, 1) * 0.45);
    if (n > 0.5) bas.lerp(new THREE.Color("#1c2740"), (n - 0.5) * 1.9);
    this.brouillard.color.copy(bas);
    if (this.cielFond) {
      const s = (this.cielFond.material as THREE.ShaderMaterial).uniforms;
      s.bas.value.copy(bas);
      s.haut.value.set("#86aecb").lerp(new THREE.Color("#0f1830"), n);
    }
  }

  /** Couleur des bacs de la réserve selon le stock du jour. */
  majStock(l: EtatArticle[]) {
    const etats = new Map(l.map((a) => [a.nom, a.etat]));
    for (const b of this.decor.bacs) (b.material as THREE.MeshStandardMaterial).color.set(BAC[etats.get(b.userData.article) ?? "ok"]);
    this.demande();
  }

  /** Contenu des écrans flottants, salle par salle. */
  majEcrans(r: Record<SalleId, Resume>) {
    for (const [id, f] of this.ecrans) f.dessine(r[id]);
    this.demande();
  }

  /** La camionnette entre dans la cour, livre, puis repart. */
  livraison() {
    if (this.tournee || this.calme) return;
    this.camion.position.set(-2, 0.03, 25.3);
    this.camion.rotation.y = 0;
    this.camion.visible = true;
    this.tournee = { t: new Trajet([[-2, 25.3], [5.6, 25.3], [6.4, 22], [6.6, 17.4], [9, 16.8], [18, 16.8]], 6), attente: 4.5, retour: false };
  }

  private peuplerQuartier(gens: Distribution) {
    gens.passants.forEach((p, i) => {
      p.geste = "marche";
      p.corps.add(this.tache(0.75, 0.75));
      this.scene.add(p.corps);
      this.pietons.push({ p, s: 30 + i * 47, v: i % 2 ? -1.35 : 1.25, dec: i % 2 ? 3.1 : -3.1 });
    });
    this.camion.add(this.tache(5.6, 2.7));
    const aile = new THREE.BufferGeometry();
    aile.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0, -0.35, 0.06, 0.95, 0.25, 0, 0.12]), 3));
    aile.computeVertexNormals();
    const plume = new THREE.MeshBasicMaterial({ color: "#2c3431", side: THREE.DoubleSide });
    for (let i = 0; i < 5; i++) {
      const o = new THREE.Group();
      const a = new THREE.Mesh(aile, plume), b = new THREE.Mesh(aile, plume);
      b.scale.z = -1;
      o.add(a, b);
      o.scale.setScalar(0.6);
      this.oiseaux.add(o);
    }
    this.scene.add(this.oiseaux);
  }

  private vieDuQuartier(dt: number, t: number) {
    for (const q of this.pietons) {
      q.s += q.v * dt;
      const c = circuit(q.s, q.dec);
      q.p.corps.position.set(c.x, 0.03, c.z);
      q.p.corps.rotation.y = c.cap + (q.v < 0 ? Math.PI : 0);
      q.p.anime(t, dt * 0.95);
    }
    this.oiseaux.visible = !this.dedans || this.coupe < 0.5;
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
    this.camion.position.set(q.x, 0.03, q.z);
    if (q.cap !== null) this.camion.rotation.y = tourne(this.camion.rotation.y, q.cap, dt * 4);
  }

  /* ---------- Agents ---------- */

  /** Un agent traverse l'atelier pour aller voir un collègue, puis rentre. */
  async visite(de: SalleId, vers: SalleId, surPlace: () => Promise<void>) {
    const a = this.agents.get(de)!, b = this.agents.get(vers)!, n = ++this.visiteN;
    const encore = () => n === this.visiteN && !this.dedans;
    const rester = de === vers || this.calme;
    const capRepos = a.cap;
    if (!rester) await this.mener(a, cheminAgent(de, vers), Math.atan2(-(b.repos[1] - POINTS[vers].visite[1]), b.repos[0] - POINTS[vers].visite[0]));
    if (encore()) {
      const face = Math.atan2(-(a.p.corps.position.z - b.p.corps.position.z), a.p.corps.position.x - b.p.corps.position.x);
      const capB = b.cap;
      if (!rester) b.cap = face;
      this.attitude(vers, "ecoute");
      this.attitude(de, "parle");
      await surPlace();
      if (encore()) { b.cap = capB; this.attitude(vers, "ecran"); this.attitude(de, "ecran"); }
    }
    if (!rester && encore()) await this.mener(a, cheminAgent(de, vers).reverse(), capRepos);
    if (encore()) this.attitude(de, "ecran");
  }

  private mener(a: AgentVif, pts: Pt[], cap: number) {
    const p = a.p.corps.position;
    a.trajet = new Trajet([[p.x, p.z], ...pts.slice(1)], 2.9);
    a.p.geste = "marche";
    a.cap = cap;
    return new Promise<void>((ok) => {
      const v = setInterval(() => { if (!a.trajet) { clearInterval(v); ok(); } }, 80);
      this.nettoyage.push(() => clearInterval(v));
    });
  }

  /** Tout le monde rentre dans sa salle (avant d'y recevoir le responsable). */
  private rappeler() {
    this.visiteN++;
    for (const [id, a] of this.agents) {
      const e = ECRANS[id];
      a.trajet = null;
      a.p.corps.position.set(a.repos[0], 0.03, a.repos[1]);
      a.cap = Math.atan2(-(e.p[2] - a.repos[1]), e.p[0] - a.repos[0]);
      a.p.corps.rotation.y = a.cap;
      this.attitude(id, "ecran");
    }
  }

  /** Ce que fait un agent. En dehors de « ecran », il se tourne vers la personne qui lui parle. */
  attitude(id: SalleId, x: Attitude) {
    const a = this.agents.get(id)!;
    a.attitude = x;
    a.depuis = this.t;
    if (!a.trajet) a.p.geste = x === "pense" ? "ecran" : x;
    a.p.voix = x === "parle" ? 1 : 0;
    a.p.sourire = x === "salue" ? 1.2 : x === "ecoute" ? 0.85 : 0.7;
    this.demande();
  }
  /** Volume de la voix en cours, pour les lèvres (0 à 1). */
  voix(id: SalleId, k: number) {
    this.agents.get(id)!.p.voix = k;
  }

  /** Remplace l'agent par son modèle fin quand on va le voir de près. */
  private async affinerAgent(id: SalleId) {
    const a = this.agents.get(id)!;
    if (a.fin) return;
    await this.incarner(id, a.visage, true);
  }

  /** Change le personnage qui tient chaque salle. */
  majVisages(v: Record<SalleId, SalleId>) {
    for (const [id, a] of this.agents) if (a.visage !== v[id]) void this.incarner(id, v[id], this.dedans === id);
  }

  majGarage(nom: string) {
    this.decor.nommer(nom);
    this.demande();
  }

  private async incarner(id: SalleId, visage: SalleId, fin: boolean) {
    const a = this.agents.get(id)!;
    const avant = { visage: a.visage, fin: a.fin };
    a.visage = visage;
    a.fin = fin;
    try {
      const p = await Personne.creer(`agent-${visage}${fin ? "" : "-l"}`, this.e);
      if (a.visage !== visage || a.fin !== fin) return; // un autre choix est arrivé entre-temps
      const v = a.p;
      this.habiller(p, SALLES.find((s) => s.id === id)!.couleur, id);
      p.corps.position.copy(v.corps.position);
      p.corps.rotation.copy(v.corps.rotation);
      Object.assign(p, { geste: v.geste, voix: v.voix, sourire: v.sourire, regard: v.regard });
      this.cibles = this.cibles.filter((c) => c.parent !== v.corps);
      this.scene.remove(v.corps);
      this.scene.add(p.corps);
      p.anime(this.t, 0);
      a.p = p;
      this.demande();
    } catch {
      Object.assign(a, avant); // le personnage en place reste là
    }
  }

  /* ---------- Caméra ---------- */

  regler(marge: { droite?: number; bas?: number }) {
    this.marge = { droite: marge.droite ?? 0, bas: marge.bas ?? 0 };
    if (this.calme) { this.margeVue = { ...this.marge }; this.decaler(); }
    if (!this.dedans && !this.intro) this.viser(this.vue);
    this.demande();
  }

  private remettreFov() {
    if (this.camera.fov !== FOV.haut) { this.camera.fov = FOV.haut; this.camera.updateProjectionMatrix(); }
  }

  /** Dehors on tourne autour du bâtiment ; dedans on tourne la tête. */
  private reglerCommandes() {
    const c = this.ctrl, d = !!this.dedans;
    c.enabled = this.o.mode === "complet" && !this.vol;
    c.enablePan = !d;
    c.enableZoom = !d;
    c.zoomToCursor = !d;
    c.rotateSpeed = d ? -0.28 : 1;
    if (d) {
      const o = this.camera.position.clone().sub(c.target);
      const az = Math.atan2(o.x, o.z), po = Math.acos(o.y / o.length());
      Object.assign(c, { minDistance: 0, maxDistance: 99, minAzimuthAngle: az - 0.85, maxAzimuthAngle: az + 0.85, minPolarAngle: po - 0.3, maxPolarAngle: po + 0.3 });
      if (c.minAzimuthAngle < -Math.PI) { c.minAzimuthAngle = -Infinity; c.maxAzimuthAngle = Infinity; }
    } else Object.assign(c, { minPolarAngle: 0.35, maxPolarAngle: 1.18, minAzimuthAngle: -0.75, maxAzimuthAngle: 1.35, minDistance: 16 });
  }

  /** Première venue : on arrive par la rue, les portes s'ouvrent, puis on s'élève au-dessus de l'atelier. */
  private arriver() {
    const { c, p } = this.cadrage("ensemble");
    this.arrivee = true;
    this.coupe = 1;
    const tel = this.taille.w < 560;
    const cles: Cle[] = [cle([2.5, 1.75, tel ? 37 : 31.5], [-3.4, 2.7, 12]), cle([-0.5, 1.8, 24], [-4.2, 2.4, 11]), cle([-2.2, 2.5, 19.2], [-5, 1.7, 8]), cle([-1, 10, 25], [-4, 0.6, 5]), cle(p, c)];
    this.camera.position.copy(cles[0].p);
    this.ctrl.target.copy(cles[0].c);
    this.vol = new Voyage(cles, 8.2, 46, FOV.haut, () => { this.arrivee = false; this.finVol(); });
    this.vol.avance(0, this.camera, this.ctrl.target);
    for (const q of this.decor.portes) if (q.salle === "rue") q.vers = 1;
    this.reglerCommandes();
  }
  private descendre() {
    const { c, p } = this.cadrage("ensemble");
    const d = p.clone().sub(c).multiplyScalar(1.8).add(c).add(new THREE.Vector3(0, 50, 0));
    this.vol = new Voyage([cle(d, c), cle(p.clone().lerp(d, 0.4), c), cle(p, c)], 2.8, FOV.haut, FOV.haut, () => this.finVol());
    this.reglerCommandes();
  }
  private finVol() {
    this.intro = false;
    this.vol = null;
    this.reglerCommandes();
  }
  /** Coupe court à l'arrivée ou au trajet en cours. */
  passer() {
    if (this.vol) this.vol.t = Math.max(this.vol.t, 0.999);
  }
  get enTrajet() {
    return !!this.vol;
  }

  viser(vue: Vue, immediat = false) {
    if (this.o.mode === "complet" && estSalle(vue)) return this.entrer(vue, immediat);
    if (this.intro && vue === this.vue && !immediat) return; // l'arrivée est en cours, on la laisse finir
    const sortie = this.dedans;
    this.vue = vue;
    const { c, p } = this.cadrage(vue);
    this.promenade = this.o.mode === "decor" && !this.calme;
    if (sortie) {
      this.quitter(sortie);
      this.dedans = null;
      this.pose = false;
      this.eclairer();
      this.o.auLieu?.(null);
    }
    if (immediat || this.calme) {
      this.vol = null;
      this.arrivee = false;
      this.ctrl.target.copy(c);
      this.camera.position.copy(p);
      this.camera.lookAt(c);
      this.coupe = 0;
      this.remettreFov();
      this.reglerCommandes();
      this.demande();
      return;
    }
    this.arrivee = false;
    const p0 = this.camera.position.clone(), c0 = this.ctrl.target.clone();
    if (sortie) {
      // On ressort par le haut : les murs redescendent, l'atelier se révèle.
      const recul = p0.clone().lerp(p, 0.16).setY(Math.max(9, p0.y + 7));
      this.vol = new Voyage([cle(p0, c0), cle(recul, c0.clone().setY(0.6)), cle(p, c)], 2.9, this.camera.fov, FOV.haut, () => this.finVol());
    } else this.vol = new Voyage([cle(p0, c0), cle(p0.clone().lerp(p, 0.5), c0.clone().lerp(c, 0.5)), cle(p, c)], 1.6, this.camera.fov, FOV.haut, () => this.finVol());
    this.reglerCommandes();
  }

  /** Regard à hauteur d'homme une fois dans la salle. */
  private regardSalle(id: SalleId): Cle {
    const v = VUES[id];
    const etroit = this.taille.w * (1 - this.marge.droite) < this.taille.h * 0.8;
    const p = new THREE.Vector3(...v.oeil), c = new THREE.Vector3(...v.cible);
    // L'agent reste bien en vue, même quand un panneau occupe la droite de l'écran.
    const [ax, az] = POINTS[id].agent, loin = p.distanceTo(c);
    const vers = new THREE.Vector3(ax, 1.3, az).sub(p).normalize().multiplyScalar(loin).add(p);
    c.lerp(vers, etroit ? 0.85 : 0.42);
    // Cible proche : ainsi tourner la vue revient à tourner la tête.
    return { p, c: p.clone().add(c.sub(p).normalize().multiplyScalar(1.2)) };
  }

  private entrer(id: SalleId, immediat: boolean) {
    const avant = this.dedans;
    if (avant === id && !immediat) return;
    this.vue = id;
    this.intro = false;
    if (avant) this.quitter(avant);
    else this.rappeler();
    this.dedans = id;
    this.pose = false;
    this.eclairer();
    this.face = false;
    this.arrivee = false;
    this.promenade = false;
    this.survoler(null);
    this.decor.affiner(id);
    void this.affinerAgent(id);
    const fin = this.regardSalle(id);
    const arrive = () => {
      this.pose = true;
      this.eclairer();
      this.finVol();
      const a = this.agents.get(id)!;
      this.attitude(id, "salue");
      this.tournerVersCamera(a);
      this.o.auLieu?.(id);
    };
    const porte = this.decor.portes.find((p) => p.salle === id);
    if (immediat || this.calme) {
      this.camera.position.copy(fin.p);
      this.ctrl.target.copy(fin.c);
      this.camera.fov = FOV.dedans;
      this.camera.updateProjectionMatrix();
      this.coupe = 1;
      this.vol = null;
      arrive();
      this.attitude(id, "ecoute");
      const a = this.agents.get(id)!;
      a.p.corps.rotation.y = a.cap;
      this.demande();
      return;
    }
    const p0 = this.camera.position.clone(), c0 = this.ctrl.target.clone();
    const v = VUES[id];
    const loin = (a: THREE.Vector3, b: THREE.Vector3) => a.clone().add(b.clone().sub(a).normalize().multiplyScalar(4));
    const pas = v.chemin.map((q) => new THREE.Vector3(...q));
    const cles: Cle[] = [cle(p0, c0)];
    if (avant) {
      // D'une salle à l'autre, à pied : on ressort, on longe l'atelier, on entre.
      const s = VUES[avant].chemin.map((q) => new THREE.Vector3(...q)).reverse();
      if (avant !== "atelier") s.forEach((q, i) => cles.push(cle(q, loin(q, s[i + 1] ?? pas[0]))));
      if (id !== "atelier") {
        const { x: sx, z: sz } = s[s.length - 1] ?? p0;
        if (avant !== "atelier" && sx !== pas[0].x && sz !== pas[0].z) { const coin = new THREE.Vector3(4.6, 1.65, 0.8); cles.push(cle(coin, loin(coin, pas[0]))); }
        pas.forEach((q, i) => cles.push(cle(q, loin(q, pas[i + 1] ?? fin.p))));
      }
    } else {
      // Depuis le ciel : on descend devant la porte, puis on marche.
      const haut = pas[0].clone().add(new THREE.Vector3(id === "atelier" ? 0.6 : v.chemin[0][2] === v.chemin[1][2] ? -3 : 0.4, 7.5, id === "atelier" ? 9 : v.chemin[0][2] === v.chemin[1][2] ? 4 : 6.5));
      cles.push(cle(haut, pas[pas.length - 1].clone().setY(1)));
      pas.forEach((q, i) => cles.push(cle(q, loin(q, pas[i + 1] ?? fin.p))));
    }
    cles.push(fin);
    const long = avant ? 3.4 + cles.length * 0.25 : 5.2;
    this.vol = new Voyage(cles, long, this.camera.fov, FOV.dedans, arrive);
    if (porte) setTimeout(() => { if (this.dedans === id) porte.vers = 1; }, long * (avant ? 520 : 560));
    if (id === "atelier") for (const q of this.decor.portes) if (q.salle === "rue") q.vers = 1;
    this.reglerCommandes();
  }

  private quitter(id: SalleId) {
    const a = this.agents.get(id)!, e = ECRANS[id];
    a.p.regard = null;
    a.cap = Math.atan2(-(e.p[2] - a.repos[1]), e.p[0] - a.repos[0]);
    this.attitude(id, "ecran");
    this.face = false;
    const porte = this.decor.portes.find((p) => p.salle === id);
    if (porte) porte.vers = 1;
    setTimeout(() => { if (porte && this.dedans !== id) porte.vers = 0; }, 2600);
  }

  private tournerVersCamera(a: AgentVif) {
    const p = a.p.corps.position;
    a.cap = Math.atan2(-(this.camera.position.z - p.z), this.camera.position.x - p.x);
  }

  /** Face à face : on s'approche de l'agent pour lui parler, ou on reprend du recul. */
  conversation(oui: boolean) {
    const id = this.dedans;
    if (!id || this.face === oui || (this.vol && !this.pose)) return;
    this.face = oui;
    const a = this.agents.get(id)!;
    const cadre = () => {
      const y = a.p.yeux(new THREE.Vector3());
      y.x = a.repos[0]; y.z = a.repos[1];
      const o = new THREE.Vector3(...VUES[id].oeil).sub(y).setY(0).normalize();
      const p = y.clone().addScaledVector(o, this.taille.w < 560 ? 1.45 : 1.75).setY(y.y + 0.02);
      return { p, c: p.clone().add(y.clone().add(new THREE.Vector3(0, -0.13, 0)).sub(p).normalize().multiplyScalar(1.2)) };
    };
    const but = oui ? cadre() : this.regardSalle(id);
    if (this.calme) {
      this.camera.position.copy(but.p);
      this.ctrl.target.copy(but.c);
      this.camera.fov = oui ? FOV.face : FOV.dedans;
      this.camera.updateProjectionMatrix();
      return this.demande();
    }
    const p0 = this.camera.position.clone(), c0 = this.ctrl.target.clone();
    this.vol = new Voyage([cle(p0, c0), cle(p0.clone().lerp(but.p, 0.5), c0.clone().lerp(but.c, 0.5)), but], 1.5, this.camera.fov, oui ? FOV.face : FOV.dedans, () => this.finVol());
    this.reglerCommandes();
  }

  private cadrage(vue: Vue) {
    const c = new THREE.Vector3(1.5, 0, 0.2);
    let larg = 74, prof = 46, az = 0.5, el = 0.7;
    if (vue === "technicien") { c.set(-12.6, 1.0, 7.4); larg = 8.4; prof = 5; az = 0.85; el = 0.36; }
    else if (vue === "voiture") { c.set(12.6, 0.8, 12.6); larg = 11; prof = 7; az = 0.35; el = 0.34; }
    else if (vue !== "ensemble") {
      const z = ZONES[(estSalle(vue) ? vue : vue.slice(7)) as SalleId];
      c.set(z.x, 0.5, z.z);
      larg = z.w * 1.15 + 1; prof = z.d * 1.05 + 1; az = 0.42; el = 0.74;
    }
    if (vue === "ensemble" && this.o.mode === "complet" && this.taille.w < 560) c.set(-0.5, 0, 0.5); // téléphone : on cadre le bâtiment
    if (vue === "ensemble" && this.o.mode === "decor") { c.set(1.5, -1, 2.2); larg = 78; prof = 50; el = 0.74; } // plateau entier, socle compris
    const w = this.taille.w * (1 - this.marge.droite), h = this.taille.h * (1 - this.marge.bas);
    const tan = Math.tan((FOV.haut * Math.PI) / 360);
    // Encombrement vu de biais, ramené à la hauteur d'image disponible.
    const horiz = larg * Math.cos(az) + prof * Math.sin(az) * 0.8;
    const vert = (prof * Math.cos(az) + larg * Math.sin(az) * 0.6) * Math.sin(el) + 4;
    const dh = (horiz / 2 / tan) * (this.taille.h / w);
    const dv = (vert / 2 / tan) * (this.taille.h / h);
    // En plein écran on remplit l'image : les bords du quartier peuvent sortir du cadre, pas le bâtiment.
    const plein = this.o.mode === "complet" && vue === "ensemble";
    const d = plein ? Math.max(dv * 0.71, dh * (w < 560 ? 0.55 : 0.64)) : Math.max(this.o.mode === "decor" && vue === "ensemble" ? dv * 1.48 : dv, vue === "ensemble" ? dh * (w < 560 ? 0.86 : 1.12) : dh);
    const p = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(c);
    this.ctrl.maxDistance = Math.max(60, d * (vue === "ensemble" ? 1.35 : 4));
    return { c, p };
  }

  private decaler() {
    const { w, h } = this.taille;
    this.camera.setViewOffset(w, h, (w * this.margeVue.droite) / 2, (h * this.margeVue.bas) / 2, w, h);
  }

  private retaille() {
    const w = Math.max(1, this.hote.clientWidth), h = Math.max(1, this.hote.clientHeight);
    if (w === this.taille.w && h === this.taille.h) return;
    this.taille = { w, h };
    this.rendu.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.camera.aspect = w / h;
    this.decaler();
    this.camera.updateProjectionMatrix();
    if (!this.dedans && !this.vol) this.viser(this.vue, true);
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
      const c = h ? (h.object.userData as Cible) : null;
      // Dedans, seuls les agents répondent : on ne traverse pas les murs d'un clic.
      return this.dedans && c?.type !== "agent" ? null : c;
    };
    let bas: Pt | null = null;
    cv.addEventListener("pointerdown", () => { if (this.arrivee) this.passer(); }, { capture: true });
    // Une voiture se prend à la souris ou au doigt et se dépose sur un poste.
    const sol = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.8);
    let prise: { id: string; obj: THREE.Object3D; depart: THREE.Vector3; cap: number; bouge: boolean } | null = null;
    const viseePoste = (x: number, z: number) => (["pont1", "pont2", "pont3", "cabine"] as const).find((p) => Math.abs(PLACES[p].x - x) < 3.1 && Math.abs(PLACES[p].z - z) < 3.6) ?? null;
    cv.addEventListener("pointerdown", (e) => {
      bas = [e.clientX, e.clientY];
      const c = vise(e);
      const v = c?.type === "voiture" && !this.vol ? this.voitures.get(c.id) : null;
      if (!v || v.trajet || !e.isPrimary) return;
      this.ctrl.enabled = false;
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
      if (this.vol) return;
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
    const [type, c] = id.split(":");
    if (type === "salle") {
      if (this.dedans || this.arrivee) return false;
      const z = ZONES[c as SalleId];
      v.set(z.x, c === "atelier" ? 0.4 : 2.5, z.z + (c === "atelier" ? 7 : -z.d * 0.24));
      if (c === "atelier") v.x = -10;
      return true;
    }
    if (type === "agent") {
      v.copy(this.agents.get(c as SalleId)!.p.corps.position);
      v.y = 2.12;
      return !this.dedans || this.dedans === c;
    }
    if (type === "tech") {
      const o = this.techs.get(c)?.p.corps;
      if (!o?.visible) return false;
      v.copy(o.position);
      v.y += 2.1;
      return true;
    }
    const o = this.voitures.get(c)?.obj;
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

  /** Si l'appareil peine, on simplifie l'image plutôt que de perdre en fluidité. */
  private adapter(dt: number) {
    this.lent = this.lent * 0.97 + (dt > 0.027 ? 0.03 : 0);
    if (this.lent > 0.7 && this.niveau > 0) {
      this.niveau--;
      this.lent = 0;
      this.finesse();
    }
  }
  private finesse() {
    const r = devicePixelRatio || 1;
    const dpr = Math.min(r, [0.8, 1.15, 1.35, 2][this.niveau]);
    this.rendu.setPixelRatio(dpr);
    this.composer?.setPixelRatio(dpr);
    const taille = this.niveau >= 2 ? 4096 : 2048;
    if (this.soleil.shadow.mapSize.x > taille) { this.soleil.shadow.mapSize.setScalar(taille); this.soleil.shadow.map?.dispose(); this.soleil.shadow.map = null as never; }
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
      if (id !== this.enMain) {
        if (v.trajet) {
          const q = v.trajet.avance(dt);
          v.obj.position.set(q.x, Math.max(0.03, v.obj.position.y - dt * 1.4), q.z);
          // Marche arrière en sortie de poste, puis le nez suit la route.
          if (q.cap !== null) v.obj.rotation.y = tourne(v.obj.rotation.y, Math.abs(Math.sin(q.cap)) > 0.7 ? -Math.PI / 2 : q.cap, dt * 5);
          if (q.fini) { v.trajet = null; v.pont = v.place && estPont(v.place) ? v.place : null; }
        } else {
          v.obj.rotation.y = tourne(v.obj.rotation.y, v.capFinal, dt * 4);
          v.obj.position.y = v.pont ? this.bras[v.pont].h + 0.03 : v.obj.position.y + (0.03 - v.obj.position.y) * Math.min(1, dt * 3);
        }
      }
      const h = v.obj.position.y;
      v.ombre.position.set(v.obj.position.x, 0.05, v.obj.position.z);
      v.ombre.rotation.y = v.obj.rotation.y;
      v.ombre.scale.setScalar(1 + h * 0.18);
    }
    for (const p of this.passants) {
      p.s = (p.s + p.v * dt) % longueurCircuit(p.dec);
      const q = circuit(p.s, p.dec);
      p.o.position.set(q.x, 0.03, q.z);
      p.o.rotation.y = q.cap + (p.sens < 0 ? Math.PI : 0);
    }
    const ouvertes = new Set<SalleId>();
    const passe = (x: number, z: number) => { for (const p of this.decor.portes) if (p.salle !== "rue" && Math.hypot(p.x - x, p.z - z) < 1.7) ouvertes.add(p.salle); };
    for (const v of this.techs.values()) {
      const c = v.p.corps;
      if (!c.visible) continue;
      if (v.trajet) {
        const q = v.trajet.avance(dt);
        c.position.x = q.x;
        c.position.z = q.z;
        passe(q.x, q.z);
        if (q.cap !== null) c.rotation.y = tourne(c.rotation.y, q.cap, dt * 7);
        if (q.fini) { v.trajet = null; v.p.geste = v.lieu.startsWith("pause") ? "ecoute" : v.geste; if (!v.visible) c.visible = false; }
      } else c.rotation.y = tourne(c.rotation.y, v.cap, dt * 5);
      v.p.porteMasque(v.p.geste === "soude");
      v.p.anime(t, dt);
    }
    for (const [id, a] of this.agents) {
      const c = a.p.corps;
      if (a.trajet) {
        const q = a.trajet.avance(dt);
        c.position.x = q.x;
        c.position.z = q.z;
        passe(q.x, q.z);
        if (q.cap !== null) c.rotation.y = tourne(c.rotation.y, q.cap, dt * 7);
        if (q.fini) { a.trajet = null; this.attitude(id, "ecoute"); }
      } else {
        if (this.dedans === id && this.pose && a.attitude !== "pense") this.tournerVersCamera(a);
        const e = ECRANS[id];
        const but = a.attitude === "pense" ? Math.atan2(-(e.p[2] - a.repos[1]), e.p[0] - a.repos[0]) : a.cap;
        c.rotation.y = tourne(c.rotation.y, but, dt * 4);
        if (a.attitude === "salue" && t - a.depuis > 1.9) this.attitude(id, "ecoute");
      }
      a.p.regard = this.dedans === id && this.pose && a.attitude !== "pense" ? this.camera.position : null;
      a.p.anime(t, dt);
      const f = this.ecrans.get(id)!;
      f.vers = this.dedans === id && this.face ? 0 : 1;
      f.anime(t, this.calme ? 1 : dt);
    }
    for (const p of this.decor.portes) if (p.salle !== "rue" && p.salle !== this.dedans && this.o.mode === "complet" && !this.vol) p.vers = ouvertes.has(p.salle) ? 1 : 0;
      else if (p.salle !== "rue" && ouvertes.has(p.salle)) p.vers = 1;
    this.decor.animer(this.calme ? 9 : dt);
    this.effets(t);
    this.vieDuQuartier(dt, t);

    // La scène glisse à côté du panneau quand il s'ouvre.
    const mv = this.margeVue, k = Math.min(1, dt * 4.5);
    if (Math.abs(mv.droite - this.marge.droite) + Math.abs(mv.bas - this.marge.bas) > 0.0005) {
      mv.droite += (this.marge.droite - mv.droite) * k;
      mv.bas += (this.marge.bas - mv.bas) * k;
      this.decaler();
    }
    if (this.vol) {
      this.vol.avance(dt, this.camera, this.ctrl.target);
      this.camera.lookAt(this.ctrl.target);
    } else if (this.ctrl.enabled) this.ctrl.update();
    else {
      if (this.promenade && dt) {
        // Très lent va-et-vient, pour sentir le volume.
        const d = this.camera.position.clone().sub(this.ctrl.target);
        d.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.cos(t * 0.16) * 0.0165 * dt);
        this.camera.position.copy(this.ctrl.target).add(d);
      }
      this.camera.lookAt(this.ctrl.target);
    }
    if (this.dedans && this.vol === null) {
      // Respiration légère : on est debout dans la pièce, pas sur un trépied.
      this.camera.position.y += Math.sin(t * 1.25) * 0.0009;
    }
    // Les murs montent quand on descend, se replient quand on s'élève.
    const y = this.camera.position.y;
    // De haut, on éloigne le plan proche : la profondeur gagne en précision et les sols ne scintillent plus.
    const pres = y > 9 ? Math.min(12, 0.12 + (y - 9) * 0.35) : 0.12;
    if (Math.abs(pres - this.camera.near) > 0.05 || (pres === 0.12) !== (this.camera.near === 0.12)) { this.camera.near = pres; this.camera.updateProjectionMatrix(); }
    const veut = this.dedans || this.arrivee || (this.vol && this.coupe > 0.01);
    this.coupe = veut ? palier(12.5, 5.6, y) : 0;
    this.decor.haut.visible = this.coupe > 0.001;
    this.e.coupe.constant = 0.5 + this.coupe * 5.6;
    const d = this.arrivee || !this.dedans ? palier(0.55, 1, this.coupe) * (this.arrivee ? 0.6 : 1) : palier(0.5, 1, this.coupe);
    if (Math.abs(d - this.e.u.uDedans.value) > 0.001) { this.e.u.uDedans.value = d; this.eclairer(); }
    this.brouillard.near = this.dedans || this.arrivee ? 60 : Math.max(70, this.camera.position.distanceTo(this.ctrl.target) * 0.95);
    this.brouillard.far = this.brouillard.near + 260;

    this.camera.updateMatrixWorld();
    if (this.image++ % (this.niveau > 1 ? 1 : this.niveau ? 2 : 4) === 0 || this.calme) this.rendu.shadowMap.needsUpdate = true;
    if (this.composer && this.niveau > 0) this.composer.render(dt);
    else this.rendu.render(this.scene, this.camera);
    this.placerEtiquettes();
  }

  private effets(t: number) {
    const auPoste = (g: Geste) => [...this.techs.values()].find((v) => v.p.corps.visible && !v.trajet && v.geste === g && /^(pont|cabine|etabli)/.test(v.lieu));
    const s = auPoste("soude");
    const arc = !!s && !this.calme && t % 3.4 < 2.1;
    this.etincelles.visible = arc;
    this.lueur.intensity = arc ? 14 + Math.sin(t * 70) * 8 : 0;
    if (s && arc) {
      const c = s.p.corps;
      const ox = c.position.x + Math.cos(c.rotation.y) * 0.62, oz = c.position.z - Math.sin(c.rotation.y) * 0.62;
      this.lueur.position.set(ox, 1.12, oz);
      const a = this.etincelles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < a.count; i++) {
        const k = (t * 1.7 + i * 0.618) % 1, an = i * 2.4;
        a.setXYZ(i, ox + Math.cos(an) * k * (0.35 + (i % 5) * 0.16), 1.12 + k * 0.4 - k * k * 1.4, oz + Math.sin(an) * k * (0.35 + (i % 4) * 0.16));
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
    this.visiteN++;
    this.observateurs.forEach((x) => x.disconnect());
    this.nettoyage.forEach((f) => f());
    this.ctrl.dispose();
    this.e.detruire();
    this.composer?.dispose();
    this.env.forEach((t) => t.dispose());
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
    if (x > 8 && z < 7.2) return [[x, z], [10.7, z], [10.7, 9.2], [8, 9.2], [6.8, 9.2], [6.8, ALLEE]];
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
