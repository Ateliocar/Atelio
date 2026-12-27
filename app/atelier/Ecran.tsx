"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BoutonMenu, Icone, Mots, Pastille, RechercheDepliee, Squelette } from "@/components/anime";
import Marque from "@/components/Marque";
import { cadrer, projeter, retrouver } from "@/components/plan/camera";
import Monde, { voyager } from "@/components/plan/Monde";
import type { Action } from "@/lib/atelier/actions";
import { aVoir, chiffre, questions, signaux } from "@/lib/atelier/avoir";
import { executer, interroger, type Tour } from "@/lib/atelier/cerveau";
import { deposer as deposerFacture } from "@/lib/comptoir/factures";
import { ACCEPTES, changerDocument, lireFichier, ranger, useDocuments } from "@/lib/atelier/documents";
import { doute, enLigne, TYPES } from "@/lib/atelier/documents-regles";
import { EQUIPE, JOURS, LIEUX, situation, voiture, type PosteId } from "@/lib/atelier/donnees";
import { ICONES } from "@/lib/atelier/icones";
import { AGENTS, BATIMENT, posteSous, voituresPosees, ZONES } from "@/lib/atelier/plan";
import { affecter, usePlanning } from "@/lib/atelier/planning";
import { horsVue, regler, useReglages } from "@/lib/atelier/reglages";
import { salle as trouverSalle, SALLES, type SalleId } from "@/lib/atelier/salles";
import { suiviModifie, toutEffacer, useSuivi } from "@/lib/atelier/suivi";
import { Parole } from "@/lib/atelier/voix";
import { notifier, retirer } from "@/lib/bulles";
import Documents from "./Documents";
import Feuille from "./Feuille";
import Personnaliser, { Portrait } from "./Personnaliser";
import s from "./atelier.module.css";

const Rubrique = dynamic(() => import("@/app/direction/Ecran"), { ssr: false, loading: () => <div className={s.attente}><Squelette lignes={6} /></div> });

type Message = { cle: number; de: "moi" | "agent"; texte: string; action?: Action | null; oui?: string; fait?: string };
type Panneau = { type: "rubrique"; id: string } | { type: "perso" } | { type: "documents"; salle?: SalleId; choisi?: string };
type Point = { x: number; y: number };
/** Le bureau de Direction accueille ce qui n'a pas encore de destinataire. */
const ACCUEIL: SalleId = "direction";
const DOC = "M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h4";
const FERMER = "M5 5l14 14M19 5L5 19";
const pause = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
/** Questions déjà posées pendant cette visite : un agent n'insiste pas. */
const posees = new Set<string>();

