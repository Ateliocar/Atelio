"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icone, Pastille } from "@/components/anime";
import { EQUIPE } from "@/lib/atelier/donnees";
import { useReglages, type Activite } from "@/lib/atelier/reglages";
import { notifier } from "@/lib/bulles";
import { aAccepter, aCommander, accepter, accueillir, ANGLES, APRES, aRappeler, attendus, avecPieces, changer, CONTROLES_FIN, enAttente, estArrivee, ETAPES, euros, FORFAITS, FINI, lireEuros, memeCle, messagePret, phase, PHASES, plaqueLisible, pointsAVoir, pointsReleves, reste, sansPieces, secondes, statut, supprimer, terminer, total, travauxFinis, useDossiers, visibles, type Dossier, type EtapeId, type Metier } from "@/lib/comptoir/dossiers";
import Cle from "./Cle";
import { EtiquetteCle } from "./Etiquette";
import { Papier } from "./Papier";
import Pieces from "./Pieces";
import Photos from "./Photos";
import Remarques from "./Remarques";
import Signature from "./Signature";
import s from "./comptoir.module.css";

/** Une touche pour les signes les plus courants, le client précise ensuite. */
const SIGNES = ["Bruit", "Vibration", "Voyant allumé", "Freinage", "Démarrage", "Fuite", "Fumée", "Odeur"];
const COCHE = "M5 12.5l4.6 4.5L19 7.5";
const CROIX = "M6 6l12 12M18 6L6 18";
const rang = (e: Dossier["etape"]) => (e === "rendue" ? ETAPES.length : ETAPES.findIndex((x) => x.id === e));

/** Le comptoir : une plaque, les voitures présentes, et pour chacune une seule chose à faire à la fois. */
export default function Comptoir({ integre, depart = null }: { integre?: boolean; depart?: string | null }) {
  const dossiers = useDossiers(), { activite, garage } = useReglages();
  const [ouvert, setOuvert] = useState(depart);
  const dossier = dossiers.find((d) => d.id === ouvert);
  const haut = useRef<HTMLDivElement>(null);
  const aller = (id: string | null) => { setOuvert(id); haut.current?.scrollIntoView({ block: "start" }); };
  return (
    <div ref={haut} className={s.comptoir} data-integre={!!integre}>
      {dossier ? <Fiche key={dossier.id} d={dossier} activite={activite} garage={garage} fermer={() => aller(null)} /> : <Accueil dossiers={dossiers} activite={activite} ouvrir={aller} />}
    </div>
  );
}

function Accueil({ dossiers, activite, ouvrir }: { dossiers: Dossier[]; activite: Activite; ouvrir: (id: string) => void }) {
  const [plaque, setPlaque] = useState("");
  const [rendues, setRendues] = useState(false);
  const l = visibles(dossiers, activite), attendues = l.filter((d) => d.attendue), presentes = l.filter((d) => d.etape !== "rendue" && !d.attendue).sort((a, b) => rang(b.etape) - rang(a.etape)), parties = l.filter((d) => d.etape === "rendue").sort((a, b) => (b.rendue ?? 0) - (a.rendue ?? 0));
  const prevus = attendus(dossiers, activite), rappels = aRappeler(l);
  const entrer = (p: string) => {
    if (p.replace(/[^a-z0-9]/gi, "").length < 4) return;
    const r = accueillir(p, activite);
    if (!r.connue) notifier({ titre: "Atelio", texte: "Première visite de cette voiture. Remplissez la fiche une fois, elle sera reconnue ensuite." });
    ouvrir(r.id);
  };
  return (
    <div className={s.accueil}>
      <h1>Voitures</h1>
      <form className={s.plaque} onSubmit={(e) => { e.preventDefault(); entrer(plaque); }}>
        <span aria-hidden="true">F</span>
        <input value={plaque} onChange={(e) => setPlaque(e.target.value.toUpperCase())} onBlur={() => setPlaque((p) => plaqueLisible(p))} placeholder="AB-123-CD" aria-label="Plaque d’immatriculation" maxLength={12} autoComplete="off" autoCapitalize="characters" spellCheck={false} enterKeyHint="go" />
        <button type="submit" disabled={plaque.replace(/[^A-Z0-9]/g, "").length < 4}>Accueillir</button>
      </form>
      {prevus.length ? <div className={s.prevus}><span>Rendez-vous du jour</span>{prevus.map((x) => <button key={x.plaque} type="button" onClick={() => entrer(x.plaque)}>{x.voiture}</button>)}</div> : null}

      <h2>{presentes.length ? "Au garage" : "Aucune voiture au garage"}</h2>
      <ul className={s.liste}>{presentes.map((d) => <Rangee key={d.id} d={d} ouvrir={() => ouvrir(d.id)} />)}</ul>
      {attendues.length ? <><h2>Devis faits au téléphone</h2><ul className={s.liste}>{attendues.map((d) => <Rangee key={d.id} d={d} ouvrir={() => ouvrir(d.id)} />)}</ul></> : null}

      {rappels.length ? <>
        <h2>À rappeler</h2>
        <ul className={s.liste}>{rappels.map((r) => (
          <li key={r.dossier.id + r.cle} className={s.rappel}>
            <span className={s.qui}><b>{r.dossier.client}</b><small>{r.nom} de la {r.dossier.voiture}, {r.jour}</small></span>
            <button type="button" onClick={() => changer(r.dossier.id, { [r.cle]: undefined })}>C’est fait</button>
          </li>
        ))}</ul>
      </> : null}
      {parties.length ? <button type="button" className={s.discret} aria-expanded={rendues} onClick={() => setRendues(!rendues)}>{rendues ? "Masquer les voitures rendues" : `Voitures rendues (${parties.length})`}</button> : null}
      {rendues ? <ul className={s.liste}>{parties.map((d) => <Rangee key={d.id} d={d} ouvrir={() => ouvrir(d.id)} />)}</ul> : null}
    </div>
  );
}

