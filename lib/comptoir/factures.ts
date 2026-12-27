"use client";

import { useSyncExternalStore } from "react";
import { ranger as rangerDocument } from "@/lib/atelier/documents";
import type { DocLu } from "@/lib/atelier/documents-regles";
import { notifier } from "@/lib/bulles";
import { changer, lireDossiers, type Achat, type Dossier } from "./dossiers";

/**
 * Les factures de pièces. Atelio range chacune dans la voiture dont la plaque est écrite dessus.
 * Sans plaque reconnue, ou s'il y en a plusieurs, il ne devine pas : la facture attend ici qu'on dise où la mettre.
 */
const CLE = "atelio-factures-v1";
const vide: Achat[] = [];
let courant: Achat[] | null = null;
const abonnes = new Set<() => void>();
function lire(): Achat[] {
  if (courant) return courant;
  try { const b = JSON.parse(localStorage.getItem(CLE) || "null"); courant = Array.isArray(b) ? b.filter((x) => x && typeof x.id === "string") : vide; } catch { courant = vide; }
  return courant!;
}
function ecrire(l: Achat[]) {
  courant = l;
  try { localStorage.setItem(CLE, JSON.stringify(l)); } catch { /* valable jusqu'à la fermeture de la page */ }
  abonnes.forEach((f) => f());
}
const abonner = (f: () => void) => { abonnes.add(f); return () => void abonnes.delete(f); };
export const useFactures = () => useSyncExternalStore(abonner, lire, () => vide);

const simple = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const serre = (t: string) => t.toUpperCase().replace(/[^A-Z0-9]/g, "");
const mots = (t: string) => simple(t).replace(/\bav\b/g, "avant").replace(/\bar\b/g, "arriere").split(/[^a-z0-9]+/).filter((m) => m.length > 2 && !["les", "des", "pour", "avec", "sur", "par", "deux"].includes(m)).map((m) => m.replace(/[sx]$/, ""));
/** Les voitures dont la plaque est écrite sur la facture. */
export const parPlaque = (l: Dossier[], texte: string) => { const t = serre(texte); return l.filter((d) => d.etape !== "rendue" && serre(d.plaque).length >= 6 && t.includes(serre(d.plaque))); };
/** Les pièces attendues qu'on retrouve, mot pour mot, dans un même article de la facture. */
export function reconnues(d: Dossier, articles: string) {
  const l = articles.split(/[,;\n]+/).map(mots);
  return (d.pieces ?? []).filter((p) => p.etat !== "arrivee" && mots(p.nom).length > 0 && l.some((a) => mots(p.nom).every((m) => a.includes(m))));
}

/** Range une facture dans une voiture : ses pièces reconnues sont notées arrivées. */
export function mettreDans(d: Dossier, a: Achat) {
  const p = reconnues(d, a.pieces).map((x) => x.id);
  changer(d.id, { achats: [...(d.achats ?? []), { ...a, recues: p }], pieces: d.pieces?.map((x) => (p.includes(x.id) ? { ...x, etat: "arrivee" } : x)) });
  ecrire(lire().filter((x) => x.id !== a.id));
  notifier({ titre: "Pièces", texte: `Facture rangée dans la ${d.voiture}, ${d.plaque}.${p.length ? ` ${p.length > 1 ? `${p.length} pièces sont arrivées` : "1 pièce est arrivée"}.` : ""}`, duree: 12000, actions: [{ libelle: "Changer de voiture", faire: () => sortir(d.id, a.id) }] });
}
/** Rangée au mauvais endroit : la facture revient à ranger, et ses pièces repartent en attente. */
export function sortir(dossier: string, id: string) {
  const d = lireDossiers().find((x) => x.id === dossier), a = d?.achats?.find((x) => x.id === id);
  if (!d || !a) return;
  changer(d.id, { achats: d.achats!.filter((x) => x.id !== id), pieces: d.pieces?.map((x) => (a.recues?.includes(x.id) ? { ...x, etat: "commandee" } : x)) });
  ecrire([{ ...a, recues: undefined }, ...lire()]);
}
/** Un achat qui n'est pour aucune voiture : il rejoint les papiers du bureau Facturation. */
export function sansVoiture(a: Achat) {
  rangerDocument(a.fichier, { type: "facture", resume: a.pieces, champs: [{ nom: "De", valeur: a.magasin }, { nom: "Montant HT", valeur: a.montant }, { nom: "TVA", valeur: "" }, { nom: "Montant TTC", valeur: "" }, { nom: "Date", valeur: a.date }] }, true);
  ecrire(lire().filter((x) => x.id !== a.id));
}

/** Une facture arrive, lue ou non. Dit si elle a trouvé sa voiture. `texte` : son contenu, quand c'est un fichier texte. */
export function deposer(fichier: string, lu: DocLu, texte = "") {
  const v = (...noms: string[]) => noms.map((n) => lu.champs.find((c) => c.nom === n)?.valeur).find(Boolean) ?? "";
  const a: Achat = { id: `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, fichier: fichier.slice(0, 80), magasin: v("Magasin", "Fournisseur", "De"), pieces: v("Pièces", "Articles") || texte.slice(0, 600), montant: v("Montant HT"), date: v("Date") };
  const l = parPlaque(lireDossiers(), [fichier, lu.resume, ...lu.champs.map((c) => c.valeur), texte].join(" | "));
  if (l.length === 1) mettreDans(l[0], a);
  else ecrire([a, ...lire()]);
  return l.length === 1;
}
