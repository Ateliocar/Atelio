/**
 * Les données d'exemple de l'atelier, partagées par le plan, le planning et les agents.
 * Le planning est la source : la scène et les agents en sont déduits, jamais l'inverse.
 * À remplacer par la base de données (Supabase) quand elle existera.
 */

export const JOURS = ["Lun. 7", "Mar. 8", "Mer. 9", "Jeu. 10", "Ven. 11"];
export const JOURS_LONGS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"];

export type PosteId = "pont1" | "pont2" | "pont3" | "cabine";
export type LieuId = PosteId | "etabli" | "accueil" | "cour" | "absent";

export const POSTES: { id: PosteId; nom: string; sub: string }[] = [
  { id: "pont1", nom: "Pont 1", sub: "Deux colonnes" },
  { id: "pont2", nom: "Pont 2", sub: "Deux colonnes" },
  { id: "pont3", nom: "Pont 3", sub: "Quatre colonnes" },
  { id: "cabine", nom: "Cabine", sub: "Four de cuisson" },
];

export const LIEUX: Record<LieuId, string> = {
  pont1: "Pont 1",
  pont2: "Pont 2",
  pont3: "Pont 3",
  cabine: "Cabine de peinture",
  etabli: "Établi",
  accueil: "Accueil clients",
  cour: "Cour (essai, livraison)",
  absent: "Absent",
};

export type Metier = "tolerie" | "peinture" | "mecanique" | "direction";

export type Technicien = { id: string; nom: string; sub: string; metier: Metier; cheveux: string; peau: string; casquette?: boolean };

export const EQUIPE: Technicien[] = [
  { id: "karim", nom: "Karim B.", sub: "Carrossier · T3", metier: "tolerie", cheveux: "#2B211C", peau: "#C68F6B", casquette: true },
  { id: "lea", nom: "Léa M.", sub: "Peintre", metier: "peinture", cheveux: "#8A4B2A", peau: "#F0C9AC" },
  { id: "samir", nom: "Samir T.", sub: "Mécanicien · M2", metier: "mecanique", cheveux: "#1F1A18", peau: "#B97F5C" },
  { id: "hugo", nom: "Hugo P.", sub: "Apprenti · M1", metier: "mecanique", cheveux: "#C99B5A", peau: "#F2CFB4", casquette: true },
  { id: "antoine", nom: "Antoine R.", sub: "Direction", metier: "direction", cheveux: "#6E655C", peau: "#EBC3A3" },
];

/** Code d'accès de chaque collaborateur sur son téléphone. */
export const CODES: Record<string, string> = { karim: "AT-2291-TR", lea: "AT-7730-LP", samir: "AT-4827-KQ", hugo: "AT-1154-HA" };

export type Silhouette = "citadine" | "gti" | "deuxpattes" | "quatrelle" | "coccinelle" | "coupe" | "berline" | "mini" | "plage";

export type Voiture = {
  id: string;
  nom: string;
  silhouette: Silhouette;
  couleur: string;
  client: string;
  or?: string;
  /** Où elle se trouve en début de semaine. */
  depart: PosteId | "attente";
  /** Jour d'arrivée (0 = lundi). */
  arrivee: number;
};

export const VOITURES: Voiture[] = [
  { id: "super5", nom: "Super 5 Baccara", silhouette: "citadine", couleur: "#7A2230", client: "Marin B.", or: "OR-118", depart: "pont1", arrivee: 0 },
  { id: "205", nom: "205 GTI", silhouette: "gti", couleur: "#C8322B", client: "Julien R.", or: "OR-121", depart: "pont2", arrivee: 0 },
  { id: "2cv", nom: "2CV 6 Spécial", silhouette: "deuxpattes", couleur: "#7FA65A", client: "Claire M.", or: "OR-112", depart: "cabine", arrivee: 0 },
  { id: "golf", nom: "Golf GTI I", silhouette: "gti", couleur: "#E9E6DC", client: "Hélène D.", or: "OR-119", depart: "attente", arrivee: 0 },
  { id: "4l", nom: "4L GTL", silhouette: "quatrelle", couleur: "#5C86A6", client: "Patrick L.", or: "OR-109", depart: "pont3", arrivee: 0 },
  { id: "gtturbo", nom: "Supercinq GT Turbo", silhouette: "citadine", couleur: "#2F4F7A", client: "Sophie T.", depart: "attente", arrivee: 1 },
];

/** Voitures en gardiennage (rubrique Gardiennage), sous l'abri. */
export const GARDIENNAGE: { nom: string; silhouette: Silhouette; couleur: string }[] = [
  { nom: "Méhari", silhouette: "plage", couleur: "#D9823B" },
  { nom: "Alpine A310", silhouette: "coupe", couleur: "#D8C24A" },
  { nom: "DS 21", silhouette: "berline", couleur: "#2E3A38" },
  { nom: "Coccinelle 1303", silhouette: "coccinelle", couleur: "#8FB8C4" },
  { nom: "R5 Alpine", silhouette: "citadine", couleur: "#2C5C8A" },
  { nom: "Mini 1000", silhouette: "mini", couleur: "#3E6B4C" },
  { nom: "Porsche 912", silhouette: "coupe", couleur: "#B9B7AE" },
  { nom: "Fiat 500 F", silhouette: "mini", couleur: "#E8D9B0" },
];

export type Affectation = {
  /** Voiture concernée, ou null (rendez-vous, formation, congés…). */
  voiture: string | null;
  tache: string;
  lieu: LieuId;
  /** En attente de l'accord du client. */
  attente?: boolean;
};

/** Pour chaque technicien, une affectation par jour. */
export type Semaine = Record<string, Affectation[]>;

