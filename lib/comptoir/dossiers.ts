"use client";

import { useSyncExternalStore } from "react";
import { CLIENTS } from "@/lib/atelier/clients";
import type { Activite } from "@/lib/atelier/reglages";
import { notifier } from "@/lib/bulles";

/**
 * Un dossier par passage d'une voiture au garage, de l'arrivée au comptoir à la remise des clés.
 * En attendant la base de données, il est gardé dans ce navigateur, photos et signatures comprises.
 */
export type Metier = Exclude<Activite, "deux">;
export type EtapeId = "arrivee" | "etat" | "devis" | "travaux" | "controle" | "paiement" | "cles";
export const ETAPES: { id: EtapeId; nom: string; aFaire: string }[] = [
  { id: "arrivee", nom: "Arrivée", aFaire: "Fiche à compléter" },
  { id: "etat", nom: "État", aFaire: "Faire le tour de la voiture" },
  { id: "devis", nom: "Devis", aFaire: "Devis à faire accepter" },
  { id: "travaux", nom: "Travaux", aFaire: "En travaux" },
  { id: "controle", nom: "Contrôle", aFaire: "À contrôler" },
  { id: "paiement", nom: "Paiement", aFaire: "Prête, à régler" },
  { id: "cles", nom: "Clés", aFaire: "Clés à rendre" },
];

/** Les quatre temps que tout le monde voit : au comptoir, sur le tableau du jour et dans le compte client. */
export const PHASES: { id: string; nom: string; etapes: EtapeId[] }[] = [
  { id: "arrivee", nom: "Arrivée", etapes: ["arrivee", "etat"] },
  { id: "devis", nom: "Devis", etapes: ["devis"] },
  { id: "travaux", nom: "Travaux", etapes: ["travaux", "controle"] },
  { id: "depart", nom: "Départ", etapes: ["paiement", "cles"] },
];
/** 0 à 3 ; 4 quand la voiture est rendue. */
export const phase = (e: Dossier["etape"]) => (e === "rendue" ? PHASES.length : PHASES.findIndex((p) => p.etapes.includes(e)));

/** `ok` : le client a accepté cette ligne. `fait` : le travail est terminé. */
export type Ligne = { id: string; nom: string; eur: number; ok?: boolean; fait?: boolean };
export type Accord = { le: number; eur: number; signature?: string; telephone?: boolean };
/** Un mot laissé sur la voiture, par le comptoir ou par un collaborateur. */
export type Remarque = { id: string; le: number; par: string; texte: string };
/** Un point de contrôle relevé par le collaborateur. `devis` : il a déjà été ajouté au devis. */
export type EtatPoint = "bon" | "surveiller" | "changer";
export type Point = { etat: EtatPoint; note?: string; devis?: boolean };
export const ETATS_POINT: [EtatPoint, string][] = [["bon", "Bon"], ["surveiller", "À surveiller"], ["changer", "À faire"]];
/** Rangés comme les grandes familles du contrôle technique. C'est un contrôle du garage : il ne le remplace pas. */
export const POINTS: [groupe: string, points: string[]][] = [
  ["Freinage", ["Plaquettes avant", "Disques avant", "Plaquettes arrière", "Disques arrière", "Liquide de frein", "Frein à main"]],
  ["Direction", ["Volant et direction"]],
  ["Visibilité", ["Pare-brise", "Essuie-glaces", "Rétroviseurs"]],
  ["Éclairage et électricité", ["Éclairage", "Batterie", "Klaxon"]],
  ["Roues et suspension", ["Pneus avant", "Pneus arrière", "Amortisseurs"]],
  ["Dessous et carrosserie", ["Corrosion", "Échappement"]],
  ["Sécurité à bord", ["Ceintures", "Voyants du tableau de bord"]],
  ["Moteur", ["Niveaux", "Fuites"]],
];
export const NB_POINTS = POINTS.reduce((a, [, l]) => a + l.length, 0);
/** Une pièce à acheter pour cette voiture. `ligne` : la ligne du devis qui l'a demandée. */
export type Piece = { id: string; nom: string; etat: "voulue" | "commandee" | "arrivee"; ligne?: string };
/** Une facture de pièces : ce qu'on y a lu, pas le fichier. `recues` : les pièces qu'elle a fait passer en arrivées. */
export type Achat = { id: string; fichier: string; magasin: string; pieces: string; montant: string; date: string; recues?: string[] };
export type Dossier = {
  id: string;
  /** Numéro du crochet et du porte-clés, 0 tant que la voiture n'est pas là. Il se libère quand la voiture repart. */
  cle: number;
  /** Code du compte client : il ne donne accès qu'à cette voiture, pour ce client. */
  code: string;
  metier: Metier;
  etape: EtapeId | "rendue";
  exemple?: boolean;
  cree: number;
  plaque: string;
  voiture: string;
  client: string;
  tel: string;
  mail?: string;
  km: string;
  demande: string;
  /** Ce que le client a remarqué, avec ses mots : bruit, vibration, voyant… */
  ressenti?: string;
  /** Le client a appelé : le devis se fait avant que la voiture soit là. `false` une fois qu'elle est arrivée. */
  attendue?: boolean;
  pieces?: Piece[];
  /** Factures d'achat, pour le garage seulement. */
  achats?: Achat[];
  photos: Record<string, string>;
  carburant?: string;
  degats: string;
  objets: string;
  signatureEtat?: string;
  lignes: Ligne[];
  accords: Accord[];
  acompte: number;
  technicien?: string;
  remarques: Remarque[];
  points: Record<string, Point>;
  /** Temps passé, en secondes, et départ du chronomètre s'il tourne. Jamais montré au client. */
  temps: number;
  chrono?: number;
  controles: Record<string, boolean>;
  paiement?: { mode: string; eur: number; le: number };
  /** Le client a été prévenu que sa voiture est prête. Simulé : aucun message ne part encore. */
  prevenu?: { le: number; sms: boolean; mail: boolean };
  kmSortie: string;
  signatureCles?: string;
  rendue?: number;
  /** Dates à rappeler au client (AAAA-MM-JJ). */
  entretien?: string;
  controleTechnique?: string;
};

