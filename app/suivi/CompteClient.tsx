"use client";

import Marque from "@/components/Marque";
import BoutonJustificatif from "@/components/comptoir/BoutonJustificatif";
import s from "@/components/comptoir/comptoir.module.css";
import { useReglages } from "@/lib/atelier/reglages";
import { euros, passages, pointsAVoir, reste, total, useDossiers, type Dossier } from "@/lib/comptoir/dossiers";

/** Ce que le client lit à chaque étape. Jamais de durée de travaux. */
const OU: Record<Dossier["etape"], [texte: string, avance: number]> = {
  arrivee: ["Votre voiture est arrivée au garage", 1], etat: ["Votre voiture est arrivée au garage", 1], devis: ["Le garage prépare votre devis", 2],
  travaux: ["Les travaux sont en cours", 3], controle: ["Dernières vérifications", 4], paiement: ["Votre voiture est prête", 5], cles: ["Votre voiture est prête", 5], rendue: ["Votre voiture vous a été rendue", 6],
};

export default function CompteClient({ code }: { code: string }) {
  const dossiers = useDossiers(), { garage } = useReglages(), d = dossiers.find((x) => x.code === code.toUpperCase());
  const faits = d ? passages(dossiers, d) : [], photos = d ? Object.entries(d.photos) : [], lignes = d?.lignes.filter((l) => l.ok) ?? [];
  // Ce qui reste à prévoir ne s'affiche qu'une fois la voiture prête : avant, le garage en parle au client avec un devis.
  const avoir = d && OU[d.etape][1] >= 5 ? pointsAVoir(d).filter((p) => !d.points[p].devis) : [];
  return (
    <div className="pg" style={{ minHeight: "100vh" }}>
      <header><div style={{ display: "flex", alignItems: "center", gap: 14 }}><Marque taille={34} /><b>{garage}</b></div></header>
      <main className={s.compte}>
        {d ? <>
          <div><h1>{d.voiture}</h1><p className={s.ou}>{OU[d.etape][0]}</p></div>
          <div className={s.barre} aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((n) => <i key={n} data-fait={n <= OU[d.etape][1]} />)}</div>
          {lignes.length ? <section>
            <h2>Travaux acceptés</h2>
            <ul className={s.lignes}>{lignes.map((l) => <li key={l.id}><span>{l.nom}</span><b>{euros(l.eur)}</b></li>)}</ul>
            <p className={s.total}><span>{reste(d) ? "Reste à régler" : "Tout est réglé"}</span><b>{euros(reste(d) || total(d))}</b></p>
          </section> : null}
          {avoir.length ? <section><h2>À prévoir</h2><ul className={s.remarques}>{avoir.map((p) => <li key={p} data-etat={d.points[p].etat}><p>{p}<small>{d.points[p].etat === "changer" ? "À changer" : "À surveiller"}</small></p></li>)}</ul></section> : null}
          {photos.length ? <section><h2>Photos</h2>{/* eslint-disable-next-line @next/next/no-img-element */}<div className={s.vues}>{photos.map(([a, p]) => <figure key={a}><img src={p} alt={a} /><figcaption>{a}</figcaption></figure>)}</div></section> : null}
          <section>
            <h2>Carnet d’entretien</h2>
            {faits.length ? <>
              <ul className={s.passages}>{faits.map((x, i) => <li key={i}>{x.quoi}<small>{[x.quand, x.km].filter(Boolean).join(" · ")}</small></li>)}</ul>
              <p className={s.note}>À montrer à l’acheteur le jour où vous revendez votre voiture. Les prix et votre nom n’y figurent pas.</p>
              <BoutonJustificatif voiture={d.voiture} plaque={d.plaque} client={d.client} />
            </> : <p className={s.note}>Les travaux s’ajouteront ici à chaque passage au garage.</p>}
          </section>
        </> : <div><h1>Voiture introuvable</h1><p className={s.note} style={{ marginTop: 10 }}>Vérifiez le code de suivi avec votre garage.</p></div>}
      </main>
    </div>
  );
}
