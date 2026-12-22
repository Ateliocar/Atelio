"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Atelier3D from "@/components/atelier3d/Atelier3D";
import type { Cible, MoteurAtelier } from "@/components/atelier3d/moteur";
import Marque from "@/components/Marque";
import Contenu from "./Contenu";
import Conversation, { type Message } from "./Conversation";
import Personnaliser, { Portrait } from "./Personnaliser";
import type { Action } from "@/lib/atelier/actions";
import { visitesDuJour, type Echange } from "@/lib/atelier/agents";
import { executer, interroger, type Tour } from "@/lib/atelier/cerveau";
import { EQUIPE, JOURS, LIEUX, situation, VOITURES, voiture, type PosteId } from "@/lib/atelier/donnees";
import { affecter, usePlanning } from "@/lib/atelier/planning";
import { BLOCS, useReglages } from "@/lib/atelier/reglages";
import { FERMETURE, heureLisible, livraisonsDuJour, moment, OUVERTURE, stock, suiviModifie, toutEffacer, useSuivi } from "@/lib/atelier/suivi";
import { salle as trouverSalle, SALLES, type SalleId } from "@/lib/atelier/salles";
import { Parole } from "@/lib/atelier/voix";
import s from "./atelier.module.css";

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
const couleur = (id: SalleId) => ({ "--salle": trouverSalle(id).couleur }) as React.CSSProperties;

/** L'arrivée depuis la rue se joue une fois par visite du site. */
const VU = "atelio-arrivee-vue";
const dejaVenu = () => { try { return sessionStorage.getItem(VU) === "1"; } catch { return false; } };