export const ANGLES: Record<Metier, string[]> = {
  collection: ["Avant", "Arrière", "Côté gauche", "Côté droit", "Intérieur", "Moteur", "Dessous", "Compteur"],
  generaliste: ["Avant", "Arrière", "Côté gauche", "Côté droit"],
};
export const APRES = ["Après, avant", "Après, arrière", "Après, intérieur", "Après, moteur"];
export const FINI = "Intervention terminée", CLES_EN_CAISSE = "Clés remises en caisse";
/** Ce que le mécanicien coche avant que le client soit prévenu. */
export const CONTROLES_FIN: Record<Metier, string[]> = {
  collection: ["Essai sur route", "Voiture propre", FINI, CLES_EN_CAISSE],
  generaliste: [FINI, CLES_EN_CAISSE],
};
/** Forfaits du généraliste, TTC. Des exemples : chaque prix se change dans le devis. */
export const FORFAITS: [nom: string, eur: number][] = [
  ["Vidange et filtre", 89], ["Révision", 189], ["Plaquettes avant", 119], ["Disques et plaquettes avant", 249],
  ["Deux pneus", 180], ["Batterie", 139], ["Recharge clim", 79], ["Diagnostic", 49],
];

/** Les pièces habituelles d'un travail. Ce ne sont que des propositions, à corriger dans le devis. */
const PIECES: Record<string, string[]> = {
  "Vidange et filtre": ["Huile moteur", "Filtre à huile", "Joint de bouchon"], "Révision": ["Huile moteur", "Filtre à huile", "Filtre à air", "Filtre habitacle"],
  "Disques et plaquettes avant": ["Disques avant", "Plaquettes avant"], "Deux pneus": ["Deux pneus"],
  ...Object.fromEntries(["Batterie", "Plaquettes avant", "Disques avant", "Plaquettes arrière", "Disques arrière", "Liquide de frein", "Essuie-glaces", "Pneus avant", "Pneus arrière", "Amortisseurs"].map((n) => [n, [n]])),
};
/** La liste des pièces, complétée pour un nouveau travail. Une pièce déjà prévue n'est pas demandée deux fois. */
export const avecPieces = (d: Dossier, ligne: string, travail: string): Piece[] => [...(d.pieces ?? []), ...(PIECES[travail] ?? []).filter((n) => !d.pieces?.some((p) => p.nom === n)).map((nom, i) => ({ id: `${ligne}-${i}`, nom, etat: "voulue" as const, ligne }))];
/** Un travail retiré du devis retire ses pièces, sauf celles déjà commandées. */
export const sansPieces = (d: Dossier, lignes: string[]) => d.pieces?.filter((p) => p.etat !== "voulue" || !p.ligne || !lignes.includes(p.ligne));
export const aCommander = (d: Dossier) => (d.pieces ?? []).filter((p) => p.etat === "voulue");
export const enRoute = (d: Dossier) => (d.pieces ?? []).filter((p) => p.etat === "commandee");
export const commande = (d: Dossier) => `Bonjour, pour ${d.voiture}, immatriculation ${d.plaque} : ${aCommander(d).map((p) => p.nom.toLowerCase()).join(", ")}. À livrer à la prochaine tournée, merci.`;

