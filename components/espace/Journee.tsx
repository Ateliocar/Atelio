"use client";

import { Icone } from "@/components/anime";
import Cle from "@/components/comptoir/Cle";
import { EQUIPE, LIEUX, voiture } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { useReglages } from "@/lib/atelier/reglages";
import { stock, useSuivi } from "@/lib/atelier/suivi";
import { aCommander, aProposer, enAttente, ETAPES, euros, phase, PHASES, reste, useDossiers, visibles, type Dossier } from "@/lib/comptoir/dossiers";
import { useFactures } from "@/lib/comptoir/factures";
import s from "./espace.module.css";

/** Ce qui presse d'abord : un client qui attend passe avant un travail à lancer. */
const ORDRE: Dossier["etape"][] = ["cles", "paiement", "controle", "devis", "etat", "arrivee"];

/** La page d'accueil du garage : où en sont les voitures, et ce qu'il y a à faire. Tout vient des dossiers et du planning. */
export default function Journee({ aller }: { aller: (r: string, dossier?: string) => void }) {
  const { activite } = useReglages(), semaine = usePlanning(), suivi = useSuivi(), factures = useFactures();
  const l = visibles(useDossiers(), activite).filter((d) => d.etape !== "rendue"), ici = l.filter((d) => !enAttente(d));
  const voitures = [
    ...ORDRE.flatMap((e) => ici.filter((d) => d.etape === e)).map((d) => ({ d, texte: ETAPES.find((e) => e.id === d.etape)!.aFaire, detail: d.etape === "paiement" && reste(d) ? euros(reste(d)) : "" })),
    ...l.filter((d) => d.etape === "travaux" && aProposer(d).length).map((d) => ({ d, texte: "Travaux à proposer au client", detail: aProposer(d).join(", ") })),
    ...l.filter((d) => (d.etape === "travaux" || enAttente(d)) && aCommander(d).length).map((d) => ({ d, texte: "Pièces à commander", detail: aCommander(d).map((p) => p.nom).join(", ") })),
  ];
  const bas = (suivi.pieces ? stock(suivi, 0) : []).filter((a) => a.etat === "bas");
  const bureau = [
    ...(factures.length ? [{ r: "stock", nom: "Facture de pièces", client: factures[0].magasin || factures[0].fichier, texte: "À ranger", detail: factures.length > 1 ? `${factures.length} factures` : "" }] : []),
    ...(suivi.relances.f079 ? [] : [{ r: "relances", nom: "Golf GTI I", client: "Hélène D.", texte: "Facture en retard", detail: "1 240 €" }]),
    ...(!bas.length ? [] : [{ r: "stock", nom: "Stock", client: bas.slice(0, 2).map((a) => a.nom).join(", ") + (bas.length > 2 ? "…" : ""), texte: "Presque épuisé", detail: `${bas.length} référence${bas.length > 1 ? "s" : ""}` }]),
  ];
  return (
    <div>
      <header className={s.entete}><div><h1>Aujourd’hui</h1><p>Lundi 7 décembre</p></div><button type="button" className={s.fort} onClick={() => aller("recep")}>Accueillir une voiture</button></header>
      <ol className={s.phases} aria-label="Où en sont les voitures">{PHASES.map((p, i) => { const n = ici.filter((d) => phase(d.etape) === i).length; return <li key={p.id}><button type="button" onClick={() => aller("recep")}><b>{n}</b><span>{p.nom}</span></button></li>; })}</ol>
      <div className={s.deux}>
        <section>
          <h2>À faire</h2>
          {voitures.length + bureau.length ? <ul className={s.lignes}>
            {voitures.map(({ d, texte, detail }) => <li key={d.id + texte}><button type="button" onClick={() => aller("recep", d.id)}>{d.cle ? <Cle n={d.cle} /> : <i className={s.sansCle} />}<span><b>{d.voiture || d.plaque}</b><small>{d.client}</small></span><span className={s.quoi}>{texte}{detail ? <small>{detail}</small> : null}</span><Icone d="M9 5l7 7-7 7" taille={16} /></button></li>)}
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