export default function Ecran() {
  const semaine = usePlanning(), suivi = useSuivi(), reglages = useReglages(), docs = useDocuments();
  const [jour, setJour] = useState(0);
  const [taille, setTaille] = useState<[number, number] | null>(null);
  const [ouverte, setOuverte] = useState<SalleId | null>(null);
  const [visee, setVisee] = useState<SalleId | null>(null);
  const [panneau, setPanneau] = useState<Panneau | null>(null);
  const [origine, setOrigine] = useState<Point | null>(null);
  const [fils, setFils] = useState<Partial<Record<SalleId, Message[]>>>({});
  const [etat, setEtat] = useState<"repos" | "pense" | "parle">("repos");
  const [reponse, setReponse] = useState(false);
  const [lecture, setLecture] = useState<string | null>(null);
  const [survol, setSurvol] = useState(false);
  const [fiche, setFiche] = useState<string | null>(null);
  const [tenue, setTenue] = useState<{ id: string; x: number; y: number } | null>(null);
  const [depot, setDepot] = useState<{ voiture: string; poste: PosteId } | null>(null);
  const page = useRef<HTMLDivElement>(null), monde = useRef<HTMLDivElement>(null), fichier = useRef<HTMLInputElement>(null);
  const echange = useRef<{ stop: AbortController; parole: Parole } | null>(null);

  const documents = useMemo(() => docs.filter((d) => !d.annule).slice(0, 20).map(enLigne), [docs]);
  const cachees = useMemo(() => horsVue(reglages), [reglages]);
  const contexte = useMemo(() => ({ semaine, jour, suivi, documents }), [semaine, jour, suivi, documents]);
  const voir = useMemo(() => aVoir(contexte), [contexte]);
  const signal = useMemo(() => signaux(Object.fromEntries(Object.entries(voir).filter(([id]) => !cachees.includes(id)))), [voir, cachees]);
  const voitures = useMemo(() => voituresPosees(semaine, jour), [semaine, jour]);
  const vif = useRef({ contexte, ouverte, panneau, reponse, etat, lecture });
  vif.current = { contexte, ouverte, panneau, reponse, etat, lecture };

  /* ---- Cadrage ---- */
  useEffect(() => {
    const f = () => setTaille([innerWidth, innerHeight]);
    f();
    addEventListener("resize", f);
    const q = new URLSearchParams(location.search), id = q.get("salle");
    if (SALLES.some((x) => x.id === id)) setOuverte(id as SalleId);
    return () => removeEventListener("resize", f);
  }, []);
  const [W, H] = taille ?? [1440, 900];
  const etroit = W < 900, tourne = W < 700 && H > W;
  const camera = useMemo(() => {
    if (!ouverte) return cadrer(BATIMENT, etroit ? { x: 10, y: 74, w: W - 20, h: H - 74 - 92 } : { x: 48, y: 88, w: W - 96, h: H - 88 - 112 }, tourne);
    return cadrer(ZONES[ouverte], etroit ? { x: 12, y: 74, w: W - 24, h: H * 0.36 } : { x: 36, y: 92, w: W - 36 - 440, h: H - 92 - 118 }, tourne);
  }, [ouverte, W, H, etroit, tourne]);

  /* ---- Aller et venir ---- */
  const taire = useCallback(() => {
    echange.current?.stop.abort();
    echange.current?.parole.couper();
    echange.current = null;
    setEtat("repos");
  }, []);
  useEffect(() => taire, [taire]);
  const faire = useCallback((a: Action) => {
    executer(a, vif.current.contexte.jour);
    notifier({ titre: reglages.noms[a.salle], salle: a.salle, texte: `C’est noté. ${a.fait}.` });
  }, [reglages.noms]);
  const aller = useCallback((id: SalleId | null) => {
    taire();
    setReponse(false); setFiche(null); setDepot(null); setVisee(null); setPanneau(null);
    setOuverte(id);
    history.replaceState(null, "", id ? `?salle=${id}` : location.pathname);
    // L'agent pose sa question dès qu'on entre dans son bureau.
    const q = id && questions(vif.current.contexte).find((x) => x.salle === id);
    if (id && q && !posees.has(q.action.id)) {
      posees.add(q.action.id);
      setTimeout(() => {
        if (vif.current.ouverte !== id || vif.current.etat !== "repos") return;
        // Sur un téléphone, une bulle laisse les rubriques visibles.
        if (innerWidth < 900) return void notifier({ titre: reglages.noms[id], salle: id, texte: q.texte, duree: 12000, actions: [{ libelle: "Plus tard", faire: () => {} }, { libelle: q.oui, fort: true, faire: () => faire(q.action) }] });
        setFils((f) => ({ ...f, [id]: [...(f[id] ?? []), { cle: Date.now(), de: "agent", texte: q.texte, action: q.action, oui: q.oui }] }));
        setReponse(true);
      }, 1500);
    }
  }, [taire, faire, reglages.noms]);
  const ouvrirPanneau = (p: Panneau, e?: React.MouseEvent) => {
    const b = e?.currentTarget.getBoundingClientRect();
    setOrigine(b ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null);
    setPanneau(p);
  };
  const allerRubrique = (id: string) => { aller(SALLES.find((x) => x.rubriques.some(([r]) => r === id))!.id); setTimeout(() => ouvrirPanneau({ type: "rubrique", id }), 750); };
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (vif.current.reponse) { taire(); setReponse(false); } else if (vif.current.ouverte) aller(null);
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, [aller, taire]);

  /* ---- Parler à un agent ---- */
  const chez = ouverte ?? ACCUEIL;
  const poser = async (question: string) => {
    taire();
    const id = chez, avant: Tour[] = (fils[id] ?? []).map((m) => ({ de: m.de, texte: m.texte })), cle = Date.now();
    const maj = (x: Partial<Message>) => setFils((f) => ({ ...f, [id]: (f[id] ?? []).map((m) => (m.cle === cle ? { ...m, ...x } : m)) }));
    setFils((f) => ({ ...f, [id]: [...(f[id] ?? []), { cle: cle - 1, de: "moi", texte: question }, { cle, de: "agent", texte: "" }] }));
    setReponse(true);
    setEtat("pense");
    const stop = new AbortController(), actuel = () => !stop.signal.aborted;
    const parole = new Parole(id, () => {});
    echange.current = { stop, parole };
    try {
      const r = await interroger({ salle: id, question, fil: avant, contexte: vif.current.contexte, signal: stop.signal, auTexte: (t) => { if (actuel() && t) { setEtat("parle"); maj({ texte: t }); parole.texte(t); } } });
      if (!actuel()) return;
      maj({ texte: r.texte, action: r.action });
      parole.texte(r.texte, true);
      await parole.fini();
    } catch {
      if (actuel()) maj({ texte: "Je n’ai pas pu répondre. Reposez-moi la question." });
    }
    if (!actuel()) { setFils((f) => ({ ...f, [id]: (f[id] ?? []).filter((m) => m.cle !== cle || m.texte) })); return; }
    echange.current = null;
    setEtat("repos");
  };
  /* ---- Les agents posent leurs questions, une à la fois ---- */
  const prenoms = reglages.noms;
  useEffect(() => {
    let cle = 0, prochaine = Date.now() + 7000;
    const h = setInterval(() => {
      const v = vif.current;
      // Dès qu'on s'occupe d'autre chose, la bulle s'efface : le bureau reste allumé.
      if (cle && (v.ouverte || v.panneau)) { retirer(cle); cle = 0; }
      if (document.hidden || v.ouverte || v.panneau || v.reponse || v.lecture || Date.now() < prochaine) return;
      const q = questions(v.contexte).find((x) => !posees.has(x.action.id));
      if (!q) return;
      posees.add(q.action.id);
      prochaine = Date.now() + 40000;
      setVisee(q.salle);
      setTimeout(() => setVisee((x) => (x === q.salle ? null : x)), 3500);
      cle = notifier({
        titre: prenoms[q.salle], salle: q.salle, texte: q.texte, duree: 20000, auClic: () => aller(q.salle),
        actions: [{ libelle: "Plus tard", faire: () => {} }, { libelle: q.oui, fort: true, faire: () => { faire(q.action); prochaine = Date.now() + 9000; } }],
      });
    }, 1000);
    return () => { clearInterval(h); retirer(cle); };
  }, [aller, faire, prenoms]);
  // De temps en temps, une lumière passe d'un bureau à l'autre : ils se tiennent au courant.
  useEffect(() => {
    let n = 0;
    const h = setInterval(() => { if (!document.hidden && !vif.current.ouverte && !vif.current.panneau) { const a = SALLES[(n * 3) % 8].id; n++; voyager(monde.current, a, SALLES[(n * 3) % 8].id); } }, 8000);
    return () => clearInterval(h);
  }, []);

  /* ---- Déposer un document ---- */
  const deposer = async (l: File[]) => {
    if (!l.length || vif.current.lecture) return;
    if (vif.current.ouverte) { aller(null); await pause(700); } else { setPanneau(null); setReponse(false); }
    for (const f of l.slice(0, 10)) {
      setLecture(f.name);
      try {
        const [{ lu, ia }] = await Promise.all([lireFichier(f, new AbortController().signal), pause(1500)]);
        // Une facture de pièces va dans sa voiture, pas dans les papiers.
        if (lu.type === "pieces") {
          setVisee("pieces");
          await voyager(monde.current, ACCUEIL, "pieces", true);
          if (!deposerFacture(f.name, lu)) notifier({ titre: prenoms.pieces, salle: "pieces", texte: "Cette facture de pièces, c’est pour quelle voiture ?", duree: 20000, actions: [{ libelle: "Choisir", fort: true, faire: () => { setOrigine(null); setPanneau({ type: "rubrique", id: "stock" }); } }] });
          continue;
        }
        const d = ranger(f.name, lu, ia), avis = doute(d);
        setVisee(d.salle);
        await voyager(monde.current, ACCUEIL, d.salle, true);
        notifier({
          titre: prenoms[d.salle], salle: d.salle, duree: 14000,
          texte: `${d.resume || f.name.replace(/\.\w+$/, "")} : c’est rangé.${avis ? ` ${ia ? avis : "Il reste à le compléter."}` : ""}`,
          auClic: () => setPanneau({ type: "documents", choisi: d.id }),
          actions: [{ libelle: "Annuler", faire: () => changerDocument(d.id, { annule: true }) }, { libelle: avis ? "Compléter" : "Voir", fort: true, faire: () => { setOrigine(null); setPanneau({ type: "documents", choisi: d.id }); } }],
        });
      } catch (e) {
        notifier({ titre: prenoms[ACCUEIL], salle: ACCUEIL, texte: e instanceof Error ? e.message : "Ce fichier n’a pas pu être ouvert." });
      } finally {
        setLecture(null);
      }
      await pause(500);
    }
    setTimeout(() => setVisee(null), 1500);
  };

  /* ---- La lampe, et les voitures qu'on déplace ---- */
  const eclairer = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !monde.current) return;
    const [x, y] = retrouver(camera, e.clientX, e.clientY), m = monde.current.style;
    m.setProperty("--mx", `${(x + 4) * 20}px`); m.setProperty("--my", `${(y + 3) * 20}px`); m.setProperty("--mo", ouverte ? "0" : "1");
  };
  const prise = useRef<{ id: string; x: number; y: number; bouge: boolean } | null>(null);
  const bouger = (e: React.PointerEvent) => {
    const p = prise.current;
    if (!p || (!p.bouge && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6)) return;
    p.bouge = true;
    setFiche(null);
    const [x, y] = retrouver(camera, e.clientX, e.clientY);
    setTenue({ id: p.id, x, y });
  };
  const lacher = () => {
    const p = prise.current;
    prise.current = null;
    if (!p) return;
    if (!p.bouge) return setFiche(fiche === p.id ? null : p.id);
    const poste = tenue && posteSous(tenue.x, tenue.y);
    setTenue(null);
    if (poste && voitures.find((v) => v.id === p.id)!.place !== poste) setDepot({ voiture: p.id, poste });
  };

  const salle = ouverte ? trouverSalle(ouverte) : null;
  const rubriques = salle?.rubriques.filter(([id]) => !cachees.includes(id)) ?? [];
  const rangees = ouverte ? docs.filter((d) => d.salle === ouverte && !d.annule).length : 0;
  const place = (x: number, y: number): React.CSSProperties => { const [a, b] = projeter(camera, x, y); return { transform: `translate(${a}px, ${b}px)` }; };
  const fil = fils[chez] ?? [];
  const sit = situation(semaine, jour);
  const choixMenu = [
    { nom: "Comptoir", icone: ICONES.recep, faire: () => location.assign("/comptoir") },
    { nom: "Déposer un document", icone: "M12 16V4M7 9l5-5 5 5M4 16v4h16v-4", faire: () => fichier.current?.click() },
    { nom: "Documents rangés", icone: DOC, faire: () => ouvrirPanneau({ type: "documents" }) },
    { nom: "Personnaliser", icone: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4", faire: () => ouvrirPanneau({ type: "perso" }) },
    { nom: "Toutes les rubriques", icone: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", faire: () => location.assign("/direction") },
    ...(suiviModifie(suivi) ? [{ nom: "Annuler mes actions", icone: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3", faire: () => { toutEffacer(); posees.clear(); } }] : []),
  ];

  return (
    <div ref={page} data-nuit="page" className={s.page} data-dedans={!!ouverte} onPointerMove={eclairer} onPointerLeave={() => monde.current?.style.setProperty("--mo", "0")}
      onDragOver={(e) => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setSurvol(true); } }} onDragLeave={(e) => { if (!e.relatedTarget) setSurvol(false); }}
      onDrop={(e) => { e.preventDefault(); setSurvol(false); deposer([...e.dataTransfer.files]); }}>
      <input ref={fichier} type="file" hidden multiple accept={ACCEPTES} onChange={(e) => { deposer([...(e.target.files ?? [])]); e.target.value = ""; }} />
      <div className={s.scene} inert={!!panneau} data-pret={!!taille}>
        {taille ? <Monde ref={monde} camera={camera} allumees={visee ? [visee] : lecture ? [ACCUEIL] : []} ouverte={ouverte} voitures={voitures} tenue={tenue} /> : null}

        {/* Les bureaux : toucher la pièce, ou son agent */}
        {taille && !ouverte ? SALLES.map((x) => {
          const z = ZONES[x.id], [ax, ay] = projeter(camera, z.x, z.y), [bx, by] = projeter(camera, z.x + z.w, z.y + z.h);
          return <button key={x.id} type="button" tabIndex={-1} aria-hidden="true" className={s.zone} style={{ left: Math.min(ax, bx), top: Math.min(ay, by), width: Math.abs(bx - ax), height: Math.abs(by - ay) }} onClick={() => aller(x.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setVisee(x.id)} onPointerLeave={() => setVisee(null)} />;
        }) : null}
        <nav aria-label="Bureaux de l’atelier">
          {taille ? SALLES.map((x, i) => (
            <div key={x.id} className={s.ancre} style={place(...AGENTS[x.id])} data-cache={!!ouverte && ouverte !== x.id} data-ici={ouverte === x.id}>
              <button type="button" className={s.agent} style={{ "--i": i } as React.CSSProperties} data-signal={signal[x.id]} data-etat={x.id === chez && (etat !== "repos" || (lecture && !ouverte)) ? "parle" : "repos"} tabIndex={ouverte ? -1 : 0} onClick={() => (ouverte ? poserCurseur() : aller(x.id))} onPointerEnter={(e) => e.pointerType === "mouse" && !ouverte && setVisee(x.id)}
                aria-label={`${x.nom}, tenu par ${reglages.noms[x.id]}${signal[x.id] === "calme" ? "" : ", quelque chose à voir"}`}>
                <span><Portrait visage={reglages.visages[x.id]} taille={etroit ? 38 : 46} /></span>
                <b>{x.nom}</b><small>{reglages.noms[x.id]}</small>
              </button>
            </div>
          )) : null}
        </nav>

        {ouverte === "atelier" ? voitures.map((v) => (
          <div key={v.id} className={s.ancre} style={place(...(tenue?.id === v.id ? [tenue.x, tenue.y] as [number, number] : [v.x, v.y] as [number, number]))} data-tenue={tenue?.id === v.id}>
            <button type="button" className={s.prise} style={{ width: (tourne ? 4.2 : 2) * camera.k, height: (tourne ? 2 : 4.2) * camera.k }} aria-label={`${v.nom}, voir la fiche`} data-fiche={fiche === v.id}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); prise.current = { id: v.id, x: e.clientX, y: e.clientY, bouge: false }; }} onPointerMove={bouger} onPointerUp={lacher} onPointerCancel={() => { prise.current = null; setTenue(null); }} onClick={(e) => { if (!e.detail) setFiche(v.id); }} />
            {fiche === v.id ? <Fiche v={v.id} sit={sit} voir={() => ouvrirPanneau({ type: "rubrique", id: "or" })} /> : null}
          </div>
        )) : null}
      </div>

      <header className={s.haut} inert={!!panneau}>
        <div className={s.titre}>
          {ouverte ? <button type="button" className={s.retour} onClick={() => aller(null)} aria-label="Revenir à l’ensemble de l’atelier"><Icone d="M15 5l-7 7 7 7" /></button> : <a href="/" className={s.retour} aria-label="Atelio, retour au site"><Marque taille={24} /></a>}
          <h1 key={ouverte ?? "tout"}><Mots>{salle?.nom ?? reglages.garage}</Mots></h1>
        </div>
        <div className={s.outils}>
          <RechercheDepliee nom="Chercher" chercher={(q) => trouver(q, reglages.noms, { aller, allerRubrique, documents: docs, ouvrirDoc: (id) => ouvrirPanneau({ type: "documents", choisi: id }) })} />
          <BoutonMenu nom="Menu" choix={choixMenu}><Icone d="M12 5v14M5 12h14" /></BoutonMenu>
        </div>
      </header>

      {ouverte && salle ? (
        <aside key={ouverte} className={s.rubriques} inert={!!panneau} aria-label={`Rubriques du bureau ${salle.nom}`}>
          {ouverte === "atelier" || ouverte === "planning" ? <div className={s.jours} role="group" aria-label="Jour affiché" data-onglets>{JOURS.map((j, i) => <button key={j} type="button" aria-pressed={i === jour} onClick={() => { setJour(i); setFiche(null); }}>{etroit ? j.replace(/\. /, " ") : j}</button>)}<Pastille /></div> : null}
          <ul>
            {rubriques.map(([id, nom], i) => (
              <li key={id} style={{ "--i": i } as React.CSSProperties}>
                <button type="button" data-aimant data-voir={voir[id] ? (voir[id].urgent ? "urgent" : "voir") : undefined} onClick={(e) => ouvrirPanneau({ type: "rubrique", id }, e)}>
                  <i><Icone d={ICONES[id] ?? DOC} taille={22} /></i>
                  <span><b>{nom}</b>{voir[id] ? <small>{voir[id].texte}</small> : chiffre(id, contexte) ? <small>{chiffre(id, contexte)}</small> : null}</span>
                </button>
              </li>
            ))}
            {rangees ? <li style={{ "--i": rubriques.length } as React.CSSProperties}><button type="button" data-aimant onClick={(e) => ouvrirPanneau({ type: "documents", salle: ouverte }, e)}><i><Icone d={DOC} taille={22} /></i><span><b>Documents reçus</b><small>{rangees} {rangees > 1 ? "rangés" : "rangé"} ici</small></span></button></li> : null}
          </ul>
          {rubriques.length ? null : <p className={s.rien}>Toutes les rubriques de ce bureau sont cachées. <button type="button" onClick={(e) => ouvrirPanneau({ type: "perso" }, e)}>Les afficher</button></p>}
        </aside>
      ) : null}

      <div className={s.bas} inert={!!panneau}>
        {depot ? <Depot depot={depot} jour={jour} fermer={() => setDepot(null)} /> : null}
        {reponse && !depot ? (
          <section className={s.reponse} aria-label={`Conversation avec ${reglages.noms[chez]}`}>
            <Echanges fil={fil} nom={reglages.noms[chez]} visage={reglages.visages[chez]} etat={etat} voix={reglages.voix}
              confirmer={(m, a) => { executer(a, jour); setFils((f) => ({ ...f, [chez]: (f[chez] ?? []).map((x) => (x.cle === m ? { ...x, action: null, fait: a.fait } : x)) })); }}
              son={() => { if (reglages.voix) taire(); regler({ voix: !reglages.voix }); }} fermer={() => { taire(); setReponse(false); }} />
          </section>
        ) : null}
        <Barre key={chez + !!ouverte} nom={reglages.noms[chez]} visage={reglages.visages[chez]} accueil={!ouverte} lecture={lecture} idees={trouverSalle(chez).questions.filter((q) => !fil.some((m) => m.texte === q))} poser={poser} joindre={() => fichier.current?.click()} />
      </div>
      {survol ? <div className={s.depose}><b>Déposez, {reglages.noms[ACCUEIL]} s’en occupe</b></div> : null}

      {panneau ? (
        <Feuille key={JSON.stringify(panneau)} origine={origine} large={panneau.type === "rubrique"} fermer={() => setPanneau(null)}
          titre={panneau.type === "rubrique" ? SALLES.flatMap((x) => x.rubriques).find(([id]) => id === panneau.id)![1] : panneau.type === "perso" ? "Personnaliser" : "Documents rangés"}>
          {(sortir) => panneau.type === "rubrique" ? <Rubrique seule={panneau.id} /> : panneau.type === "perso" ? <Personnaliser salle={ouverte} fermer={sortir} /> : <Documents salle={panneau.salle} choisi={panneau.choisi} deposer={() => { fichier.current?.click(); }} />}
        </Feuille>
      ) : null}
    </div>
  );
}