const vide = { tel: "", km: "", demande: "", photos: {}, degats: "", objets: "", lignes: [], accords: [], acompte: 0, remarques: [], points: {}, temps: 0, controles: {}, kmSortie: "" };
const fiche = (plaque: string) => { const c = CLIENTS.find((x) => x.plate === plaque)!; return { plaque, voiture: c.car, client: c.cl, tel: c.tel, km: c.km }; };
const tout = (m: Metier) => Object.fromEntries(CONTROLES_FIN[m].map((c) => [c, true]));
const EXEMPLES: Dossier[] = [
  { ...vide, ...fiche("QR-345-ST"), id: "ex-4l", cle: 4, code: "B6NC-47", exemple: true, metier: "collection", etape: "cles", cree: 0, demande: "Remise en route", objets: "Carnet d’entretien, cric", carburant: "1/2", lignes: [{ id: "a", nom: "Remise en route complète", eur: 2500, ok: true, fait: true }], controles: tout("collection"), paiement: { mode: "En ligne", eur: 2500, le: 0 } },
  { ...vide, ...fiche("EF-456-GH"), id: "ex-205", cle: 2, code: "H3MD-81", exemple: true, metier: "collection", etape: "travaux", cree: 0, demande: "Joint de culasse", carburant: "1/4", technicien: "samir", acompte: 780, temps: 4920, remarques: [{ id: "r1", le: 0, par: "Comptoir", texte: "Le client garde ses anciennes pièces." }], lignes: [{ id: "a", nom: "Dépose de la culasse", eur: 900, ok: true, fait: true }, { id: "b", nom: "Rectification", eur: 308, ok: true, fait: true }, { id: "c", nom: "Remontage et réglages", eur: 1392, ok: true }] },
  { ...vide, id: "ex-clio", cle: 7, code: "T8LM-52", exemple: true, metier: "generaliste", etape: "paiement", cree: 0, plaque: "FK-218-TN", voiture: "Clio IV", client: "Nora S.", tel: "06 •• •• •• 31", km: "96 400 km", mail: "nora.s@exemple.fr", demande: "Vidange et freins", carburant: "3/4", lignes: [{ id: "a", nom: "Vidange et filtre", eur: 89, ok: true, fait: true }, { id: "b", nom: "Plaquettes avant", eur: 119, ok: true, fait: true }], controles: tout("generaliste") },
  { ...vide, id: "ex-308", cle: 5, code: "W4RK-90", exemple: true, metier: "generaliste", etape: "travaux", cree: 0, plaque: "GB-904-RL", voiture: "Peugeot 308", client: "Yacine M.", tel: "07 •• •• •• 66", km: "71 250 km", mail: "yacine.m@exemple.fr", demande: "Révision", ressenti: "Bruit au freinage, surtout à froid", carburant: "1/2", technicien: "samir", pieces: [{ id: "p1", nom: "Huile moteur", etat: "arrivee", ligne: "a" }, { id: "p2", nom: "Filtre à huile", etat: "arrivee", ligne: "a" }, { id: "p3", nom: "Filtre à air", etat: "commandee", ligne: "a" }], points: { "Plaquettes avant": { etat: "changer", note: "Très usées" }, "Disques avant": { etat: "bon" }, "Pneus arrière": { etat: "surveiller" } }, lignes: [{ id: "a", nom: "Révision", eur: 189, ok: true }] },
  { ...vide, id: "ex-megane", cle: 0, attendue: true, code: "N5XE-34", exemple: true, metier: "generaliste", etape: "arrivee", cree: 0, plaque: "DT-672-KB", voiture: "Mégane III", client: "Lucie B.", tel: "06 •• •• •• 48", km: "", demande: "Vidange", lignes: [{ id: "a", nom: "Vidange et filtre", eur: 89, ok: true }], accords: [{ le: Date.UTC(2026, 11, 7, 9), eur: 89, telephone: true }], pieces: ["Huile moteur", "Filtre à huile", "Joint de bouchon"].map((nom, i) => ({ id: `m${i}`, nom, etat: "voulue" as const, ligne: "a" })) },
];
/** Les rendez-vous du jour : une touche suffit pour ouvrir leur dossier. */
const ATTENDUS: (Pick<Dossier, "plaque" | "voiture" | "client" | "tel" | "km" | "demande" | "metier">)[] = [
  { ...fiche("UV-678-WX"), metier: "collection", demande: "Révision du turbo" },
  { plaque: "HC-551-VD", voiture: "Toyota Yaris", client: "Paul G.", tel: "06 •• •• •• 09", km: "58 900 km", metier: "generaliste", demande: "Bruit au freinage" },
];