function Rangee({ d, ouvrir }: { d: Dossier; ouvrir: () => void }) {
  const { texte, presse } = statut(d);
  return (
    <li>
      <button type="button" onClick={ouvrir} data-pret={d.etape === "paiement" || d.etape === "cles"}>
        {d.etape === "rendue" || !d.cle ? null : <Cle n={d.cle} />}
        <span className={s.qui}><b>{d.voiture || d.plaque}</b><small>{d.client || "Client à renseigner"}</small></span>
        <span className={s.etat}>{presse ? <em>{texte}</em> : texte}{d.attendue ? null : <i aria-hidden="true">{PHASES.map((p, i) => <u key={p.id} data-fait={i < phase(d.etape)} data-ici={i === phase(d.etape)} />)}</i>}</span>
        <Icone d="M9 5l7 7-7 7" />
      </button>
    </li>
  );
}

function Fiche({ d, activite, garage, fermer }: { d: Dossier; activite: Activite; garage: string; fermer: () => void }) {
  const [vue, setVue] = useState<EtapeId | null>(null);
  const [papier, setPapier] = useState(0), [acces, setAcces] = useState(false), [etiquette, setEtiquette] = useState(false);
  const titre = useRef<HTMLHeadingElement>(null), avant = useRef(d.etape);
  const finImpression = useCallback(() => setPapier(0), []);
  const n = rang(d.etape), montree = vue ?? (d.etape === "rendue" ? null : d.etape), i = montree ? rang(montree) : n;
  // Un devis fait au téléphone reste lisible avant l'arrivée de la voiture.
  const dejaDevis = d.accords.length > 0 && n < rang("devis"), attente = enAttente(d) && montree === "arrivee";
  const passee = i < n || (dejaDevis && montree === "devis"), iciVrai = phase(d.etape), ici = montree ? phase(montree) : iciVrai;
  const voisines = montree ? PHASES[ici].etapes.filter((e) => rang(e) <= n && !(d.attendue && e === "etat")) : [];
  // La fiche se corrige tant que les clés ne sont pas rendues ; l'état, tant que rien n'est signé.
  const fige = passee && (d.etape === "rendue" || !(montree === "arrivee" || (montree === "etat" && !d.signatureEtat && !d.accords.length)));
  useEffect(() => {
    if (avant.current === d.etape && !vue) return;
    avant.current = d.etape;
    setEtiquette(false);
    titre.current?.focus({ preventScroll: true });
    titre.current?.closest(`.${s.comptoir}`)?.scrollIntoView({ block: "start" });
  }, [d.etape, vue]);
  const maj = (x: Partial<Dossier>) => changer(d.id, x);
  const suite = (etape: Dossier["etape"], x: Partial<Dossier> = {}) => { setVue(null); maj({ ...x, etape }); };
  const props = { d, maj, suite, garage };
  const SOUS: Record<EtapeId, string> = { arrivee: "Fiche", etat: "État", devis: "Devis", travaux: "Travaux", controle: "Fin des travaux", paiement: "Paiement", cles: "Clés" };
  const TITRES: Record<EtapeId, string> = { arrivee: "Qui arrive ?", etat: "L’état de la voiture", devis: d.accords.length ? "Le complément de devis" : "Le devis", travaux: "Les travaux", controle: "La fin des travaux", paiement: "Le paiement", cles: "La remise des clés" };
  return (
    <div className={s.fiche}>
      <header>
        <button type="button" className={s.retour} onClick={fermer} aria-label="Revenir au comptoir"><Icone d="M15 5l-7 7 7 7" /></button>
        <div><b>{d.voiture || "Nouvelle voiture"}</b><small>{d.plaque}{d.client ? ` · ${d.client}` : ""}</small></div>
        <button type="button" className={`${s.discret} ${s.acces}`} aria-expanded={acces} onClick={() => setAcces(!acces)}>Compte client</button>
        {d.etape === "rendue" || !d.cle ? null : <button type="button" className={s.voirCle} aria-expanded={etiquette} title="Voir le QR code de la clé" onClick={() => setEtiquette(!etiquette)}><Cle n={d.cle} /></button>}
      </header>
      {acces ? <Acces d={d} /> : null}
      {etiquette && d.etape !== "rendue" ? <EtiquetteCle n={d.cle} /> : null}
      <ol className={s.etapes} aria-label="Étapes">
        {PHASES.map((p, k) => (
          <li key={p.id} data-fait={k < iciVrai || (dejaDevis && k === 1)} data-ici={k === ici}>
            <button type="button" disabled={k > iciVrai && !(dejaDevis && k === 1)} aria-current={k === ici ? "step" : undefined} onClick={() => setVue(k === iciVrai ? null : p.etapes[0])}><i>{k < iciVrai || (dejaDevis && k === 1) ? <Icone d={COCHE} taille={14} /> : k + 1}</i><span>{p.nom}</span></button>
          </li>
        ))}
      </ol>
      <section key={montree ?? "rendue"} className={s.carte}>
        <h1 ref={titre} tabIndex={-1}>{attente ? "En attente de la voiture" : montree ? TITRES[montree] : "Clés rendues"}</h1>
        {voisines.length > 1 ? <Choix nom="Partie" valeurs={voisines.map((e): [EtapeId, string] => [e, SOUS[e]])} valeur={montree!} choisir={(e) => setVue(e === d.etape ? null : e)} /> : null}
        <fieldset disabled={fige}>
          {attente ? <Attendue d={d} /> : null}
          {montree === "arrivee" && !attente ? <Arrivee {...props} passee={passee} choix={activite === "deux"} annuler={() => { fermer(); supprimer(d.id); }} /> : null}
          {montree === "etat" ? <Etat {...props} passee={passee} /> : null}
          {montree === "devis" ? <Devis {...props} passee={passee} /> : null}
          {montree === "travaux" ? <Travaux {...props} passee={passee} /> : null}
          {montree === "controle" ? <Controle {...props} passee={passee} /> : null}
          {montree === "paiement" ? <Paiement {...props} passee={passee} /> : null}
          {montree === "cles" ? <Cles {...props} passee={passee} /> : null}
        </fieldset>
        {passee ? <button type="button" className={s.fort} onClick={() => setVue(null)}>{d.etape === "rendue" ? "Fermer" : "Revenir à l’étape en cours"}</button> : null}
        {montree === null ? <Rendue {...props} imprimer={() => setPapier((x) => x + 1)} fermer={fermer} /> : null}
      </section>
      {papier ? <Papier key={papier} d={d} garage={garage} fini={finImpression} /> : null}
    </div>
  );
}

