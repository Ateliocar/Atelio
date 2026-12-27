"use client";

import { useEffect, useRef, useState } from "react";
import Pieces from "@/components/comptoir/Pieces";
import { ACCEPTES, lireFichier } from "@/lib/atelier/documents";
import { useReglages } from "@/lib/atelier/reglages";
import { compter, lireListe, quandLivre, ranger, retirer, stock, useSuivi } from "@/lib/atelier/suivi";
import { aCommander, enRoute, useDossiers, visibles, type Achat, type Dossier } from "@/lib/comptoir/dossiers";
import { deposer, mettreDans, reconnues, sansVoiture, useFactures } from "@/lib/comptoir/factures";
import { notifier } from "@/lib/bulles";
import s from "./espace.module.css";

const plusieurs = (n: number) => `${n} pièce${n > 1 ? "s" : ""}`;

/** Ranger une pièce : la même saisie sert à remplir le stock au départ, puis à chaque arrivage. */
export function SaisieStock() {
  const suivi = useSuivi(), [nom, setNom] = useState(""), [q, setQ] = useState("1"), [seuil, setSeuil] = useState("");
  const premier = useRef<HTMLInputElement>(null), fichier = useRef<HTMLInputElement>(null);
  const connues = suivi.pieces ? stock(suivi, 0) : [], n = parseInt(q, 10), pret = !!nom.trim() && n > 0;
  const ajouter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pret) return;
    ranger([{ nom, q: n, seuil: seuil ? parseInt(seuil, 10) || 0 : undefined }]);
    setNom(""); setQ("1"); setSeuil("");
    premier.current?.focus();
  };
  const importer = async (f?: File) => {
    if (!f) return;
    const l = lireListe(await f.text());
    if (l.length) ranger(l);
    notifier({ titre: "Pièces", texte: l.length ? `${plusieurs(l.length)} de la liste ${l.length > 1 ? "sont rangées" : "est rangée"} dans le stock.` : "Aucune pièce trouvée. Il faut une pièce par ligne, avec son nom puis sa quantité." });
  };
  return (
    <>
      <form className={s.ranger} onSubmit={ajouter}>
        <label>Pièce<input ref={premier} value={nom} onChange={(e) => setNom(e.target.value)} list="pieces-connues" placeholder="Filtre à huile Clio IV" maxLength={80} autoComplete="off" /></label>
        <label>Quantité<input value={q} onChange={(e) => setQ(e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={4} /></label>
        <label>Alerte sous<input value={seuil} onChange={(e) => setSeuil(e.target.value.replace(/\D/g, ""))} inputMode="numeric" maxLength={4} placeholder="1" /></label>
        <button type="submit" className={s.fort} disabled={!pret}>Ranger</button>
        <datalist id="pieces-connues">{connues.map((a) => <option key={a.nom} value={a.nom} />)}</datalist>
      </form>
      <p className={s.liens} data-pres>
        <button type="button" onClick={() => fichier.current?.click()}>Importer une liste (CSV)</button>
        <input ref={fichier} type="file" accept=".csv,.txt" hidden onChange={(e) => { importer(e.target.files?.[0]); e.target.value = ""; }} />
      </p>
    </>
  );
}

/** Ce qu'il y a en stock, le plus bas d'abord. Une pièce qui sort : moins un. Une pièce qui arrive : on la range. */
export function ListeStock() {
  const suivi = useSuivi(), [cherche, setCherche] = useState("");
  const tout = stock(suivi, 0), simple = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const l = tout.filter((a) => simple(a.nom).includes(simple(cherche.trim()))).sort((a, b) => +(b.etat === "bas") - +(a.etat === "bas") || a.nom.localeCompare(b.nom, "fr"));
  return (
    <>
      {tout.length > 6 ? <input type="search" className={s.cherche} value={cherche} onChange={(e) => setCherche(e.target.value)} placeholder="Chercher une pièce" aria-label="Chercher une pièce" /> : null}
      <ul className={s.stock}>
        {l.map((a) => <li key={a.nom} data-bas={a.etat === "bas"}>
          <span><b>{a.nom}</b><small>{[a.etat === "bas" ? "Stock bas" : a.etat === "commande" ? `Commandée, arrive ${quandLivre(a.livraison!)}` : "", a.reserve ? `${a.reserve} en plus, réservée${a.reserve > 1 ? "s" : ""} pour un devis` : ""].filter(Boolean).join(" · ")}</small></span>
          {a.dispo === 0 && !a.reserve ? <button type="button" className={s.oter} onClick={() => retirer(a.nom)} aria-label={`Retirer ${a.nom} de la liste`}>Retirer</button> : null}
          <div role="group" aria-label={`Quantité de ${a.nom}`}><button type="button" onClick={() => compter(a.nom, -1)} disabled={a.dispo === 0} aria-label="Une de moins">−</button><output>{a.dispo}</output><button type="button" onClick={() => compter(a.nom, 1)} aria-label="Une de plus">+</button></div>
        </li>)}
      </ul>
      {l.length ? null : <p className={s.rien}>{tout.length ? "Aucune pièce de ce nom en stock." : "Le stock est vide. Rangez votre première pièce ci-dessus."}</p>}
    </>
  );
}

/** Le stock, pour les garages qui en ont un. Les autres commandent tout à la demande et n'ont rien à remplir ici. */
export function MonStock() {
  const { pieces } = useSuivi();
  return (
    <details className={s.autres} open={!!pieces?.length || undefined}>
      <summary>Mon stock</summary>
      <p className={s.aide}>Facultatif, pour les pièces que vous gardez d’avance. Rangez-les ici à chaque arrivage.</p>
      <div data-plein><SaisieStock />{pieces?.length ? <ListeStock /> : null}</div>
    </details>
  );
}

/** Déposer une facture : Atelio lit la plaque et range tout seul. S'il ne sait pas, il demande. */
export function Factures() {
  const factures = useFactures(), { activite } = useReglages(), dossiers = visibles(useDossiers(), activite).filter((d) => d.etape !== "rendue");
  const [lecture, setLecture] = useState(0), champ = useRef<HTMLInputElement>(null), arret = useRef<AbortController>(null);
  useEffect(() => () => arret.current?.abort(), []);
  const lire = async (l: File[]) => {
    arret.current ??= new AbortController();
    setLecture((n) => n + l.length);
    for (const f of l) {
      try {
        const { lu } = await lireFichier(f, arret.current.signal);
        deposer(f.name, lu, /^text\/|\.(csv|txt)$/i.test(f.type || f.name) ? await f.text() : "");
      } catch (e) { if (arret.current.signal.aborted) return; notifier({ titre: "Pièces", texte: (e as Error).message }); }
      setLecture((n) => n - 1);
    }
  };
  return (
    <>
      <input ref={champ} type="file" hidden multiple accept={ACCEPTES} onChange={(e) => { lire([...(e.target.files ?? [])]); e.target.value = ""; }} />
      <button type="button" className={s.depot} aria-busy={lecture > 0} onClick={() => champ.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); lire([...e.dataTransfer.files]); }}>
        {lecture ? <u aria-hidden="true" /> : null}<b>{lecture ? "Lecture de la facture…" : "Déposer une facture de pièces"}</b><span>Une photo ou un PDF. Elle se range dans la voiture dont la plaque est écrite dessus.</span>
      </button>
      {factures.map((a) => <Question key={a.id} a={a} dossiers={dossiers} />)}
    </>
  );
}

