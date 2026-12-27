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
const FORMULES: [nom: string, mois: number, points: string[]][] = [
  ["Essentiel", 29, ["Planning de l’atelier", "Devis et factures, facture électronique incluse", "Compte client gratuit", "Rendez-vous en ligne"]],
  ["Pro", 59, ["Tout Essentiel", "Stock, commandes et fournisseurs", "SMS et e-mails automatiques", "Téléphone des collaborateurs"]],
  ["Atelier+", 99, ["Tout Pro", "Plusieurs garages sous un compte", "Variables de paie", "Support prioritaire et reprise de vos données"]],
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
          <div className={s.haut}><h2>Tarifs</h2><div className={s.duree} role="group" aria-label="Durée"><button type="button" aria-pressed={!an} onClick={() => setAn(false)}>Par mois</button><button type="button" aria-pressed={an} onClick={() => setAn(true)}>Par an, 2 mois offerts</button></div></div>
          <p className={s.lancement}><b>Offre de lancement : 19,99 € HT par mois, à vie,</b> pour les 100 premiers garages, avec toute la formule Pro.</p>
          <div className={s.formules}>{FORMULES.map(([nom, mois, points]) => (
            <article key={nom}>
              <h3>{nom}</h3>
              <p className={s.prix}><b>{an ? mois * 10 : mois} €</b> HT {an ? "par an" : "par mois"}</p>
              <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a href="/inscription" className={nom === "Pro" ? s.fort : s.second}>Essayer {nom}</a>
            </article>
          ))}</div>
          <p className={s.petit}>30 jours d’essai, sans engagement.</p>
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
