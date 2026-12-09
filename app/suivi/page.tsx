import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Suivi de ma voiture",
};

export default function Page() {
  return <Ecran />;
}
