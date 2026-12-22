"use client";

import Atelier3D from "@/components/atelier3d/Atelier3D";
import type { Vue } from "@/components/atelier3d/moteur";
import { usePlanning } from "@/lib/atelier/planning";

/** L'atelier vivant, en décor d'une page : on le regarde, le doigt et la molette font défiler la page. */
export default function SceneVitrine({ vue = "ensemble", className = "" }: { vue?: Vue; className?: string }) {
  const semaine = usePlanning();
  return (
    <div className={`scene-vitrine ${className}`} role="img" aria-label="Maquette animée d’un atelier vu de haut : ponts, voitures, techniciens et bureaux">
      <Atelier3D semaine={semaine} jour={0} mode="decor" vue={vue} />
    </div>
  );
}
