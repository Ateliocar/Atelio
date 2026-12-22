"use client";

import Planning from "@/components/Planning";
import { MARGES, OR } from "@/lib/atelier/agents";
import { EQUIPE, GARDIENNAGE, JOURS_LONGS, LIEUX, occupation, situation, voiture, VOITURES, type Semaine } from "@/lib/atelier/donnees";
import type { SalleId } from "@/lib/atelier/salles";
import { commander, CONTROLES, deciderConge, DEVIS, FACTURES, heureLisible, moment, noter, quandLivre, RAPPELS, REAPPRO, stock, useSuivi } from "@/lib/atelier/suivi";
import s from "./atelier.module.css";

type Props = { salle: SalleId; bloc: string; auJour: (j: number) => void; semaine: Semaine; jour: number; heure: number; choisir: (voiture: string) => void; ouvrir: (id: SalleId) => void };

/** Une information d'une salle (voir BLOCS dans lib/atelier/reglages.ts). Les actions se retrouvent dans l'espace Direction. */
export default function Contenu({ salle, bloc, auJour, semaine, jour, heure, choisir, ouvrir }: Props) {
  const suivi = useSuivi();
  const sit = situation(semaine, jour);

  const texte = (titre: string, l: [string, string, boolean?][]) => (
    <section>
      <h2>{titre}</h2>
      <div className={s.lignes}>{l.map(([t, d, alerte]) => <div key={t} className={s.ligne} data-etat={alerte ? "bas" : "ok"}><span><b>{t}</b><small>{d}</small></span></div>)}</div>
    </section>
  );
  const factures = (titre: string, l: typeof FACTURES) => (
    <section>
      <h2>{titre}</h2>
      <div className={s.lignes}>
        {l.map((f) => (
          <div key={f.id} className={s.ligne} data-etat={f.retard && !suivi.relances[f.id] ? "bas" : "ok"}>
            <span><b>{f.client} · {f.montant}</b><small>{f.ref} · {f.etat}</small></span>
            {suivi.relances[f.id] ? <em>Relancé</em> : f.retard ? <button type="button" onClick={() => noter("relances", f.id)}>Relancer</button> : null}
          </div>
        ))}
      </div>
    </section>
  );
  const reserve = (titre: string, tout: boolean) => {
    const ordre = { bas: 0, commande: 1, recu: 2, ok: 3 };
    const l = stock(suivi, jour).filter((a) => tout || a.etat !== "ok").sort((a, b) => ordre[a.etat] - ordre[b.etat]);
    return (
      <section>
        <h2>{titre}</h2>
        <div className={s.lignes}>
          {l.map((a) => (
            <div key={a.nom} className={s.ligne} data-etat={a.etat}>
              <span>
                <b>{a.nom}</b>
                <small>{a.dispo} disponible{a.dispo > 1 ? "s" : ""}, seuil {a.seuil}{a.etat === "commande" ? ` · arrive ${quandLivre(a.livraison!)}` : a.etat === "recu" ? " · commande reçue" : ""}</small>
                <span className={s.jauge}><span style={{ width: `${Math.min(100, (a.dispo / (a.seuil * 2)) * 100)}%` }} /><i /></span>
              </span>
              {a.etat === "bas" ? <button type="button" onClick={() => commander(a.nom, jour)}>Commander {REAPPRO[a.nom]?.[2] ?? a.seuil}</button> : a.etat === "commande" ? <em>Commandé</em> : null}
            </div>
          ))}
          {l.length ? null : <p className={s.astuce}>Rien à commander ce jour-là.</p>}
        </div>
      </section>
    );
  };
  const presences = (titre: string) => {
    const m = moment(heure);
    return (
      <section>
        <h2>{titre}</h2>
        <div className={s.lignes}>
          {sit.techniciens.map(({ tech, aff }) => {
            const absent = aff.lieu === "absent";
            const etat = absent ? "Absent" : m === "avant" ? "Pas encore là" : m === "pause" ? "En pause" : m === "apres" ? "Journée finie" : "Au travail";
            return <div key={tech.id} className={s.ligne} data-etat="ok"><span><b>{tech.nom}</b><small>{absent ? aff.tache : `${aff.tache} · ${LIEUX[aff.lieu]}`}</small></span><em data-gris={etat !== "Au travail"}>{etat}</em></div>;
          })}
        </div>
      </section>
    );
  };

  switch (`${salle}.${bloc}`) {
    case "atelier.voitures":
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
    case "atelier.heures":
      return texte("Heures pointées", VOITURES.filter((v) => OR[v.id]).map((v) => [v.nom, `${OR[v.id][2].toLocaleString("fr")} h sur ${OR[v.id][1]} h prévues`, OR[v.id][2] > OR[v.id][1]]));
    case "planning.jour":
      return presences(`${JOURS_LONGS[jour].replace(/^./, (x) => x.toUpperCase())}, qui fait quoi`);
    case "planning.semaine":
      return <Planning jour={jour} auJour={auJour} />;
    case "planning.libres": {
      const l = occupation(semaine).libres.filter((x) => x.jours.length);
      return texte("Postes libres cette semaine", l.length ? l.map((x) => [LIEUX[x.poste], x.jours.map((j) => JOURS_LONGS[j]).join(", ")]) : [["Aucun", "Tous les postes sont pris"]]);
    }
    case "pieces.commander":
      return reserve("À commander et en route", false);
    case "pieces.reserve":
      return reserve("Toute la réserve", true);
    case "pieces.dehors":
      return texte("Chez les sous-traitants", [["Culasse de la 205 GTI", "Rectification, attendue le 6 déc.", true], ["Chromes de la 2CV", "Retour le 11 déc."], ["Sièges de la Super 5", "Sellier, retour le 17 déc."]]);
    case "facturation.factures":
      return factures("Factures à encaisser", FACTURES);
    case "facturation.devis":
      return factures("Devis à faire signer", DEVIS);
    case "facturation.marges":
      return texte("Marge par voiture", Object.entries(MARGES).sort((a, b) => b[1] - a[1]).map(([id, m]) => [voiture(id)!.nom, `${m} %`, m < 30]));
    case "clients.rappels":
      return (
        <section>
          <h2>À rappeler</h2>
          <div className={s.lignes}>
            {RAPPELS.map((r) => (
              <div key={r.id} className={s.ligne} data-etat={suivi.rappels[r.id] ? "ok" : "bas"}>
                <span><b>{r.nom}</b><small>{r.pourquoi}</small></span>
                {suivi.rappels[r.id] ? <em>Appelé</em> : <button type="button" onClick={() => noter("rappels", r.id)}>C’est fait</button>}
              </div>
            ))}
          </div>
        </section>
      );
    case "clients.arrivees": {
      const l = VOITURES.filter((v) => v.arrivee && v.arrivee >= jour);
      return texte("Voitures attendues", l.length ? l.map((v) => [v.nom, `${v.client}, ${v.arrivee === jour ? "ce jour-là" : JOURS_LONGS[v.arrivee]}`]) : [["Aucune", "Pas d’arrivée prévue d’ici vendredi"]]);
    }
    case "clients.satisfaction":
      return (
        <section>
          <h2>Satisfaction du mois</h2>
          <div className={s.chiffres}><div><b>+61</b><small>NPS du mois</small></div><div><b>93 %</b><small>de satisfaits</small></div><div><b>22</b><small>réponses</small></div></div>
        </section>
      );
    case "equipe.presences":
      return presences(`Présences à ${heureLisible(heure)}`);
    case "equipe.conges":
      return (
        <section>
          <h2>Congés à valider</h2>
          <div className={s.ligne} data-etat={suivi.conge === "attente" ? "bas" : "ok"}>
            <span><b>Léa M.</b><small>21 et 22 décembre</small></span>
            {suivi.conge === "attente" ? <><button type="button" onClick={() => deciderConge("accepte")}>Accepter</button><button type="button" data-doux="true" onClick={() => deciderConge("refuse")}>Refuser</button></> : <em>{suivi.conge === "accepte" ? "Accepté" : "Refusé"}</em>}
          </div>
        </section>
      );
    case "equipe.habilitations":
      return texte("Habilitations à renouveler", [["Samir T., attestation clim", "Expire le 14 janvier", true], ["Hugo P., formation électrique", "Le 12 janvier"], ["Antoine R., recyclage", "À prévoir en février"]]);
    case "conformite.controles":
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
    case "conformite.gardiennage":
      return texte("Voitures en gardiennage", GARDIENNAGE.map((g) => [g.nom, "Parking clos"]));
    case "conformite.dechets":
      return texte("Déchets et sécurité", [["Pneus usagés", "85 % de la place, à faire reprendre", true], ["Huiles usagées", "Enlèvement demandé pour le 14 déc."], ["Fiches de données de sécurité", "Il en manque 3", true]]);
    case "direction.priorites": {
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
      return (
        <section>
          <h2>À traiter en premier</h2>
          <div className={s.postes}>{l.map(([id, t, d]) => <button key={id} type="button" onClick={() => ouvrir(id)}><span><b>{t}</b><small>{d}</small></span><em aria-hidden="true">→</em></button>)}</div>
        </section>
      );
    }
    case "direction.chiffres": {
      const la = sit.techniciens.filter((t) => t.aff.lieu !== "absent").length;
      return (
        <section>
          <h2>Chiffres du mois</h2>
          <div className={s.chiffres}><div><b>38 420 €</b><small>chiffre du mois</small></div><div><b>{occupation(semaine).taux} %</b><small>des postes occupés</small></div><div><b>{la} sur {EQUIPE.length}</b><small>présents</small></div></div>
        </section>
      );
    }
  }
  return null;
}
