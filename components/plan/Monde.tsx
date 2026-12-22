"use client";

import { useEffect, useState } from "react";
import { chemin, DESSIN, ZONES, type VoiturePosee } from "@/lib/atelier/plan";
import { SALLES, type SalleId } from "@/lib/atelier/salles";
import { enCss, U, type Camera } from "./camera";
import s from "./plan.module.css";

const L = DESSIN.w * U, H = DESSIN.h * U, BORD = 0.6;
const px = (x: number) => (x - DESSIN.x) * U, py = (y: number) => (y - DESSIN.y) * U;

/**
 * Le plan de l'atelier : une image de nuit, les pièces qui s'allument, les voitures du planning.
 * La lumière qui suit la souris se règle avec --mx et --my (en pixels du plan) sur l'élément `ref`.
 */
export default function Monde({ camera, allumees, ouverte = null, voitures, tenue, ref }: {
  camera: Camera; allumees: SalleId[]; ouverte?: SalleId | null; voitures: VoiturePosee[];
  /** Voiture qu'on déplace à la main : elle suit le doigt. */
  tenue?: { id: string; x: number; y: number } | null; ref?: React.Ref<HTMLDivElement>;
}) {
  // L'image fine d'une pièce n'est chargée que la première fois qu'on y entre.
  const [vues, setVues] = useState<SalleId[]>([]);
  useEffect(() => { if (ouverte) setVues((l) => (l.includes(ouverte) ? l : [...l, ouverte])); }, [ouverte]);
  return (
    <div ref={ref} className={s.monde} style={{ width: L, height: H, transform: enCss(camera) }} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.nuit} src="/atelier/plan/veille.webp" alt="" draggable={false} />
      <div className={s.lueur}><i style={{ width: L, height: H }} /></div>
      {SALLES.map(({ id }) => {
        const z = ZONES[id], x = z.x - BORD, y = z.y - BORD;
        return (
          <div key={id} className={s.piece} data-allumee={allumees.includes(id) || ouverte === id} data-ouverte={ouverte === id}
            style={{ left: px(x), top: py(y), width: (z.w + 2 * BORD) * U, height: (z.h + 2 * BORD) * U, backgroundSize: `${L}px ${H}px`, backgroundPosition: `${-px(x)}px ${-py(y)}px` }}>
            {vues.includes(id) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/atelier/plan/salle-${id}.webp`} alt="" draggable={false} onLoad={(e) => { e.currentTarget.dataset.pret = ""; }} />
            ) : null}
          </div>
        );
      })}
      {voitures.map((v) => {
        const t = tenue?.id === v.id ? tenue : null;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={v.id} className={s.voiture} src={`/atelier/plan/voiture-${v.id}.webp`} alt="" draggable={false} data-tenue={!!t} data-claire={(v.place !== "cour" && (ouverte === "atelier" || allumees.includes("atelier"))) || !!t}
            style={{ transform: `translate(${px((t ?? v).x) - 1.3 * U}px, ${py((t ?? v).y) - 2.6 * U}px)`, width: 2.6 * U, height: 5.2 * U }} />
        );
      })}
    </div>
  );
}

/** Une lumière part d'un bureau et va jusqu'à un autre par les portes. `document` : elle porte une feuille. */
export async function voyager(monde: HTMLElement | null, de: SalleId, vers: SalleId, document = false) {
  if (!monde || de === vers || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const l = chemin(de, vers).filter((p, i, t) => !i || Math.hypot(p[0] - t[i - 1][0], p[1] - t[i - 1][1]) > 0.05);
  const d = l.map((p, i) => (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0)), total = d.reduce((a, b) => a + b, 0);
  let fait = 0;
  const pas = l.map((p, i) => ({ transform: `translate(${px(p[0])}px, ${py(p[1])}px)`, offset: Math.min(1, (fait += d[i]) / total) }));
  const grains = Array.from({ length: document ? 1 : 5 }, (_, i) => {
    const g = window.document.createElement("i");
    g.className = document ? s.feuille : s.grain;
    g.style.setProperty("--g", String(1 - i * 0.17));
    monde.append(g);
    return g.animate(pas, { duration: Math.max(1100, total * (document ? 85 : 75)), delay: i * 45, easing: "cubic-bezier(.5,.05,.3,1)", fill: "both" }).finished.finally(() => g.remove());
  });
  await Promise.all(grains).catch(() => {});
}