/** Le devis est accepté au téléphone : on commande les pièces, puis la voiture arrive. */
function Attendue({ d }: { d: Dossier }) {
  return (
    <div className={s.corps}>
      <Lignes d={d} />
      <h2 className={s.sousTitre}>Pièces</h2>
      <Pieces d={d} ajout />
      <div className={s.actions}><button type="button" className={s.fort} onClick={() => estArrivee(d)}>La voiture est là</button></div>
    </div>
  );
}

/** Le lien du compte client : sa voiture, son suivi, son justificatif d'entretien. */
function Acces({ d }: { d: Dossier }) {
  const chemin = `/suivi?code=${d.code}`;
  const copier = async () => { const t = `Suivez votre ${d.voiture} ici : ${location.origin}${chemin}`; try { await navigator.clipboard.writeText(t); notifier({ titre: "Atelio", texte: "Lien copié. Envoyez-le à votre client." }); } catch { notifier({ titre: "Atelio", texte: t }); } };
  return <div className={s.message}><p>Code de suivi <b>{d.code}</b></p><button type="button" onClick={copier}>Copier le lien</button><a href={chemin}>Voir son compte</a></div>;
}

type P = { d: Dossier; maj: (x: Partial<Dossier>) => void; suite: (e: Dossier["etape"], x?: Partial<Dossier>) => void; garage: string; passee?: boolean };

