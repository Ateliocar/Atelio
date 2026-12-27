import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Espace collaborateur",
  // Permet d'installer cet écran comme une application sur le téléphone du mécanicien.
  manifest: "/mecanicien.webmanifest",
};

export default function Page() {
  return <Ecran />;
}
