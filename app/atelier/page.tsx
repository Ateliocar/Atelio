import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: "Mon atelier",
};

export default function Page() {
  return <Ecran />;
}
