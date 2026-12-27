"use client";

import { useState } from "react";
import { Compteur, Icone, Mots } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import { A_ENCAISSER, ALERTES, CA_MOIS, DEVIS_ACCEPTES, MARGE, OBJECTIF_CA, TEMPS, TRESORERIE } from "@/lib/atelier/chiffres";
import { EQUIPE, LIEUX, occupation, POSTES, situation, voiture } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { useReglages } from "@/lib/atelier/reglages";
import { stock, useSuivi } from "@/lib/atelier/suivi";
import { aCommander, aProposer, enAttente, ETAPES, euros, phase, reste, useDossiers, visibles, type Dossier } from "@/lib/comptoir/dossiers";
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

/** Le chiffre d'affaires de l'année. On pointe un mois, le grand chiffre le montre. */
function ChiffreAffaires({ ouvrir }: { ouvrir: () => void }) {
  const dernier = CA_MOIS.length - 1, [m, setM] = useState(dernier), [, nom, eur] = CA_MOIS[m];
  const avant = m ? Math.round((eur / CA_MOIS[m - 1][2] - 1) * 100) : null, atteint = Math.round((eur / OBJECTIF_CA) * 100);
  return (
    <section className={`${s.bloc} ${s.ca}`}>
      <header><h2>Chiffre d’affaires</h2><button type="button" onClick={ouvrir}>Détail</button></header>
      <div className={s.grand}><b>{m === dernier ? <Compteur>{euros(eur)}</Compteur> : euros(eur)}</b><p>{nom}, hors taxes{avant === null ? null : <span data-baisse={avant < 0}>{avant < 0 ? "−" : "+"}{Math.abs(avant)} % sur {CA_MOIS[m - 1][1].toLowerCase()}</span>}<small>{atteint} % de l’objectif de {euros(OBJECTIF_CA)}</small></p></div>
      <div className={s.mois} onMouseLeave={() => setM(dernier)}>
        <i style={{ bottom: "calc(24px + (100% - 24px) * 0.94)" }} aria-hidden="true"><span>Objectif</span></i>
        {CA_MOIS.map(([court, long, e], i) => <button key={long} type="button" aria-pressed={i === m} aria-label={`${long} : ${euros(e)}`} onMouseEnter={() => setM(i)} onFocus={() => setM(i)} onClick={() => setM(i)}><span><i style={{ height: `${(e / OBJECTIF_CA) * 94}%`, animationDelay: `${120 + i * 35}ms` }} /></span><small>{court}</small></button>)}
      </div>
    </section>
  );
}

type Marge = { car: string; ca: string; cost: string; pct: number };
type Paiement = { d: string; cl: string; car: string; eur: string; st: string; rc: boolean };
type Mouvement = { d: string; t: string; e: string };

