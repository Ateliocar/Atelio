import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Espace Atelio",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Ecran />;
}
