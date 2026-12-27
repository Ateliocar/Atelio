"use client";

import { useEffect, useState } from "react";
import { Icone, Mots, Pastille } from "@/components/anime";
import EnTete from "@/components/EnTete";
import Scene from "@/components/public/Scene";
import s from "@/components/public/public.module.css";

const ESPACES = {
  garage: { nom: "Garage", href: "/direction", champs: [["E-mail", "direction@atelier-retro.fr", "email"], ["Mot de passe", "demonstration", "password"]], aide: "Chef d’atelier et secrétaire arrivent sur la même page, puis chacun ouvre son poste." },
  collaborateur: { nom: "Mécanicien", href: "/collaborateur", champs: [["Code d’accès", "AT-4827-KQ", "text"]], aide: "Votre code vous est remis par votre responsable." },
  client: { nom: "Client", href: "/suivi", champs: [["Code de suivi", "7Q4K-29", "text"]], aide: "Le code est donné par votre garage quand vous déposez la voiture." },
} as const;
type Espace = keyof typeof ESPACES;

/** Un seul formulaire, trois publics. Les champs sont remplis d'exemples tant que les comptes n'existent pas. */
export default function Ecran() {
  const [e, setE] = useState<Espace>("garage"), [entre, setEntre] = useState(false), x = ESPACES[e];
  // Revenir en arrière dans le navigateur remontre la page telle quelle : le bouton repart de zéro.
  useEffect(() => { const f = () => setEntre(false); addEventListener("pageshow", f); return () => removeEventListener("pageshow", f); }, []);
  // Le bouton se remplit pendant l'ouverture de l'espace, puis dit bonjour.
  const entrer = () => {
    if (entre) return;
    setEntre(true);
    setTimeout(() => location.assign(x.href), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 950);
  };
  return (
    <div className="pg">
      <EnTete ici="connexion" />
      <main className={s.acces}>
        <div className={s.connexion}>
        <h1><Mots>Bon retour au garage</Mots></h1>
        <p>Choisissez votre espace. Il s’ouvre avec ce qui vous concerne.</p>
        <div className={s.duree} data-onglets role="group" aria-label="Vous êtes">{(Object.keys(ESPACES) as Espace[]).map((k) => <button key={k} type="button" aria-pressed={k === e} onClick={() => setE(k)}>{ESPACES[k].nom}</button>)}<Pastille /></div>
        <form key={e} onSubmit={(ev) => { ev.preventDefault(); entrer(); }}>
          {x.champs.map(([nom, valeur, type]) => <label key={nom} className="f">{nom}<input type={type} defaultValue={valeur} autoComplete="off" /></label>)}
          <button type="submit" className={s.entrer} aria-busy={entre}><span key={String(entre)}>{entre ? <><Icone d="M5 12.5l4.6 4.5L19 7.5" />Bienvenue</> : "Se connecter"}</span></button>
        </form>
        {x.aide ? <p className={s.petit}>{x.aide}</p> : null}
        {e === "client" ? <p className={s.petit}><a href="/rendez-vous">Prendre rendez-vous au garage</a></p> : null}
        </div>
        <Scene />
      </main>
    </div>
  );
}
