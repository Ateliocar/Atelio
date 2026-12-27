import Marque from "./Marque";
import s from "./public/public.module.css";

/** L'en-tête des pages publiques. */
export default function EnTete({ ici }: { ici?: "connexion" }) {
  return (
    <header className={s.entete}>
      <div>
        <a href="/" className={s.marque}><Marque taille={34} />Atelio</a>
        <nav aria-label="Principale"><a href="/#atelio">À quoi ça sert</a><a href="/#parcours">Le parcours</a><a href="/#postes">Les postes</a><a href="/#tarifs">Tarifs</a></nav>
        <div><a href="/connexion" aria-current={ici === "connexion" ? "page" : undefined}>Connexion</a><a href="/inscription" className={s.fort}>Essai gratuit</a></div>
      </div>
    </header>
  );
}
