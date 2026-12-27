"use client";

import { useState } from "react";
import { Apparait, Icone, Mots, Ouverture, Pastille } from "@/components/anime";
import EnTete from "@/components/EnTete";
import Marque from "@/components/Marque";
import Parcours from "@/components/public/Parcours";
import Reunis from "@/components/public/Reunis";
import Scene from "@/components/public/Scene";
import s from "@/components/public/public.module.css";

const COCHE = "M5 12.5l4.6 4.5L19 7.5", FLECHE = "M5 12h14M13 6l6 6-6 6";
type Poste = { nom: string; titre: string; texte: string; points: string[]; image: string; alt: string; href: string; lien: string; telephone?: boolean };
const POSTES: Poste[] = [
  { nom: "Le responsable", titre: "Tout le garage d’un seul regard", texte: "Le tableau de bord s’ouvre à la connexion : le chiffre d’affaires, la trésorerie, les ponts, l’équipe et ce qui attend une décision.", points: ["Chiffre d’affaires, marge et trésorerie", "Les ponts, la cabine et l’équipe du jour", "Une liste courte de ce qui est à traiter"], image: "atelier", alt: "Le tableau de bord : chiffre d’affaires, trésorerie et chiffres clés du garage", href: "/direction", lien: "Ouvrir le tableau de bord" },
  { nom: "La secrétaire", titre: "Son comptoir en un clic", texte: "Depuis le tableau de bord, un bouton ouvre le comptoir. Elle accueille, encaisse et rend les clés. Une facture de pièces arrive : elle la scanne, Atelio la range dans la bonne voiture.", points: ["Accueil par la plaque, clé numérotée", "Paiement, signature et remise des clés", "Factures scannées et relances au même endroit"], image: "accueil", alt: "Le comptoir : accueillir une voiture, scanner une facture, rendre les clés", href: "/comptoir", lien: "Ouvrir le comptoir" },
  { nom: "Le mécanicien", titre: "Un scan, et la voiture s’ouvre", texte: "Il scanne le QR code de la clé. Sur son téléphone, il trouve ce qu’il doit faire et les points à contrôler, sans les prix.", points: ["Points de contrôle avec photo et remarque", "Travaux cochés au fur et à mesure", "Client prévenu dès que les clés sont en caisse"], image: "mecanicien", alt: "Le téléphone du mécanicien : ses voitures et le numéro de chaque clé", href: "/collaborateur", lien: "Ouvrir le téléphone du mécanicien", telephone: true },
  { nom: "Le client", titre: "Il suit sa voiture sans appeler", texte: "Sur son compte, il voit où en est sa voiture, retrouve ses factures et garde l’état relevé à chaque passage.", points: ["Avancement, photos et devis", "Factures et carnet d’entretien", "Dossier PDF à montrer le jour de la revente"], image: "client", alt: "Le compte du client : l’avancement des travaux et les photos", href: "/suivi", lien: "Ouvrir le compte d’un client", telephone: true },
];

// Deux abonnements complets : aucune fonction n'est réservée à l'un des deux (choix de marin, 27 déc. 2026).
// Tous les prix sont ici, en euros HT. Avec téléphones, l'abonnement est forcément annuel ; le prix des téléphones reste à fixer.
const PRIX = { mois: 59, an: 590 };
const ABONNEMENTS: { nom: string; telephones: boolean; resume: string; points: string[] }[] = [
  { nom: "Atelio", telephones: false, resume: "Tout le logiciel, sur vos propres appareils.", points: ["Tableau de bord, comptoir, clés avec QR code et planning", "Devis, factures et pièces à commander", "Points de contrôle sur le téléphone des mécaniciens", "Compte client et dossier de revente", "Toutes les nouveautés, sans supplément"] },
  { nom: "Atelio avec téléphones", telephones: true, resume: "Le même logiciel complet, et des téléphones prêts pour l’équipe.", points: ["Tout ce que contient l’abonnement Atelio", "Atelio déjà installé et réglé sur chaque téléphone", "Envoyés à votre garage, il ne reste qu’à se connecter"] },
];
const QUESTIONS = [
  ["Est-ce que ça marche pour mon garage ?", "Atelio sert aux garages d’entretien courant et aux ateliers de voitures de collection. Vous choisissez votre activité à l’inscription, les écrans s’y adaptent."],
  ["Faut-il tout changer d’un coup ?", "Non. Commencez par accueillir les voitures dans Atelio, le reste vient quand vous en avez besoin."],
  ["Qui m’aide à démarrer ?", "Le fondateur d’Atelio vous appelle après votre inscription, pendant environ une heure, pour régler le logiciel avec vous."],
  ["Mes données sont-elles à moi ?", "Oui. Vous pouvez les exporter à tout moment."],
];

