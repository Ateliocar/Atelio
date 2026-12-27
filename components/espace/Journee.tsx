"use client";

import { Icone } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import { EQUIPE, LIEUX, voiture } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { useReglages } from "@/lib/atelier/reglages";
import { useSuivi } from "@/lib/atelier/suivi";
import { aProposer, ETAPES, euros, phase, PHASES, reste, useDossiers, visibles, type Dossier } from "@/lib/comptoir/dossiers";
import s from "./espace.module.css";

/** Ce qui presse d'abord : un client qui attend passe avant un travail à lancer. */
const ORDRE: Dossier["etape"][] = ["cles", "paiement", "controle", "devis", "etat", "arrivee"];

/** La page d'accueil du garage : où en sont les voitures, et ce qu'il y a à faire. Tout vient des dossiers et du planning. */
export default function Journee({ aller }: { aller: (r: string, dossier?: string) => void }) {
  const { activite } = useReglages(), semaine = usePlanning(), suivi = useSuivi();
  const l = visibles(useDossiers(), activite).filter((d) => d.etape !== "rendue");
  const voitures = [
    ...ORDRE.flatMap((e) => l.filter((d) => d.etape === e)).map((d) => ({ d, texte: ETAPES.find((e) => e.id === d.etape)!.aFaire, detail: d.etape === "paiement" && reste(d) ? euros(reste(d)) : "" })),
    ...l.filter((d) => d.etape === "travaux" && aProposer(d).length).map((d) => ({ d, texte: "Travaux à proposer au client", detail: aProposer(d).join(", ") })),
  ];
  const bureau = [
    ...(suivi.relances.f079 ? [] : [{ r: "relances", nom: "Golf GTI I", client: "Hélène D.", texte: "Facture en retard", detail: "1 240 €" }]),
    ...(suivi.commandes["Plaquettes AV 4L"] !== undefined ? [] : [{ r: "stock", nom: "Plaquettes avant de 4L", client: "Stock", texte: "À commander", detail: "" }]),
  ];
  return (
    <div>
      <header className={s.entete}><div><h1>Aujourd’hui</h1><p>Lundi 7 décembre</p></div><button type="button" className={s.fort} onClick={() => aller("recep")}>Accueillir une voiture</button></header>
      <ol className={s.phases} aria-label="Où en sont les voitures">{PHASES.map((p, i) => { const n = l.filter((d) => phase(d.etape) === i).length; return <li key={p.id}><button type="button" onClick={() => aller("recep")}><b>{n}</b><span>{p.nom}</span></button></li>; })}</ol>
      <div className={s.deux}>
        <section>
          <h2>À faire</h2>
          {voitures.length + bureau.length ? <ul className={s.lignes}>
            {voitures.map(({ d, texte, detail }) => <li key={d.id}><button type="button" onClick={() => aller("recep", d.id)}><Cle n={d.cle} /><span><b>{d.voiture || d.plaque}</b><small>{d.client}</small></span><span className={s.quoi}>{texte}{detail ? <small>{detail}</small> : null}</span><Icone d="M9 5l7 7-7 7" taille={16} /></button></li>)}
            {bureau.map((x) => <li key={x.nom}><button type="button" onClick={() => aller(x.r)}><i className={s.sansCle} /><span><b>{x.nom}</b><small>{x.client}</small></span><span className={s.quoi}>{x.texte}{x.detail ? <small>{x.detail}</small> : null}</span><Icone d="M9 5l7 7-7 7" taille={16} /></button></li>)}
          </ul> : <p className={s.rien}>Rien à faire pour l’instant.</p>}
        </section>
        <section>
          <h2>Équipe</h2>
          <ul className={s.equipe}>{EQUIPE.map((t) => { const a = semaine[t.id][0]; return <li key={t.id}><b>{t.nom}</b><small>{a.lieu === "absent" ? a.tache || "Absent" : [voiture(a.voiture)?.nom, a.tache].filter(Boolean).join(", ")}</small><span>{a.lieu === "absent" ? "Absent" : LIEUX[a.lieu]}</span></li>; })}</ul>
        </section>
      </div>
    </div>
  );
}
