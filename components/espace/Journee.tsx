"use client";

import { Compteur, Icone, Mots } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import { EQUIPE, LIEUX, POSTES, situation, voiture } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { useReglages } from "@/lib/atelier/reglages";
import { stock, useSuivi } from "@/lib/atelier/suivi";
import { aCommander, aProposer, enAttente, ETAPES, euros, phase, PHASES, reste, useDossiers, visibles, type Dossier } from "@/lib/comptoir/dossiers";
import { useFactures } from "@/lib/comptoir/factures";
import s from "./espace.module.css";

/** Ce qui presse d'abord : un client qui attend passe avant un travail à lancer. */
const ORDRE: Dossier["etape"][] = ["cles", "paiement", "controle", "devis", "etat", "arrivee"];
const ICONES = ["M4 16v-4l2-6h12l2 6v4zM4 12h16M6 16v3M18 16v3", "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5", "M14.5 6.5a4 4 0 0 0 5 5L11 20l-4-4zM4 20l3-4", "M5 12.5l4.6 4.5L19 7.5"];
const initiales = (nom: string) => nom.split(" ").map((x) => x[0]).join("").slice(0, 2);

/** Une ligne « à faire » : la clé, la voiture, ce qu'elle attend. */
export type AFaire = { id: string; cle?: number; nom: string; client: string; texte: string; detail: string; r: string; dossier?: string };
export function Lignes({ l, aller }: { l: AFaire[]; aller: (r: string, dossier?: string) => void }) {
  return <ul className={s.lignes}>{l.map((x) => <li key={x.id}><button type="button" onClick={() => aller(x.r, x.dossier)}>{x.cle ? <Cle n={x.cle} /> : <i className={s.sansCle}><Icone d={x.dossier ? ICONES[0] : ICONES[1]} taille={19} /></i>}<span><b>{x.nom}</b><small>{x.client}</small></span><span className={s.quoi}>{x.texte}{x.detail ? <small>{x.detail}</small> : null}</span><Icone d="M9 5l7 7-7 7" taille={16} /></button></li>)}</ul>;
}

/** Tout ce que le garage a à faire, dans l'ordre. Le poste d'accueil en montre une partie. */
export function useAFaire() {
  const { activite } = useReglages(), suivi = useSuivi(), factures = useFactures();
  const l = visibles(useDossiers(), activite).filter((d) => d.etape !== "rendue"), ici = l.filter((d) => !enAttente(d));
  const ligne = (d: Dossier, texte: string, detail = ""): AFaire => ({ id: d.id + texte, cle: d.cle, nom: d.voiture || d.plaque, client: d.client, texte, detail, r: "recep", dossier: d.id });
  const etapes = ORDRE.flatMap((e) => ici.filter((d) => d.etape === e)).map((d) => ({ d, x: ligne(d, ETAPES.find((e) => e.id === d.etape)!.aFaire, d.etape === "paiement" && reste(d) ? euros(reste(d)) : "") }));
  const bas = (suivi.pieces ? stock(suivi, 0) : []).filter((a) => a.etat === "bas");
  return {
    ici,
    depart: etapes.filter(({ d }) => phase(d.etape) === 3).map(({ x }) => x),
    avant: etapes.filter(({ d }) => phase(d.etape) < 3).map(({ x }) => x),
    proposer: l.filter((d) => d.etape === "travaux" && aProposer(d).length).map((d) => ligne(d, "Travaux à proposer", aProposer(d).join(", "))),
    pieces: l.filter((d) => (d.etape === "travaux" || enAttente(d)) && aCommander(d).length).map((d) => ligne(d, "Pièces à commander", aCommander(d).map((p) => p.nom).join(", "))),
    factures: factures.length ? [{ id: "factures", nom: "Facture de pièces", client: factures[0].magasin || factures[0].fichier, texte: "À ranger", detail: factures.length > 1 ? `${factures.length} factures` : "", r: "accueil" }] : [],
    relances: suivi.relances.f079 ? [] : [{ id: "relance", nom: "Golf GTI I", client: "Hélène D.", texte: "Facture en retard", detail: "1 240 €", r: "relances" }],
    stock: bas.length ? [{ id: "stock", nom: "Stock", client: bas.slice(0, 2).map((a) => a.nom).join(", ") + (bas.length > 2 ? "…" : ""), texte: "Presque épuisé", detail: `${bas.length} référence${bas.length > 1 ? "s" : ""}`, r: "stock" }] : [],
  };
}

