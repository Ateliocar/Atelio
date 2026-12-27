import type { Metadata } from "next";
import Direction from "../direction/Ecran";

export const metadata: Metadata = { title: "Voitures" };

/** Le comptoir : l'espace du garage, ouvert directement sur les voitures. */
export default function Page() {
  return <Direction depart="recep" />;
}
