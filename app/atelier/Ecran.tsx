"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Atelier3D from "@/components/atelier3d/Atelier3D";
import type { Cible, MoteurAtelier } from "@/components/atelier3d/moteur";
import Marque from "@/components/Marque";
import Planning from "@/components/Planning";
import Contenu from "./Contenu";
import { demander, visitesDuJour, type Echange } from "@/lib/atelier/agents";
import { EQUIPE, JOURS, LIEUX, situation, VOITURES, voiture, type PosteId } from "@/lib/atelier/donnees";
import { affecter, usePlanning } from "@/lib/atelier/planning";
import { FERMETURE, heureLisible, livraisonsDuJour, moment, OUVERTURE, stock, suiviModifie, toutEffacer, useSuivi } from "@/lib/atelier/suivi";
import { salle as trouverSalle, SALLES, type SalleId } from "@/lib/atelier/salles";
import s from "./atelier.module.css";

type Message = { de: SalleId | "moi"; texte: string };
const pause = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
/** Vue commentée des salles, dans l'ordre où passe une voiture. */
const VISITE: [SalleId, string][] = [
  ["clients", "Le client arrive ici. On prend sa voiture en charge et on le prévient à chaque étape."],
  ["planning", "Vous répartissez la semaine. Le reste de l’atelier suit ce planning."],
  ["pieces", "Les bacs rouges sont sous leur seuil. Une commande les passe en jaune, puis en vert à la livraison."],
  ["atelier", "Les techniciens présents ce jour-là travaillent sur les voitures prévues."],
  ["equipe", "Présences, congés et habilitations de l’équipe."],
  ["conformite", "Les contrôles des ponts et de la cabine, les déchets, le gardiennage."],
  ["facturation", "Les devis à faire signer et les factures à encaisser."],
  ["direction", "Tout ce qui demande votre attention, réuni au même endroit."],
];
const lecture = (t: string) => Math.min(6500, 1700 + t.length * 38);

