import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EXRLoader } from "three/examples/jsm/loaders/EXRLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/** Dossier des modèles et textures (voir scripts/atelier3d). */
export const BASE = "/atelier";
export type Vec3 = [number, number, number];
/** Plan écrit par scripts/atelier3d/batiment.py : place des meubles, des écrans et des lampes. */
export type Plan = {
  meubles: [nom: string, x: number, y: number, z: number, ry: number, s: number, haut?: string][];
  ecrans: [x: number, y: number, z: number, ry: number, l: number, h: number][];
  lampes: Vec3[];
  echelles: { ouvert: number; jour: number; lampes: number };
  grille: [number, number, number, number];
  matieres: Record<string, [texture: string, motif: number, teinte: Vec3]>;
};

const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map<string, Promise<unknown>>();
const garde = <T>(cle: string, f: () => Promise<T>): Promise<T> => {
  let p = cache.get(cle) as Promise<T> | undefined;
  if (!p) {
    p = f();
    cache.set(cle, p);
    p.catch(() => cache.delete(cle)); // un échec réseau pourra être retenté
  }
  return p;
};
export const modele = (chemin: string) => garde<GLTF>(chemin, () => gltf.loadAsync(`${BASE}/${chemin}.glb`));
export const exr = (nom: string) => garde(nom, () => new EXRLoader().loadAsync(`${BASE}/ciel/${nom}.exr`));
export const plan3d = () => garde<Plan>("plan", () => fetch(`${BASE}/batiment/plan.json`).then((r) => { if (!r.ok) throw new Error("plan"); return r.json(); }));
export const carteLumiere = (nom: string) =>
  garde(nom, async () => {
    const t = await new THREE.TextureLoader().loadAsync(`${BASE}/batiment/lumiere-${nom}.webp`);
    t.flipY = false;
    t.colorSpace = THREE.NoColorSpace;
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    return t;
  });