function Choix<T extends string>({ nom, valeurs, valeur, choisir }: { nom: string; valeurs: [T, string][]; valeur?: NoInfer<T>; choisir: (v: NoInfer<T>) => void }) {
  return <div className={s.choix} role="group" aria-label={nom} data-onglets>{valeurs.map(([v, t]) => <button key={v} type="button" aria-pressed={valeur === v} onClick={() => choisir(v)}>{t}</button>)}<Pastille /></div>;
}
function Coches({ liste, oui, basculer }: { liste: { id: string; nom: string; sous?: string }[]; oui: (id: string) => boolean; basculer: (id: string) => void }) {
  return <ul className={s.coches}>{liste.map((x) => <li key={x.id}><button type="button" role="checkbox" aria-checked={oui(x.id)} onClick={() => basculer(x.id)}><i>{oui(x.id) ? <Icone d={COCHE} taille={18} /> : null}</i><span>{x.nom}</span>{x.sous ? <small>{x.sous}</small> : null}</button></li>)}</ul>;
}

function Arrivee({ d, maj, suite, passee, choix, annuler }: P & { choix: boolean; annuler: () => void }) {
  const prise = memeCle(useDossiers(), d), connue = !!(d.plaque.trim() && d.voiture.trim() && d.client.trim()), pret = connue && d.cle > 0 && !prise;
  return (
    <form className={s.corps} onSubmit={(e) => { e.preventDefault(); if (pret && !passee) suite("etat"); }}>
      {choix && !passee ? <Choix<Metier> nom="Type de travail" valeurs={[["generaliste", "Entretien courant"], ["collection", "Collection"]]} valeur={d.metier} choisir={(metier) => maj({ metier })} /> : null}
      <div className={s.champs}>
        <label className="f">Voiture<input value={d.voiture} onChange={(e) => maj({ voiture: e.target.value })} placeholder="Marque et modèle" maxLength={60} /></label>
        <label className="f">Plaque<input value={d.plaque} onChange={(e) => maj({ plaque: e.target.value.toUpperCase() })} maxLength={12} /></label>
        <label className="f">Client<input value={d.client} onChange={(e) => maj({ client: e.target.value })} placeholder="Nom" autoComplete="off" maxLength={60} /></label>
        <label className="f">Téléphone<input type="tel" value={d.tel} onChange={(e) => maj({ tel: e.target.value })} autoComplete="off" maxLength={24} /></label>
        <label className="f">E-mail<input type="email" value={d.mail ?? ""} onChange={(e) => maj({ mail: e.target.value })} autoComplete="off" maxLength={80} /></label>
        {d.attendue ? null : <label className="f">Numéro de clé<input value={d.cle || ""} inputMode="numeric" onChange={(e) => maj({ cle: +e.target.value.replace(/\D/g, "").slice(0, 3) })} aria-describedby={prise ? "cle-prise" : undefined} />{prise ? <span id="cle-prise" className={s.alerte} role="alert">Déjà pris par la {prise.voiture || prise.plaque}</span> : null}</label>}
      </div>
      <label className="f">Que faut-il faire ?<input value={d.demande} onChange={(e) => maj({ demande: e.target.value })} placeholder={d.metier === "collection" ? "Restaurer les bas de caisse" : "Vidange, diagnostic"} maxLength={160} /></label>
      <div className="f">
        <label htmlFor="ressenti">Ce que le client a remarqué</label>
        <div className={s.signes}>{SIGNES.map((x) => <button key={x} type="button" onClick={() => maj({ ressenti: [d.ressenti?.trim(), x].filter(Boolean).join(", ") })}>{x}</button>)}</div>
        <textarea id="ressenti" rows={2} value={d.ressenti ?? ""} onChange={(e) => maj({ ressenti: e.target.value })} placeholder="Avec ses mots : quand, où, depuis combien de temps" maxLength={400} />
      </div>
      {passee ? null : <div className={s.actions}><button type="submit" className={s.fort} disabled={!pret}>Continuer</button>{d.accords.length ? null : <button type="button" className={s.discret} disabled={!connue} onClick={() => suite("devis", { attendue: true, cle: 0 })}>La voiture n’est pas là, faire le devis</button>}<button type="button" className={s.discret} onClick={annuler}>Annuler l’arrivée</button></div>}
    </form>
  );
}