function Question({ a, dossiers }: { a: Achat; dossiers: Dossier[] }) {
  const [q, setQ] = useState(""), t = q.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  // Les voitures qui attendent ces pièces d'abord, puis celles qui attendent quelque chose.
  const poids = (d: Dossier) => reconnues(d, a.pieces).length * 10 + +(enRoute(d).length > 0);
  const l = dossiers.filter((d) => `${d.voiture}${d.client}${d.plaque}`.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "").includes(t)).sort((x, y) => poids(y) - poids(x));
  return (
    <section className={s.question}>
      <h2>Cette facture, c’est pour quelle voiture ?</h2>
      <p>{[a.magasin || a.fichier, a.date, a.montant && `${a.montant} HT`].filter(Boolean).join(" · ")}{a.pieces ? <small>{a.pieces.slice(0, 160)}</small> : null}</p>
      {dossiers.length > 5 ? <input type="search" className={s.cherche} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Plaque ou nom du client" aria-label="Plaque ou nom du client" /> : null}
      <ul>{l.slice(0, 5).map((d) => <li key={d.id}><button type="button" onClick={() => mettreDans(d, a)}><b>{d.voiture || d.plaque}</b><small>{d.client} · {d.plaque}</small></button></li>)}</ul>
      <button type="button" className={s.oter} onClick={() => sansVoiture(a)}>Pour aucune voiture</button>
    </section>
  );
}

/** Les pièces, voiture par voiture : ce qu'il faut commander, puis ce qui est en route. */
export default function PagePieces({ aller }: { aller: (r: string, dossier?: string) => void }) {
  const { activite } = useReglages(), l = visibles(useDossiers(), activite).filter((d) => d.etape !== "rendue" && d.etape !== "devis");
  const voulues = l.filter((d) => aCommander(d).length), route = l.filter((d) => !aCommander(d).length && enRoute(d).length);
  const groupe = (titre: string, x: Dossier[]) => x.length ? <section><h2 className={s.titre}>{titre}</h2><ul className={s.parVoiture}>{x.map((d) => <li key={d.id}><header><b>{d.voiture}</b><button type="button" onClick={() => aller("recep", d.id)}>Ouvrir la voiture</button></header><Pieces d={d} /></li>)}</ul></section> : null;
  return (
    <div className={s.etroit}>
      <h1>Pièces</h1>
      <Factures />
      {voulues.length + route.length ? null : <p className={s.rien} style={{ marginTop: 20 }}>Rien à commander. Les pièces s’ajoutent toutes seules quand vous faites un devis.</p>}
      {groupe("À commander", voulues)}
      {groupe("En route, à la prochaine tournée", route)}
      <MonStock />
    </div>
  );
}
