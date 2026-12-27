import type { Metadata } from "next";
import Entree from "./Entree";

export const metadata: Metadata = {
  title: "Suivi de ma voiture",
};

export default function Page() {
  return <Entree />;
}
