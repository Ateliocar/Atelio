"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import qrcode from "qrcode-generator";
import { lienCle } from "@/lib/comptoir/dossiers";
import { Feuille } from "./Papier";
import s from "./comptoir.module.css";

/** Le QR code d'un porte-clés : l'appareil photo du téléphone ouvre la voiture qui a ce numéro à cet instant. */
export function Qr({ n }: { n: number }) {
  const [site, setSite] = useState("");
  useEffect(() => setSite(location.origin), []);
  const { d, t } = useMemo(() => {
    const q = qrcode(0, "M");
    q.addData(`${site}${lienCle(n)}`);
    q.make();
    const t = q.getModuleCount();
    let d = "";
    for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return { d, t };
  }, [site, n]);
  return <svg className={s.qr} viewBox={`-3 -3 ${t + 6} ${t + 6}`} role="img" aria-label={`QR code de la clé ${n}`} shapeRendering="crispEdges"><rect x="-3" y="-3" width={t + 6} height={t + 6} fill="#fff" /><path d={d} fill="#000" /></svg>;
}

/** L'étiquette d'une clé, montrée dans le dossier. Le lien fait ce que fait le scan. */
export function EtiquetteCle({ n }: { n: number }) {
  return (
    <div className={s.etiquette}>
      <Qr n={n} />
      <div><b>Clé {n}</b><p>Le mécanicien scanne ce code et arrive sur cette voiture.</p><a href={lienCle(n)}>Ouvrir comme le mécanicien</a></div>
    </div>
  );
}

/** Les étiquettes à imprimer une fois pour toutes, une par crochet du tableau. */
export default function Etiquettes() {
  const [nombre, setNombre] = useState(12), [papier, setPapier] = useState(0);
  const fini = useCallback(() => setPapier(0), []);
  const l = Array.from({ length: nombre }, (_, i) => i + 1);
  return (
    <>
      <p className={s.note}>Une étiquette par crochet. Elle porte le numéro de la clé, pas la voiture : quand vous rendez les clés, gardez-la, elle ressert à la voiture suivante.</p>
      <div className={s.actions} style={{ margin: "18px 0 22px" }}>
        <label className={s.nombre}>Nombre de clés<select value={nombre} onChange={(e) => setNombre(+e.target.value)}>{[12, 24, 36, 48].map((n) => <option key={n}>{n}</option>)}</select></label>
        <button type="button" className={s.fort} onClick={() => setPapier((x) => x + 1)}>Imprimer</button>
      </div>
      <ul className={s.etiquettes}>{l.map((n) => <li key={n}><Qr n={n} /><b>{n}</b></li>)}</ul>
      {papier ? <Feuille key={papier} fini={fini}><section className={s.planche}>{l.map((n) => <span key={n}><Qr n={n} /><b>{n}</b></span>)}</section></Feuille> : null}
    </>
  );
}
