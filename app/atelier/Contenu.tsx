"use client";

import { EQUIPE, LIEUX, occupation, situation, type Semaine } from "@/lib/atelier/donnees";
import type { SalleId } from "@/lib/atelier/salles";
import { commander, CONTROLES, deciderConge, DEVIS, FACTURES, heureLisible, moment, noter, quandLivre, RAPPELS, REAPPRO, stock, useSuivi } from "@/lib/atelier/suivi";
import s from "./atelier.module.css";

type Props = { salle: SalleId; semaine: Semaine; jour: number; heure: number; choisir: (voiture: string) => void; ouvrir: (id: SalleId) => void };

/** Ce qu'on peut voir et faire dans chaque salle. Les actions se retrouvent dans l'espace Direction. */
export default function Contenu({ salle, semaine, jour, heure, choisir, ouvrir }: Props) {
  const suivi = useSuivi();
  const sit = situation(semaine, jour);

  if (salle === "atelier")
    return (
      <section>
        <h2>Voitures ce jour-là</h2>
        <p className={s.astuce}>Dans la vue 3D, faites glisser une voiture sur un pont ou dans la cabine pour l’y affecter.</p>
        <div className={s.postes}>
          {sit.voitures.map((v) => (
            <button key={v.voiture.id} type="button" onClick={() => choisir(v.voiture.id)}>
              <i style={{ background: v.voiture.couleur }} />
              <span><b>{v.voiture.nom}</b><small>{v.techs.length ? `${v.techs.map((t) => t.nom).join(", ")} · ${v.tache}` : "Personne dessus"}</small></span>
              <em>{v.place === "attente" ? "Parking" : v.place === "cour" ? "Cour" : LIEUX[v.place].replace(" de peinture", "")}</em>
            </button>
          ))}
        </div>
      </section>
    );

  if (salle === "pieces") {
    const l = stock(suivi, jour);
    const ordre = { bas: 0, commande: 1, recu: 2, ok: 3 };
    return (
      <section>
        <h2>La réserve ce jour-là</h2>
        <div className={s.lignes}>
          {[...l].sort((a, b) => ordre[a.etat] - ordre[b.etat]).map((a) => (
            <div key={a.nom} className={s.ligne} data-etat={a.etat}>
              <span>
                <b>{a.nom}</b>
                <small>{a.dispo} disponible{a.dispo > 1 ? "s" : ""}, seuil {a.seuil}{a.etat === "commande" ? ` · arrive ${quandLivre(a.livraison!)}` : a.etat === "recu" ? " · commande reçue" : ""}</small>
                <span className={s.jauge}><span style={{ width: `${Math.min(100, (a.dispo / (a.seuil * 2)) * 100)}%` }} /><i /></span>
              </span>
              {a.etat === "bas" ? <button type="button" onClick={() => commander(a.nom, jour)}>Commander {REAPPRO[a.nom]?.[2] ?? a.seuil}</button> : a.etat === "commande" ? <em>Commandé</em> : null}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (salle === "facturation") {
    const bloc = (titre: string, l: typeof FACTURES) => (
      <section>
        <h2>{titre}</h2>
        <div className={s.lignes}>
          {l.map((f) => (
            <div key={f.id} className={s.ligne} data-etat={f.retard && !suivi.relances[f.id] ? "bas" : "ok"}>
              <span><b>{f.client} · {f.montant}</b><small>{f.ref} · {f.etat}</small></span>
              {suivi.relances[f.id] ? <em>Relancé</em> : <button type="button" onClick={() => noter("relances", f.id)}>Relancer</button>}
            </div>
          ))}
        </div>
      </section>
    );
    return <>{bloc("Factures à encaisser", FACTURES)}{bloc("Devis à faire signer", DEVIS)}</>;
  }

  if (salle === "clients") {
    const arrivee = sit.voitures.filter((v) => v.voiture.arrivee === jour && jour > 0);
    return (
      <>
        <section className={s.chiffres}>
          <div><b>+61</b><small>NPS du mois</small></div><div><b>93 %</b><small>de clients satisfaits</small></div><div><b>22</b><small>réponses</small></div>
        </section>
        <section>
          <h2>À rappeler</h2>
          <div className={s.lignes}>
            {RAPPELS.map((r) => (
              <div key={r.id} className={s.ligne} data-etat={suivi.rappels[r.id] ? "ok" : "bas"}>
                <span><b>{r.nom}</b><small>{r.pourquoi}</small></span>
                {suivi.rappels[r.id] ? <em>Appelé</em> : <button type="button" onClick={() => noter("rappels", r.id)}>C’est fait</button>}
              </div>
            ))}
            {arrivee.map((v) => <div key={v.voiture.id} className={s.ligne} data-etat="ok"><span><b>{v.voiture.client} dépose sa voiture</b><small>{v.voiture.nom}, aujourd’hui</small></span></div>)}
          </div>
        </section>
      </>
    );
  }

  if (salle === "equipe") {
    const m = moment(heure);
    return (
      <>
        <section>
          <h2>Présences à {heureLisible(heure)}</h2>
          <div className={s.lignes}>
            {sit.techniciens.map(({ tech, aff }) => {
              const absent = aff.lieu === "absent";
              const etat = absent ? "Absent" : m === "avant" ? "Pas encore là" : m === "pause" ? "En pause" : m === "apres" ? "Journée finie" : "Au travail";
              return <div key={tech.id} className={s.ligne} data-etat="ok"><span><b>{tech.nom}</b><small>{absent ? aff.tache : `${aff.tache} · ${LIEUX[aff.lieu]}`}</small></span><em data-gris={etat !== "Au travail"}>{etat}</em></div>;
            })}
          </div>
        </section>
        <section>
          <h2>Congés à valider</h2>
          <div className={s.ligne} data-etat={suivi.conge === "attente" ? "bas" : "ok"}>
            <span><b>Léa M.</b><small>21 et 22 décembre</small></span>
            {suivi.conge === "attente" ? <><button type="button" onClick={() => deciderConge("accepte")}>Accepter</button><button type="button" data-doux="true" onClick={() => deciderConge("refuse")}>Refuser</button></> : <em>{suivi.conge === "accepte" ? "Accepté" : "Refusé"}</em>}
          </div>
        </section>
      </>
    );
  }

  if (salle === "conformite")
    return (
      <section>
        <h2>Contrôles à faire</h2>
        <div className={s.lignes}>
          {CONTROLES.map((c) => (
            <div key={c.id} className={s.ligne} data-etat={suivi.controles[c.id] ? "ok" : c.retard ? "bas" : "commande"}>
              <span><b>{c.nom}</b><small>{c.quoi} · {suivi.controles[c.id] ? "fait" : c.quand}</small></span>
              {suivi.controles[c.id] ? <em>Fait</em> : <button type="button" onClick={() => noter("controles", c.id)}>Marquer fait</button>}
            </div>
          ))}
        </div>
      </section>
    );

  if (salle === "direction") {
    const bas = stock(suivi, jour).filter((a) => a.etat === "bas").length;
    const conflits = sit.conflits.length;
    const l: [SalleId, string, string][] = [];
    if (conflits) l.push(["planning", "Deux voitures sur le même poste", "À corriger dans le planning"]);
    l.push(["atelier", "205 GTI : 11 h pour 8 h prévues", "Culasse en retard chez le sous-traitant"]);
    if (!suivi.relances.f079) l.push(["facturation", "Facture F-079 impayée", "Hélène D., 1 240 €, 9 jours de retard"]);
    if (!suivi.controles.e4) l.push(["conformite", "Filtres de cabine à changer", "En retard depuis le 1er décembre"]);
    if (bas) l.push(["pieces", `${bas} article${bas > 1 ? "s" : ""} sous le seuil`, "À commander"]);
    if (suivi.conge === "attente") l.push(["equipe", "Un congé à valider", "Léa M., 21 et 22 décembre"]);
    if (!suivi.rappels.bernard) l.push(["clients", "Un client à rappeler", "Bernard F. a noté 5 sur 10"]);
    const la = sit.techniciens.filter((t) => t.aff.lieu !== "absent").length;
    return (
      <>
        <section className={s.chiffres}>
          <div><b>38 420 €</b><small>chiffre du mois</small></div><div><b>{occupation(semaine).taux} %</b><small>des postes occupés</small></div><div><b>{la} sur {EQUIPE.length}</b><small>présents</small></div>
        </section>
        <section>
          <h2>À traiter, salle par salle</h2>
          <div className={s.postes}>{l.map(([id, t, d]) => <button key={id} type="button" onClick={() => ouvrir(id)}><span><b>{t}</b><small>{d}</small></span><em aria-hidden="true">→</em></button>)}</div>
        </section>
      </>
    );
  }
  return null;
}