/* ---- Plaques et prix ---- */
const nu = (p: string) => p.toUpperCase().replace(/[^A-Z0-9]/g, "");
/** AB123CD → AB-123-CD. Les anciennes plaques (1234 AB 69) restent comme on les tape. */
export function plaqueLisible(p: string) {
  const m = nu(p).match(/^([A-Z]{2})(\d{3})([A-Z]{2})$/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : p.toUpperCase().trim().replace(/\s+/g, " ");
}
export const euros = (n: number) => `${n.toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })} €`;
export const lireEuros = (t: string) => { const n = parseFloat(t.replace(/[\s\u202f\u00a0€]/g, "").replace(",", ".")); return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : 0; };
const somme = (l: Ligne[]) => Math.round(l.reduce((a, x) => a + x.eur, 0) * 100) / 100;
export const total = (d: Dossier) => somme(d.lignes.filter((l) => l.ok));
export const aAccepter = (d: Dossier) => somme(d.lignes.filter((l) => !l.ok));
export const reste = (d: Dossier) => Math.max(0, Math.round((total(d) - d.acompte - (d.paiement?.eur ?? 0)) * 100) / 100);

/* ---- Garder les dossiers ---- */
const CLE = "atelio-dossiers-v1";
let courant: Dossier[] | null = null, attente: ReturnType<typeof setTimeout> | undefined, prevenu = false;
const abonnes = new Set<() => void>();

const valide = (d: any): d is Dossier => !!d && typeof d.id === "string" && typeof d.plaque === "string" && Array.isArray(d.lignes) && Array.isArray(d.accords) && Array.isArray(d.remarques) && !!d.points && !!d.photos && !!d.controles && (d.etape === "rendue" || ETAPES.some((e) => e.id === d.etape));
export function lireDossiers(): Dossier[] {
  if (courant) return courant;
  courant = EXEMPLES;
  try {
    const b = JSON.parse(localStorage.getItem(CLE) || "null");
    if (Array.isArray(b)) courant = b.filter(valide);
  } catch {
    /* dossiers illisibles : on repart des exemples */
  }
  return courant;
}
function enregistrer() {
  if (attente === undefined) return;
  clearTimeout(attente);
  attente = undefined;
  try {
    localStorage.setItem(CLE, JSON.stringify(courant));
    prevenu = false;
  } catch {
    if (!prevenu) notifier({ titre: "Atelio", texte: "Ce navigateur n’a plus de place. Les derniers changements seront perdus à la fermeture de la page.", duree: 12000 });
    prevenu = true;
  }
}
function publier(l: Dossier[]) {
  courant = l;
  // On écrit après une courte pause, pour ne pas ralentir la frappe.
  clearTimeout(attente);
  attente = setTimeout(enregistrer, 250);
  abonnes.forEach((f) => f());
}
function abonner(f: () => void) {
  const autreOnglet = (e: StorageEvent) => { if (e.key === CLE) { courant = null; f(); } };
  abonnes.add(f);
  addEventListener("storage", autreOnglet);
  addEventListener("pagehide", enregistrer);
  return () => { abonnes.delete(f); removeEventListener("storage", autreOnglet); removeEventListener("pagehide", enregistrer); enregistrer(); };
}
export const useDossiers = () => useSyncExternalStore(abonner, lireDossiers, () => EXEMPLES);

export const changer = (id: string, x: Partial<Dossier>) => publier(lireDossiers().map((d) => (d.id === id ? { ...d, ...x } : d)));
export const supprimer = (id: string) => publier(lireDossiers().filter((d) => d.id !== id));

/** Un garage ne voit que les exemples de son activité. Ses vrais dossiers restent toujours visibles. */
export const visibles = (l: Dossier[], a: Activite) => l.filter((d) => !d.exemple || a === "deux" || d.metier === a);
export const attendus = (l: Dossier[], a: Activite) => ATTENDUS.filter((x) => (a === "deux" || x.metier === a) && !l.some((d) => nu(d.plaque) === nu(x.plaque)));

export const pointsReleves = (d: Dossier) => POINTS.flatMap(([, l]) => l).filter((p) => d.points[p]);
/** L'état d'un point quand la voiture repart : un point à faire, accepté puis réalisé, devient « fait ». */
export const etatFinal = (d: Dossier, p: string) => (d.points[p].devis && d.lignes.some((l) => l.nom === p && l.ok && l.fait) ? "fait" as const : d.points[p].etat);
export const NOM_ETAT: Record<EtatPoint | "fait", string> = { bon: "Bon", surveiller: "À surveiller", changer: "À faire", fait: "Fait ce jour" };
/** Les points à surveiller ou à changer, les plus graves d'abord. */
export const pointsAVoir = (d: Dossier) => pointsReleves(d).filter((p) => d.points[p].etat !== "bon").sort((a, b) => +(d.points[b].etat === "changer") - +(d.points[a].etat === "changer"));

/* ---- Numéros de clé et codes client ---- */
const presents = (l: Dossier[]) => l.filter((d) => d.etape !== "rendue");
function cleLibre(l: Dossier[]) {
  let n = 1;
  while (presents(l).some((d) => d.cle === n)) n++;
  return n;
}
/** La voiture qui a déjà ce numéro de clé, s'il y en a une. */
export const memeCle = (l: Dossier[], d: Dossier) => (d.cle ? presents(l).find((x) => x.id !== d.id && x.cle === d.cle) : undefined);
function nouveauCode() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", x = crypto.getRandomValues(new Uint8Array(8)), c = [...x].map((n) => A[n % A.length]).join("");
  return `${c.slice(0, 4)}-${c.slice(4)}`;
}