export default function Ecran() {
  const semaine = usePlanning();
  const [jour, setJour] = useState(0);
  const [ouverte, setOuverte] = useState<SalleId | null>(null);
  const [fiche, setFiche] = useState<Cible | null>(null);
  const [fils, setFils] = useState<Partial<Record<SalleId, Message[]>>>({});
  const [enRoute, setEnRoute] = useState<SalleId | null>(null);
  const [bulle, setBulle] = useState<{ salle: SalleId; texte: string } | null>(null);
  const [etroit, setEtroit] = useState(false);
  const [moteur, setMoteur] = useState<MoteurAtelier | null>(null);
  const suivi = useSuivi();
  const [heure, setHeure] = useState(10);
  const [lecture24, setLecture24] = useState(false);
  const [depot, setDepot] = useState<{ voiture: string; poste: PosteId } | null>(null);
  const [etape, setEtape] = useState<number | null>(null);
  const reserve = useMemo(() => stock(suivi, jour), [suivi, jour]);
  const occupe = useRef(false);
  const panneau = useRef<HTMLElement>(null);
  const contexte = useRef({ semaine, jour, suivi });
  contexte.current = { semaine, jour, suivi };

  useEffect(() => {
    const demandee = new URLSearchParams(location.search).get("salle");
    if (SALLES.some((x) => x.id === demandee)) setOuverte(demandee as SalleId);
    const m = matchMedia("(max-width: 860px)");
    const f = () => setEtroit(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  const ouvrir = useCallback((id: SalleId | null) => {
    setEtape(null);
    setDepot(null);
    setOuverte(id);
    setFiche(null);
    history.replaceState(null, "", id ? `?salle=${id}` : location.pathname);
  }, []);

  useEffect(() => {
    if (ouverte) panneau.current?.focus({ preventScroll: true });
    const f = (e: KeyboardEvent) => e.key === "Escape" && ouvrir(null);
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [ouverte, ouvrir]);

  // La journée défile : une heure toutes les trois secondes.
  useEffect(() => {
    if (!lecture24) return;
    const t = setInterval(() => setHeure((h) => (h >= FERMETURE ? OUVERTURE : Math.min(FERMETURE, h + 0.05))), 150);
    return () => clearInterval(t);
  }, [lecture24]);

  // Une commande arrive : la camionnette passe dans la matinée.
  const livre = livraisonsDuJour(suivi, jour);
  const matin = heure >= 9 && heure < 12;
  const cleLivraison = livre.length && matin ? jour + livre.join() : "";
  useEffect(() => {
    if (cleLivraison && moteur) moteur.livraison();
  }, [cleLivraison, moteur]);

  useEffect(() => {
    if (etape === null) return;
    const t = setTimeout(() => setEtape((e) => (e === null ? null : e + 1 < VISITE.length ? e + 1 : null)), 6500);
    return () => clearTimeout(t);
  }, [etape]);

  const dire = useCallback(async (e: Echange) => {
    for (const r of e.repliques) {
      setBulle({ salle: r.de, texte: r.texte });
      await pause(lecture(r.texte));
    }
    setBulle(null);
  }, []);

  // Les agents se rendent visite d'eux-mêmes, un échange à la fois.
  useEffect(() => {
    if (!moteur || moteur.calme) return;
    let fini = false;
    let i = 0;
    (async () => {
      await pause(3500);
      while (!fini) {
        const l = visitesDuJour(contexte.current);
        if (!occupe.current && !document.hidden) {
          occupe.current = true;
          const e = l[i++ % l.length];
          await moteur.visite(e.de, e.vers, () => (fini ? Promise.resolve() : dire(e)));
          occupe.current = false;
        }
        await pause(4500);
      }
    })();
    return () => { fini = true; };
  }, [moteur, dire]);

  const poser = async (id: SalleId, question: string) => {
    const e = demander(id, question, { semaine, jour, suivi });
    const ajoute = (...m: Message[]) => setFils((f) => ({ ...f, [id]: [...(f[id] ?? []), ...m] }));
    ajoute({ de: "moi", texte: question });
    const reponse = () => ajoute(...e.repliques.map((r) => ({ de: r.de, texte: r.texte })));
    if (e.vers === id) return reponse();
    // Le sujet relève d'une autre salle : l'agent s'y rend, puis rapporte la réponse.
    ajoute({ de: id, texte: `C’est du ressort de la salle ${trouverSalle(e.vers).nom}. J’y vais.` });
    if (!moteur || moteur.calme || occupe.current) {
      setEnRoute(e.vers);
      await pause(700);
      setEnRoute(null);
      return reponse();
    }
    occupe.current = true;
    setEnRoute(e.vers);
    await moteur.visite(id, e.vers, async () => {
      reponse();
      setEnRoute(null);
      await dire(e);
    });
    occupe.current = false;
  };

  const sit = situation(semaine, jour);
  const m = moment(heure);
  const presents = m === "avant" || m === "apres" ? 0 : sit.techniciens.filter((t) => t.aff.lieu !== "absent").length;
  const nuit = heure > 17.4 || heure < 8;
  const salle = ouverte ? trouverSalle(ouverte) : null;
  const proche = ouverte === "atelier" || ouverte === "clients" || !!fiche;
  const suivre = (id: string) => (el: HTMLElement | null) => { moteur?.suivre(id, el); };

  return (
    <div className={s.page} data-ouvert={!!salle} data-nuit={nuit}>
      <Atelier3D
        className={s.scene}
        semaine={semaine}
        jour={jour}
        vue={etape !== null ? VISITE[etape][0] : ouverte ?? "ensemble"}
        heure={heure}
        stock={reserve}
        auDepot={(v, poste) => { setFiche(null); setDepot({ voiture: v, poste }); }}
        marge={salle && etape === null ? (etroit ? { bas: 0.56 } : { droite: ouverte === "planning" ? 0.5 : 0.34 }) : etroit ? { bas: 0.12 } : { bas: 0.2 }}
        auPret={setMoteur}
        auClic={(c) => {
          setEtape(null);
          if (!c) return setFiche(null);
          if (c.type === "salle") ouvrir(c.id as SalleId);
          else setFiche(c);
        }}
      >
        <div className={s.calque}>
          {SALLES.map((x) => (
            <div key={x.id} ref={suivre(`salle:${x.id}`)} className={s.ancre} hidden={ouverte === x.id}>
              <button type="button" tabIndex={-1} className={s.pancarte} style={{ "--salle": x.couleur } as React.CSSProperties} onClick={() => ouvrir(x.id)} onPointerEnter={() => moteur?.survoler(x.id)} onPointerLeave={() => moteur?.survoler(null)}>{x.nom}</button>
            </div>
          ))}
          {proche && presents ? sit.techniciens.filter((t) => t.aff.lieu !== "absent").map((t) => (
            <div key={t.tech.id} ref={suivre(`tech:${t.tech.id}`)} className={s.ancre} style={{ zIndex: 2 }}><span className={s.nom}>{t.tech.nom}</span></div>
          )) : null}
          {proche ? sit.voitures.map((v) => (
            <div key={v.voiture.id} ref={suivre(`voiture:${v.voiture.id}`)} className={s.ancre}><span className={s.nomVoiture}>{v.voiture.nom}</span></div>
          )) : null}
          {bulle ? (
            <div key={bulle.salle + bulle.texte} ref={suivre(`agent:${bulle.salle}`)} className={s.ancre} style={{ zIndex: 3 }}>
              <div className={s.bulle} style={{ "--salle": trouverSalle(bulle.salle).couleur } as React.CSSProperties}><b>Agent {trouverSalle(bulle.salle).nom}</b>{bulle.texte}</div>
            </div>
          ) : null}
        </div>
      </Atelier3D>

      <header className={s.haut}>
        <a href="/" className={s.marque}><Marque /><span><b>Atelier Rétro Mécanique</b><small>{presents} sur place · {sit.voitures.length} voitures</small></span></a>
        <div className={s.jours} role="group" aria-label="Jour affiché">
          {JOURS.map((j, i) => <button key={j} type="button" aria-pressed={i === jour} onClick={() => setJour(i)}>{j}</button>)}
        </div>
        <a className={s.rubriques} href="/direction">Toutes les rubriques</a>
      </header>

      {depot ? <Depot depot={depot} semaine={semaine} jour={jour} fermer={() => setDepot(null)} /> : null}
      {!salle && etape === null ? (
        <div className={s.outils}>
          <div className={s.horloge}>
            <button type="button" onClick={() => setLecture24(!lecture24)} aria-pressed={lecture24}>{lecture24 ? "Pause" : "Voir la journée"}</button>
            <label><span>{heureLisible(heure)}</span><input type="range" min={OUVERTURE} max={FERMETURE} step={0.25} value={heure} onChange={(e) => { setLecture24(false); setHeure(+e.target.value); }} aria-label="Heure de la journée" aria-valuetext={heureLisible(heure)} /></label>
          </div>
          <button type="button" className={s.visite} onClick={() => { setFiche(null); setEtape(0); }}>Visite guidée</button>
          {suiviModifie(suivi) ? <button type="button" className={s.visite} onClick={toutEffacer}>Annuler mes actions</button> : null}
        </div>
      ) : null}
      {etape !== null ? (
        <div className={s.commentaire} role="status" style={{ "--salle": trouverSalle(VISITE[etape][0]).couleur } as React.CSSProperties}>
          <b>{trouverSalle(VISITE[etape][0]).nom}</b><p>{VISITE[etape][1]}</p>
          <div>
            <button type="button" onClick={() => setEtape(null)}>Arrêter la visite</button>
            <button type="button" onClick={() => { const id = VISITE[etape][0]; setEtape(null); ouvrir(id); }}>Entrer dans la salle</button>
            <button type="button" className={s.fort} onClick={() => setEtape(etape + 1 < VISITE.length ? etape + 1 : null)}>{etape + 1 < VISITE.length ? "Suivante" : "Terminer"}</button>
          </div>
        </div>
      ) : null}
      {fiche ? <Fiche cible={fiche} sit={sit} fermer={() => setFiche(null)} /> : null}

      <nav className={s.quai} aria-label="Salles de l’atelier">
        {SALLES.map((x) => (
          <button key={x.id} type="button" aria-pressed={ouverte === x.id} style={{ "--salle": x.couleur } as React.CSSProperties} onClick={() => ouvrir(ouverte === x.id ? null : x.id)} onPointerEnter={() => moteur?.survoler(x.id)} onPointerLeave={() => moteur?.survoler(null)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={x.icone} /></svg>
            {x.nom}
          </button>
        ))}
      </nav>

      {salle ? (
        <aside key={salle.id} ref={panneau} tabIndex={-1} className={s.panneau} data-large={salle.id === "planning"} aria-label={`Salle ${salle.nom}`} style={{ "--salle": salle.couleur } as React.CSSProperties}>
          <div className={s.titre}>
            <span className={s.pastille}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={salle.icone} /></svg></span>
            <div><h1>{salle.nom}</h1><p>{salle.role}</p></div>
            <button type="button" className={s.fermer} onClick={() => ouvrir(null)} aria-label="Fermer et revoir tout l’atelier">✕</button>
          </div>
          {salle.id === "planning" ? <Planning jour={jour} auJour={setJour} /> : null}
          <Contenu salle={salle.id} semaine={semaine} jour={jour} heure={heure} choisir={(id) => setFiche({ type: "voiture", id })} ouvrir={ouvrir} />
          <Discussion salle={salle.id} fil={fils[salle.id] ?? []} enRoute={enRoute} poser={(q) => poser(salle.id, q)} />
          <section>
            <h2>Rubriques de cette salle</h2>
            <div className={s.liens}>{salle.rubriques.map(([id, nom]) => <a key={id} href={`/direction?sec=${id}`}>{nom}<span aria-hidden="true">→</span></a>)}</div>
          </section>
          <Echanges salle={salle.id} contexte={{ semaine, jour, suivi }} />
        </aside>
      ) : null}
    </div>
  );
}

function Discussion({ salle, fil, enRoute, poser }: { salle: SalleId; fil: Message[]; enRoute: SalleId | null; poser: (q: string) => void }) {
  const [texte, setTexte] = useState("");
  const bas = useRef<HTMLDivElement>(null);
  const x = trouverSalle(salle);
  useEffect(() => { if (fil.length) bas.current?.scrollIntoView({ block: "nearest" }); }, [fil.length, enRoute]);
  return (
    <section>
      <h2>Demander à l’agent {x.nom}</h2>
      {fil.length || enRoute ? (
        <div className={s.fil} aria-live="polite">
          {fil.map((m, i) => (
            <div key={i} className={m.de === "moi" ? s.moi : s.lui} style={m.de === "moi" ? undefined : ({ "--salle": trouverSalle(m.de).couleur } as React.CSSProperties)}>
              {m.de !== "moi" ? <b>Agent {trouverSalle(m.de).nom}</b> : null}{m.texte}
            </div>
          ))}
          {enRoute ? <div className={s.route}>En chemin vers la salle {trouverSalle(enRoute).nom}…</div> : null}
          <div ref={bas} />
        </div>
      ) : null}
      <div className={s.idees}>{x.questions.map((q) => <button key={q} type="button" disabled={!!enRoute} onClick={() => poser(q)}>{q}</button>)}</div>
      <form className={s.saisie} onSubmit={(e) => { e.preventDefault(); if (texte.trim() && !enRoute) { poser(texte.trim()); setTexte(""); } }}>
        <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Votre question" aria-label={`Question pour l’agent ${x.nom}`} maxLength={200} />
        <button type="submit" disabled={!texte.trim() || !!enRoute}>Demander</button>
      </form>
    </section>
  );
}

function Echanges({ salle, contexte }: { salle: SalleId; contexte: Parameters<typeof visitesDuJour>[0] }) {
  const l = visitesDuJour(contexte).filter((e) => e.de === salle || e.vers === salle);
  if (!l.length) return null;
  return (
    <section>
      <h2>Échanges avec les autres salles</h2>
      {l.map((e, i) => (
        <div key={i} className={s.echange}>{e.repliques.map((r, k) => <p key={k}><b>{trouverSalle(r.de).nom}</b> {r.texte}</p>)}</div>
      ))}
    </section>
  );
}

function Fiche({ cible, sit, fermer }: { cible: Cible; sit: ReturnType<typeof situation>; fermer: () => void }) {
  const tech = cible.type === "tech" ? EQUIPE.find((t) => t.id === cible.id) : null;
  const v = cible.type === "voiture" ? sit.voitures.find((x) => x.voiture.id === cible.id) : null;
  const d = v ? VOITURES.find((x) => x.id === v.voiture.id)! : null;
  if (!tech && !v) return null;
  return (
    <div className={s.fiche} role="status">
      <button type="button" className={s.fermer} onClick={fermer} aria-label="Fermer la fiche">✕</button>
      {d && v ? <>
        <b>{d.nom}</b><small>{d.client}{d.or ? ` · ${d.or}` : " · devis en brouillon"}</small>
        <p>{v.techs.length ? `${v.techs.map((t) => t.nom).join(", ")} : ${v.tache}` : "Personne n’est dessus ce jour-là."}</p>
        <a href="/direction?sec=or">Voir l’ordre de réparation →</a>
      </> : tech ? <>
        <b>{tech.nom}</b><small>{tech.sub}</small>
        <p>{sit.techniciens.find((t) => t.tech.id === tech.id)!.aff.tache}</p>
        <a href="/atelier?salle=planning">Voir dans le planning →</a>
      </> : null}
    </div>
  );
}

/** Après avoir posé une voiture sur un poste : qui s'en occupe ? */
function Depot({ depot, semaine, jour, fermer }: { depot: { voiture: string; poste: PosteId }; semaine: ReturnType<typeof usePlanning>; jour: number; fermer: () => void }) {
  const v = voiture(depot.voiture)!;
  const pris = EQUIPE.filter((t) => { const a = semaine[t.id][jour]; return a.lieu === depot.poste && a.voiture && a.voiture !== v.id; });
  const libres = EQUIPE.filter((t) => t.metier !== "direction" && semaine[t.id][jour].lieu !== "absent");
  return (
    <div className={s.fiche} role="dialog" aria-label={`${v.nom} vers ${LIEUX[depot.poste]}`}>
      <button type="button" className={s.fermer} onClick={fermer} aria-label="Annuler le déplacement">✕</button>
      <b>{v.nom}</b><small>vers {LIEUX[depot.poste]}, {JOURS[jour]}</small>
      {pris.length ? (
        <p>{LIEUX[depot.poste]} est déjà pris par la {voiture(semaine[pris[0].id][jour].voiture)!.nom} ({pris.map((t) => t.nom).join(", ")}). Libérez-le d’abord.</p>
      ) : libres.length ? (
        <>
          <p>Qui s’en occupe ce jour-là ?</p>
          <div className={s.choix}>
            {libres.map((t) => {
              const a = semaine[t.id][jour];
              return (
                <button key={t.id} type="button" onClick={() => { affecter(t.id, jour, jour, { voiture: v.id, tache: a.voiture === v.id ? a.tache : "Travaux", lieu: depot.poste, attente: a.voiture === v.id ? a.attente : undefined });
                  // Les collègues déjà sur cette voiture la suivent.
                  for (const o of EQUIPE) { const b = semaine[o.id][jour]; if (o.id !== t.id && b.voiture === v.id) affecter(o.id, jour, jour, { ...b, lieu: depot.poste }); }
                  fermer(); }}>
                  <b>{t.nom}</b><small>{a.voiture === v.id ? "déjà dessus" : `quitte : ${voiture(a.voiture)?.nom ?? a.tache}`}</small>
                </button>
              );
            })}
          </div>
        </>
      ) : <p>Aucun technicien n’est présent ce jour-là.</p>}
    </div>
  );
}
