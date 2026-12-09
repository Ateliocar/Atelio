import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Page vitrine de l’atelier",
};

export default function Page() {
  return <Ecran />;
}
