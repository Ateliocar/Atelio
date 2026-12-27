"use client";

import { useRef, useState } from "react";
import AppelDemarrage from "@/components/AppelDemarrage";
import { Compteur } from "@/components/anime";
import { notifier } from "@/lib/bulles";
import s from "./demarrage.module.css";

type Lu = { fichier: string; lignes: number; total: number | null };

/** Lit un export CSV : nombre de factures et total, si une colonne de montant est reconnue. */
function lireCsv(texte: string): { lignes: number; total: number | null } {
  const l = texte.split(/\r?\n/).filter((x) => x.trim());
  if (l.length < 2) return { lignes: 0, total: null };
  const sep = [";", "\t", ","].sort((a, b) => l[0].split(b).length - l[0].split(a).length)[0];
  const couper = (x: string) => [...x.matchAll(new RegExp(`(?:^|${sep})("(?:[^"]|"")*"|[^${sep}]*)`, "g"))].map((m) => m[1].replace(/^"|"$/g, "").trim());
  const tete = couper(l[0]).map((x) => x.toLowerCase()), i = [/ttc/, /total/, /montant/].map((r) => tete.findIndex((x) => r.test(x))).find((x) => x >= 0) ?? -1;
  if (i < 0) return { lignes: l.length - 1, total: null };
  const nombres = l.slice(1).map((x) => parseFloat((couper(x)[i] ?? "").replace(/[\s\u202f\u00a0€]/g, "").replace(",", "."))).filter(Number.isFinite);
  return { lignes: l.length - 1, total: nombres.length ? nombres.reduce((a, b) => a + b, 0) : null };
}

/** Dernière étape avant l'ouverture : reprendre ses factures, choisir sa date de départ, réserver l'appel d'aide. */
export default function Demarrage() {
  const [lus, setLus] = useState<Lu[]>([]);
  const [depart, setDepart] = useState<"maintenant" | "exercice">("maintenant");
  const [date, setDate] = useState("");
  const champ = useRef<HTMLInputElement>(null);
  const lire = async (l: File[]) => {
    const n: Lu[] = [];
    for (const f of l) n.push({ fichier: f.name, ...(/\.csv$/i.test(f.name) ? lireCsv(await f.text()) : { lignes: 1, total: null }) });
    setLus((x) => [...x, ...n]);
    const k = n.reduce((a, x) => a + x.lignes, 0);
    notifier({ titre: "Atelio", texte: k ? `${k} facture${k > 1 ? "s" : ""} reconnue${k > 1 ? "s" : ""}. Elles seront dans le bureau Facturation à l’ouverture.` : "Aucune facture trouvée dans ce fichier. Vérifiez qu’il a une ligne par facture." });
  };
  const factures = lus.reduce((a, x) => a + x.lignes, 0), total = lus.reduce((a, x) => a + (x.total ?? 0), 0);
  return (
    <div className={s.bloc}>
      <section>
        <h2>Vos factures</h2>
        <p>Déposez l’export de votre logiciel actuel (CSV) ou vos factures en PDF.</p>
        <input ref={champ} type="file" hidden multiple accept=".csv,application/pdf" onChange={(e) => { lire([...(e.target.files ?? [])]); e.target.value = ""; }} />
        <button type="button" className={s.depot} onClick={() => champ.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); lire([...e.dataTransfer.files].filter((f) => /\.(csv|pdf)$/i.test(f.name))); }}>
          {factures ? <span><b><Compteur key={factures}>{`${factures} factures`}</Compteur></b>{total ? `${total.toLocaleString("fr", { maximumFractionDigits: 0 })} € au total. ` : ""}Ajouter un autre fichier</span> : <span><b>Déposer mes factures</b>Vous pourrez aussi le faire plus tard</span>}
        </button>
      </section>
      <section>
        <h2>Votre date de départ</h2>
        <div className={s.choix} role="radiogroup" aria-label="Date de départ">
          <button type="button" role="radio" aria-checked={depart === "maintenant"} onClick={() => setDepart("maintenant")}><b>Tout de suite</b><span>Les factures importées servent de point de départ.</span></button>
          <button type="button" role="radio" aria-checked={depart === "exercice"} onClick={() => setDepart("exercice")}><b>Au prochain exercice</b><span>Le chiffre d’affaires commence à zéro.</span></button>
        </div>
        {depart === "exercice" ? <label className="f">Premier jour de l’exercice<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label> : null}
      </section>
      <AppelDemarrage />
    </div>
  );
}
