"use client";

import { useEffect, useRef, useState } from "react";
import { basculerBloc, BLOCS, donnerVisage, nommer, regler, reglagesDOrigine, useReglages } from "@/lib/atelier/reglages";
import { salle as trouverSalle, SALLES, type SalleId } from "@/lib/atelier/salles";
import s from "./atelier.module.css";

export function Portrait({ visage, taille }: { visage: SalleId; taille: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={s.portrait} src={`/atelier/portraits/${visage}.webp`} width={taille} height={taille} alt="" />;
}

/** Prénom, visage et informations de chaque salle ; nom du garage sur la façade. */
export default function Personnaliser({ salle, fermer }: { salle: SalleId | null; fermer: () => void }) {
  const r = useReglages();
  const [id, setId] = useState<SalleId>(salle ?? "planning");
  const boite = useRef<HTMLDialogElement>(null);
  useEffect(() => { boite.current?.showModal(); }, []);
  const x = trouverSalle(id);
  return (
    <dialog ref={boite} className={s.perso} style={{ "--salle": x.couleur } as React.CSSProperties} aria-label="Personnaliser mon atelier" onClose={fermer} onKeyDown={(e) => e.stopPropagation()} onClick={(e) => e.target === e.currentTarget && boite.current?.close()}>
      <div>
        <header><h1>Personnaliser mon atelier</h1><button type="button" className={s.fermer} onClick={() => boite.current?.close()} aria-label="Fermer">✕</button></header>
        <label className={s.champ}>Nom du garage, peint sur la façade<input defaultValue={r.garage} maxLength={40} onBlur={(e) => { if (e.target.value.trim()) regler({ garage: e.target.value.trim() }); else e.target.value = r.garage; }} /></label>
        <div className={s.onglets} role="group" aria-label="Salle à personnaliser">
          {SALLES.map((y) => <button key={y.id} type="button" aria-pressed={y.id === id} onClick={() => setId(y.id)}><Portrait visage={r.visages[y.id]} taille={52} /><b>{r.noms[y.id]}</b><small>{y.nom}</small></button>)}
        </div>
        <div className={s.deux} key={id}>
          <section>
            <label className={s.champ}>Prénom<input defaultValue={r.noms[id]} maxLength={16} onChange={(e) => e.target.value.trim() && nommer(id, e.target.value)} onBlur={(e) => { if (!e.target.value.trim()) e.target.value = r.noms[id]; }} /></label>
            <h2>Visage</h2>
            <div className={s.visages}>{SALLES.map((y) => <button key={y.id} type="button" aria-pressed={r.visages[id] === y.id} aria-label={`Visage ${SALLES.indexOf(y) + 1}`} onClick={() => donnerVisage(id, y.id)}><Portrait visage={y.id} taille={58} /></button>)}</div>
          </section>
          <section>
            <h2>À afficher en entrant</h2>
            {BLOCS[id].map(([b, nom]) => <label key={b} className={s.coche}><input type="checkbox" checked={r.blocs[id].includes(b)} onChange={() => basculerBloc(id, b)} />{nom}</label>)}
          </section>
        </div>
        <footer>
          <label className={s.coche}><input type="checkbox" checked={r.voix} onChange={() => regler({ voix: !r.voix })} />Les agents parlent à voix haute</label>
          <button type="button" onClick={() => { reglagesDOrigine(); boite.current?.close(); }}>Tout remettre d’origine</button>
          <button type="button" className={s.fort} onClick={() => boite.current?.close()}>Terminé</button>
        </footer>
      </div>
    </dialog>
  );
}
