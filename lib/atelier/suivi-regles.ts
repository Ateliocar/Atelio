import { ARTICLES, JOURS } from "./donnees";

/** `q` : ce qui est sur l'étagère, `reserve` : la part gardée pour un devis signé, `seuil` : alerte en dessous. */
export type Piece = { nom: string; q: number; reserve: number; seuil: number };

/**
 * Les actions faites par le responsable (commandes, relances, contrôles…), communes
 * à l'atelier et à l'espace Direction. Gardées dans ce navigateur, comme le planning.
 */
export type Suivi = {
  /** Article commandé → jour de la commande. */
  commandes: Record<string, number>;
  relances: Record<string, boolean>;
  controles: Record<string, boolean>;
  rappels: Record<string, boolean>;
  /** Le stock du garage. Absent : le stock d'exemple est affiché. */
  pieces?: Piece[];
  conge: "attente" | "accepte" | "refuse";
};

/** Quantité à commander quand un article d'exemple est bas. Le magasin livre à la prochaine tournée : le lendemain. */
const REAPPRO: Record<string, number> = { "Liquide de frein DOT 4 (1 L)": 6, "Plaquettes AV 4L": 4, "Disques abrasifs P180 (× 50)": 3 };
const TOURNEE = 1;
export const aReprendre = (nom: string, seuil: number) => REAPPRO[nom] ?? Math.max(seuil, 1);
export const piecesDe = (s: Suivi): Piece[] => s.pieces ?? ARTICLES.map(([nom, , , q, reserve, seuil]) => ({ nom, q, reserve, seuil }));
export type EtatArticle = { nom: string; dispo: number; reserve: number; seuil: number; etat: "ok" | "bas" | "commande" | "recu"; livraison: number | null };

/** Le stock tel qu'il sera le jour affiché : une commande arrive à la tournée suivante. */
export function stock(s: Suivi, jour: number): EtatArticle[] {
  return piecesDe(s).map(({ nom, q, reserve, seuil }) => {
    const libre = q - reserve;
    const cmd = s.commandes[nom];
    if (cmd === undefined) return { nom, reserve, dispo: libre, seuil, etat: libre < seuil ? "bas" : "ok", livraison: null };
    const livraison = cmd + TOURNEE;
    if (livraison <= jour) return { nom, reserve, dispo: libre + aReprendre(nom, seuil), seuil, etat: "recu", livraison };
    return { nom, reserve, dispo: libre, seuil, etat: jour < cmd ? "bas" : "commande", livraison };
  });
}
export const livraisonsDuJour = (s: Suivi, jour: number) => stock(s, jour).filter((a) => a.livraison === jour).map((a) => a.nom);
export const quandLivre = (j: number) => (j < JOURS.length ? JOURS[j] : "la semaine prochaine");

export const FACTURES: { id: string; ref: string; client: string; montant: string; etat: string; retard: boolean }[] = [
  { id: "f079", ref: "F-079", client: "Hélène D.", montant: "1 240 €", etat: "En retard de 9 jours", retard: true },
  { id: "f083", ref: "F-083", client: "Julien R.", montant: "1 288 €", etat: "Échéance le 10 déc.", retard: false },
  { id: "f090", ref: "F-090", client: "Marin B.", montant: "312 €", etat: "Échéance le 15 déc.", retard: false },
];
export const DEVIS: typeof FACTURES = [
  { id: "d110", ref: "D-110", client: "Patrick L.", montant: "3 900 €", etat: "Sans réponse depuis 21 jours", retard: true },
  { id: "d115", ref: "D-115", client: "Claire M.", montant: "1 380 €", etat: "Sans réponse depuis 14 jours", retard: true },
  { id: "d118", ref: "D-118", client: "Marin B.", montant: "577 €", etat: "Envoyé il y a 2 jours", retard: false },
];
export const CONTROLES: { id: string; nom: string; quoi: string; quand: string; retard: boolean }[] = [
  { id: "e4", nom: "Cabine de peinture", quoi: "Filtres de toit et de sol", quand: "En retard depuis le 1er déc.", retard: true },
  { id: "e1", nom: "Pont 1", quoi: "Vérification périodique", quand: "Avant le 12 déc.", retard: false },
  { id: "e2", nom: "Pont 2", quoi: "Vérification périodique", quand: "Avant le 12 déc.", retard: false },
];
export const RAPPELS: { id: string; nom: string; pourquoi: string }[] = [
  { id: "bernard", nom: "Bernard F.", pourquoi: "A noté 5 sur 10" },
  { id: "helene", nom: "Hélène D.", pourquoi: "Facture en retard, Golf en attente de pièces" },
];

/** Lit une liste « nom ; quantité », une pièce par ligne (un tableur enregistré en CSV). La ligne de titres n'a pas de quantité : elle est ignorée. */
export function lireListe(texte: string): { nom: string; q: number }[] {
  const lignes = texte.replace(/^\uFEFF/, "").split(/\r?\n/).filter((x) => x.trim()).slice(0, 5000);
  const sep = [";", "\t", ","].find((x) => lignes[0]?.includes(x));
  if (!sep) return [];
  return lignes.flatMap((x) => {
    const c = [...x.matchAll(new RegExp(`(?:^|${sep})("(?:[^"]|"")*"|[^${sep}]*)`, "g"))].map((m) => m[1].replace(/^"|"$/g, "").replaceAll('""', '"').trim());
    const q = c.slice(1).find((v) => /^\d{1,5}([.,]0+)?$/.test(v));
    return c[0] && q ? [{ nom: c[0].slice(0, 80), q: parseInt(q, 10) }] : [];
  });
}

/* ---- Horaires de la journée ---- */
export const OUVERTURE = 7.5;
export const FERMETURE = 20;
export type Moment = "avant" | "travail" | "pause" | "apres";
export const moment = (h: number): Moment => (h < 8 ? "avant" : h < 12 ? "travail" : h < 13.5 ? "pause" : h < 18 ? "travail" : "apres");
export const heureLisible = (h: number) => `${Math.floor(h + 1e-6)} h ${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`;
