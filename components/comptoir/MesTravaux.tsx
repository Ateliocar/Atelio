"use client";

import { useEffect, useState } from "react";
import { Icone } from "@/components/anime";
import { EQUIPE, JOURS, LIEUX, voiture } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { useReglages } from "@/lib/atelier/reglages";
import { changer, chronometrer, ETATS_POINT, POINTS, pointsAVoir, pointsReleves, secondes, useDossiers, visibles, type Dossier } from "@/lib/comptoir/dossiers";
import Cle from "./Cle";
import Photos from "./Photos";
import Remarques from "./Remarques";
import s from "./comptoir.module.css";

export const prenom = (tech: string) => EQUIPE.find((t) => t.id === tech)!.nom.split(" ")[0];
const useMiens = (tech: string) => { const l = useDossiers(), { activite } = useReglages(); return visibles(l, activite).filter((d) => d.etape === "travaux" && d.technicien === tech); };

/** Les voitures confiées à ce collaborateur. Ni prix, ni téléphone du client. */
export function MesVoitures({ tech, ouvrir }: { tech: string; ouvrir: (id: string) => void }) {
  const l = useMiens(tech);
  return (
    <div className={s.mien}>
      <h2>{l.length ? "Mes voitures" : "Aucune voiture pour l’instant"}</h2>
      <ul className={s.liste}>{l.map((d) => {
        const reste = d.lignes.filter((x) => !x.fait).length;
        return <li key={d.id}><button type="button" onClick={() => ouvrir(d.id)}><Cle n={d.cle} /><span className={s.qui}><b>{d.voiture}</b><small>{reste ? `${reste} ${reste > 1 ? "travaux" : "travail"} à faire` : "Tout est fait"}{d.remarques.length ? ` · ${d.remarques.length} remarque${d.remarques.length > 1 ? "s" : ""}` : ""}</small></span><Icone d="M9 5l7 7-7 7" /></button></li>;
      })}</ul>
    </div>
  );
}

export function MonTravail({ tech, id, retour }: { tech: string; id: string | null; retour: () => void }) {
  const l = useMiens(tech), d = l.find((x) => x.id === id) ?? l[0];
  if (!d) return <div className={s.travail}><p className={s.note}>Aucune voiture ne vous est confiée pour l’instant.</p></div>;
  return (
    <div key={d.id} className={s.travail}>
      <button type="button" className={s.discret} style={{ padding: 0 }} onClick={retour}>Mes voitures</button>
      <div className={s.tete}><div><h1>{d.voiture}</h1><small>{d.plaque}</small></div><Cle n={d.cle} /></div>
      {d.demande ? <p className={s.note}>{d.demande}</p> : null}
      <ul className={s.coches}>{d.lignes.map((x) => <li key={x.id}><button type="button" role="checkbox" aria-checked={!!x.fait} onClick={() => changer(d.id, { lignes: d.lignes.map((y) => (y.id === x.id ? { ...y, fait: !y.fait } : y)) })}><i>{x.fait ? <Icone d="M5 12.5l4.6 4.5L19 7.5" taille={18} /> : null}</i><span>{x.nom}</span></button></li>)}</ul>
      <Points key={d.id} d={d} />
      <Remarques d={d} par={prenom(tech)} />
      <Chrono d={d} />
    </div>
  );
}

/** Le tour de la voiture, point par point. Un point qui n'est pas bon demande un mot et une photo. */
function Points({ d }: { d: Dossier }) {
  const [ouvert, setOuvert] = useState(false);
  const total = POINTS.reduce((a, [, l]) => a + l.length, 0), faits = pointsReleves(d).length, voir = pointsAVoir(d).length;
  const noter = (p: string, x: Partial<Dossier["points"][string]>) => changer(d.id, { points: { ...d.points, [p]: { ...d.points[p], ...x } as Dossier["points"][string] } });
  return (
    <section className={s.points}>
      <button type="button" className={s.pli} aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}><span><b>Points de contrôle</b><small>{faits ? `${faits} sur ${total}${voir ? ` · ${voir} à voir` : ""}` : `${total} points à vérifier`}</small></span><Icone d={ouvert ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7"} /></button>
      {ouvert ? POINTS.map(([g, l]) => (
        <div key={g}>
          <h2>{g}</h2>
          {l.map((p) => {
            const x = d.points[p];
            return (
              <div key={p} className={s.point}>
                <b>{p}</b>
                <div role="radiogroup" aria-label={p}>{ETATS_POINT.map(([e, nom]) => <button key={e} type="button" role="radio" aria-checked={x?.etat === e} data-etat={e} onClick={() => noter(p, { etat: e })}>{nom}</button>)}</div>
                {x && x.etat !== "bon" ? <div className={s.detail}><Photos dossier={d.id} angles={[p]} /><input value={x.note ?? ""} onChange={(e) => noter(p, { note: e.target.value })} placeholder="Une remarque" aria-label={`Remarque : ${p}`} maxLength={160} /></div> : null}
              </div>
            );
          })}
        </div>
      )) : null}
    </section>
  );
}

function Chrono({ d }: { d: Dossier }) {
  const [, battre] = useState(0);
  useEffect(() => {
    if (!d.chrono) return;
    const h = setInterval(() => battre((n) => n + 1), 1000);
    return () => clearInterval(h);
  }, [d.chrono]);
  const t = secondes(d), deux = (n: number) => String(n).padStart(2, "0");
  return <div className={s.temps}><span>{Math.floor(t / 3600)} h {deux(Math.floor(t / 60) % 60)} {deux(t % 60)}</span><button type="button" onClick={() => chronometrer(d)}>{d.chrono ? "Pause" : "Démarrer"}</button></div>;
}

/** La semaine du collaborateur, tirée du planning. */
export function MaSemaine({ tech }: { tech: string }) {
  const semaine = usePlanning();
  return <div className={s.mien}><h2>Ma semaine</h2><ul className={s.passages}>{semaine[tech].map((a, i) => <li key={i}><b>{JOURS[i]}</b><small>{[voiture(a.voiture)?.nom, a.tache, LIEUX[a.lieu]].filter(Boolean).join(" · ")}</small></li>)}</ul></div>;
}
