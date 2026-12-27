"use client";

import { useEffect, useState } from "react";
import { Ouverture } from "@/components/anime";
import CompteClient from "./CompteClient";
import Ecran from "./Ecran";

/** Avec un code (`/suivi?code=…`), le compte du client ; sans code, l'exemple complet d'une restauration. */
export default function Entree() {
  const [code, setCode] = useState<string | null>();
  useEffect(() => setCode(new URLSearchParams(location.search).get("code")), []);
  return <><Ouverture cle="client" texte="On retrouve votre voiture" />{code === undefined ? null : code === null ? <Ecran /> : <CompteClient code={code} />}</>;
}
