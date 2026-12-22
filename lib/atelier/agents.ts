/**
 * Les agents des huit salles.
 *
 * Réponses calculées par des règles, à partir du planning et des données d'exemple. Elles
 * servent aux échanges entre agents, et de secours quand la vraie IA n'est pas disponible
 * (voir cerveau.ts et app/api/agents).
 */
import { EQUIPE, estPoste, GARDIENNAGE, JOURS_LONGS, LIEUX, occupation, POSTES, situation, VOITURES, voiture, type Semaine } from "./donnees";
import { salle, SALLES, type SalleId } from "./salles";
import { CONTROLES, FACTURES, quandLivre, RAPPELS, stock, type Suivi } from "./suivi-regles";

/** `documents` : une ligne par papier rangé. */
export type Contexte = { semaine: Semaine; jour: number; suivi: Suivi; documents?: string[] };
export type Replique = { de: SalleId; texte: string };
/** Un échange : qui se déplace, vers quelle salle, et ce qui s'y dit. */
export type Echange = { de: SalleId; vers: SalleId; repliques: Replique[] };

const normal = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ");
const et = (l: string[]) => (l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " et " + l[l.length - 1]);
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const MOTS_VOITURE: [string, RegExp][] = [
  ["gtturbo", /gt ?turbo|sophie/],
  ["super5", /super ?5|baccara|super ?cinq|marin/],
  ["205", /205|julien/],
  ["2cv", /2 ?cv|deux ?chevaux|deuche|claire/],
  ["golf", /golf|helene/],
  ["4l", /\b4 ?l\b|quatrelle|patrick/],
];
const citee = (q: string) => MOTS_VOITURE.find(([, r]) => r.test(q))?.[0];

/** Ordres de réparation : heures prévues, heures pointées, étape. */
export const OR: Record<string, [string, number, number, string]> = {
  super5: ["OR-118", 6, 3.2, "la soudure du bas de caisse est en cours"],
  "205": ["OR-121", 8, 11, "remontage et calage de la distribution"],
  "2cv": ["OR-112", 22, 18, "la peinture vert Bambou est en cours, reste le lustrage"],
  golf: ["OR-119", 30, 14, "réfection du bas moteur, en attente de pièces"],
  "4l": ["OR-109", 24, 23, "travaux terminés, préparation de la livraison"],
};
const heures = (n: number) => String(n).replace(".", ",") + " h";

export const PIECES: Record<string, string> = {
  super5: "Le kit de roulements du bras arrière est arrivé ce matin. Les sièges sont chez le sellier jusqu’au 17 décembre.",
  "205": "La culasse est chez l’atelier de rectification. Elle devait revenir le 6 décembre et n’est pas encore reçue.",
  "2cv": "Les pare-chocs et enjoliveurs sont chez le chromeur, retour prévu le 11 décembre.",
  golf: "Non, il manque encore des pièces moteur : l’ordre OR-119 est en attente. Les jantes, elles, sont revenues du sablage.",
  "4l": "Tout est monté. Côté réserve, il reste 1 jeu de plaquettes avant de libre, sous le seuil de 4.",
  gtturbo: "Rien n’est commandé : le devis est encore en brouillon.",
};
export const MARGES: Record<string, number> = { "2cv": 46, golf: 42, super5: 40, "4l": 36, "205": 23 };

type Regle = { salle: SalleId; mots: RegExp; rep: (c: Contexte, v?: string) => string };

