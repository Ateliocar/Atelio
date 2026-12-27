"use client";

import { useEffect, useState } from "react";
import { Icone } from "@/components/anime";
import { EQUIPE, JOURS, LIEUX, voiture } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { useReglages } from "@/lib/atelier/reglages";
import { aProposer, changer, chronometrer, aCommander, enRoute, CONTROLES_FIN, ETATS_POINT, messagePret, NB_POINTS, POINTS, pointsAVoir, pointsReleves, secondes, terminer, travauxFinis, useDossiers, visibles, type Dossier } from "@/lib/comptoir/dossiers";
import Cle from "./Cle";
import Photos from "./Photos";
import Remarques from "./Remarques";
import s from "./comptoir.module.css";

export const prenom = (tech: string) => EQUIPE.find((t) => t.id === tech)!.nom.split(" ")[0];
const useMiens = (tech: string) => { const l = useDossiers(), { activite } = useReglages(); return visibles(l, activite).filter((d) => (d.etape === "travaux" || d.etape === "controle") && d.technicien === tech); };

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

/** La page de la voiture, ouverte depuis la liste ou en scannant sa clé. */
export function MonTravail({ tech, id, retour }: { tech: string; id: string; retour: () => void }) {
  const d = useDossiers().find((x) => x.id === id), { garage } = useReglages();
  const accepte = d?.lignes.filter((l) => l.ok) ?? [], attente = d ? d.lignes.some((l) => !l.ok) || !accepte.length : false;
  const debut = d && (d.etape === "arrivee" || d.etape === "etat" || d.etape === "devis"), fini = d && !debut && d.etape !== "travaux" && d.etape !== "controle";
  // Celui qui scanne la clé prend la voiture, si personne ne l'a.
  useEffect(() => { if (d && !d.technicien && !fini) changer(d.id, { technicien: tech }); }, [d?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!d) return null;
  const manque = [...aCommander(d), ...enRoute(d)];
  const autre = d.technicien && d.technicien !== tech ? prenom(d.technicien) : null;
  return (
    <div className={s.travail}>
      <button type="button" className={s.discret} style={{ padding: 0 }} onClick={retour}>Mes voitures</button>
      <div className={s.tete}><div><h1>{d.voiture || d.plaque}</h1><small>{d.plaque}</small></div><Cle n={d.cle} /></div>
      {fini ? <>
        <p className={s.grandNote}>{d.prevenu ? "Client prévenu, les clés sont en caisse." : "Cette voiture est prête."}</p>
        {d.prevenu ? <div className={s.message}><p>{messagePret(d, garage)}</p></div> : null}
        {d.prevenu ? <p className={s.note}><b>Simulation : aucun message n’est parti.</b> Il partirait par {[d.prevenu.sms && "SMS", d.prevenu.mail && "e-mail"].filter(Boolean).join(" et ") || "SMS ou e-mail, si le comptoir avait noté les coordonnées"}.</p> : null}
        <button type="button" className={s.fort} onClick={retour}>Voiture suivante</button>
      </> : <>
        {autre ? <div className={s.message}><p>{autre} s’occupe de cette voiture.</p><button type="button" onClick={() => changer(d.id, { technicien: tech })}>La prendre</button></div> : null}
        {d.demande || d.ressenti ? <dl className={s.infos}>{d.demande ? <><dt>Demande</dt><dd>{d.demande}</dd></> : null}{d.ressenti ? <><dt>Le client a remarqué</dt><dd>{d.ressenti}</dd></> : null}</dl> : null}
        <section className={s.partie}>
          <h2>Travaux</h2>
          {attente ? <p className={s.note}>{accepte.length ? "Un complément attend l’accord du client." : "Le client n’a pas encore accepté le devis. Vous pouvez déjà faire les points de contrôle."}</p> : null}
          {manque.length ? <p className={s.note}>Pas encore arrivé : {manque.map((p) => p.nom.toLowerCase()).join(", ")}.</p> : null}
          <ul className={s.coches}>{accepte.map((x) => <Case key={x.id} nom={x.nom} oui={!!x.fait} clic={() => changer(d.id, { lignes: d.lignes.map((y) => (y.id === x.id ? { ...y, fait: !y.fait } : y)) })} />)}</ul>
        </section>
        <Points d={d} />
        <Remarques d={d} par={prenom(tech)} />
        {debut ? null : <Fin d={d} />}
      </>}
    </div>
  );
}

function Case({ nom, oui, clic, bloque }: { nom: string; oui: boolean; clic: () => void; bloque?: boolean }) {
  return <li><button type="button" role="checkbox" aria-checked={oui} disabled={bloque} onClick={clic}><i>{oui ? <Icone d="M5 12.5l4.6 4.5L19 7.5" taille={18} /> : null}</i><span>{nom}</span></button></li>;
}

/** Les dernières cases : intervention terminée, clés en caisse. Le client est prévenu ensuite. */
function Fin({ d }: { d: Dossier }) {
  const l = CONTROLES_FIN[d.metier], finis = travauxFinis(d), pret = finis && l.every((c) => d.controles[c]), n = aProposer(d).length;
  return (
    <section className={s.partie}>
      <div className={s.tete}><h2>Fin de l’intervention</h2><Chrono d={d} /></div>
      {n ? <p className={s.note}>{n > 1 ? `${n} points à faire sont signalés` : "Un point à faire est signalé"} au comptoir, qui le propose au client avant la fin.</p> : null}
      <ul className={s.coches}>{l.map((c) => <Case key={c} nom={c} oui={!!d.controles[c]} bloque={!finis} clic={() => changer(d.id, { controles: { ...d.controles, [c]: !d.controles[c] } })} />)}</ul>
      <button type="button" className={s.fort} disabled={!pret} onClick={() => terminer(d)}>Terminer et prévenir le client</button>
      {finis ? null : <p className={s.note}>Cochez d’abord tous les travaux.</p>}
    </section>
  );
}

/** Le tour de la voiture, point par point. Un point qui n'est pas bon demande un mot et une photo. */
function Points({ d }: { d: Dossier }) {
  const [ouvert, setOuvert] = useState(false);
  const total = NB_POINTS, faits = pointsReleves(d).length, voir = pointsAVoir(d).length;
  const noter = (p: string, x: Partial<Dossier["points"][string]>) => changer(d.id, { points: { ...d.points, [p]: { ...d.points[p], ...x } as Dossier["points"][string] } });
  return (
    <section className={s.points}>
      <button type="button" className={s.pli} aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}><span><b>Points de contrôle</b><small>{faits ? `${faits} sur ${total}${voir ? ` · ${voir} à voir` : ""}` : `${total} points à vérifier`}</small></span><Icone d={ouvert ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7"} /></button>
      {ouvert ? <p className={s.note}>Un contrôle du garage, rangé comme le contrôle technique. Il ne le remplace pas.</p> : null}
      {ouvert ? POINTS.map(([g, l]) => (
        <div key={g}>
          <div className={s.tete}><h2>{g}</h2>{l.length > 1 && l.some((p) => !d.points[p]) ? <button type="button" className={s.discret} onClick={() => changer(d.id, { points: { ...Object.fromEntries(l.map((p) => [p, { etat: "bon" as const }])), ...d.points } })}>Le reste est bon</button> : null}</div>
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
  return <div className={s.temps}><span>{Math.floor(t / 3600)} h {deux(Math.floor(t / 60) % 60)}</span><button type="button" onClick={() => chronometrer(d)}>{d.chrono ? "Pause" : "Chronomètre"}</button></div>;
}

/** La semaine du collaborateur, tirée du planning. */
export function MaSemaine({ tech }: { tech: string }) {
  const semaine = usePlanning();
  return <div className={s.mien}><h2>Ma semaine</h2><ul className={s.passages}>{semaine[tech].map((a, i) => <li key={i}><b>{JOURS[i]}</b><small>{[voiture(a.voiture)?.nom, a.tache, LIEUX[a.lieu]].filter(Boolean).join(" · ")}</small></li>)}</ul></div>;
}