export default function Ecran() {
  const semaine = usePlanning();
  const suivi = useSuivi();
  const reglages = useReglages();
  const [jour, setJour] = useState(0);
  const [heure, setHeure] = useState(10);
  const [lecture24, setLecture24] = useState(false);
  /** Salle demandée, puis salle où l'on est vraiment arrivé. */
  const [ouverte, setOuverte] = useState<SalleId | null>(null);
  const [lieu, setLieu] = useState<SalleId | null>(null);
  const [face, setFace] = useState(false);
  const [infos, setInfos] = useState(true);
  const [perso, setPerso] = useState(false);
  const [fiche, setFiche] = useState<Cible | null>(null);
  const [fils, setFils] = useState<Partial<Record<SalleId, Message[]>>>({});
  const [etat, setEtat] = useState<"repos" | "pense" | "parle">("repos");
  const [bulle, setBulle] = useState<{ salle: SalleId; texte: string } | null>(null);
  const [etroit, setEtroit] = useState(false);
  const [moteur, setMoteur] = useState<MoteurAtelier | null>(null);
  const [sans3d, setSans3d] = useState(false);
  const [progres, setProgres] = useState(0);
  const [arrivee, setArrivee] = useState<boolean | null>(null);
  const [depot, setDepot] = useState<{ voiture: string; poste: PosteId } | null>(null);
  const [etape, setEtape] = useState<number | null>(null);
  const reserve = useMemo(() => stock(suivi, jour), [suivi, jour]);
  const occupe = useRef(false);
  const salues = useRef(new Set<SalleId>());
  const echange = useRef<{ stop: AbortController; parole: Parole } | null>(null);
  const panneau = useRef<HTMLElement>(null);
  const vif = useRef({ semaine, jour, suivi, ouverte, face });
  vif.current = { semaine, jour, suivi, ouverte, face };

  useEffect(() => {
    const demandee = new URLSearchParams(location.search).get("salle");
    const directe = SALLES.some((x) => x.id === demandee);
    if (directe) setOuverte(demandee as SalleId);
    setArrivee(!directe && !dejaVenu());
    const m = matchMedia("(max-width: 860px)");
    const f = () => setEtroit(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  const taire = useCallback(() => {
    echange.current?.stop.abort();
    echange.current?.parole.couper();
    echange.current = null;
    setEtat("repos");
  }, []);

  const ouvrir = useCallback((id: SalleId | null) => {
    taire();
    setEtape(null);
    setDepot(null);
    setFace(false);
    setBulle(null);
    setPerso(false);
    if (id !== vif.current.ouverte) setLieu(null);
    setOuverte(id);
    setFiche(null);
    history.replaceState(null, "", id ? `?salle=${id}` : location.pathname);
  }, [taire]);

  const converser = useCallback((oui: boolean) => {
    if (!oui) taire();
    setFace(oui);
    setBulle(null);
    moteur?.conversation(oui);
    const id = vif.current.ouverte;
    if (id) moteur?.attitude(id, "ecoute");
  }, [moteur, taire]);

  useEffect(() => {
    if (lieu && !face) panneau.current?.focus({ preventScroll: true });
    const f = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (perso) setPerso(false);
      else if (face) converser(false);
      else ouvrir(null);
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [lieu, face, perso, ouvrir, converser]);
  useEffect(() => taire, [taire]);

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

  // Fin de l'arrivée : les commandes apparaissent.
  useEffect(() => {
    if (!moteur || !arrivee) return;
    const t = setInterval(() => {
      if (moteur.enTrajet) return;
      clearInterval(t);
      setArrivee(false);
      try { sessionStorage.setItem(VU, "1"); } catch { /* sans mémoire de session, l'arrivée se rejouera */ }
    }, 150);
    return () => clearInterval(t);
  }, [moteur, arrivee]);

  // À l'entrée dans une salle, l'agent salue (une fois par salle).
  useEffect(() => {
    if (!lieu || !moteur || salues.current.has(lieu)) return;
    salues.current.add(lieu);
    setBulle({ salle: lieu, texte: `Bonjour ! Moi, c’est ${reglages.noms[lieu]}. Je vous écoute.` });
    const t = setTimeout(() => setBulle(null), 4200);
    return () => clearTimeout(t);
  }, [lieu, moteur]); // eslint-disable-line react-hooks/exhaustive-deps

  // Vus d'en haut, les agents se rendent visite d'eux-mêmes, un échange à la fois.
  const dire = useCallback(async (e: Echange) => {
    for (const r of e.repliques) {
      if (vif.current.ouverte) return;
      setBulle({ salle: r.de, texte: r.texte });
      moteur?.attitude(r.de, "parle");
      await pause(lecture(r.texte));
      if (!vif.current.ouverte) moteur?.attitude(r.de, "ecoute");
    }
    if (!vif.current.ouverte) setBulle(null);
  }, [moteur]);
  useEffect(() => {
    if (!moteur || moteur.calme || arrivee) return;
    let fini = false;
    let i = 0;
    (async () => {
      await pause(3500);
      while (!fini) {
        const l = visitesDuJour(vif.current);
        if (!occupe.current && !document.hidden && !vif.current.ouverte) {
          occupe.current = true;
          const e = l[i++ % l.length];
          await moteur.visite(e.de, e.vers, () => (fini ? Promise.resolve() : dire(e)));
          occupe.current = false;
        }
        await pause(4500);
      }
    })();
    return () => { fini = true; };
  }, [moteur, dire, arrivee]);

  const poser = async (id: SalleId, question: string) => {
    taire();
    const avant: Tour[] = (fils[id] ?? []).map((m) => ({ de: m.de, texte: m.texte }));
    const cle = Date.now();
    const maj = (x: Partial<Message>) => setFils((f) => ({ ...f, [id]: (f[id] ?? []).map((m) => (m.cle === cle ? { ...m, ...x } : m)) }));
    setFils((f) => ({ ...f, [id]: [...(f[id] ?? []), { cle: cle - 1, de: "moi", texte: question }, { cle, de: "agent", texte: "" }] }));
    const stop = new AbortController();
    const actuel = () => !stop.signal.aborted;
    const parole = new Parole(id, (k) => { if (actuel()) moteur?.attitude(id, k ? "parle" : "ecoute"); });
    echange.current = { stop, parole };
    setEtat("pense");
    moteur?.attitude(id, "pense");
    try {
      const r = await interroger({
        salle: id, question, fil: avant, contexte: vif.current, signal: stop.signal,
        auTexte: (t) => {
          if (!actuel() || !t) return;
          setEtat("parle");
          maj({ texte: t });
          parole.texte(t);
        },
      });
      if (!actuel()) return;
      maj({ texte: r.texte, action: r.action });
      parole.texte(r.texte, true);
      await parole.fini();
    } catch {
      if (actuel()) maj({ texte: "Je n’ai pas pu répondre. Reposez-moi la question." });
    }
    if (!actuel()) {
      // Question interrompue avant le premier mot : on ne laisse pas de réponse vide.
      setFils((f) => ({ ...f, [id]: (f[id] ?? []).filter((m) => m.cle !== cle || m.texte) }));
      return;
    }
    echange.current = null;
    setEtat("repos");
    moteur?.attitude(id, "ecoute");
  };
  const confirmer = (id: SalleId, cle: number, a: Action) => {
    executer(a, jour);
    setFils((f) => ({ ...f, [id]: (f[id] ?? []).map((m) => (m.cle === cle ? { ...m, action: null, fait: a.fait } : m)) }));
  };

  const sit = situation(semaine, jour);
  const m = moment(heure);
  const presents = m === "avant" || m === "apres" ? 0 : sit.techniciens.filter((t) => t.aff.lieu !== "absent").length;
  const nuit = heure > 17.4 || heure < 8;
  const salle = ouverte ? trouverSalle(ouverte) : null;
  const dedans = ouverte && (lieu === ouverte || sans3d) ? ouverte : null;
  const proche = ouverte === "atelier" || !!fiche;
  const suivre = (id: string) => (el: HTMLElement | null) => { moteur?.suivre(id, el); };
  const large = !!dedans && reglages.blocs[dedans].includes("semaine");
  const calme = arrivee !== false || (!moteur && !sans3d);

  return (
    <div className={s.page} data-dedans={!!salle} data-face={face} data-nuit={nuit} data-calme={calme}>
      {arrivee === null ? null : <Atelier3D
        className={s.scene}
        semaine={semaine}
        jour={jour}
        vue={etape !== null ? `survol-${VISITE[etape][0]}` : ouverte ?? "ensemble"}
        heure={heure}
        stock={reserve}
        arrivee={arrivee}
        visages={reglages.visages}
        garage={reglages.garage}
        auProgres={setProgres}
        auEchec={() => { setSans3d(true); setArrivee(false); }}
        auLieu={setLieu}
        auDepot={(v, poste) => { setFiche(null); setDepot({ voiture: v, poste }); }}
        marge={face ? { bas: etroit ? 0.5 : 0.3 } : dedans && infos ? (etroit ? { bas: 0.36 } : { droite: large ? 0.48 : 0.27 }) : etroit ? { bas: 0.12 } : salle ? {} : { bas: 0.16 }}
        auPret={setMoteur}
        auClic={(c) => {
          setEtape(null);
          if (!c) return setFiche(null);
          if (c.type === "agent") return ouverte === c.id ? converser(true) : ouvrir(c.id as SalleId);
          if (c.type === "salle") ouvrir(c.id as SalleId);
          else setFiche(c);
        }}
      >
        <div className={s.calque}>
          {salle ? null : SALLES.map((x) => (
            <div key={x.id} ref={suivre(`salle:${x.id}`)} className={s.ancre}>
              <button type="button" tabIndex={-1} className={s.pancarte} style={couleur(x.id)} onClick={() => ouvrir(x.id)} onPointerEnter={() => moteur?.survoler(x.id)} onPointerLeave={() => moteur?.survoler(null)} aria-label={x.nom}>{etroit ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={x.icone} /></svg> : x.nom}</button>
            </div>
          ))}
          {proche && presents && !face ? sit.techniciens.filter((t) => t.aff.lieu !== "absent").map((t) => (
            <div key={t.tech.id} ref={suivre(`tech:${t.tech.id}`)} className={s.ancre} style={{ zIndex: 2 }}><span className={s.nom}>{t.tech.nom}</span></div>
          )) : null}
          {proche && !face ? sit.voitures.map((v) => (
            <div key={v.voiture.id} ref={suivre(`voiture:${v.voiture.id}`)} className={s.ancre}><span className={s.nomVoiture}>{v.voiture.nom}</span></div>
          )) : null}
          {bulle ? (
            <div key={bulle.salle + bulle.texte} ref={suivre(`agent:${bulle.salle}`)} className={s.ancre} style={{ zIndex: 3 }}>
              <div className={s.bulle} style={couleur(bulle.salle)}><b>{reglages.noms[bulle.salle]}, {trouverSalle(bulle.salle).nom.toLowerCase()}</b>{bulle.texte}</div>
            </div>
          ) : null}
        </div>
      </Atelier3D>}

      {moteur || sans3d ? null : (
        <div className={s.chargement} role="status">
          <Marque />
          <b>{reglages.garage}</b>
          <span className={s.barre}><i style={{ width: `${Math.max(4, progres * 100)}%` }} /></span>
          <small>On ouvre l’atelier…</small>
        </div>
      )}
      {moteur && arrivee ? <button type="button" className={s.passer} onClick={() => moteur.passer()}>Passer</button> : null}

      <header className={s.haut}>
        <a href="/" className={s.marque}><Marque /><span><b>{reglages.garage}</b><small>{presents} sur place · {sit.voitures.length} voitures</small></span></a>
        <div className={s.jours} role="group" aria-label="Jour affiché">
          {JOURS.map((j, i) => <button key={j} type="button" aria-pressed={i === jour} onClick={() => setJour(i)}>{j}</button>)}
        </div>
        <button type="button" className={s.rubriques} onClick={() => setPerso(true)}>Personnaliser</button>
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
        <div className={s.commentaire} role="status" style={couleur(VISITE[etape][0])}>
          <b>{trouverSalle(VISITE[etape][0]).nom}</b><p>{VISITE[etape][1]}</p>
          <div>
            <button type="button" onClick={() => setEtape(null)}>Arrêter la visite</button>
            <button type="button" onClick={() => ouvrir(VISITE[etape][0])}>Entrer dans la salle</button>
            <button type="button" className={s.fort} onClick={() => setEtape(etape + 1 < VISITE.length ? etape + 1 : null)}>{etape + 1 < VISITE.length ? "Suivante" : "Terminer"}</button>
          </div>
        </div>
      ) : null}
      {fiche ? <Fiche cible={fiche} sit={sit} fermer={() => setFiche(null)} /> : null}

      {face ? null : (
        <nav className={s.quai} aria-label="Salles de l’atelier">
          {SALLES.map((x) => (
            <button key={x.id} type="button" aria-pressed={ouverte === x.id} style={couleur(x.id)} onClick={() => ouvrir(ouverte === x.id ? null : x.id)} onPointerEnter={() => moteur?.survoler(x.id)} onPointerLeave={() => moteur?.survoler(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={x.icone} /></svg>
              {x.nom}
            </button>
          ))}
        </nav>
      )}

      {dedans && salle && !face ? (
        <>
          <div key={"hote" + dedans} className={s.hote} style={couleur(dedans)}>
            <Portrait visage={reglages.visages[dedans]} taille={56} />
            <span><b>{reglages.noms[dedans]}</b><small>{salle.nom}</small></span>
            <button type="button" className={s.fort} onClick={() => converser(true)}>Parler à {reglages.noms[dedans]}</button>
            <button type="button" aria-expanded={infos} onClick={() => setInfos(!infos)}>{etroit ? "Infos" : infos ? "Masquer les infos" : "Voir les infos"}</button>
            <button type="button" onClick={() => ouvrir(null)}>Sortir</button>
          </div>
          {infos ? (
            <aside key={dedans} ref={panneau} tabIndex={-1} className={s.panneau} data-large={large} aria-label={`Informations de la salle ${salle.nom}`} style={couleur(dedans)}>
              <div className={s.titre}>
                <div><h1>{salle.nom}</h1></div>
                <button type="button" className={s.lien} onClick={() => setPerso(true)}>Choisir les infos</button>
              </div>
              {reglages.blocs[dedans].map((b) => (
                <Contenu key={b} salle={dedans} bloc={b} auJour={setJour} semaine={semaine} jour={jour} heure={heure} choisir={(id) => setFiche({ type: "voiture", id })} ouvrir={ouvrir} />
              ))}
              {reglages.blocs[dedans].length ? null : <p className={s.astuce}>Rien n’est affiché ici. {BLOCS[dedans].length} informations sont disponibles.</p>}
              <details className={s.plus}>
                <summary>Aller plus loin dans l’espace Direction</summary>
                <div className={s.liens}>{salle.rubriques.map(([id, nom]) => <a key={id} href={`/direction?sec=${id}`}>{nom}<span aria-hidden="true">→</span></a>)}</div>
              </details>
            </aside>
          ) : null}
        </>
      ) : null}

      {dedans && face ? (
        <Conversation key={dedans} salle={dedans} nom={reglages.noms[dedans]} visage={reglages.visages[dedans]} voix={reglages.voix} fil={fils[dedans] ?? []} etat={etat}
          poser={(q) => poser(dedans, q)} couper={() => { taire(); moteur?.attitude(dedans, "ecoute"); }} confirmer={(cle, a) => confirmer(dedans, cle, a)} fermer={() => converser(false)} />
      ) : null}
      {perso ? <Personnaliser salle={dedans} fermer={() => setPerso(false)} /> : null}
    </div>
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