/* ---- Remarques et chronomètre ---- */
export function remarquer(d: Dossier, par: string, texte: string) {
  changer(d.id, { remarques: [...d.remarques, { id: Date.now().toString(36), le: Date.now(), par, texte }] });
}
export const secondes = (d: Dossier) => d.temps + (d.chrono ? Math.max(0, Math.floor((Date.now() - d.chrono) / 1000)) : 0);
export const chronometrer = (d: Dossier) => changer(d.id, d.chrono ? { temps: secondes(d), chrono: undefined } : { chrono: Date.now() });

/* ---- Côté client ---- */
const meme = (a: { plaque: string; client: string }, b: { plaque: string; client: string }) => nu(a.plaque) === nu(b.plaque) && a.client.trim().toLowerCase() === b.client.trim().toLowerCase();
export type Passage = { quand: string; quoi: string; km?: string; points?: { nom: string; etat: EtatPoint | "fait" }[] };
/** Les travaux terminés d'une voiture pour ce client, du plus récent au plus ancien : la matière du justificatif d'entretien. */
export function passages(l: Dossier[], v: { plaque: string; client: string }): Passage[] {
  const c = CLIENTS.find((x) => meme({ plaque: x.plate, client: x.cl }, v));
  return [
    ...l.filter((d) => d.etape === "rendue" && meme(d, v)).sort((a, b) => b.rendue! - a.rendue!).map((d) => ({ quand: new Date(d.rendue!).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }), quoi: d.lignes.filter((x) => x.ok && x.fait).map((x) => x.nom).join(", "), km: d.kmSortie || d.km, points: pointsReleves(d).length ? pointsReleves(d).map((nom) => ({ nom, etat: etatFinal(d, nom) })) : undefined })),
    ...(c?.hist ?? []).filter(([, , m]) => /€$/.test(m)).map(([quand, quoi]) => ({ quand, quoi })),
  ];
}

