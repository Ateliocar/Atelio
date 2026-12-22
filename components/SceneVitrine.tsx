"use client";

import Atelier3D from "@/components/atelier3d/Atelier3D";
import type { Vue } from "@/components/atelier3d/moteur";
import { usePlanning } from "@/lib/atelier/planning";
import { stock, useSuivi } from "@/lib/atelier/suivi";
import { useMemo } from "react";

/** L'atelier vivant, en décor d'une page : on le regarde, le doigt et la molette font défiler la page. */
export default function SceneVitrine({ vue = "ensemble", className = "" }: { vue?: Vue; className?: string }) {
  const semaine = usePlanning();
  const suivi = useSuivi();
  const reserve = useMemo(() => stock(suivi, 0), [suivi]);
  return (
    <div className={`scene-vitrine ${className}`} role="img" aria-label="Maquette animée d’un atelier vu de haut : ponts, voitures, techniciens et bureaux">
      <Atelier3D semaine={semaine} jour={0} stock={reserve} mode="decor" vue={vue} />
    </div>
  );
}
