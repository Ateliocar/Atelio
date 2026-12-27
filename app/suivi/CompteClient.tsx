"use client";

import Marque from "@/components/Marque";
import BoutonJustificatif, { BoutonFacture } from "@/components/comptoir/BoutonJustificatif";
import s from "@/components/comptoir/comptoir.module.css";
import { useReglages } from "@/lib/atelier/reglages";
import { enAttente, etatFinal, euros, NOM_ETAT, passages, phase, PHASES, pointsAVoir, pointsReleves, reste, total, useDossiers, type Dossier } from "@/lib/comptoir/dossiers";

/** Ce que le client lit à chaque étape. Jamais de durée de travaux. */
const OU: Record<Dossier["etape"], string> = {
  arrivee: "Votre voiture est arrivée au garage", etat: "Votre voiture est arrivée au garage", devis: "Le garage prépare votre devis",
  travaux: "Les travaux sont en cours", controle: "Dernières vérifications", paiement: "Votre voiture est prête", cles: "Votre voiture est prête", rendue: "Votre voiture vous a été rendue",
};

export default function CompteClient({ code }: { code: string }) {
  const dossiers = useDossiers(), { garage } = useReglages(), d = dossiers.find((x) => x.code === code.toUpperCase());
  const faits = d ? passages(dossiers, d) : [], photos = d ? Object.entries(d.photos) : [], lignes = d?.lignes.filter((l) => l.ok) ?? [];
  // Les points de contrôle ne s'affichent qu'une fois la voiture prête : avant, le garage en parle au client avec un devis.
  const attente = !!d && enAttente(d), ici = !d ? 0 : attente ? 1 : phase(d.etape), prete = ici >= 3, releves = d && prete ? pointsReleves(d) : [], avoir = d && prete ? pointsAVoir(d) : [];
  return (
    <div className="pg" style={{ minHeight: "100vh" }}>
      <header><div style={{ display: "flex", alignItems: "center", gap: 14 }}><Marque taille={34} /><b>{garage}</b></div></header>
      <main className={s.compte}>
        {d ? <>
          <div><h1>{d.voiture}</h1><p className={s.ou}>{attente ? "Votre devis est accepté, le garage vous attend" : OU[d.etape]}</p></div>
          <ol className={s.barre} aria-label="Avancement">{PHASES.map((p, n) => <li key={p.id} data-fait={n <= ici} aria-current={n === ici ? "step" : undefined}>{n === 3 ? "Prête" : p.nom}</li>)}</ol>
          {lignes.length ? <section>
            <h2>Travaux acceptés</h2>
            <ul className={s.lignes}>{lignes.map((l) => <li key={l.id}><span>{l.nom}</span><b>{euros(l.eur)}</b></li>)}</ul>
            <p className={s.total}><span>{reste(d) ? "Reste à régler" : "Tout est réglé"}</span><b>{euros(reste(d) || total(d))}</b></p>
            {prete ? <BoutonFacture d={d} /> : null}
          </section> : null}
          {releves.length ? <section>
            <h2>État du véhicule</h2>
            <p className={s.note}>{releves.length} points vérifiés par le garage{avoir.length ? "" : ", tout est bon"}.</p>
            {avoir.length ? <ul className={s.remarques}>{avoir.map((p) => <li key={p} data-etat={etatFinal(d, p)}><p>{p}<small>{NOM_ETAT[etatFinal(d, p)]}{d.points[p].note ? ` · ${d.points[p].note}` : ""}</small></p></li>)}</ul> : null}
            <details className={s.pliage}><summary>Voir tous les points</summary><ul className={s.lignes}>{releves.map((p) => <li key={p}><span>{p}</span><b>{NOM_ETAT[etatFinal(d, p)]}</b></li>)}</ul></details>
          </section> : null}
          {photos.length ? <section><h2>Photos</h2>{/* eslint-disable-next-line @next/next/no-img-element */}<div className={s.vues}>{photos.map(([a, p]) => <figure key={a}><img src={p} alt={a} /><figcaption>{a}</figcaption></figure>)}</div></section> : null}
          <section>
            <h2>Carnet d’entretien</h2>
            {faits.length ? <>
              <ul className={s.passages}>{faits.map((x, i) => <li key={i}>{x.quoi}<small>{[x.quand, x.km].filter(Boolean).join(" · ")}</small></li>)}</ul>
              <p className={s.note}>Pour la revente : tous les entretiens et l’état relevé à chaque contrôle, avec la date et le kilométrage. Ni les prix, ni votre nom.</p>
              <BoutonJustificatif voiture={d.voiture} plaque={d.plaque} client={d.client} />
            </> : <p className={s.note}>Les travaux s’ajouteront ici à chaque passage au garage.</p>}
          </section>
        </> : <div><h1>Voiture introuvable</h1><p className={s.note} style={{ marginTop: 10 }}>Vérifiez le code de suivi avec votre garage.</p></div>}
      </main>
    </div>
  );
}
