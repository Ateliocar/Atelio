"use client";

import { useState } from "react";
import { Icone, Mots } from "@/components/anime";
import { useReglages } from "@/lib/atelier/reglages";
import { notifier } from "@/lib/bulles";
import { accueillir, attendus, plaqueLisible, useDossiers } from "@/lib/comptoir/dossiers";
import c from "../comptoir/comptoir.module.css";
import { Lignes, useAFaire, type AFaire } from "./Journee";
import { Factures } from "./Stock";
import s from "./espace.module.css";

/** Le poste de la secrétaire : accueillir, scanner les factures, rendre les clés, rappeler les clients. */
export default function PosteAccueil({ aller }: { aller: (r: string, dossier?: string) => void }) {
  const dossiers = useDossiers(), { activite } = useReglages(), f = useAFaire(), [plaque, setPlaque] = useState("");
  const prevus = attendus(dossiers, activite);
  const entrer = (p: string) => {
    if (p.replace(/[^a-z0-9]/gi, "").length < 4) return;
    const r = accueillir(p, activite);
    if (!r.connue) notifier({ titre: "Atelio", texte: "Première visite de cette voiture. Remplissez la fiche une fois, elle sera reconnue ensuite." });
    aller("recep", r.id);
  };
  const bloc = (titre: string, vide: string, l: AFaire[]) => <section className={s.bloc}><h2>{titre}{l.length ? <i>{l.length}</i> : null}</h2>{l.length ? <Lignes l={l} aller={aller} /> : <p className={s.rien}>{vide}</p>}</section>;
  return (
    <div className={s.jour}>
      <header className={s.entete}><div><h1><Mots>Accueil et facturation</Mots></h1><p>Accueillir, encaisser, rendre les clés</p></div></header>
      <div className={s.gestes}>
        <section className={s.geste}>
          <h2><Icone d="M4 16v-4l2-6h12l2 6v4zM4 12h16M6 16v3M18 16v3" />Accueillir une voiture</h2>
          <form className={c.plaque} onSubmit={(e) => { e.preventDefault(); entrer(plaque); }}>
            <span aria-hidden="true">F</span>
            <input value={plaque} onChange={(e) => setPlaque(e.target.value.toUpperCase())} onBlur={() => setPlaque((p) => plaqueLisible(p))} placeholder="AB-123-CD" aria-label="Plaque d’immatriculation" maxLength={12} autoComplete="off" autoCapitalize="characters" spellCheck={false} enterKeyHint="go" />
            <button type="submit" disabled={plaque.replace(/[^A-Z0-9]/g, "").length < 4}>Accueillir</button>
          </form>
          {prevus.length ? <div className={c.prevus}><span>Rendez-vous du jour</span>{prevus.map((x) => <button key={x.plaque} type="button" onClick={() => entrer(x.plaque)}>{x.voiture}</button>)}</div> : null}
        </section>
        <section className={s.geste}>
          <h2><Icone d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10" />Scanner une facture</h2>
          <Factures />
        </section>
      </div>
      {bloc("Voitures à rendre", "Aucune voiture à rendre pour l’instant.", f.depart)}
      <div className={s.pair}>
        {bloc("Clients à appeler", "Personne à appeler.", [...f.proposer, ...f.relances])}
        {bloc("Dossiers à compléter", "Tous les dossiers sont complets.", f.avant)}
      </div>
    </div>
  );
}