const fois = (n: number, a: Affectation) => Array.from({ length: n }, () => ({ ...a }));

export function semaineExemple(): Semaine {
  return {
    karim: [
      ...fois(3, { voiture: "super5", tache: "Soudure bas de caisse", lieu: "pont1" }),
      ...fois(2, { voiture: "super5", tache: "Plancher AR si signé", lieu: "pont1", attente: true }),
    ],
    lea: [
      ...fois(3, { voiture: "2cv", tache: "Apprêt puis peinture", lieu: "cabine" }),
      ...fois(2, { voiture: null, tache: "Congés posés", lieu: "absent" }),
    ],
    samir: [
      ...fois(2, { voiture: "205", tache: "Remontage moteur", lieu: "pont2" }),
      ...fois(3, { voiture: "golf", tache: "Moteur : réfection", lieu: "pont2" }),
    ],
    hugo: [
      ...fois(2, { voiture: null, tache: "Au CFA", lieu: "absent" }),
      ...fois(3, { voiture: "4l", tache: "Préparation livraison", lieu: "pont3" }),
    ],
    antoine: [
      ...fois(4, { voiture: null, tache: "Rendez-vous clients et devis", lieu: "accueil" }),
      { voiture: "4l", tache: "Livraison 16 h", lieu: "cour" },
    ],
  };
}

export const voiture = (id: string | null | undefined) => VOITURES.find((v) => v.id === id);
export const estPoste = (l: LieuId): l is PosteId => POSTES.some((p) => p.id === l);

export type PlaceVoiture = PosteId | "attente" | "cour";
export type Situation = {
  techniciens: { tech: Technicien; aff: Affectation }[];
  voitures: { voiture: Voiture; place: PlaceVoiture; techs: Technicien[]; tache: string | null }[];
  /** Deux voitures prévues au même poste le même jour. */
  conflits: { poste: PosteId; voitures: string[] }[];
};

/**
 * Ce qui se passe dans l'atelier un jour donné. Une voiture reste à son poste tant
 * qu'une autre n'en a pas besoin : on rejoue donc la semaine depuis lundi.
 */
export function situation(semaine: Semaine, jour: number): Situation {
  const place: Record<string, PlaceVoiture> = {};
  VOITURES.forEach((v) => (place[v.id] = v.depart));
  let conflits: Situation["conflits"] = [];
  for (let j = 0; j <= jour; j++) {
    conflits = [];
    const pris: Partial<Record<PosteId, string>> = {};
    for (const t of EQUIPE) {
      const a = semaine[t.id]?.[j];
      const v = voiture(a?.voiture);
      if (!a || !v || v.arrivee > j) continue;
      if (a.lieu === "cour") {
        place[v.id] = "cour";
        continue;
      }
      if (!estPoste(a.lieu)) continue;
      const deja = pris[a.lieu];
      if (deja && deja !== v.id) {
        const c = conflits.find((x) => x.poste === a.lieu);
        if (c) c.voitures.push(v.id);
        else conflits.push({ poste: a.lieu, voitures: [deja, v.id] });
        if (place[v.id] === a.lieu) place[v.id] = "attente";
        continue;
      }
      pris[a.lieu] = v.id;
      for (const autre of VOITURES) if (autre.id !== v.id && place[autre.id] === a.lieu) place[autre.id] = "attente";
      place[v.id] = a.lieu;
    }
  }
  const techniciens = EQUIPE.map((tech) => ({ tech, aff: semaine[tech.id][jour] }));
  return {
    techniciens,
    voitures: VOITURES.filter((v) => v.arrivee <= jour).map((v) => {
      const avec = techniciens.filter((t) => t.aff.voiture === v.id && t.aff.lieu !== "absent");
      return { voiture: v, place: place[v.id], techs: avec.map((t) => t.tech), tache: avec[0]?.aff.tache ?? null };
    }),
    conflits,
  };
}

/** Postes-jours où quelqu'un travaille, sur la semaine. */
export function occupation(semaine: Semaine) {
  const libres: { poste: PosteId; jours: number[] }[] = POSTES.map((p) => ({ poste: p.id, jours: [] }));
  let utilises = 0;
  libres.forEach((l) =>
    JOURS.forEach((_, j) => {
      if (EQUIPE.some((t) => semaine[t.id][j].lieu === l.poste)) utilises++;
      else l.jours.push(j);
    }),
  );
  return { taux: Math.round((utilises / (POSTES.length * JOURS.length)) * 100), libres };
}

/* ---- Données reprises des rubriques de l'espace Direction ---- */

/** [article, catégorie, prix, quantité, réservé, seuil, mode de sortie] */
export const ARTICLES: [string, string, string, number, number, number, string][] = [
  ["Liquide de frein DOT 4 (1 L)", "Consommable", "9,80 €", 2, 0, 6, "direct"],
  ["Plaquettes AV 4L", "Pièce", "24,00 €", 3, 2, 4, "devis"],
  ["Huile 20W50 (5 L)", "Consommable", "31,00 €", 9, 0, 4, "direct"],
  ["Bougies (lot de 4)", "Pièce", "12,00 €", 14, 4, 6, "devis"],
  ["Cire corps creux (aérosol)", "Consommable", "14,00 €", 5, 0, 3, "direct"],
  ["Joints spi assortis", "Pièce", "2,50 €", 22, 3, 10, "or"],
  ["Apprêt garnissant (1 L)", "Peinture", "38,00 €", 3, 0, 2, "or"],
  ["Disques abrasifs P180 (× 50)", "Consommable", "19,00 €", 1, 0, 2, "direct"],
];
export const aCommander = () => ARTICLES.filter((a) => a[3] - a[4] < a[5]);