/** Le tableau de bord, première page de tout le garage : l'argent, l'atelier, ce qui attend, l'équipe. */
export default function Journee({ aller, marges, paiements, mouvements }: { aller: (r: string, dossier?: string) => void; marges: Marge[]; paiements: Paiement[]; mouvements: Mouvement[] }) {
  const semaine = usePlanning(), f = useAFaire(), jour = situation(semaine, 0), [tout, setTout] = useState(false);
  const l = [...f.depart, ...f.avant, ...f.proposer, ...ALERTES, ...f.pieces, ...f.factures, ...f.relances, ...f.stock], vus = tout ? l : l.slice(0, 6);
  const accueil = f.depart.length + f.factures.length;
  const chiffres: [nom: string, valeur: string, sous: string, r: string, alerte?: boolean][] = [
    ["Voitures au garage", String(f.ici.length), f.depart.length ? `${f.depart.length} à rendre` : "Aucune à rendre", "recep"],
    ["Occupation des ponts", `${occupation(semaine).taux} %`, "Objectif 85 %", "plan"],
    ["Temps passé sur prévu", `${TEMPS} %`, "2 dépassements", "time", true],
    ["Marge brute", `${MARGE} %`, "Sur le mois", "money"],
    ["Devis acceptés", `${DEVIS_ACCEPTES} %`, "61 % avant", "kpi"],
    ["À encaisser", euros(A_ENCAISSER.eur), `${A_ENCAISSER.factures} factures`, "relances"],
  ];
  return (
    <div className={s.jour}>
      <header className={s.entete}><div><h1><Mots>Tableau de bord</Mots></h1><p>Lundi 7 décembre</p></div><button type="button" className={s.fort} onClick={() => aller("accueil")}>Passer au comptoir{accueil ? <i aria-label={`${accueil} à traiter`}>{accueil}</i> : null}</button></header>

      <div className={s.argent}>
        <ChiffreAffaires ouvrir={() => aller("kpi")} />
        <section className={s.bloc}>
          <header><h2>Trésorerie</h2><button type="button" onClick={() => aller("treso")}>Détail</button></header>
          <div className={s.grand}><b><Compteur>{euros(TRESORERIE.solde)}</Compteur></b><p>En banque aujourd’hui<small>{euros(TRESORERIE.prevu)} prévus au {TRESORERIE.au}</small></p></div>
          <ul className={s.flux}>{mouvements.slice(0, 4).map((x) => <li key={x.d + x.t}><small>{x.d}</small><span>{x.t}</span><b data-plus={x.e.startsWith("+")}>{x.e}</b></li>)}</ul>
        </section>
      </div>

      <ul className={s.chiffres}>{chiffres.map(([nom, v, sous, r, alerte]) => <li key={nom}><button type="button" onClick={() => aller(r)}><span>{nom}</span><b><Compteur>{v}</Compteur></b><small data-alerte={alerte}>{sous}</small></button></li>)}</ul>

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
          <h2>À traiter{l.length ? <i>{l.length}</i> : null}</h2>
          {l.length ? <Lignes l={vus} aller={aller} /> : <p className={s.rien}>Rien à traiter pour l’instant.</p>}
          {l.length > 6 ? <button type="button" className={s.suite} aria-expanded={tout} onClick={() => setTout(!tout)}>{tout ? "Réduire" : `Voir les ${l.length - 6} autres`}</button> : null}
        </section>
        <section className={s.bloc}>
          <header><h2>Équipe</h2><button type="button" onClick={() => aller("time")}>Heures</button></header>
          <ul className={s.equipe}>{EQUIPE.map((t) => { const a = semaine[t.id][0], la = a.lieu !== "absent"; return <li key={t.id}><i aria-hidden="true">{initiales(t.nom)}</i><div><b>{t.nom}</b><small>{la ? [voiture(a.voiture)?.nom, a.tache].filter(Boolean).join(", ") : a.tache || "Absent"}</small></div><span data-la={la}>{la ? LIEUX[a.lieu].replace("Cabine de peinture", "Cabine").replace("Accueil clients", "Accueil") : "Absent"}</span></li>; })}</ul>
        </section>
      </div>

      <div className={s.pair}>
        <section className={s.bloc}>
          <header><h2>Marge par voiture</h2><button type="button" onClick={() => aller("money")}>Détail</button></header>
          <ul className={s.marges}>{marges.map((x) => <li key={x.car} data-faible={x.pct < 30}><span><b>{x.car}</b><small>{x.ca} facturés, {x.cost} de coûts</small></span><strong>{x.pct} %</strong><i aria-hidden="true"><u style={{ width: `${x.pct}%` }} /></i></li>)}</ul>
        </section>
        <section className={s.bloc}>
          <header><h2>Derniers paiements</h2><button type="button" onClick={() => aller("pay")}>Tous</button></header>
          <ul className={s.flux}>{paiements.filter((x) => x.rc).slice(0, 5).map((x) => <li key={x.d + x.cl}><small>{x.d.replace(/ \d+ h \d+/, "")}</small><span>{x.cl}<small>{x.car}</small></span><b>{x.eur}</b></li>)}</ul>
        </section>
      </div>
    </div>
  );
}