function Etat({ d, maj, suite, passee }: P) {
  // Le devis accepté avant l'arrivée ne couvre pas l'état : le client le signe alors ici.
  const collection = d.metier === "collection", signer = collection || d.attendue === false;
  return (
    <div className={s.corps}>
      {passee ? null : <p className={s.note}>Attachez l’étiquette <b>{d.cle}</b> aux clés, puis déposez-les au tableau.</p>}
      <Photos dossier={d.id} angles={ANGLES[d.metier]} />
      <div className={s.champs}>
        <label className="f">Kilométrage<input value={d.km} inputMode="numeric" onChange={(e) => maj({ km: e.target.value })} placeholder="km" maxLength={14} /></label>
        <div className="f"><span>Carburant</span><Choix nom="Carburant" valeurs={["Vide", "1/4", "1/2", "3/4", "Plein"].map((x): [string, string] => [x, x])} valeur={d.carburant} choisir={(carburant) => maj({ carburant })} /></div>
      </div>
      <label className="f">Déjà abîmé<input value={d.degats} onChange={(e) => maj({ degats: e.target.value })} placeholder="Rayure aile avant droite" maxLength={300} /></label>
      {collection ? <label className="f">Objets laissés dans la voiture<input value={d.objets} onChange={(e) => maj({ objets: e.target.value })} placeholder="Carnet d’entretien, roue de secours" maxLength={300} /></label> : null}
      {/* En entretien courant, le client ne signe qu'une fois : l'état et le devis ensemble. */}
      {signer ? <Signature nom={d.client} valeur={d.signatureEtat} signer={(signatureEtat) => maj({ signatureEtat })} /> : null}
      {passee ? null : <div className={s.actions}><button type="button" className={s.fort} disabled={signer && !d.signatureEtat} onClick={() => suite(d.accords.length ? "travaux" : "devis")}>{d.accords.length ? "Commencer les travaux" : "Passer au devis"}</button></div>}
    </div>
  );
}

