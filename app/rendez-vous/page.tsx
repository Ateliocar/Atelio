import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Prendre rendez-vous",
};

export default function Page() {
  return <Ecran />;
}