const poserCurseur = () => document.querySelector<HTMLInputElement>(`.${s.barre} input`)?.focus();

/** La barre du bas : une question à l'agent, ou un document à ranger. */
function Barre({ nom, visage, accueil, lecture, idees, poser, joindre }: { nom: string; visage: SalleId; accueil: boolean; lecture: string | null; idees: string[]; poser: (q: string) => void; joindre: () => void }) {
  const [q, setQ] = useState("");
  const [vif, setVif] = useState(false);
  const envoyer = (t: string) => { if (!t.trim()) return; setQ(""); setVif(false); (document.activeElement as HTMLElement | null)?.blur(); poser(t.trim()); };
  return (
    <div className={s.zoneBarre} onFocus={() => setVif(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setVif(false); }}>
      <div className={s.idees} data-vu={vif && !q && !lecture} inert={!vif || !!q}>{idees.slice(0, 3).map((x, i) => <button key={x} type="button" style={{ "--i": i } as React.CSSProperties} onMouseDown={(e) => e.preventDefault()} onClick={() => envoyer(x)}>{x}</button>)}</div>
      <form className={s.barre} data-lecture={!!lecture} data-vif={vif} onSubmit={(e) => { e.preventDefault(); envoyer(q); }}>
        <Portrait visage={visage} taille={36} />
        {lecture ? <p role="status"><span>{nom} lit « {lecture} »</span></p> : <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={accueil ? `Demandez à ${nom}, ou déposez un document` : `Demandez à ${nom}`} aria-label={`Votre question à ${nom}`} maxLength={300} enterKeyHint="send" />}
        {q.trim() ? <button type="submit" key="e" className={s.envoi} aria-label="Envoyer"><Icone d="M12 19V5M6 11l6-6 6 6" /></button> : <button type="button" key="j" onClick={joindre} disabled={!!lecture} aria-label="Déposer un document"><Icone d="M20 11.5l-8.3 8.3a5.2 5.2 0 0 1-7.4-7.4l8.6-8.6a3.5 3.5 0 0 1 5 5l-8.6 8.5a1.7 1.7 0 0 1-2.5-2.4l7.9-7.9" /></button>}
      </form>
    </div>
  );
}

