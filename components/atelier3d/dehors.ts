import * as THREE from "three";
import type { Eclairage } from "./eclairage";
import { hasard, Lot, plan, texture } from "./outils";
import { BAIES, circuit, DZ, longueurCircuit, NORD, rectRond, RUE, ZC } from "./reperes";
import { modele } from "./ressources";

/* Tout ce qui entoure l'atelier : jardin, rue, cour, arbres, maisons d'en face, horizon. */

const V = { vert: "#174a37", laiton: "#b8924c", creme: "#ece5d5", tronc: "#5d4a38" };

/** Bruit de fond : petites taches de tailles variées, sans raccord visible. */
function grain(c: CanvasRenderingContext2D, n: number, taille: number, teintes: string[], alpha: number, graine: number, t: [number, number]) {
  const r = hasard(graine);
  c.globalAlpha = alpha;
  for (let i = 0; i < n; i++) {
    c.fillStyle = teintes[Math.floor(r() * teintes.length)];
    const x = r() * taille, y = r() * taille, w = t[0] + r() * t[1];
    for (const dx of [-taille, 0]) for (const dy of [-taille, 0]) c.fillRect(x + dx, y + dy, w, w * (0.5 + r()));
  }
  c.globalAlpha = 1;
}

function matieres(e: Eclairage) {
  const m = (map: THREE.Texture | null, o: THREE.MeshStandardMaterialParameters = {}) => e.matiere(new THREE.MeshStandardMaterial({ map, roughness: 0.95, ...o }), "dehors");
  const herbe = texture(512, 512, (c) => {
    c.fillStyle = "#6d7f45"; c.fillRect(0, 0, 512, 512);
    grain(c, 500, 512, ["#5d7038", "#7d8c4c", "#87924f", "#566a35"], 0.16, 3, [20, 60]);
    grain(c, 22000, 512, ["#536833", "#88985a", "#95a064", "#48602e", "#a3a468"], 0.42, 9, [1, 2]);
  });
  const bitume = texture(512, 512, (c) => {
    c.fillStyle = "#5b5e5e"; c.fillRect(0, 0, 512, 512);
    grain(c, 260, 512, ["#535656", "#656868"], 0.18, 5, [20, 80]);
    grain(c, 16000, 512, ["#474a4a", "#737675", "#85847f"], 0.4, 6, [1, 1.6]);
  });
  const dalle = texture(512, 512, (c) => {
    const r = hasard(8);
    c.fillStyle = "#8f887a"; c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 5; x++) {
      const v = 176 + r() * 22;
      c.fillStyle = `rgb(${v},${v - 7},${v - 22})`;
      const w = 128, dx = x * w - (y % 2) * 64;
      c.fillRect(dx + 1.5, y * 64 + 1.5, w - 3, 61);
    }
    grain(c, 9000, 512, ["#7c7568", "#cbc3b2"], 0.22, 12, [1, 2]);
  });
  const sable = texture(256, 256, (c) => { c.fillStyle = "#cdc3ae"; c.fillRect(0, 0, 256, 256); grain(c, 6000, 256, ["#b3a78f", "#e0d8c6"], 0.35, 14, [1, 1.6]); });
  return { m, herbe, bitume, dalle, sable };
}

/** Surface plane dont la texture suit les mètres du sol. */
function auMetre(g: THREE.BufferGeometry, pas: number) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / pas; uv[i * 2 + 1] = p.getZ(i) / pas; }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