function Devis({ d, maj, suite, passee }: P) {
  const [nom, setNom] = useState(""), [prix, setPrix] = useState("");
  const [signature, setSignature] = useState<string>();
  const [acompte, setAcompte] = useState<"non" | "oui">();
  const collection = d.metier === "collection", somme = aAccepter(d), nouvelles = d.lignes.filter((l) => !l.ok), trente = Math.round(somme * 0.3);
  const ajouter = (n: string, eur: number) => { const id = `${Date.now().toString(36)}${d.lignes.length}`; setSignature(undefined); maj({ lignes: [...d.lignes, { id, nom: n, eur }], pieces: avecPieces(d, id, n) }); };
  const saisir = () => { if (!nom.trim()) return; ajouter(nom.trim(), lireEuros(prix)); setNom(""); setPrix(""); };
  // Un prix modifié après la signature n'est plus celui que le client a accepté.
  const modifier = (id: string, x: Partial<Dossier["lignes"][number]> | null) => { setSignature(undefined); maj(x ? { lignes: d.lignes.map((l) => (l.id === id ? { ...l, ...x } : l)) } : { lignes: d.lignes.filter((l) => l.id !== id), pieces: sansPieces(d, [id]) }); };
  const montant = acompte === "oui" ? trente : 0, choisi = !collection || !!acompte, pret = somme > 0 && nouvelles.every((l) => l.eur > 0) && choisi;
  const restants = FORFAITS.filter(([n]) => !d.lignes.some((l) => l.nom === n));
  const accord = (a: { signature?: string; telephone?: boolean }) => { accepter(d, a, montant); notifier({ titre: "Atelio", texte: aCommander(d).length ? "Devis accepté. Vous pouvez commander les pièces." : d.attendue ? "Devis accepté." : `Devis accepté, la ${d.voiture} passe en travaux.` }); };
  if (passee) return <div className={s.corps}><Lignes d={d} />{d.accords.map((a) => <p key={a.le} className={s.note}>{a.telephone ? "Accord donné au téléphone" : "Signé"} le {new Date(a.le).toLocaleDateString("fr-FR")}, {euros(a.eur)}</p>)}</div>;
  return (
    <div className={s.corps}>
      {collection ? null : <div className={s.forfaits} role="group" aria-label="Forfaits">{restants.map(([n, eur]) => <button key={n} type="button" onClick={() => ajouter(n, eur)}>{n}<small>{euros(eur)}</small></button>)}</div>}
      {nouvelles.length ? <ul className={s.lignes}>{nouvelles.map((l) => (
        <li key={l.id}><span>{l.nom}</span><Prix eur={l.eur} nom={l.nom} changer={(eur) => modifier(l.id, { eur })} /><button type="button" onClick={() => modifier(l.id, null)} aria-label={`Retirer ${l.nom}`}><Icone d={CROIX} taille={16} /></button></li>
      ))}</ul> : null}
      <form className={s.ajout} onSubmit={(e) => { e.preventDefault(); saisir(); }}>
        <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder={collection ? "Une étape des travaux" : "Autre travail"} aria-label="Travail à ajouter" maxLength={80} />
        <input value={prix} onChange={(e) => setPrix(e.target.value)} inputMode="decimal" placeholder="€" aria-label="Prix TTC" maxLength={10} />
        <button type="submit" disabled={!nom.trim()}>Ajouter</button>
      </form>
      {nouvelles.length || d.pieces?.length ? <><h2 className={s.sousTitre}>Pièces à commander</h2><Pieces d={d} ajout devis /></> : null}
      {somme ? <p className={s.total}><span>{d.accords.length ? "Complément TTC" : "Total TTC"}</span><b>{euros(somme)}</b></p> : null}
      {somme && collection ? <Choix nom="Acompte reçu" valeurs={[["non", "Sans acompte"], ["oui", `Acompte reçu : ${euros(trente)}`]]} valeur={acompte} choisir={setAcompte} /> : null}
      {pret ? <>
        <p className={s.note}>{collection || d.accords.length || d.attendue ? "Le client accepte ces travaux et ce prix." : "Le client accepte ces travaux, ce prix, et l’état de la voiture noté à l’arrivée."}</p>
        <Signature nom={d.client} valeur={signature} signer={setSignature} />
        <div className={s.actions}><button type="button" className={s.fort} disabled={!signature} onClick={() => accord({ signature })}>Valider le devis</button><button type="button" className={s.discret} onClick={() => accord({ telephone: true })}>Accord donné au téléphone</button></div>
      </> : null}
      {d.accords.length || d.lignes.some((l) => l.ok) ? <button type="button" className={s.discret} onClick={() => suite("travaux", { lignes: d.lignes.filter((l) => l.ok), pieces: sansPieces(d, nouvelles.map((l) => l.id)) })}>Reprendre les travaux sans complément</button> : null}
    </div>
  );
}

function Prix({ eur, nom, changer: ecrire }: { eur: number; nom: string; changer: (n: number) => void }) {
  const [t, setT] = useState(eur ? String(eur).replace(".", ",") : "");
  return <label className={s.prix}><input value={t} inputMode="decimal" aria-label={`Prix de ${nom}`} onChange={(e) => { setT(e.target.value); ecrire(lireEuros(e.target.value)); }} maxLength={10} />€</label>;
}
function Lignes({ d }: { d: Dossier }) {
  return <ul className={s.lignes}>{d.lignes.filter((l) => l.ok).map((l) => <li key={l.id}><span>{l.nom}</span><b>{euros(l.eur)}</b></li>)}<li><span>Total TTC</span><b>{euros(total(d))}</b></li></ul>;
}

