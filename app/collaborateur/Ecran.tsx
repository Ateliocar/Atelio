"use client";

import { useEffect, useState } from "react";
import Marque from "@/components/Marque";
import { MaSemaine, MesVoitures, MonTravail, prenom } from "@/components/comptoir/MesTravaux";
import { CODES } from "@/lib/atelier/donnees";
import { useReglages } from "@/lib/atelier/reglages";
import { lireDossiers, parCle } from "@/lib/comptoir/dossiers";
import s from "./collaborateur.module.css";

const CLE = "atelio-collaborateur";
const POINTAGE: [etat: string, action: string | null][] = [["Pas encore pointé", "Pointer mon arrivée"], ["Arrivé à 8 h 12", "Partir en pause"], ["En pause depuis 12 h", "Reprendre"], ["Repris à 13 h 30", "Pointer mon départ"], ["Départ à 17 h 30", null]];

/**
 * Le téléphone du collaborateur. Scanner une clé ouvre `/collaborateur?cle=5` : la page de la voiture
 * qui porte ce numéro. Le code n'est demandé qu'une fois sur ce téléphone.
 */
export default function Ecran() {
  const { garage } = useReglages();
  const [pret, setPret] = useState(false), [tech, setTech] = useState<string | null>(null);
  const [vue, setVue] = useState<"voitures" | "semaine">("voitures"), [dossier, setDossier] = useState<string | null>(null);
  const [cle, setCle] = useState(""), [introuvable, setIntrouvable] = useState(0), [pointage, setPointage] = useState(0);

  const ouvrirCle = (n: number) => {
    const d = parCle(lireDossiers(), n);
    setDossier(d?.id ?? null);
    setIntrouvable(d ? 0 : n);
    if (d) setCle("");
  };
  useEffect(() => {
    try { const t = localStorage.getItem(CLE); if (t && CODES[t]) setTech(t); } catch { /* le code sera redemandé */ }
    const n = +(new URLSearchParams(location.search).get("cle") ?? 0);
    if (n) ouvrirCle(n);
    setPret(true);
  }, []);
  const entrer = (t: string | null) => { setTech(t); try { if (t) localStorage.setItem(CLE, t); else localStorage.removeItem(CLE); } catch { /* valable jusqu'à la fermeture */ } };

  if (!pret) return <div className="pg" />;
  if (!tech) return <Code garage={garage} entrer={entrer} />;
  const [etat, action] = POINTAGE[pointage];
  return (
    <div className={`pg ${s.telephone}`}>
      {dossier ? <main><MonTravail key={dossier} tech={tech} id={dossier} retour={() => setDossier(null)} /></main> : <>
        <header className={s.tete}><div><b>Bonjour {prenom(tech)}</b><small>{garage}</small></div><button type="button" onClick={() => entrer(null)}>Quitter</button></header>
        <main className={s.corps}>
          {vue === "voitures" ? <>
            <form className={s.scan} onSubmit={(e) => { e.preventDefault(); ouvrirCle(+cle); }}>
              <label htmlFor="cle">Scannez le QR code de la clé avec l’appareil photo, ou tapez son numéro</label>
              <div><input id="cle" value={cle} onChange={(e) => { setCle(e.target.value.replace(/\D/g, "").slice(0, 3)); setIntrouvable(0); }} inputMode="numeric" placeholder="Numéro" autoComplete="off" /><button type="submit" disabled={!+cle}>Ouvrir</button></div>
              {introuvable ? <p role="alert">Aucune voiture au garage n’a la clé {introuvable}.</p> : null}
            </form>
            <MesVoitures tech={tech} ouvrir={setDossier} />
          </> : <>
            <div className={s.pointage}><span>{etat}</span>{action ? <button type="button" onClick={() => setPointage(pointage + 1)}>{action}</button> : null}</div>
            <MaSemaine tech={tech} />
          </>}
        </main>
        <nav aria-label="Navigation" className={s.nav}>{([["voitures", "Mes voitures"], ["semaine", "Ma semaine"]] as const).map(([id, nom]) => <button key={id} type="button" aria-current={vue === id ? "page" : undefined} onClick={() => setVue(id)}>{nom}</button>)}</nav>
      </>}
    </div>
  );
}

function Code({ garage, entrer }: { garage: string; entrer: (t: string) => void }) {
  const [code, setCode] = useState(CODES.samir), [erreur, setErreur] = useState(false);
  return (
    <div className={`pg ${s.telephone}`}>
      <form className={s.code} onSubmit={(e) => { e.preventDefault(); const t = Object.keys(CODES).find((k) => CODES[k] === code.trim()); if (t) entrer(t); else setErreur(true); }}>
        <Marque taille={44} />
        <h1>{garage}</h1>
        <label className="f">Votre code d’accès<input value={code} onChange={(e) => { setCode(e.target.value.toUpperCase()); setErreur(false); }} autoComplete="off" /></label>
        {erreur ? <p role="alert">Ce code n’existe pas. Vérifiez-le avec votre chef d’atelier.</p> : null}
        <button type="submit">Entrer</button>
      </form>
    </div>
  );
}
