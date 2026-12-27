import Marque from "./Marque";
import s from "./public.module.css";

/** L'en-tête des pages publiques : trois liens, pas plus. */
export default function EnTete({ ici }: { ici?: "connexion" }) {
  return (
    <header className={s.entete}>
      <a href="/" className={s.marque}><Marque taille={32} />Atelio</a>
      <nav aria-label="Principale"><a href="/#tarifs">Tarifs</a><a href="/connexion" aria-current={ici === "connexion" ? "page" : undefined}>Connexion</a><a href="/inscription" className={s.fort}>Essai gratuit</a></nav>
    </header>
  );
}
