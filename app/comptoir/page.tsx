import type { Metadata } from "next";
import Direction from "../direction/Ecran";

export const metadata: Metadata = { title: "Accueil" };

/** Le poste de la secrétaire : l'espace du garage, ouvert directement sur l'accueil. */
export default function Page() {
  return <Direction depart="accueil" />;
}
