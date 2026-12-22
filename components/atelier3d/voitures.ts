import * as THREE from "three";
import * as Skel from "three/examples/jsm/utils/SkeletonUtils.js";
import type { Silhouette } from "@/lib/atelier/donnees";
import type { Eclairage } from "./eclairage";
import { modele } from "./ressources";

export type ModeleVoiture = Silhouette | "camionnette";
const peintures = new WeakMap<THREE.Material, THREE.MeshPhysicalMaterial>();

/** Peinture vernie : une couche de couleur sous un vernis brillant. */
function vernis(src: THREE.MeshStandardMaterial) {
  let m = peintures.get(src);
  if (!m) {
    m = new THREE.MeshPhysicalMaterial({ map: src.map, roughness: 0.42, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, alphaTest: 0.5, side: THREE.DoubleSide });
    peintures.set(src, m);
  }
  return m;
}

/** Une voiture ancienne, le nez vers +x, roues posées à y = 0. Les modèles viennent de scripts/atelier3d/voitures.py. */
export async function creerVoiture(silhouette: ModeleVoiture, couleur: string, e: Eclairage) {
  const g = await modele(`voitures/${silhouette}`);
  const o = Skel.clone(g.scene) as THREE.Group;
  o.traverse((x) => {
    const m = x as THREE.Mesh;
    if (!m.isMesh) return;
    const src = m.material as THREE.MeshStandardMaterial;
    if (src.name === "peinture") {
      const p = e.matiere(vernis(src), "sonde", src.uuid + couleur);
      p.color.set(couleur);
      m.material = p;
    } else m.material = e.matiere(src, "sonde", "auto-" + src.name);
    const verre = src.name === "verre" || src.name === "phare";
    m.castShadow = src.name === "peinture" || src.name === "pneu" || src.name === "sombre";
    m.receiveShadow = !verre;
  });
  const g2 = new THREE.Group();
  g2.add(o);
  return g2;
}
