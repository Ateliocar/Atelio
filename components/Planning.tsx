"use client";

import { useState } from "react";
import { EQUIPE, estPoste, JOURS, JOURS_LONGS, LIEUX, occupation, POSTES, situation, VOITURES, voiture, type Affectation, type LieuId, type Semaine } from "@/lib/atelier/donnees";
import { affecter, estModifie, reinitialiser, usePlanning } from "@/lib/atelier/planning";
import { Pastille } from "@/components/anime";
import styles from "./planning.module.css";

type Case = { de: number; a: number; titre: string; sub: string; couleur?: string; genre: string; conflit: boolean };

const memes = (x: Affectation, y: Affectation) => x.voiture === y.voiture && x.tache === y.tache && x.lieu === y.lieu && !!x.attente === !!y.attente;

function ligneEquipe(s: Semaine, tech: string): Case[] {
  const l: Case[] = [];
  s[tech].forEach((a, j) => {
    const v = voiture(a.voiture);
    const conflit = !!v && estPoste(a.lieu) && situation(s, j).conflits.some((c) => c.poste === a.lieu && c.voitures.includes(v.id));
    const d = l[l.length - 1];
    if (d && memes(s[tech][j - 1], a) && d.conflit === conflit) d.a = j;
    else l.push({ de: j, a: j, titre: v?.nom ?? a.tache, sub: v ? `${a.tache} · ${LIEUX[a.lieu]}` : LIEUX[a.lieu], couleur: v?.couleur, genre: a.lieu === "absent" ? "absent" : a.attente ? "attente" : v ? "travail" : "autre", conflit });
  });
  return l;
}

function lignePoste(s: Semaine, poste: string): Case[] {
  const l: Case[] = [];
  JOURS.forEach((_, j) => {
    const sit = situation(s, j);
    const v = sit.voitures.find((x) => x.place === poste);
    const qui = sit.techniciens.filter((t) => t.aff.lieu === poste).map((t) => t.tech.nom);
    const titre = v?.voiture.nom ?? "Libre";
    const sub = v ? (qui.length ? qui.join(", ") : "stationnée, personne dessus") : "";
    const conflit = sit.conflits.some((c) => c.poste === poste);
    const d = l[l.length - 1];
    if (d && d.titre === titre && d.sub === sub && d.conflit === conflit) d.a = j;
    else l.push({ de: j, a: j, titre, sub, couleur: v?.voiture.couleur, genre: v ? (qui.length ? "travail" : "autre") : "libre", conflit });
  });
  return l;
}

