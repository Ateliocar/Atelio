"use client";

import { useState } from "react";
import EnTete from "@/components/EnTete";
import s from "@/components/public.module.css";

const ESPACES = {
  garage: { nom: "Garage", href: "/direction", champs: [["E-mail", "direction@atelier-retro.fr", "email"], ["Mot de passe", "demonstration", "password"]], aide: "" },
  collaborateur: { nom: "Mécanicien", href: "/collaborateur", champs: [["Code d’accès", "AT-4827-KQ", "text"]], aide: "Votre code vous est remis par votre responsable." },
  client: { nom: "Client", href: "/suivi", champs: [["Code de suivi", "7Q4K-29", "text"]], aide: "Le code est donné par votre garage quand vous déposez la voiture." },
} as const;
type Espace = keyof typeof ESPACES;

/** Un seul formulaire, trois publics. Les champs sont remplis d'exemples tant que les comptes n'existent pas. */
export default function Ecran() {
  const [e, setE] = useState<Espace>("garage"), x = ESPACES[e];
  return (
    <div className="pg">
      <EnTete ici="connexion" />
      <main className={s.connexion}>
        <h1>Connexion</h1>
        <div className={s.duree} role="group" aria-label="Vous êtes">{(Object.keys(ESPACES) as Espace[]).map((k) => <button key={k} type="button" aria-pressed={k === e} onClick={() => setE(k)}>{ESPACES[k].nom}</button>)}</div>
        <form key={e} onSubmit={(ev) => { ev.preventDefault(); location.assign(x.href); }}>
          {x.champs.map(([nom, valeur, type]) => <label key={nom} className="f">{nom}<input type={type} defaultValue={valeur} autoComplete="off" /></label>)}
          <button type="submit" className={s.fort}>Se connecter</button>
        </form>
        {x.aide ? <p className={s.petit}>{x.aide}</p> : null}
        {e === "client" ? <p className={s.petit}><a href="/rendez-vous">Prendre rendez-vous au garage</a></p> : null}
      </main>
    </div>
  );
}
