import type { Metadata } from "next";
import Direction from "../direction/Ecran";

export const metadata: Metadata = { title: "Comptoir" };

/** Le comptoir : l'espace du garage, ouvert côté accueil. */
export default function Page() {
  return <Direction depart="accueil" />;
}
