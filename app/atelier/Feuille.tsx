"use client";

import { useEffect, useRef, useState } from "react";
import s from "./atelier.module.css";

/** Un panneau qui s'ouvre depuis l'endroit touché. Ce n'est pas un <dialog> : les bulles doivent rester au-dessus. */
export default function Feuille({ titre, origine, large, fermer, children }: { titre: string; origine?: { x: number; y: number } | null; large?: boolean; fermer: () => void; children: React.ReactNode | ((fermer: () => void) => React.ReactNode) }) {
  const [part, setPart] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  const sortir = () => { setPart(true); setTimeout(fermer, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260); };
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    el.current?.focus({ preventScroll: true });
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopImmediatePropagation(); sortir(); } };
    addEventListener("keydown", k, true);
    return () => { removeEventListener("keydown", k, true); avant?.focus?.({ preventScroll: true }); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={s.voile} data-part={part} onClick={(e) => { if (e.target === e.currentTarget) sortir(); }}>
      <div ref={el} className={s.carte} role="dialog" aria-modal="true" aria-label={titre} tabIndex={-1} data-large={large} style={origine ? ({ "--ox": `${origine.x}px`, "--oy": `${origine.y}px` } as React.CSSProperties) : undefined}>
        <header><h1>{titre}</h1><button type="button" className={s.fermer} onClick={sortir} aria-label="Fermer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button></header>
        <div className={s.dedans}>{typeof children === "function" ? children(sortir) : children}</div>
      </div>
    </div>
  );
}