/** Arbres : tronc ramifié et bouquets de feuilles, éclairés comme un volume. */
function arbres(e: Eclairage, poses: { x: number; z: number; s: number; t: number }[], leger: boolean) {
  const g = new THREE.Group();
  const feuille = texture(256, 256, (c) => {
    const r = hasard(31);
    c.clearRect(0, 0, 256, 256);
    c.strokeStyle = "#5a4c34"; c.lineWidth = 3;
    for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(128, 236); c.quadraticCurveTo(128 + (r() - 0.5) * 90, 150, 30 + r() * 196, 24 + r() * 130); c.stroke(); }
    for (let i = 0; i < 190; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * 112, x = 128 + Math.cos(a) * d, y = 122 + Math.sin(a) * d;
      const v = 150 + r() * 105;
      c.save(); c.translate(x, y); c.rotate(r() * 6.28);
      c.fillStyle = `rgb(${v},${v},${v * 0.9})`;
      c.beginPath(); c.ellipse(0, 0, 11 + r() * 5, 5 + r() * 2.5, 0, 0, 7); c.fill();
      c.restore();
    }
  });
  const familles = 3;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), coul = new THREE.Color();
  const TEINTES = ["#6f8c44", "#7f9550", "#5f7f3f", "#c79a3e", "#a9a04a", "#6b8a55"];
  for (let f = 0; f < familles; f++) {
    const r = hasard(50 + f * 7);
    const bois = new Lot();
    const branches: THREE.Vector3[] = [];
    const H = 1.7 + f * 0.25;
    bois.tube(V.tronc, 0, -0.1, 0, 0.17, H, { r2: 0.11, n: 7 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * 6.28 + r(), inc = 0.45 + r() * 0.5, L = 1.2 + r() * 0.8;
      const d = new THREE.Vector3(Math.cos(a) * Math.sin(inc), Math.cos(inc), Math.sin(a) * Math.sin(inc));
      const c = new THREE.CylinderGeometry(0.025, 0.075, L, 5);
      c.applyMatrix4(m4.makeRotationFromQuaternion(q.setFromUnitVectors(up, d)));
      const mil = d.clone().multiplyScalar(L / 2).add(new THREE.Vector3(0, H - 0.3, 0));
      bois.forme(c, V.tronc, mil.x, mil.y, mil.z);
      branches.push(d.clone().multiplyScalar(L).add(new THREE.Vector3(0, H - 0.3, 0)));
    }
    // Feuillage : plusieurs boules inégales, couvertes de petits plans.
    const centre = new THREE.Vector3(0, H + 1.05, 0);
    const boules = [centre, ...branches].map((c, i) => ({ c, r: i ? 0.72 + r() * 0.3 : 1.15 }));
    const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = [];
    const N = leger ? 110 : 210;
    for (let i = 0; i < N; i++) {
      const b = boules[i % boules.length];
      const a = r() * 6.28, cz = r() * 2 - 1, s = Math.sqrt(1 - cz * cz);
      const n = new THREE.Vector3(Math.cos(a) * s, cz, Math.sin(a) * s);
      const p = n.clone().multiplyScalar(b.r * (0.62 + r() * 0.38)).add(b.c);
      const t = (leger ? 0.62 : 0.46) + r() * 0.24;
      const ax = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), ay = new THREE.Vector3().crossVectors(ax, n).normalize().multiplyScalar(t);
      const dir = p.clone().sub(centre).normalize().lerp(n, 0.4).lerp(up, 0.15).normalize();
      const o = pos.length / 3;
      ax.crossVectors(ay, n).normalize().multiplyScalar(t);
      for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        const w = p.clone().addScaledVector(ax, u * 2 - 1).addScaledVector(ay, v * 2 - 1);
        pos.push(w.x, w.y, w.z); nor.push(dir.x, dir.y, dir.z); uv.push(u, v);
      }
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const miens = poses.filter((_, i) => i % familles === f);
    const bm = bois.maille(e.matiere(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), "dehors"));
    const troncs = new THREE.InstancedMesh(bm.geometry, bm.material, miens.length);
    const matF = new THREE.MeshStandardMaterial({ map: feuille, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85 });
    const mf = e.matiere(matF, "dehors");
    // Les deux faces d'une feuille prennent la même lumière : pas de taches noires.
    const avant = mf.onBeforeCompile;
    mf.onBeforeCompile = (s, x) => { avant.call(mf, s, x); s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal = normalize( vNormal ); nonPerturbedNormal = normal;"); };
    mf.customProgramCacheKey = () => "atelio-feuille";
    const cime = new THREE.InstancedMesh(geo, mf, miens.length);
    miens.forEach((p, i) => {
      const k = p.s * (0.92 + (i % 5) * 0.05);
      m4.compose(new THREE.Vector3(p.x, -0.12, p.z), q.setFromAxisAngle(up, i * 2.4), new THREE.Vector3(k, k * (0.92 + (i % 3) * 0.12), k));
      troncs.setMatrixAt(i, m4);
      cime.setMatrixAt(i, m4);
      cime.setColorAt(i, coul.set(TEINTES[Math.floor(p.t * TEINTES.length)]).multiplyScalar(1.25));
    });
    for (const x of [troncs, cime]) { x.castShadow = true; x.receiveShadow = true; g.add(x); }
  }
  return g;
}

