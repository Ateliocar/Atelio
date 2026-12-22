"use client";

import { useEffect, useRef, useState } from "react";
import { usePlanning } from "@/lib/atelier/planning";
import { BATIMENT, voituresPosees, ZONES } from "@/lib/atelier/plan";
import type { SalleId } from "@/lib/atelier/salles";
import { cadrer } from "./plan/camera";
import Monde, { voyager } from "./plan/Monde";
import s from "./plan/plan.module.css";

const RONDE: SalleId[] = ["atelier", "facturation", "clients", "planning", "pieces", "direction", "equipe", "conformite"];

/** L'atelier vu de dessus, en décor d'une page : les bureaux s'allument et se parlent, les voitures suivent le planning. */
export default function PlanVitrine({ vue = null, couvrir = false, className = "" }: { vue?: SalleId | null; couvrir?: boolean; className?: string }) {
  const semaine = usePlanning();
  const boite = useRef<HTMLDivElement>(null), monde = useRef<HTMLDivElement>(null);
  const [t, setT] = useState<[number, number] | null>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setT([e.contentRect.width, e.contentRect.height]));
    o.observe(boite.current!);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let vu = true;
    const o = new IntersectionObserver(([e]) => { vu = e.isIntersecting; });
    o.observe(boite.current!);
    let n = 0;
    const h = setInterval(() => {
      if (!vu || document.hidden) return;
      voyager(monde.current, RONDE[n % 8], RONDE[(n + 1) % 8]).then(() => setI(n));
      n++;
    }, 3400);
    return () => { clearInterval(h); o.disconnect(); };
  }, []);
  const tourne = !!t && t[1] > t[0] * 1.15;
  return (
    <div ref={boite} className={`plan-vitrine ${className}`} role="img" aria-label="L’atelier vu de dessus : ponts, voitures et bureaux">
      {t && t[0] ? <div className={s.decor}><div className={s.derive}><Monde ref={monde} camera={cadrer(vue ? ZONES[vue] : BATIMENT, { x: 0, y: 0, w: t[0], h: t[1] }, tourne, couvrir)} allumees={[RONDE[i % 8], RONDE[(i + 7) % 8]]} ouverte={null} voitures={voituresPosees(semaine, 0)} /></div></div> : null}
    </div>
  );
}
