"use client";

import { useCallback, useState } from "react";
import { useReglages } from "@/lib/atelier/reglages";
import { passages, useDossiers, type Dossier } from "@/lib/comptoir/dossiers";
import { Facture, Justificatif } from "./Papier";
import s from "./comptoir.module.css";

/** Ouvre une feuille à imprimer ou à enregistrer en PDF. */
function Ouvrir({ nom, discret, feuille }: { nom: string; discret?: boolean; feuille: (fini: () => void) => React.ReactNode }) {
  const [n, setN] = useState(0);
  const fini = useCallback(() => setN(0), []);
  return <><button type="button" className={discret ? s.second : s.fort} style={{ justifySelf: "start" }} onClick={() => setN((x) => x + 1)}>{nom}</button>{n ? <span key={n}>{feuille(fini)}</span> : null}</>;
}

/** Le dossier de revente : tous les entretiens et l'état relevé à chaque contrôle. */
export default function BoutonJustificatif({ voiture, plaque, client }: { voiture: string; plaque: string; client: string }) {
  const l = passages(useDossiers(), { plaque, client }), { garage } = useReglages();
  return l.length ? <Ouvrir nom="Créer le PDF pour la revente" feuille={(fini) => <Justificatif voiture={voiture} plaque={plaque} garage={garage} liste={l} fini={fini} />} /> : null;
}

export function BoutonFacture({ d }: { d: Dossier }) {
  const { garage } = useReglages();
  return <Ouvrir nom="Voir la facture" discret feuille={(fini) => <Facture d={d} garage={garage} fini={fini} />} />;
}