function Echanges({ fil, nom, visage, etat, voix, confirmer, son, fermer }: { fil: Message[]; nom: string; visage: SalleId; etat: string; voix: boolean; confirmer: (cle: number, a: Action) => void; son: () => void; fermer: () => void }) {
  const m = fil[fil.length - 1], q = fil[fil.length - 2];
  if (!m) return null;
  return (
    <>
      <header>
        <Portrait visage={visage} taille={30} /><b>{nom}</b>
        <button type="button" onClick={son} aria-pressed={voix} aria-label={voix ? "Couper le son" : "Activer le son"}><Icone taille={18} d={voix ? "M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" : "M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"} /></button>
        <button type="button" onClick={fermer} aria-label="Fermer la conversation"><Icone taille={18} d={FERMER} /></button>
      </header>
      <div className={s.texte} aria-live="polite" aria-busy={etat === "pense"}>
        {q?.de === "moi" && m.de === "agent" ? <small key={q.cle}>{q.texte}</small> : null}
        {m.texte ? <p key={m.cle}>{m.texte}</p> : <p className={s.points} aria-label={`${nom} réfléchit`}><i /><i /><i /></p>}
        {m.action && etat !== "pense" ? <div className={s.choix}><button type="button" onClick={fermer}>Plus tard</button><button type="button" className={s.fort} onClick={() => confirmer(m.cle, m.action!)}>{m.oui ?? m.action.libelle}</button></div> : null}
        {m.fait ? <em><Icone taille={18} d="M5 12.5l4.6 4.5L19 7.5" />{m.fait}</em> : null}
      </div>
    </>
  );
}