export async function construireDehors(e: Eclairage, o: { leger: boolean; horizon: boolean }) {
  const g = new THREE.Group();
  const nuit: THREE.Material[] = [];
  const T = matieres(e);
  const herbe = T.m(T.herbe), bitume = T.m(T.bitume, { roughness: 0.9 }), dalle = T.m(T.dalle, { roughness: 0.85 }), sable = T.m(T.sable);
  const couleur = e.matiere(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), "dehors");
  const r = hasard(5);

  /* Socle, trottoir, chaussée */
  const extr = (s: THREE.Shape, y: number, h: number, mat: THREE.Material, pas: number, trou?: THREE.Shape, biseau = false) => {
    if (trou) s.holes.push(trou);
    const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: biseau, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 4, curveSegments: 20 });
    geo.rotateX(-Math.PI / 2);
    auMetre(geo, pas);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(0, y, ZC);
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  extr(rectRond(43, DZ + 5.5 + NORD / 2, 13), -2.2, 1.6, herbe, 7, undefined, true).position.z -= NORD / 2;
  if (!o.horizon) extr(rectRond(42.6, DZ + 5.1 + NORD / 2, 12.6), -3.6, 1.4, sable, 5, undefined, true).position.z -= NORD / 2;
  extr(rectRond(RUE.x + 3.6, DZ + 3.6, RUE.r + 3.6), -0.12, 0.14, dalle, 2.6, rectRond(RUE.x - 3.6, DZ - 3.6, RUE.r - 3.6));
  extr(rectRond(RUE.x + 2.6, DZ + 2.6, RUE.r + 2.6), -0.05, 0.08, bitume, 5, rectRond(RUE.x - 2.6, DZ - 2.6, RUE.r - 2.6));
  const l = new Lot();
  // Bordures en pierre et marquage.
  for (let s = 0; s < longueurCircuit(0); s += 1) for (const d of [-2.66, 2.66]) { const p = circuit(s, d); l.boite("#b9b2a2", p.x, -0.06, p.z, 1.04, 0.16, 0.14, { ry: p.cap, r: 0 }); }
  for (let s = 0; s < longueurCircuit(0); s += 3.2) { const p = circuit(s, 0); l.boite("#d9d6cb", p.x, 0.022, p.z, 1.5, 0.014, 0.12, { ry: p.cap, r: 0 }); }
  const pave = (x: number, z: number, w: number, d: number, mat: THREE.Material, y = -0.02, pas = 2.6) => { const p = plan(w, d, mat, x, y, z); p.geometry.rotateX(-Math.PI / 2).translate(x, 0, z); auMetre(p.geometry, pas); p.rotation.x = 0; p.position.set(0, y, 0); g.add(p); };
  pave(3, 15.95, 62, 7.7, dalle);
  for (const x of BAIES) pave(x, 15.95, 4.6, 7.7, bitume, 0.0, 5);
  pave(6.2, 20.9, 7, 2.9, bitume, 0.03, 5);
  pave(-23.6, 1, 8.8, 22.4, bitume, -0.01, 5);
  pave(26.6, 1.6, 14.8, 21, bitume, -0.01, 5);
  for (let i = 0; i < 8; i++) l.boite("#d9d6cb", -23.6, 0.0, 10.9 - i * 3, 5.2, 0.012, 0.1, { r: 0 });
  for (const x of [22.8, 30]) for (let i = 0; i < 7; i++) l.boite("#d9d6cb", x, 0.0, 9 - i * 2.9, 5, 0.012, 0.1, { r: 0 });
  for (let i = 0; i < 6; i++) l.boite("#d9d6cb", 12.6 + i * 0.9, 0.032, RUE.z1, 0.5, 0.012, 4.4, { r: 0 });

  /* Haies taillées et massifs */
  const haie = T.m(texture(256, 256, (c) => { c.fillStyle = "#3f5a30"; c.fillRect(0, 0, 256, 256); grain(c, 9000, 256, ["#2f4725", "#54723e", "#6b8648", "#7f9554"], 0.6, 21, [2, 4]); }, 1, 1), { roughness: 1 });
  for (const [x, z, w, d] of [[-28.7, 1, 0.9, 21], [34.7, 1.6, 0.8, 20], [-12, 20.0, 28, 0.8], [22.5, 20.0, 22, 0.8]]) {
    const b = new THREE.BoxGeometry(w, 1, d, Math.ceil(w * 4), 4, Math.ceil(d * 4));
    const p = b.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = Math.sin(p.getX(i) * 9.1 + p.getZ(i) * 7.7 + p.getY(i) * 6) * 0.05; p.setXYZ(i, p.getX(i) * (1 + k * 0.4) + (w < 2 ? k : 0), p.getY(i) + k * 0.6, p.getZ(i) + (d < 2 ? k : 0)); }
    b.translate(x, 0.38, z);
    b.computeVertexNormals();
    const u = b.attributes.uv, n = b.attributes.normal;
    for (let i = 0; i < u.count; i++) u.setXY(i, (Math.abs(n.getX(i)) > 0.6 ? p.getZ(i) : p.getX(i)) / 1.5, (Math.abs(n.getY(i)) > 0.6 ? p.getZ(i) : p.getY(i)) / 1.5);
    const m = new THREE.Mesh(b, haie);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  }

  /* Arbres */
  const poses: { x: number; z: number; s: number; t: number }[] = [];
  const libre = (x: number, z: number) => {
    const surRoute = Math.abs(x) > RUE.x - 4.6 || z < RUE.z0 + 4.6 || z > RUE.z1 - 4.6;
    const dedans = x > -29.5 && x < 35.4 && z > -13.8 && z < 22;
    const patio = x > 10.5 && x < 18.5 && z < -4 && z > -13;
    return !surRoute && !dedans && !patio && poses.every((p) => Math.hypot(p.x - x, p.z - z) > 2.6);
  };
  for (let i = 0; i < 900 && poses.length < (o.leger ? 20 : 34); i++) { const x = (r() * 2 - 1) * 33, z = RUE.z0 + 4.6 + r() * (RUE.z1 - RUE.z0 - 9); if (libre(x, z)) poses.push({ x, z, s: 0.85 + r() * 0.5, t: r() }); }
  for (let i = 0; i < 40; i++) {
    const p = circuit((i / 40) * longueurCircuit(4.4), 4.6);
    if (p.z > 18 || (p.x > 34 && p.z > 4) || (p.z < RUE.z0 && Math.abs(p.x) < 34)) continue; // vue dégagée côté caméra
    poses.push({ x: p.x, z: p.z, s: 0.85 + r() * 0.35, t: r() });
  }
  poses.push({ x: 11.4, z: -11.2, s: 0.95, t: 0.55 }, { x: 17.2, z: -11.2, s: 1.05, t: 0.1 });
  const Z = RUE.z0 - 9;
  for (let i = 0; i < 5; i++) poses.push({ x: -21.5 + i * 14.3, z: Z + 0.6, s: 1.1, t: r() }, { x: -20.5 + i * 14.3, z: Z - 2.4, s: 0.9, t: r() });
  if (o.horizon)
    for (let i = 0; i < (o.leger ? 60 : 130); i++) {
      const a = r() * 6.28, d = 62 + r() * 55, x = Math.cos(a) * d * 1.15, z = Math.sin(a) * d - 4;
      if (z > 30 && Math.abs(x) < 60) continue;
      poses.push({ x, z, s: 1.5 + r() * 0.9, t: r() });
    }
  g.add(arbres(e, poses, o.leger));

  /* Lampadaires : globes et halos s'allument le soir */
  const globe = new THREE.MeshStandardMaterial({ color: "#f4ead2", emissive: "#ffcf86", emissiveIntensity: 0, roughness: 0.4 });
  const halo = new THREE.MeshBasicMaterial({ map: texture(64, 64, (c) => { const d = c.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, "rgba(255,205,125,.8)"); d.addColorStop(1, "rgba(255,205,125,0)"); c.fillStyle = d; c.fillRect(0, 0, 64, 64); }), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  nuit.push(globe, halo);
  for (let i = 0; i < 14; i++) {
    const p = circuit((i / 14) * longueurCircuit(-3) + 6, -3.05);
    if (p.z > 18 && Math.abs(p.x - 6.2) < 5) continue;
    l.tube("#16211c", p.x, 0, p.z, 0.05, 3.6, { n: 8 }); l.tube("#16211c", p.x, 0, p.z, 0.1, 0.5, { r2: 0.06, n: 10 }); l.tube("#16211c", p.x, 3.84, p.z, 0.16, 0.09, { r2: 0.05, n: 12 });
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), globe);
    b.position.set(p.x, 3.72, p.z);
    const h = plan(9, 9, halo, p.x, 0.07, p.z);
    h.receiveShadow = false;
    g.add(b, h);
  }

  /* Terrasse de l'équipe */
  const [bois, table, brique, enduit] = await Promise.all([modele("matieres/timber.grey-oak"), modele("meubles/outdoor.table-set-l"), modele("matieres/wall.brick-red"), modele("matieres/wall.plaster-white")]);
  const pris = (m: { scene: THREE.Object3D }) => { let x!: THREE.MeshStandardMaterial; m.scene.traverse((k) => { if ((k as THREE.Mesh).isMesh) x = (k as THREE.Mesh).material as THREE.MeshStandardMaterial; }); return e.matiere(x, "dehors"); };
  pave(14.1, -8.3, 8, 7.6, pris(bois), 0.03, 1.4);
  for (const [x, z, a] of [[13, -7.6, 0.3], [15.8, -9, 1.2]]) { const t = table.scene.clone(); t.position.set(x, 0.03, z); t.rotation.y = a; e.relier(t, "dehors"); g.add(t); }
  l.tube("#d8d2c2", 14.4, 0.03, -8.2, 0.035, 2.6, { n: 10 });
  l.forme(new THREE.ConeGeometry(1.9, 0.62, 8, 1, true), V.vert, 14.4, 2.75, -8.2);

  /* Abri du gardiennage */
  for (const x of [20.2, 32.6]) for (const z of [-8.6, 0.2, 9.2]) l.boite("#1b2a24", x, 0, z, 0.16, 3, 0.16, { r: 0.01 });
  for (const z of [-8.6, 0.2, 9.2]) l.boite("#1b2a24", 26.4, 3, z, 12.7, 0.16, 0.14, { r: 0.01 });
  for (const x of [20.2, 24.3, 28.5, 32.6]) l.boite("#1b2a24", x, 3.02, 0.3, 0.12, 0.12, 18, { r: 0.01 });
  const vitrage = new THREE.MeshPhysicalMaterial({ color: "#dfeeea", transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const toit = plan(12.6, 17.9, vitrage, 26.4, 3.2, 0.3);
  toit.receiveShadow = false;
  g.add(toit);

  /* Enseigne de l'entrée */
  l.boite("#1b2a24", 19.3, 0, 18.4, 0.12, 2.3, 0.12, { r: 0.01 }); l.boite("#1b2a24", 22.7, 0, 18.4, 0.12, 2.3, 0.12, { r: 0.01 });
  l.boite("#0F3B2C", 21, 1.2, 18.4, 3.9, 1.1, 0.1, { r: 0.03 });
  const ens = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 0.93), e.matiere(new THREE.MeshStandardMaterial({ map: enseigne(), roughness: 0.45 }), "dehors"));
  ens.position.set(21, 1.75, 18.46);
  g.add(ens);

  /* Maisons d'en face */
  const fen = new THREE.MeshStandardMaterial({ color: "#33424a", emissive: "#ffbf63", emissiveIntensity: 0, roughness: 0.08, metalness: 0.2 });
  nuit.push(fen);
  const tuile = texture(256, 256, (c) => {
    const q = hasard(17);
    c.fillStyle = "#6e4334"; c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 17; x++) { const v = q() * 34; c.fillStyle = `rgb(${142 + v},${84 + v * 0.8},${62 + v * 0.6})`; c.beginPath(); c.roundRect(x * 16 - (y % 2) * 8, y * 16 + 1, 15, 17, [0, 0, 6, 6]); c.fill(); c.fillStyle = "rgba(30,14,8,.35)"; c.fillRect(x * 16 - (y % 2) * 8, y * 16, 16, 2.4); }
  });
  const murs = [pris(enduit), pris(brique)];
  const blanc = ["#efe7d6", "#e7cfa8", "#dfe3d7"];
  [-28, -14.5, 0, 14.5, 28].forEach((x, i) => {
    const w = 7 + (i % 2) * 1.6, h = 3.4 + (i % 3) * 0.7, d = 5.6, br = i % 2 === 1;
    const mur = br ? murs[1] : e.matiere(murs[0], "dehors", "facade" + i);
    if (!br) mur.color.set(blanc[i % 3]);
    const b = new THREE.BoxGeometry(w, h + 0.6, d), u = b.attributes.uv, n = b.attributes.normal;
    for (let k = 0; k < u.count; k++) u.setXY(k, (u.getX(k) * (Math.abs(n.getX(k)) > 0.5 ? d : w)) / 2.4, (u.getY(k) * (h + 0.6)) / 2.4);
    const corps = new THREE.Mesh(b, mur);
    corps.position.set(x, (h - 0.6) / 2, Z);
    const s = new THREE.Shape();
    s.moveTo(-d / 2, 0); s.lineTo(0, 2.3); s.lineTo(d / 2, 0); s.closePath();
    const pg = new THREE.ExtrudeGeometry(s, { depth: w - 0.02, bevelEnabled: false }).rotateY(Math.PI / 2);
    pg.attributes.uv.array.forEach((_, k) => (pg.attributes.uv.array[k] /= 2.4));
    const pignon = new THREE.Mesh(pg, mur);
    pignon.position.set(x - w / 2 + 0.01, h, Z);
    const pente = Math.hypot(d / 2 + 0.45, 2.3 + 0.37), ang = Math.atan2(2.3, d / 2);
    const pt = new THREE.BoxGeometry(w + 0.7, 0.12, pente);
    for (let k = 0; k < pt.attributes.uv.count; k++) pt.attributes.uv.setXY(k, (pt.attributes.uv.getX(k) * w) / 2.2, (pt.attributes.uv.getY(k) * pente) / 2.2);
    const tt = e.matiere(new THREE.MeshStandardMaterial({ map: tuile, roughness: 0.85, color: ["#ffffff", "#b9a99f", "#8f9ba0"][i % 3] }), "dehors", "toit" + (i % 3));
    for (const c of [-1, 1]) { const p = new THREE.Mesh(pt, tt); p.position.set(x, h + 1.12, Z + c * (d / 4 + 0.12)); p.rotation.x = c * ang; p.castShadow = p.receiveShadow = true; g.add(p); }
    for (const m of [corps, pignon]) { m.castShadow = m.receiveShadow = true; g.add(m); }
    l.boite("#8d6550", x + w * 0.28, h + 1.2, Z - 0.9, 0.6, 1.9, 0.6, { r: 0.02 });
    const dz = Z + d / 2;
    l.boite(i % 2 ? V.vert : "#6b3a28", x + w * 0.2, -0.5, dz, 1.0, 2.3, 0.1, { r: 0.02 });
    for (const fx of [-0.3, 0]) {
      l.boite("#e9e4d6", x + fx * w - 0.2, 0.92, dz, 1.3, 1.4, 0.12, { r: 0.02 });
      const v = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.2), fen);
      v.position.set(x + fx * w - 0.2, 1.62, dz + 0.066);
      g.add(v);
      l.boite("#e9e4d6", x + fx * w - 0.2, 1.02, dz + 0.02, 0.05, 1.2, 0.11, { r: 0 });
      for (const c of [-1, 1]) l.boite(i % 2 ? V.vert : "#5e7f86", x + fx * w - 0.2 + c * 0.93, 0.98, dz + 0.02, 0.5, 1.3, 0.06, { r: 0.01 });
    }
  });
  const lm = l.maille(couleur);
  g.add(lm);

  /* Au loin : prairie et brume jusqu'à l'horizon */
  if (o.horizon) {
    const loin = new THREE.Mesh(auMetre(new THREE.CircleGeometry(420, 48).rotateX(-Math.PI / 2), 11), herbe);
    loin.position.y = -0.68;
    loin.receiveShadow = true;
    g.add(loin);
  }
  g.traverse((x) => { x.matrixAutoUpdate = false; x.updateMatrix(); });
  return { g, nuit };
}

/** L'enseigne d'Atelio, ou celle du garage en façade. */
export function enseigne(facade?: string) {
  return texture(1024, 256, (c) => {
    c.fillStyle = "#0F3B2C"; c.fillRect(0, 0, 1024, 256);
    c.strokeStyle = "#C9A45C"; c.lineWidth = 11; c.beginPath(); c.arc(facade ? 120 : 156, 128, 72, 0, 7); c.stroke();
    c.lineCap = "round"; const x = facade ? 120 : 156; c.beginPath(); c.moveTo(x - 32, 164); c.lineTo(x, 88); c.lineTo(x + 32, 164); c.stroke();
    c.fillStyle = "#F5F0E4"; c.textBaseline = "middle";
    if (facade) { let t = 104; do c.font = `700 ${t}px Archivo, Arial, sans-serif`; while (c.measureText(facade).width > 750 && (t -= 4) > 36); c.fillText(facade, 228, 104, 760); c.font = "500 50px Archivo, Arial, sans-serif"; c.fillStyle = "#C9A45C"; c.fillText("Mécanique · Carrosserie · Peinture", 230, 182); }
    else { c.font = "700 124px Archivo, Arial, sans-serif"; c.fillText("ATELIO", 284, 136); }
  });
}
