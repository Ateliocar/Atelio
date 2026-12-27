"use client";

import { useEffect, useState } from "react";
import { BoutonBarre } from "@/components/anime";
import { DUREE_APPEL, JOURS_APPEL, MOMENTS_APPEL } from "@/lib/appel";
import { notifier } from "@/lib/bulles";
import s from "@/app/creer-mon-garage/demarrage.module.css";

const CLE = "atelio-appel-v1";

/** L'appel de mise en place : demandé dès la création du compte, puis rappelé à la fin du profil du garage. */
export default function AppelDemarrage() {
  const [jours, setJours] = useState<string[]>([]), [moments, setMoments] = useState<string[]>([]), [mode, setMode] = useState<"visio" | "téléphone">("visio");
  const [demande, setDemande] = useState<string | null>(null);
  useEffect(() => { try { setDemande(localStorage.getItem(CLE)); } catch { /* rien de gardé */ } }, []);
  const garder = (t: string | null) => { setDemande(t); try { if (t) localStorage.setItem(CLE, t); else localStorage.removeItem(CLE); } catch { /* valable jusqu'à la fermeture de la page */ } };
  const plusieurs = (tous: string[], choisis: string[], choisir: (l: string[]) => void) => tous.map((x) => <button key={x} type="button" aria-pressed={choisis.includes(x)} onClick={() => choisir(tous.filter((y) => (y === x ? !choisis.includes(x) : choisis.includes(y))))}>{x}</button>);
  return (
    <div className={s.bloc}>
      <section>
        <h2>Votre appel de mise en place</h2>
        {demande ? <>
          <p>Vos disponibilités : {demande}. L’heure exacte vous sera confirmée.</p>
          <button type="button" className={s.changer} onClick={() => garder(null)}>Changer</button>
        </> : <>
          <p>Le fondateur d’Atelio installe le logiciel avec vous, en {DUREE_APPEL}. Quand êtes-vous disponible ?</p>
          <div className={s.ligne} role="group" aria-label="Jours possibles">{plusieurs(JOURS_APPEL, jours, setJours)}</div>
          <div className={s.ligne} role="group" aria-label="Moments possibles">{plusieurs(MOMENTS_APPEL, moments, setMoments)}</div>
          <div className={s.ligne} role="group" aria-label="Moyen">{(["visio", "téléphone"] as const).map((m) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{m === "visio" ? "En visio" : "Par téléphone"}</button>)}</div>
          {jours.length && moments.length ? <BoutonBarre fini="Demande enregistrée" faire={() => {
            garder([...jours, ...moments, mode === "visio" ? "en visio" : "par téléphone"].join(", ").toLowerCase());
            notifier({ titre: "Atelio", texte: "Vos disponibilités sont notées. L’heure de l’appel vous sera confirmée." });
          }}>Demander mon appel</BoutonBarre> : null}
        </>}
      </section>
    </div>
  );
}