function Fiche({ v, sit, voir }: { v: string; sit: ReturnType<typeof situation>; voir: () => void }) {
  const x = sit.voitures.find((y) => y.voiture.id === v);
  if (!x) return null;
  return (
    <div className={s.fiche} role="status">
      <b>{x.voiture.nom}</b>
      <p>{x.techs.length ? `${x.techs.map((t) => t.nom).join(", ")} : ${x.tache}` : `${x.voiture.client}, personne dessus ce jour-là`}</p>
      {x.voiture.or ? <button type="button" onClick={voir}>Ordre de réparation</button> : null}
    </div>
  );
}

/** Après avoir posé une voiture sur un poste : qui s'en occupe ? */
function Depot({ depot, jour, fermer }: { depot: { voiture: string; poste: PosteId }; jour: number; fermer: () => void }) {
  const semaine = usePlanning(), v = voiture(depot.voiture)!;
  const pris = EQUIPE.filter((t) => { const a = semaine[t.id][jour]; return a.lieu === depot.poste && a.voiture && a.voiture !== v.id; });
  const libres = EQUIPE.filter((t) => t.metier !== "direction" && semaine[t.id][jour].lieu !== "absent");
  return (
    <section className={s.reponse} role="dialog" aria-label={`${v.nom} vers ${LIEUX[depot.poste]}`}>
      <header><b>{v.nom} vers {LIEUX[depot.poste].toLowerCase()}</b><button type="button" onClick={fermer} aria-label="Annuler le déplacement"><Icone taille={18} d={FERMER} /></button></header>
      <div className={s.texte}>
        {pris.length ? <p>La {voiture(semaine[pris[0].id][jour].voiture)!.nom} y est déjà ({pris.map((t) => t.nom).join(", ")}). Libérez d’abord la place.</p> : libres.length ? <>
          <p>Qui s’en occupe ce jour-là ?</p>
          <div className={s.choix}>{libres.map((t) => {
            const a = semaine[t.id][jour];
            return <button key={t.id} type="button" onClick={() => {
              affecter(t.id, jour, jour, { voiture: v.id, tache: a.voiture === v.id ? a.tache : "Travaux", lieu: depot.poste, attente: a.voiture === v.id ? a.attente : undefined });
              // Les collègues déjà sur cette voiture la suivent.
              for (const o of EQUIPE) { const b = semaine[o.id][jour]; if (o.id !== t.id && b.voiture === v.id) affecter(o.id, jour, jour, { ...b, lieu: depot.poste }); }
              fermer();
            }}>{t.nom}<small>{a.voiture === v.id ? "déjà dessus" : `quitte ${voiture(a.voiture)?.nom ?? a.tache}`}</small></button>;
          })}</div></> : <p>Aucun technicien n’est présent ce jour-là.</p>}
      </div>
    </section>
  );
}

const plat = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/** La recherche : bureaux, agents, rubriques, voitures et documents. */
function trouver(q: string, noms: Record<SalleId, string>, o: { aller: (id: SalleId) => void; allerRubrique: (id: string) => void; documents: ReturnType<typeof useDocuments>; ouvrirDoc: (id: string) => void }) {
  const m = plat(q), va = (...t: string[]) => t.some((x) => plat(x).includes(m));
  return [
    ...SALLES.filter((x) => va(x.nom, noms[x.id])).map((x) => ({ nom: x.nom, sous: `Bureau de ${noms[x.id]}`, icone: x.icone, faire: () => o.aller(x.id) })),
    ...SALLES.flatMap((x) => x.rubriques.filter(([, n]) => va(n)).map(([id, n]) => ({ nom: n, sous: x.nom, icone: ICONES[id], faire: () => o.allerRubrique(id) }))),
    ...o.documents.filter((d) => va(d.resume, d.fichier, ...d.champs.map((c) => c.valeur))).map((d) => ({ nom: d.resume || d.fichier, sous: TYPES[d.type].nom, icone: DOC, faire: () => o.ouvrirDoc(d.id) })),
  ].filter((x, i, l) => l.findIndex((y) => y.nom === x.nom) === i);
}
