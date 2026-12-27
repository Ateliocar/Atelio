"use client";

import { useRef, useState } from "react";
import s from "./comptoir.module.css";

/** Le client signe au doigt ou à la souris. L'image de la signature est gardée dans le dossier. */
export default function Signature({ nom, valeur, signer }: { nom: string; valeur?: string; signer: (image: string | undefined) => void }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const trace = useRef(false);
  const [vide, setVide] = useState(true);
  const point = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] => {
    const c = e.currentTarget, r = c.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height];
  };
  const debut = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const x = e.currentTarget.getContext("2d")!;
    // Encre sombre sur papier clair : la même image sert à l'écran et à l'impression.
    x.strokeStyle = "#12261d"; x.lineWidth = 5; x.lineCap = x.lineJoin = "round";
    x.beginPath(); x.moveTo(...point(e));
    trace.current = true;
  };
  const suite = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!trace.current) return;
    const x = e.currentTarget.getContext("2d")!;
    x.lineTo(...point(e)); x.stroke();
    if (vide) setVide(false);
  };
  const fin = () => {
    if (!trace.current) return;
    trace.current = false;
    if (!vide) signer(toile.current!.toDataURL("image/png"));
  };
  const effacer = () => {
    const c = toile.current;
    c?.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setVide(true);
    signer(undefined);
  };
  return (
    <div className={s.signature}>
      {valeur && vide
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={valeur} alt={`Signature de ${nom}`} />
        : <canvas ref={toile} width={720} height={240} aria-label={`Signature de ${nom}`} onPointerDown={debut} onPointerMove={suite} onPointerUp={fin} onPointerCancel={fin} />}
      {vide && !valeur ? <span>{nom || "Le client"} signe ici</span> : <button type="button" onClick={effacer}>Effacer</button>}
    </div>
  );
}