/** La page du chef d'atelier, et la première page de tout le garage : les voitures, les ponts, l'équipe, ce qui attend. */
export default function Journee({ aller }: { aller: (r: string, dossier?: string) => void }) {
  const semaine = usePlanning(), f = useAFaire(), jour = situation(semaine, 0);
  const l = [...f.depart, ...f.avant, ...f.proposer, ...f.pieces, ...f.factures, ...f.relances, ...f.stock];
  const accueil = f.depart.length + f.factures.length + f.relances.length;
  return (
    <div className={s.jour}>
      <header className={s.entete}><div><h1><Mots>L’atelier aujourd’hui</Mots></h1><p>Lundi 7 décembre</p></div><button type="button" className={s.fort} onClick={() => aller("accueil")}>Ouvrir le poste d’accueil{accueil ? <i aria-label={`${accueil} à traiter`}>{accueil}</i> : null}</button></header>
      <ol className={s.phases} aria-label="Où en sont les voitures">{PHASES.map((p, i) => {
        const v = f.ici.filter((d) => phase(d.etape) === i);
        return <li key={p.id}><button type="button" onClick={() => aller("recep")}><i><Icone d={ICONES[i]} /></i><span>{p.nom}</span><b><Compteur>{String(v.length)}</Compteur></b><small>{v.length ? v.map((d) => d.voiture || d.plaque).join(", ") : "Aucune voiture"}</small></button></li>;
      })}</ol>

      <h2>Sur les ponts</h2>
      <ul className={s.ponts}>{POSTES.map((p) => {
        const v = jour.voitures.find((x) => x.place === p.id);
        return (
          <li key={p.id} data-libre={!v}>
            <button type="button" onClick={() => aller("plan")}>
              <span><b>{p.nom}</b><em>{v ? (v.techs.length ? "En cours" : "En attente") : "Libre"}</em></span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div aria-hidden="true">{v ? <img src={`/atelier/plan/voiture-${v.voiture.id}.webp`} alt="" width={400} height={800} /> : null}</div>
              <strong>{v ? v.voiture.nom : "Aucune voiture"}</strong>
              <small>{v ? [v.techs.map((t) => t.nom).join(", "), v.tache].filter(Boolean).join(" · ") || "Personne dessus aujourd’hui" : p.sub}</small>
            </button>
          </li>
        );
      })}</ul>

      <div className={s.deux}>
        <section className={s.bloc}>
          <h2>À faire</h2>
          {l.length ? <Lignes l={l} aller={aller} /> : <p className={s.rien}>Rien à faire pour l’instant.</p>}
        </section>
        <section className={s.bloc}>
          <h2>Équipe</h2>
          <ul className={s.equipe}>{EQUIPE.map((t) => { const a = semaine[t.id][0], la = a.lieu !== "absent"; return <li key={t.id}><i aria-hidden="true">{initiales(t.nom)}</i><div><b>{t.nom}</b><small>{la ? [voiture(a.voiture)?.nom, a.tache].filter(Boolean).join(", ") : a.tache || "Absent"}</small></div><span data-la={la}>{la ? LIEUX[a.lieu].replace("Cabine de peinture", "Cabine").replace("Accueil clients", "Accueil") : "Absent"}</span></li>; })}</ul>
        </section>
      </div>
    </div>
  );
}