/** La page publique : à quoi sert Atelio, comment ça se passe, qui s'en sert, à quel prix. */
export default function Ecran() {
  const [an, setAn] = useState(false), [techniciens, setTechniciens] = useState(3), [nombre, setNombre] = useState(3);
  return (
    <div className="pg">
      <Ouverture cle="site" texte="Le logiciel du garage" />
      <EnTete />
      <main className={s.page}>
        <section className={s.heros}>
          <div>
            <h1><Mots delai={150}>Tout votre garage, enfin au même endroit.</Mots></h1>
            <p className={s.intro}>Atelio suit chaque voiture, de son arrivée au comptoir à la remise des clés. L’accueil, l’atelier et le client voient le même dossier.</p>
            <div className={s.boutons}><a href="/inscription" className={s.fort}>Essayer 30 jours<Icone d={FLECHE} taille={18} /></a><a href="/connexion" className={s.second}>Voir la démonstration</a></div>
            <ul className={s.gages}>{["Sans engagement", "Installé avec vous", "Entretien et collection"].map((x) => <li key={x}><Icone d={COCHE} taille={17} />{x}</li>)}</ul>
          </div>
          <Scene />
        </section>

        <section className={s.pourquoi} id="atelio">
          <Reunis />
          <div>
            <h2><Mots>À quoi sert Atelio ?</Mots></h2>
            <Apparait><p>Dans beaucoup de garages, l’information est partout : un carnet au comptoir, un tableau dans l’atelier, des factures dans un classeur, des messages sur un téléphone.</p></Apparait>
            <Apparait delai={90}><p>Atelio réunit tout dans un seul dossier par voiture. On ne cherche plus une clé, on n’oublie plus un travail, et le client sait où en est sa voiture.</p></Apparait>
          </div>
        </section>

        <section className={s.bloc} id="parcours">
          <h2 className={s.centre}><Mots>Une voiture, quatre temps, un seul dossier</Mots></h2>
          <Parcours />
        </section>

        <section className={s.bloc} id="postes">
          <h2 className={s.centre}><Mots>Chacun a son poste de travail</Mots></h2>
          {POSTES.map((x) => (
            <article key={x.image} className={s.poste}>
              <Apparait className={s.dit}>
                <p className={s.qui}>{x.nom}</p>
                <h3>{x.titre}</h3>
                <p>{x.texte}</p>
                <ul>{x.points.map((p) => <li key={p}><Icone d={COCHE} taille={18} />{p}</li>)}</ul>
                <a href={x.href}>{x.lien}<Icone d={FLECHE} taille={17} /></a>
              </Apparait>
              <Apparait className={s.cadre} delai={120}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img data-telephone={x.telephone} src={`/atelier/captures/${x.image}.webp`} width={x.telephone ? 780 : 2400} height={x.telephone ? 1400 : 1560} alt={x.alt} loading="lazy" />
              </Apparait>
            </article>
          ))}
        </section>

        <section className={s.bloc} id="tarifs">
          <h2 className={s.centre}><Mots>Deux abonnements, tous les deux complets</Mots></h2>
          <div className={s.duree} data-onglets role="group" aria-label="Paiement de l’abonnement Atelio"><button type="button" aria-pressed={!an} onClick={() => setAn(false)}>Par mois</button><button type="button" aria-pressed={an} onClick={() => setAn(true)}>Par an, 2 mois offerts</button><Pastille /></div>
          <div className={s.formules}>{ABONNEMENTS.map(({ nom, telephones, resume, points }, i) => {
            const annuel = an || telephones;
            return (
              <Apparait key={nom} className={s.formule} delai={i * 110}>
                <h3>{nom}</h3>
                <p>{resume}</p>
                <p className={s.prix}><b key={String(annuel)}>{annuel ? PRIX.an : PRIX.mois} €</b> HT {annuel ? "par an" : "par mois"}{telephones ? ", abonnement annuel" : ""}</p>
                {telephones ? (
                  <div className={s.simulation}>
                    <Nombre nom="Vos techniciens" valeur={techniciens} changer={(n) => { setTechniciens(n); setNombre(n); }} />
                    <Nombre nom="Téléphones à prévoir" valeur={nombre} changer={setNombre} />
                    <p aria-live="polite">Logiciel complet {PRIX.an} € par an, plus {nombre} téléphone{nombre > 1 ? "s" : ""}. Le prix des téléphones sera confirmé avec vous.</p>
                  </div>
                ) : null}
                <ul>{points.map((p) => <li key={p}><Icone d={COCHE} taille={18} />{p}</li>)}</ul>
                <a href="/inscription" className={telephones ? s.second : s.fort}>Essayer 30 jours</a>
              </Apparait>
            );
          })}</div>
          <Apparait className={s.lancement}><p><b>Offre de lancement : 19,99 € HT par mois, à vie</b>Pour les 100 premiers garages, avec l’abonnement Atelio sans téléphones.</p><a href="/inscription" className={s.second}>En profiter</a></Apparait>
        </section>

        <section className={`${s.bloc} ${s.faq}`}>
          <h2><Mots>Questions fréquentes</Mots></h2>
          <div className={s.questions}>{QUESTIONS.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        <section className={s.fin}>
          <h2><Mots>Prêt à mettre de l’ordre dans l’atelier ?</Mots></h2>
          <p>30 jours pour essayer avec vos vraies voitures. On installe Atelio ensemble.</p>
          <a href="/inscription" className={s.fort}>Essayer 30 jours<Icone d={FLECHE} taille={18} /></a>
        </section>

        <footer className={s.pied}>
          <div><span><Marque taille={30} />Atelio</span><p>Le logiciel des garages d’entretien et des ateliers de collection.</p></div>
          <nav aria-label="Atelio"><a href="/#atelio">À quoi ça sert</a><a href="/#parcours">Le parcours</a><a href="/#postes">Les postes</a><a href="/#tarifs">Tarifs</a></nav>
          <nav aria-label="Accès"><a href="/connexion">Connexion</a><a href="/inscription">Essai gratuit</a><a href="/vitrine">Exemple de page d’un garage</a><a href="/rendez-vous">Exemple de prise de rendez-vous</a></nav>
          <p>© 2026 Atelio. Mentions légales et contact à compléter avant l’ouverture.</p>
        </footer>
      </main>
    </div>
  );
}

function Nombre({ nom, valeur, changer }: { nom: string; valeur: number; changer: (n: number) => void }) {
  return (
    <div className={s.nombre} role="group" aria-label={nom}>
      <span>{nom}</span>
      <button type="button" aria-label={`${nom} : un de moins`} disabled={valeur <= 1} onClick={() => changer(valeur - 1)}>−</button>
      <output key={valeur}>{valeur}</output>
      <button type="button" aria-label={`${nom} : un de plus`} disabled={valeur >= 50} onClick={() => changer(valeur + 1)}>+</button>
    </div>
  );
}