/** Le planning de la semaine. C'est lui qui commande le plan et les réponses des agents. */
export default function Planning({ jour, auJour }: { jour?: number; auJour?: (j: number) => void }) {
  const semaine = usePlanning();
  const [vue, setVue] = useState<"equipe" | "postes">("equipe");
  const [choix, setChoix] = useState<{ tech: string; de: number; a: number } | null>(null);
  const [f, setF] = useState<Affectation>({ voiture: null, tache: "", lieu: "accueil" });
  const conflits = JOURS_LONGS.flatMap((j, i) => situation(semaine, i).conflits.map((c) => `${j} sur ${LIEUX[c.poste]} : ${c.voitures.map((v) => voiture(v)!.nom).join(" et ")}`));

  const ouvrir = (tech: string, c: Case) => {
    setChoix({ tech, de: c.de, a: c.a });
    setF({ ...semaine[tech][c.de] });
  };
  const changerVoiture = (id: string) => {
    if (id === "absent") setF({ voiture: null, tache: "Absent", lieu: "absent" });
    else if (id === "aucune") setF({ voiture: null, tache: "Rendez-vous clients et devis", lieu: "accueil" });
    else setF((x) => ({ voiture: id, tache: x.voiture ? x.tache : "Travaux", lieu: x.lieu === "absent" || x.lieu === "accueil" ? "pont3" : x.lieu, attente: x.attente }));
  };

  return (
    <div className={styles.bloc}>
      <div className={styles.barre}>
        <div className={styles.vues} data-onglets>
          <button type="button" aria-pressed={vue === "equipe"} onClick={() => setVue("equipe")}>Équipe</button>
          <button type="button" aria-pressed={vue === "postes"} onClick={() => { setVue("postes"); setChoix(null); }}>Ponts et cabine</button>
          <Pastille />
        </div>
        {estModifie() ? <button type="button" className={styles.lien} onClick={() => { reinitialiser(); setChoix(null); }}>Revenir à l’exemple</button> : null}
      </div>
      {conflits.length ? <div className={styles.alerte} role="alert">Deux voitures au même endroit {conflits.join(" ; ")}. La seconde attend sur le parking.</div> : null}
      <div className={styles.defile}>
        <div className={styles.grille}>
          <div />
          {JOURS.map((j, i) => auJour
            ? <button key={j} type="button" className={styles.jour} data-ici={jour === i} aria-pressed={jour === i} onClick={() => auJour(i)}>{j}</button>
            : <div key={j} className={styles.jour}>{j}</div>)}
          {(vue === "equipe" ? EQUIPE : POSTES).map((r) => (
            <Ligne key={r.id} nom={r.nom} sub={r.sub}>
              {(vue === "equipe" ? ligneEquipe(semaine, r.id) : lignePoste(semaine, r.id)).map((c) => {
                const contenu = <><strong>{c.couleur ? <i style={{ background: c.couleur }} /> : null}{c.titre}</strong><span>{c.sub}</span></>;
                const props = { className: styles.case, "data-genre": c.genre, "data-conflit": c.conflit, style: { gridColumn: `span ${c.a - c.de + 1}` } };
                return vue === "equipe"
                  ? <button key={c.de} type="button" {...props} data-choisi={choix?.tech === r.id && choix.de === c.de} onClick={() => ouvrir(r.id, c)}>{contenu}</button>
                  : <div key={c.de} {...props}>{contenu}</div>;
              })}
            </Ligne>
          ))}
        </div>
      </div>
      {choix ? (
        <form className={styles.edition} onSubmit={(e) => { e.preventDefault(); affecter(choix.tech, choix.de, choix.a, { ...f, tache: f.tache.trim() || "Travaux" }); setChoix(null); }}>
          <h3>{EQUIPE.find((t) => t.id === choix.tech)!.nom}</h3>
          <label>Du<select value={choix.de} onChange={(e) => { const de = +e.target.value; setChoix({ ...choix, de, a: Math.max(de, choix.a) }); }}>{JOURS.map((j, i) => <option key={j} value={i}>{j}</option>)}</select></label>
          <label>Au<select value={choix.a} onChange={(e) => setChoix({ ...choix, a: +e.target.value })}>{JOURS.map((j, i) => i >= choix.de ? <option key={j} value={i}>{j}</option> : null)}</select></label>
          <label>Voiture<select value={f.voiture ?? (f.lieu === "absent" ? "absent" : "aucune")} onChange={(e) => changerVoiture(e.target.value)}>
            {VOITURES.map((v) => <option key={v.id} value={v.id} disabled={v.arrivee > choix.de}>{v.nom}{v.arrivee > choix.de ? ` (arrive ${JOURS_LONGS[v.arrivee]})` : ""}</option>)}
            <option value="aucune">Sans voiture (rendez-vous, bureau)</option>
            <option value="absent">Absent</option>
          </select></label>
          {f.lieu !== "absent" ? <label>Où<select value={f.lieu} onChange={(e) => setF({ ...f, lieu: e.target.value as LieuId })}>{(Object.keys(LIEUX) as LieuId[]).filter((l) => l !== "absent").map((l) => <option key={l} value={l}>{LIEUX[l]}</option>)}</select></label> : null}
          <label>{f.lieu === "absent" ? "Motif" : "Tâche"}<input type="text" value={f.tache} maxLength={60} onChange={(e) => setF({ ...f, tache: e.target.value })} /></label>
          {f.voiture ? <label className={styles.coche}><input type="checkbox" checked={!!f.attente} onChange={(e) => setF({ ...f, attente: e.target.checked })} />En attente d’accord client</label> : null}
          <div className={styles.actions}><button type="submit" className={styles.oui}>Enregistrer</button><button type="button" onClick={() => setChoix(null)}>Annuler</button></div>
        </form>
      ) : <p className={styles.aide}>{vue === "equipe" ? "Touchez une case pour la modifier : l’atelier se met à jour. En pointillés, l’accord du client est attendu." : "Déduit du planning de l’équipe."}</p>}
    </div>
  );
}

/** Occupation des ponts et de la cabine, tirée du planning. */
export function TauxPostes() {
  return <>{occupation(usePlanning()).taux} %</>;
}

function Ligne({ nom, sub, children }: { nom: string; sub: string; children: React.ReactNode }) {
  return <><div className={styles.nom}>{nom}<span>{sub}</span></div>{children}</>;
}
