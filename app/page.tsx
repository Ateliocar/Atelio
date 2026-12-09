import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Atelio – Le logiciel d’atelier",
};

export default function Page() {
  return <Ecran />;
}