const quiTravaille = ({ semaine, jour }: Contexte) => {
  const s = situation(semaine, jour);
  const la = s.techniciens.filter((t) => t.aff.lieu !== "absent");
  if (!la.length) return `Personne n’est prévu ${JOURS_LONGS[jour]}.`;
  return `${maj(JOURS_LONGS[jour])}, ${la.length} ${la.length > 1 ? "personnes sont là" : "personne est là"} : ` + et(la.map((t) => `${t.tech.nom} (${t.aff.tache.toLowerCase()}, ${LIEUX[t.aff.lieu].toLowerCase()})`)) + ".";
};
const absents = ({ semaine, jour }: Contexte) => {
  const a = situation(semaine, jour).techniciens.filter((t) => t.aff.lieu === "absent");
  return a.length ? `${maj(JOURS_LONGS[jour])}, ${et(a.map((t) => `${t.tech.nom} (${t.aff.tache.toLowerCase()})`))} ${a.length > 1 ? "sont absents" : "est absent"}.` : `Personne n’est absent ${JOURS_LONGS[jour]}.`;
};
const libres = ({ semaine }: Contexte) => {
  const l = occupation(semaine).libres.filter((x) => x.jours.length);
  if (!l.length) return "Tous les ponts et la cabine sont pris toute la semaine.";
  return "Personne n’est prévu sur : " + l.map((x) => `${POSTES.find((p) => p.id === x.poste)!.nom} (${et(x.jours.map((j) => JOURS_LONGS[j]))})`).join(", ") + ". Une voiture peut y rester stationnée.";
};
const conflits = ({ semaine }: Contexte) => {
  const l = JOURS_LONGS.flatMap((j, i) => situation(semaine, i).conflits.map((c) => `${j}, ${et(c.voitures.map((v) => voiture(v)!.nom))} sont prévues ensemble sur ${LIEUX[c.poste]}`));
  return l.length ? maj(l.join(" ; ")) + ". Déplacez-en une dans le planning." : "Aucun conflit : chaque poste a une seule voiture par jour.";
};
const etatVoiture = ({ semaine, jour }: Contexte, v?: string) => {
  const s = situation(semaine, jour);
  if (!v) {
    const l = s.voitures.filter((x) => x.techs.length);
    return l.length ? `${maj(JOURS_LONGS[jour])}, on travaille sur ${et(l.map((x) => `la ${x.voiture.nom} (${et(x.techs.map((t) => t.nom))})`))}.` : `Aucune voiture en travaux ${JOURS_LONGS[jour]}.`;
  }
  const x = s.voitures.find((y) => y.voiture.id === v);
  const d = voiture(v)!;
  if (!x) return `La ${d.nom} n’est pas encore là, elle arrive ${JOURS_LONGS[d.arrivee]}.`;
  const ou = x.place === "attente" ? "sur le parking d’attente" : x.place === "cour" ? "dans la cour" : `sur le poste « ${LIEUX[x.place]} »`;
  const qui = x.techs.length ? ` ${et(x.techs.map((t) => t.nom))} s’en ${x.techs.length > 1 ? "occupent" : "occupe"}.` : " Personne n’est dessus ce jour-là.";
  const o = OR[v];
  return `La ${d.nom} est ${ou}.${qui}` + (o ? ` ${o[0]} : ${heures(o[2])} pointées sur ${heures(o[1])} prévues, ${o[3]}.` : " Pas encore d’ordre de réparation, le devis est en brouillon.");
};

const stockDit = ({ suivi, jour }: Contexte) => {
  const l = stock(suivi, jour);
  const bas = l.filter((a) => a.etat === "bas"), route = l.filter((a) => a.etat === "commande");
  const p = [bas.length ? `À commander : ${et(bas.map((a) => a.nom))}.` : "Rien à commander, tous les articles bas sont traités."];
  if (route.length) p.push(`En route : ${et(route.map((a) => `${a.nom} (${quandLivre(a.livraison!)})`))}.`);
  return p.join(" ");
};
const facturesDites = ({ suivi }: Contexte) => {
  const f = FACTURES[0];
  return `${f.client} doit ${f.montant} (${f.ref}), en retard de 9 jours${suivi.relances[f.id] ? ", déjà relancée" : ""}. À venir : ${et(FACTURES.slice(1).map((x) => `${x.client}, ${x.montant} (${x.etat.charAt(0).toLowerCase() + x.etat.slice(1)})`))}.`;
};