function Travaux({ d, maj, suite, passee }: P) {
  const reste = d.lignes.filter((l) => !l.fait).length;
  return (
    <div className={s.corps}>
      {d.ressenti ? <p className={s.note}>Le client a remarqué : {d.ressenti}</p> : null}
      <Coches liste={d.lignes} oui={(id) => !!d.lignes.find((l) => l.id === id)?.fait} basculer={(id) => maj({ lignes: d.lignes.map((l) => (l.id === id ? { ...l, fait: !l.fait } : l)) })} />
      {d.pieces?.length || d.achats?.length ? <><h2 className={s.sousTitre}>Pièces</h2><Pieces d={d} ajout={!passee} /></> : null}
      <div className="f"><span>Qui s’en occupe ?</span><Choix nom="Technicien" valeurs={EQUIPE.filter((t) => t.metier !== "direction").map((t): [string, string] => [t.id, t.nom.split(" ")[0]])} valeur={d.technicien} choisir={(technicien) => maj({ technicien })} /></div>
      <Releves d={d} fige={passee} chiffrer={(p) => { const id = `p${Date.now().toString(36)}`; suite("devis", { points: { ...d.points, [p]: { ...d.points[p], devis: true } }, pieces: avecPieces(d, id, p), lignes: [...d.lignes, { id, nom: p, eur: FORFAITS.find(([n]) => n === p)?.[1] ?? 0 }] }); }} />
      <Remarques d={d} par="Comptoir" fige={passee} chiffrer={(r) => suite("devis", { remarques: d.remarques.filter((x) => x.id !== r.id), lignes: [...d.lignes, { id: r.id, nom: r.texte, eur: 0 }] })} />
      {passee ? null : <div className={s.actions}><button type="button" className={s.fort} disabled={!!reste} onClick={() => suite("controle", d.chrono ? { temps: secondes(d), chrono: undefined } : {})}>Travaux terminés</button><button type="button" className={s.discret} onClick={() => suite("devis")}>Ajouter au devis</button></div>}
    </div>
  );
}

/** Ce que le collaborateur a relevé et qui n'est pas bon. Les points bons ne s'affichent pas. */
function Releves({ d, chiffrer, fige }: { d: Dossier; chiffrer: (point: string) => void; fige?: boolean }) {
  const l = pointsAVoir(d), n = pointsReleves(d).length;
  if (!n) return null;
  if (!l.length) return <p className={s.note}>{n} points contrôlés, tout est bon.</p>;
  return <ul className={s.remarques}>{l.map((p) => {
    const x = d.points[p];
    // eslint-disable-next-line @next/next/no-img-element
    return <li key={p} data-etat={x.etat}>{d.photos[p] ? <img src={d.photos[p]} alt="" /> : null}<p>{p}<small>{x.etat === "changer" ? "À faire" : "À surveiller"}{x.note ? ` · ${x.note}` : ""}</small></p>{x.devis ? <small>Dans le devis</small> : fige ? null : <button type="button" onClick={() => chiffrer(p)}>Ajouter au devis</button>}</li>;
  })}</ul>;
}

function Controle({ d, maj, suite, passee }: P) {
  const l = CONTROLES_FIN[d.metier];
  return (
    <div className={s.corps}>
      <Coches liste={l.map((c) => ({ id: c, nom: c }))} oui={(id) => !!d.controles[id]} basculer={(id) => { if (id !== FINI || travauxFinis(d)) maj({ controles: { ...d.controles, [id]: !d.controles[id] } }); }} />
      {d.metier === "collection" ? <Photos dossier={d.id} angles={APRES} /> : null}
      {passee ? null : <div className={s.actions}><button type="button" className={s.fort} disabled={!l.every((c) => d.controles[c])} onClick={() => terminer(d)}>Prévenir le client</button><button type="button" className={s.discret} onClick={() => suite("travaux")}>Retour aux travaux</button></div>}
    </div>
  );
}

