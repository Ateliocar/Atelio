import * as THREE from "three";
import type { Plan } from "./ressources";

/**
 * Lumière de l'atelier. Le soleil est calculé en direct ; le ciel et les lampes viennent
 * d'images calculées à l'avance dans Blender (scripts/atelier3d/batiment.py) :
 *  - murs et sols : une image par surface ;
 *  - meubles, voitures, personnes : une grille de sondes, lue à l'endroit où ils se trouvent.
 */
export type Genre = "bas" | "haut" | "sonde" | "dehors";
type Cartes = Record<"bas-ouvert" | "bas-jour" | "bas-lampes" | "haut-jour" | "haut-lampes" | "sondes-ouvert" | "sondes-jour" | "sondes-lampes", THREE.Texture>;

export class Eclairage {
  readonly u = {
    uDedans: { value: 0 },
    uCiel: { value: new THREE.Color(1, 1, 1) },
    uSolCiel: { value: new THREE.Color("#8d8a72") },
    uLampes: { value: new THREE.Color(0, 0, 0) },
    uReflet: { value: 1 },
    uGrille: { value: new THREE.Vector4() },
    uEch: { value: new THREE.Vector3() },
    uSondeOuvert: { value: null as THREE.Texture | null },
    uSondeJour: { value: null as THREE.Texture | null },
    uSondeLampes: { value: null as THREE.Texture | null },
  };
  private faits = new Map<string, THREE.Material>();
  /** Coupe horizontale : les murs hauts montent quand on entre dans une pièce. */
  readonly coupe = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.5);

  constructor(private cartes: Cartes, plan: Plan) {
    this.u.uGrille.value.fromArray(plan.grille);
    this.u.uEch.value.set(plan.echelles.ouvert, plan.echelles.jour, plan.echelles.lampes);
    this.u.uSondeOuvert.value = cartes["sondes-ouvert"];
    this.u.uSondeJour.value = cartes["sondes-jour"];
    this.u.uSondeLampes.value = cartes["sondes-lampes"];
  }

  /** Copie une matière en la reliant à la lumière de cette scène. */
  matiere<T extends THREE.MeshStandardMaterial>(src: T, genre: Genre, cle = src.uuid, coupe = genre === "haut"): T {
    const id = genre + cle + coupe;
    const deja = this.faits.get(id);
    if (deja) return deja as T;
    const m = src.clone() as T;
    const carte = genre === "bas" || genre === "haut";
    const u: Record<string, { value: unknown }> = { ...this.u };
    if (carte) {
      u.uCarteOuvert = { value: genre === "bas" ? this.cartes["bas-ouvert"] : this.cartes["haut-jour"] };
      u.uCarteJour = { value: this.cartes[`${genre}-jour`] };
      u.uCarteLampes = { value: this.cartes[`${genre}-lampes`] };
    }
    if (coupe) { m.clippingPlanes = [this.coupe]; m.clipShadows = true; }
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", `#include <common>\nvarying vec3 vMonde;\n${carte ? "attribute vec2 uv1;\nvarying vec2 vCarte;" : ""}`)
        .replace("#include <project_vertex>", `#include <project_vertex>
          vec4 monde_ = vec4( transformed, 1.0 );
          #ifdef USE_INSTANCING
            monde_ = instanceMatrix * monde_;
          #endif
          vMonde = ( modelMatrix * monde_ ).xyz;
          ${carte ? "vCarte = uv1;" : ""}`);
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", `#include <common>
          varying vec3 vMonde;
          uniform float uDedans, uReflet; uniform vec3 uCiel, uSolCiel, uLampes, uEch; uniform vec4 uGrille;
          vec3 lire_( sampler2D t, vec2 p, float e ) { vec3 v = texture2D( t, p ).rgb; return v * v * e; }
          ${carte ? "varying vec2 vCarte; uniform sampler2D uCarteOuvert, uCarteJour, uCarteLampes;" : genre === "sonde" ? "uniform sampler2D uSondeOuvert, uSondeJour, uSondeLampes;" : ""}`)
        .replace("#include <lights_fragment_maps>", `#include <lights_fragment_maps>
          vec3 lum_;
          vec3 nm_ = inverseTransformDirection( normal, viewMatrix );
          ${carte
            ? `lum_ = uCiel * mix( lire_( uCarteOuvert, vCarte, ${genre === "bas" ? "uEch.x" : "uEch.y"} ), lire_( uCarteJour, vCarte, uEch.y ), uDedans ) + uLampes * lire_( uCarteLampes, vCarte, uEch.z );`
            : genre === "sonde"
              ? `vec2 g_ = ( vMonde.xz - uGrille.xy ) / uGrille.zw;
                 float in_ = step( 0.0, g_.x ) * step( g_.x, 1.0 ) * step( 0.0, g_.y ) * step( g_.y, 1.0 );
                 vec3 ciel_ = mix( vec3( 0.8 ), lire_( uSondeOuvert, g_, uEch.x ), in_ );
                 ciel_ = mix( ciel_, lire_( uSondeJour, g_, uEch.y ), uDedans * in_ );
                 lum_ = ( uCiel * ciel_ + uLampes * lire_( uSondeLampes, g_, uEch.z ) * in_ ) * ( 0.86 + 0.36 * nm_.y + 0.3 * dot( nm_, vec3( -0.57, 0.36, 0.74 ) ) + 0.26 * max( normal.z, 0.0 ) - 0.08 );
                 lum_ = mix( lum_, vec3( dot( lum_, vec3( 0.3, 0.5, 0.2 ) ) ), 0.4 );
                 lum_ = lum_ * 1.16 / ( 1.0 + 0.3 * dot( lum_, vec3( 0.333 ) ) );`
              : `lum_ = mix( uSolCiel * dot( uCiel, vec3( 0.333 ) ), uCiel, nm_.y * 0.5 + 0.5 ) * 0.9;`}
          irradiance = lum_ * PI;
          float occ_ = uReflet * mix( 0.22, 1.0, smoothstep( 0.02, 0.7, dot( lum_, vec3( 0.333 ) ) ) );
          radiance *= occ_;
          #ifdef USE_CLEARCOAT
            clearcoatRadiance *= occ_;
          #endif`);
    };
    m.customProgramCacheKey = () => "atelio-" + genre;
    this.faits.set(id, m);
    return m;
  }

  /** Relie toutes les matières d'un objet. */
  relier(o: THREE.Object3D, genre: Genre, ombre = true, coupe = false) {
    o.traverse((x) => {
      const m = x as THREE.Mesh;
      if (!m.isMesh) return;
      m.material = this.matiere(m.material as THREE.MeshStandardMaterial, genre, undefined, coupe || genre === "haut");
      const verre = (m.material as THREE.Material).transparent;
      m.castShadow = ombre && !verre;
      m.receiveShadow = !verre;
    });
    return o;
  }

  detruire() {
    this.faits.forEach((m) => m.dispose());
  }
}