const REGLES: Regle[] = [
  { salle: "planning", mots: /conflit|double|chevauch/, rep: conflits },
  { salle: "planning", mots: /libre|dispo|creneau|place/, rep: libres },
  { salle: "planning", mots: /qui (travaille|est la|bosse)|present|planning|technicien/, rep: quiTravaille },
  { salle: "equipe", mots: /absent|cfa/, rep: absents },
  { salle: "equipe", mots: /conge|vacance/, rep: ({ suivi }) => suivi.conge === "attente" ? "Une demande est à valider : Léa M. souhaite les 21 et 22 décembre." : `Plus rien à valider : le congé de Léa M. des 21 et 22 décembre est ${suivi.conge === "accepte" ? "accepté" : "refusé"}.` },
  { salle: "equipe", mots: /habilitation|attestation|expire|formation/, rep: () => "L’attestation clim de Samir T. expire le 14 janvier. Hugo P. a sa formation électrique le 12 janvier, et le recyclage d’Antoine R. est à prévoir pour février." },
  { salle: "equipe", mots: /paie|salaire|prime|acces|code/, rep: () => "Les codes d’accès et les variables de paie se gèrent dans les rubriques ci-dessous. Je peux vous dire qui est absent et quelle habilitation expire." },
  { salle: "conformite", mots: /verif|controle|revision du pont|en retard.*equip|ponts? .*(verifi|control)|filtre|extincteur|compresseur/, rep: ({ suivi }) => { const l = CONTROLES.filter((c) => !suivi.controles[c.id]); return l.length ? `À faire : ${et(l.map((c) => `${c.nom} (${c.quoi.toLowerCase()}, ${c.quand.charAt(0).toLowerCase() + c.quand.slice(1)})`))}. Le reste est à jour.` : "Tous les contrôles sont à jour."; } },
  { salle: "conformite", mots: /gardien|stock(e|ees) dehors|parking/, rep: () => `${GARDIENNAGE.length} voitures sont en gardiennage sur 12 places : ${et(GARDIENNAGE.map((g) => g.nom))}.` },
  { salle: "conformite", mots: /dechet|huile usag|pneu|solvant|securite|duerp|rgpd/, rep: () => "Les pneus usagés sont à 85 % de la place, à faire reprendre. L’enlèvement des huiles est demandé pour le 14 décembre. Il manque 3 fiches de données de sécurité." },
  { salle: "pieces", mots: /attend.*piece|quelle voiture.*piece/, rep: () => "Deux voitures : la Golf GTI I (pièces moteur, OR-119) et la 205 GTI (culasse pas encore revenue de rectification)." },
  { salle: "pieces", mots: /command|stock|seuil|manque|rupture|reapprov/, rep: stockDit },
  { salle: "pieces", mots: /piece|culasse|sous ?-?traitant|chrome|sell(erie|ier)|fournisseur|livraison de/, rep: (_, v) => (v ? PIECES[v] : "Dehors en ce moment : la culasse de la 205 GTI (en retard), les chromes de la 2CV (11 décembre) et les sièges de la Super 5 (17 décembre).") },
  { salle: "facturation", mots: /marge|rentab/, rep: (_, v) => (v && MARGES[v] ? `La ${voiture(v)!.nom} est à ${MARGES[v]} % de marge.` + (v === "205" ? " C’est la plus basse : 11 h pointées pour 8 h prévues." : "") : "De la meilleure à la plus basse : 2CV 46 %, Golf 42 %, Super 5 40 %, 4L 36 %, 205 GTI 23 %.") },
  { salle: "facturation", mots: /devis|signature|signer/, rep: () => "Trois devis attendent une réponse : D-118 de Marin B. (577 €, 2 jours), D-115 de Claire M. (1 380 €, 14 jours) et D-110 de Patrick L. (3 900 €, 21 jours)." },
  { salle: "facturation", mots: /pay|impaye|facture|retard|encaiss|relance|argent|tresor|doit/, rep: facturesDites },
  { salle: "clients", mots: /rappel|appeler|mecontent|contact/, rep: ({ suivi }) => { const l = RAPPELS.filter((x) => !suivi.rappels[x.id]); return l.length ? `${et(l.map((x) => `${x.nom} (${x.pourquoi.charAt(0).toLowerCase() + x.pourquoi.slice(1)})`))}.` : "Personne, les rappels du jour sont faits."; } },
  { salle: "clients", mots: /avis|satisf|content|nps|note/, rep: () => "Oui, dans l’ensemble : NPS de +61 et 93 % de clients satisfaits sur 22 réponses ce mois-ci. Un seul avis demande une action, celui de Bernard F." },
  { salle: "clients", mots: /rendez|rdv|arrive|reception|depos/, rep: ({ semaine }, v) => { const d = v ? voiture(v)! : voiture("gtturbo")!; if (!d.arrivee) return `La ${d.nom} est déjà à l’atelier.`; const a = semaine.antoine[d.arrivee]; return `La ${d.nom} de ${d.client} arrive ${JOURS_LONGS[d.arrivee]}. ` + (a.lieu === "accueil" ? "Antoine R. est à l’accueil ce jour-là." : "Attention, Antoine R. n’est pas prévu à l’accueil ce jour-là."); } },
  { salle: "direction", mots: /occupation|taux/, rep: ({ semaine }) => `Les ponts et la cabine sont occupés à ${occupation(semaine).taux} % cette semaine, pour un objectif de 85 %.` },
  { salle: "direction", mots: /urgent|important|priorit|traiter/, rep: ({ suivi, jour }) => { const l = ["la 205 GTI dépasse de 3 h et sa culasse est en retard"]; if (!suivi.relances.f079) l.push("la facture F-079 est impayée depuis 9 jours"); if (!suivi.controles.e4) l.push("les filtres de la cabine sont en retard"); const n = stock(suivi, jour).filter((a) => a.etat === "bas").length; if (n) l.push(`${n} article${n > 1 ? "s sont" : " est"} à commander`); return `Dans l’ordre : ${et(l)}.`; } },
  { salle: "direction", mots: /resum|journee|bilan|chiffre|\bca\b|bonjour|salut/, rep: (c) => `${quiTravaille(c)} Chiffre d’affaires du mois : 38 420 €, soit 12 % de plus qu’en novembre.` },
  { salle: "atelier", mots: /depass|trop long|heures/, rep: () => "La 205 GTI (OR-121) : 11 h pointées pour 8 h prévues. Les autres ordres sont dans les temps." },
  { salle: "atelier", mots: /ou en est|avance|etat|voiture|travaux|pont/, rep: etatVoiture },
];