/** Ouvre le dossier d'une plaque : celui en cours, sinon un nouveau, rempli si la voiture est connue. */
export function accueillir(plaque: string, activite: Activite): { id: string; connue: boolean } {
  const l = lireDossiers(), n = nu(plaque), encours = visibles(l, activite).find((d) => nu(d.plaque) === n && d.etape !== "rendue");
  if (encours) return { id: encours.id, connue: true };
  const passee = l.filter((d) => nu(d.plaque) === n).sort((a, b) => b.cree - a.cree)[0], prevue = ATTENDUS.find((x) => nu(x.plaque) === n), c = CLIENTS.find((x) => nu(x.plate) === n);
  const connu = passee ? { voiture: passee.voiture, client: passee.client, tel: passee.tel, mail: passee.mail } : prevue ?? (c ? { voiture: c.car, client: c.cl, tel: c.tel } : null);
  const metier: Metier = activite !== "deux" ? activite : passee?.metier ?? prevue?.metier ?? (c ? "collection" : "generaliste");
  const id = `d${Date.now().toString(36)}`;
  publier([{ ...vide, voiture: "", client: "", mail: "", ...connu, km: "", id, metier, cle: cleLibre(l), code: nouveauCode(), etape: "arrivee", cree: Date.now(), plaque: plaqueLisible(plaque) }, ...l]);
  return { id, connue: !!connu };
}

/** Le client accepte les lignes en attente : il signe, ou donne son accord au téléphone. */
export function accepter(d: Dossier, a: Pick<Accord, "signature" | "telephone">, acompte: number) {
  changer(d.id, { etape: d.attendue ? "arrivee" : "travaux", lignes: d.lignes.map((l) => ({ ...l, ok: true })), accords: [...d.accords, { ...a, le: Date.now(), eur: aAccepter(d) }], acompte: Math.round((d.acompte + acompte) * 100) / 100 });
}

/** Devis accepté, voiture pas encore là. */
export const enAttente = (d: Dossier) => !!d.attendue && d.etape === "arrivee" && d.accords.length > 0;
/** La voiture arrive enfin : elle reçoit sa clé, puis suit le parcours normal. Le devis est déjà accepté. */
export const estArrivee = (d: Dossier) => changer(d.id, { attendue: false, cle: cleLibre(lireDossiers()) });
/** Ce que le garage a à faire pour cette voiture, en quelques mots. */
export function statut(d: Dossier) {
  if (d.etape === "travaux" && aProposer(d).length) return { texte: "À proposer au client", presse: true };
  if ((d.etape === "travaux" || enAttente(d)) && aCommander(d).length) return { texte: "Pièces à commander", presse: true };
  if (enAttente(d)) return { texte: enRoute(d).length ? "Pièces en route" : "Voiture attendue", presse: false };
  if (d.etape === "travaux" && enRoute(d).length) return { texte: "Attend des pièces", presse: false };
  return { texte: ETAPES.find((e) => e.id === d.etape)?.aFaire ?? "Rendue", presse: false };
}

/* ---- La clé, son étiquette et la fin des travaux ---- */
/** L'étiquette porte le numéro de la clé, pas la voiture : une fois retirée, elle ressert sans rouvrir l'ancien dossier. */
export const lienCle = (n: number) => `/collaborateur?cle=${n}`;
export const parCle = (l: Dossier[], n: number) => (n ? presents(l).find((d) => d.cle === n) : undefined);
/** Points à faire que personne n'a encore proposés au client : du travail en plus pour le garage. */
export const aProposer = (d: Dossier) => pointsAVoir(d).filter((p) => d.points[p].etat === "changer" && !d.points[p].devis);
export const messagePret = (d: Dossier, garage: string) => `Bonjour, votre ${d.voiture} est prête. Vous pouvez venir la chercher. À bientôt, ${garage}.`;
export const travauxFinis = (d: Dossier) => d.lignes.length > 0 && d.lignes.every((l) => l.ok && l.fait);
/** La voiture est prête et les clés sont en caisse : le client est prévenu (envoi simulé). */
export function terminer(d: Dossier) {
  changer(d.id, { etape: "paiement", temps: secondes(d), chrono: undefined, prevenu: { le: Date.now(), sms: !!d.tel.trim(), mail: !!d.mail?.trim() } });
}

/** Clients à rappeler dans les 30 jours, d'après les voitures rendues. */
export function aRappeler(l: Dossier[]) {
  const limite = Date.now() + 30 * 864e5;
  return l.flatMap((d) => (d.etape !== "rendue" ? [] : ([["entretien", "Entretien"], ["controleTechnique", "Contrôle technique"]] as const).flatMap(([cle, nom]) => {
    const j = d[cle];
    return j && +new Date(j) <= limite ? [{ dossier: d, cle, nom, jour: new Date(j).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) }] : [];
  })));
}
