"use client";

import { useEffect, useState } from "react";
import CompteClient from "./CompteClient";
import Ecran from "./Ecran";

/** Avec un code (`/suivi?code=…`), le compte du client ; sans code, l'exemple complet d'une restauration. */
export default function Entree() {
  const [code, setCode] = useState<string | null>();
  useEffect(() => setCode(new URLSearchParams(location.search).get("code")), []);
  return code === undefined ? null : code === null ? <Ecran /> : <CompteClient code={code} />;
}