/** Répond depuis une salle. Si le sujet relève d'une autre salle, l'agent va y poser la question. */
export function demander(ici: SalleId, question: string, c: Contexte): Echange {
  const q = normal(question);
  const v = citee(q);
  const possibles = REGLES.filter((r) => r.mots.test(q));
  const r = possibles.find((x) => x.salle === ici) ?? possibles[0] ?? (v ? REGLES[REGLES.length - 1] : undefined);
  if (!r) {
    return { de: ici, vers: ici, repliques: [{ de: ici, texte: `Je n’ai pas compris cette question. Essayez par exemple : « ${salle(ici).questions[0]} » ou « ${salle(ici).questions[1]} »` }] };
  }
  return { de: ici, vers: r.salle, repliques: [{ de: r.salle, texte: r.rep(c, v) }] };
}

/** Les visites que les agents se rendent d'eux-mêmes, tirées du planning du jour. */
export function visitesDuJour(c: Contexte): Echange[] {
  const { semaine, jour } = c;
  const s = situation(semaine, jour);
  const l: Echange[] = [];
  const dit = (de: SalleId, vers: SalleId, a: string, b: string) => l.push({ de, vers, repliques: [{ de, texte: a }, { de: vers, texte: b }] });

  // Le planning prévient les pièces de la prochaine voiture qui monte sur un poste.
  for (let j = jour; j < JOURS_LONGS.length; j++) {
    const t = EQUIPE.find((e) => { const a = semaine[e.id][j]; return a.voiture && estPoste(a.lieu) && (j === jour ? !!OR[a.voiture] && a.voiture !== "4l" : semaine[e.id][j - 1].voiture !== a.voiture); });
    if (!t || (j === jour && jour < JOURS_LONGS.length - 1)) continue;
    const a = semaine[t.id][j];
    dit("planning", "pieces", `La ${voiture(a.voiture)!.nom} passe sur ${LIEUX[a.lieu]} ${j === jour ? "aujourd’hui" : JOURS_LONGS[j]}. Les pièces sont là ?`, PIECES[a.voiture!]);
    break;
  }
  if (s.voitures.some((v) => v.voiture.id === "205" && v.techs.length)) dit("atelier", "facturation", "La 205 GTI est à 11 h pour 8 h prévues.", "Noté. Sa marge tombe à 23 %, la plus basse du moment.");
  const arrive = VOITURES.find((v) => v.arrivee && v.arrivee >= jour);
  if (arrive) dit("clients", "planning", `${arrive.client} dépose sa ${arrive.nom} ${arrive.arrivee === jour ? "aujourd’hui" : JOURS_LONGS[arrive.arrivee]}. Qui la reçoit ?`, semaine.antoine[arrive.arrivee].lieu === "accueil" ? "Antoine R. est à l’accueil ce jour-là." : "Personne n’est prévu à l’accueil. Il faut ajuster le planning.");
  const pontsLibres = occupation(semaine).libres.filter((x) => (x.poste === "pont1" || x.poste === "pont2") && x.jours.length);
  if (!c.suivi.controles.e1 || !c.suivi.controles.e2) dit("conformite", "planning", "Les ponts 1 et 2 sont à vérifier avant le 12 décembre. Quand est-ce possible ?", pontsLibres.length ? `${et(pontsLibres.map((x) => `${LIEUX[x.poste]} : ${et(x.jours.map((j) => JOURS_LONGS[j]))}`))}.` : "Aucun créneau cette semaine, ils sont pris tous les jours.");
  if (!c.suivi.relances.f079) dit("facturation", "clients", "La facture F-079 d’Hélène D. a 9 jours de retard.", "Elle attend aussi des nouvelles de sa Golf. Mieux vaut l’appeler pour les deux.");
  const abs = s.techniciens.filter((t) => t.aff.lieu === "absent");
  dit("equipe", "direction", abs.length ? `Absent${abs.length > 1 ? "s" : ""} ce jour : ${et(abs.map((t) => t.tech.nom))}.` : "Toute l’équipe est là.", `Bien. L’occupation des postes est de ${occupation(semaine).taux} % sur la semaine.`);
  return l;
}

export { SALLES };
