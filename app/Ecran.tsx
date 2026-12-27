"use client";

import { useState } from "react";
import EnTete from "@/components/EnTete";
import s from "@/components/public.module.css";

const TEMPS = [
  ["Arrivée", "La plaque, ce que le client a remarqué, l’état de la voiture. Les clés reçoivent un numéro et un QR code."],
  ["Devis", "Le client signe au comptoir ou donne son accord au téléphone."],
  ["Travaux", "Le mécanicien scanne la clé, contrôle la voiture point par point et signale ce qui reste à faire."],
  ["Départ", "Le client est prévenu, il paie, signe et reprend ses clés."],
];
const PUBLICS = [
  ["Le responsable", "Il voit où en est chaque voiture et ce qu’il y a à faire aujourd’hui."],
  ["Les mécaniciens", "Ils ont leurs voitures et leurs points de contrôle sur leur téléphone, sans les prix."],
  ["Les clients", "Ils retrouvent leur facture, l’état de leur voiture et un dossier à montrer le jour de la revente."],
];
// Deux abonnements complets : aucune fonction n'est réservée à l'un des deux (choix de marin, 27 déc. 2026).
// Le prix de 59 € est provisoire. Sans prix (null), l'abonnement est sur devis.
const ABONNEMENTS: { nom: string; mois: number | null; resume: string; points: string[] }[] = [
  { nom: "Atelio", mois: 59, resume: "Tout le logiciel, sur vos propres appareils.", points: ["Comptoir, clés avec QR code et planning", "Devis, factures et pièces à commander", "Points de contrôle sur le téléphone des mécaniciens", "Compte client et dossier de revente", "Toutes les nouveautés, sans supplément"] },
  { nom: "Atelio avec téléphones", mois: null, resume: "Le même logiciel complet, avec les téléphones de l’équipe.", points: ["Tout ce que contient l’abonnement Atelio", "Des téléphones achetés pour votre équipe", "Atelio déjà installé et réglé dessus", "Envoyés à votre garage, prêts à servir"] },
];
const QUESTIONS = [
  ["Est-ce que ça marche pour mon garage ?", "Atelio sert aux garages d’entretien courant et aux ateliers de voitures de collection. Vous choisissez votre activité à l’inscription, les écrans s’y adaptent."],
  ["Faut-il tout changer d’un coup ?", "Non. Commencez par accueillir les voitures dans Atelio, le reste vient quand vous en avez besoin."],
  ["Qui m’aide à démarrer ?", "Le fondateur d’Atelio vous appelle après votre inscription, pendant environ une heure, pour régler le logiciel avec vous."],
  ["Mes données sont-elles à moi ?", "Oui. Vous pouvez les exporter à tout moment."],
];

/** La page publique : ce que fait Atelio, pour qui, à quel prix. Une seule page. */
export default function Ecran() {
  const [an, setAn] = useState(false);
  return (
    <div className="pg">
      <EnTete />
      <main className={s.page}>
        <section className={s.heros}>
          <h1>Le logiciel du garage, de l’arrivée de la voiture à la remise des clés.</h1>
          <p>Le comptoir, l’atelier et le client suivent le même dossier. Pour l’entretien courant comme pour la collection.</p>
          <div className={s.boutons}><a href="/inscription" className={s.fort}>Essayer 30 jours</a><a href="/direction" className={s.second}>Voir la démonstration</a></div>
        </section>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.capture} src="/atelier/captures/journee.webp" width={2400} height={1500} alt="L’écran d’accueil du garage : les voitures à chaque étape, ce qu’il y a à faire et l’équipe" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`${s.capture} ${s.telephone}`} src="/atelier/captures/journee-telephone.webp" width={780} height={1300} alt="L’écran d’accueil du garage sur un téléphone" />

        <section className={s.bloc}>
          <h2>Quatre temps, un seul dossier</h2>
          <ol className={s.temps}>{TEMPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        <section className={s.bloc}>
          <h2>Chacun voit ce qui le concerne</h2>
          <div className={s.trois}>{PUBLICS.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </section>

        <section className={s.bloc} id="tarifs">
          <div className={s.haut}><h2>Deux abonnements, tous les deux complets</h2><div className={s.duree} role="group" aria-label="Durée"><button type="button" aria-pressed={!an} onClick={() => setAn(false)}>Par mois</button><button type="button" aria-pressed={an} onClick={() => setAn(true)}>Par an, 2 mois offerts</button></div></div>
          <p className={s.lancement}><b>Offre de lancement : 19,99 € HT par mois, à vie,</b> pour les 100 premiers garages, avec l’abonnement Atelio.</p>
          <div className={s.formules}>{ABONNEMENTS.map(({ nom, mois, resume, points }) => (
            <article key={nom}>
              <h3>{nom}</h3>
              <p className={s.prix}>{mois === null ? <b>Sur devis</b> : <><b>{an ? mois * 10 : mois} €</b> HT {an ? "par an" : "par mois"}, prix provisoire</>}</p>
              <p className={s.resume}>{resume}</p>
              <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a href="/inscription" className={mois === null ? s.second : s.fort}>Essayer 30 jours</a>
            </article>
          ))}</div>
          <p className={s.petit}>30 jours d’essai, sans engagement. Le devis des téléphones se fait pendant l’appel de démarrage, selon la taille de votre équipe.</p>
        </section>

        <section className={s.bloc}>
          <h2>Questions fréquentes</h2>
          <div className={s.questions}>{QUESTIONS.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        <footer className={s.pied}><span>© 2026 Atelio</span><span>Mentions légales et contact à compléter avant l’ouverture</span></footer>
      </main>
    </div>
  );
}
