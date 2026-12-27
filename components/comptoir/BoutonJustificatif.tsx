"use client";

import { useCallback, useState } from "react";
import { useReglages } from "@/lib/atelier/reglages";
import { passages, useDossiers } from "@/lib/comptoir/dossiers";
import { Justificatif } from "./Papier";
import s from "./comptoir.module.css";

/** Imprime, ou enregistre en PDF, la liste des travaux faits sur cette voiture. */
export default function BoutonJustificatif({ voiture, plaque, client }: { voiture: string; plaque: string; client: string }) {
  const l = passages(useDossiers(), { plaque, client }), { garage } = useReglages();
  const [ouvert, setOuvert] = useState(0);
  const fini = useCallback(() => setOuvert(0), []);
  if (!l.length) return null;
  return <><button type="button" className={s.fort} style={{ justifySelf: "start" }} onClick={() => setOuvert((n) => n + 1)}>Justificatif d’entretien</button>{ouvert ? <Justificatif key={ouvert} voiture={voiture} plaque={plaque} garage={garage} liste={l} fini={fini} /> : null}</>;
}