function Paiement({ d, suite, garage, passee }: P) {
  const du = reste(d), [mode, setMode] = useState<string>();
  const texte = messagePret(d, garage), numero = d.tel.replace(/[^\d+]/g, "");
  const copier = async () => { try { await navigator.clipboard.writeText(texte); notifier({ titre: "Atelio", texte: "Message copié." }); } catch { notifier({ titre: "Atelio", texte }); } };
  if (passee) return <div className={s.corps}><Lignes d={d} />{d.paiement ? <p className={s.note}>{euros(d.paiement.eur)} réglés, {d.paiement.mode.toLowerCase()}</p> : null}</div>;
  return (
    <div className={s.corps}>
      {d.prevenu && (d.prevenu.sms || d.prevenu.mail) ? <p className={s.note}>Client prévenu par {[d.prevenu.sms && "SMS", d.prevenu.mail && "e-mail"].filter(Boolean).join(" et ")} à {new Date(d.prevenu.le).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}. <b>Simulation : aucun message n’est parti.</b></p> : null}
      <div className={s.message}><p>{texte}</p>{numero.length >= 10 ? <a href={`sms:${numero}?body=${encodeURIComponent(texte)}`}>Ouvrir le SMS</a> : null}<button type="button" onClick={copier}>Copier</button></div>
      <Lignes d={d} />
      {d.acompte ? <p className={s.note}>Acompte déjà reçu : {euros(d.acompte)}</p> : null}
      <p className={s.total}><span>À régler</span><b>{euros(du)}</b></p>
      {du ? <Choix nom="Moyen de paiement" valeurs={["Carte", "Espèces", "Virement", "En ligne"].map((x): [string, string] => [x, x])} valeur={mode} choisir={setMode} /> : null}
      <div className={s.actions}><button type="button" className={s.fort} disabled={!!du && !mode} onClick={() => suite("cles", du ? { paiement: { mode: mode!, eur: du, le: Date.now() } } : {})}>{du ? "Paiement reçu" : "Rien à régler, continuer"}</button></div>
    </div>
  );
}

function Cles({ d, maj, suite, passee }: P) {
  const [retiree, setRetiree] = useState(false);
  return (
    <div className={s.corps}>
      {passee ? null : <p className={s.note}>Reprenez les clés numéro <b>{d.cle}</b>.</p>}
      {d.objets ? <p className={s.note}>À rendre aussi : {d.objets}</p> : null}
      <div className={s.champs}><label className="f">Kilométrage au départ<input value={d.kmSortie} inputMode="numeric" onChange={(e) => maj({ kmSortie: e.target.value })} placeholder={d.km || "km"} maxLength={14} /></label></div>
      <Signature nom={d.client} valeur={d.signatureCles} signer={(signatureCles) => maj({ signatureCles })} />
      {passee ? null : <Coches liste={[{ id: "etiquette", nom: `J’ai retiré l’étiquette QR numéro ${d.cle}` }]} oui={() => retiree} basculer={() => setRetiree(!retiree)} />}
      {passee ? null : <div className={s.actions}><button type="button" className={s.fort} disabled={!d.signatureCles || !retiree} onClick={() => {
        const an = new Date(); an.setFullYear(an.getFullYear() + 1);
        suite("rendue", { rendue: Date.now(), ...(d.metier === "generaliste" ? { entretien: an.toLocaleDateString("sv") } : {}) });
      }}>Rendre les clés</button></div>}
    </div>
  );
}

function Rendue({ d, maj, imprimer, fermer }: P & { imprimer: () => void; fermer: () => void }) {
  return (
    <div className={s.corps}>
      <p className={s.note}>La voiture a été rendue à {d.client}{d.rendue ? ` le ${new Date(d.rendue).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}` : ""}.</p>
      {d.metier === "generaliste" ? <div className={s.champs}>
        <label className="f">Rappeler pour l’entretien<input type="date" value={d.entretien ?? ""} onChange={(e) => maj({ entretien: e.target.value || undefined })} /></label>
        <label className="f">Rappeler pour le contrôle technique<input type="date" value={d.controleTechnique ?? ""} onChange={(e) => maj({ controleTechnique: e.target.value || undefined })} /></label>
      </div> : null}
      <div className={s.actions}><button type="button" className={s.fort} onClick={fermer}>Client suivant</button><button type="button" className={s.discret} onClick={imprimer}>{d.metier === "collection" ? "Imprimer le dossier complet" : "Imprimer le dossier"}</button></div>
    </div>
  );
}
