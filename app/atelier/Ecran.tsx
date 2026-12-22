"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Atelier3D from "@/components/atelier3d/Atelier3D";
import type { Cible, MoteurAtelier } from "@/components/atelier3d/moteur";
import Marque from "@/components/Marque";
import Planning from "@/components/Planning";
import { demander, visitesDuJour, type Echange } from "@/lib/atelier/agents";
import { EQUIPE, JOURS, LIEUX, situation, VOITURES } from "@/lib/atelier/donnees";
import { usePlanning } from "@/lib/atelier/planning";
import { salle as trouverSalle, SALLES, type SalleId } from "@/lib/atelier/salles";
import s from "./atelier.module.css";

type Message = { de: SalleId | "moi"; texte: string };
const pause = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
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
  const occupe = useRef(false);
  const panneau = useRef<HTMLElement>(null);
  const contexte = useRef({ semaine, jour });
  contexte.current = { semaine, jour };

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
    const e = demander(id, question, { semaine, jour });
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
  const presents = sit.techniciens.filter((t) => t.aff.lieu !== "absent").length;
  const salle = ouverte ? trouverSalle(ouverte) : null;
  const proche = ouverte === "atelier" || ouverte === "clients" || !!fiche;
  const suivre = (id: string) => (el: HTMLElement | null) => { moteur?.suivre(id, el); };

  return (
    <div className={s.page} data-ouvert={!!salle}>
      <Atelier3D
        className={s.scene}
        semaine={semaine}
        jour={jour}
        vue={ouverte ?? "ensemble"}
        marge={salle ? (etroit ? { bas: 0.56 } : { droite: ouverte === "planning" ? 0.5 : 0.34 }) : etroit ? { bas: 0.02 } : { bas: 0.1 }}
        auPret={setMoteur}
        auClic={(c) => {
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
          {proche ? sit.techniciens.filter((t) => t.aff.lieu !== "absent").map((t) => (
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
          {salle.id === "atelier" ? <Postes sit={sit} choisir={(id) => setFiche({ type: "voiture", id })} /> : null}
          <Discussion salle={salle.id} fil={fils[salle.id] ?? []} enRoute={enRoute} poser={(q) => poser(salle.id, q)} />
          <section>
            <h2>Rubriques de cette salle</h2>
            <div className={s.liens}>{salle.rubriques.map(([id, nom]) => <a key={id} href={`/direction?sec=${id}`}>{nom}<span aria-hidden="true">→</span></a>)}</div>
          </section>
          <Echanges salle={salle.id} contexte={{ semaine, jour }} />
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

function Postes({ sit, choisir }: { sit: ReturnType<typeof situation>; choisir: (id: string) => void }) {
  return (
    <section>
      <h2>Voitures ce jour-là</h2>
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
