"use client";

import { useEffect } from "react";

const CARTES = '.pg div[style*="1px solid var(--trait)"], .pg button[style*="1px solid var(--trait)"], [data-incline]';
const BOUTONS = '.pg button, .pg a[style*="padding"], [data-aimant]';

/**
 * Les gestes communs à tout le site, posés une seule fois : boutons qui se laissent attirer,
 * cartes qui s'inclinent sous une lumière, onde au toucher. Tout le reste est en CSS (theme.css).
 */
export default function Vivant() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const souris = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let carte: HTMLElement | null = null, bouton: HTMLElement | null = null, image = 0;
    const repos = (e: HTMLElement | null, ...p: string[]) => p.forEach((x) => e?.style.removeProperty(x));
    const bouge = (e: PointerEvent) => {
      if (image) return;
      image = requestAnimationFrame(() => {
        image = 0;
        const t = e.target as Element;
        if (!t?.closest) return;
        const b = t.closest<HTMLElement>(BOUTONS);
        if (b !== bouton) { repos(bouton, "--ax", "--ay"); bouton = b; }
        if (b) {
          const r = b.getBoundingClientRect();
          // Un grand bouton bouge à peine, un petit suit franchement.
          const k = Math.min(0.32, 34 / Math.max(r.width, r.height));
          b.style.setProperty("--ax", `${((e.clientX - r.left - r.width / 2) * k).toFixed(1)}px`);
          b.style.setProperty("--ay", `${((e.clientY - r.top - r.height / 2) * k).toFixed(1)}px`);
        }
        const c = t.closest<HTMLElement>(CARTES);
        if (c !== carte) { repos(carte, "--rx", "--ry", "--lx", "--ly"); carte = c; }
        if (c) {
          const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
          c.style.setProperty("--lx", `${x.toFixed(0)}px`);
          c.style.setProperty("--ly", `${y.toFixed(0)}px`);
          // Les grands panneaux restent à plat : seule la lumière les suit.
          const f = r.width > 620 || r.height > 480 ? 0 : 7 * Math.min(1, 260 / r.width);
          c.style.setProperty("--ry", `${((x / r.width - 0.5) * f).toFixed(2)}deg`);
          c.style.setProperty("--rx", `${((0.5 - y / r.height) * f).toFixed(2)}deg`);
        }
      });
    };
    const touche = (e: PointerEvent) => {
      const b = (e.target as Element).closest?.<HTMLElement>("button, a[style*='padding'], [data-aimant]");
      if (!b || b.hasAttribute("disabled")) return;
      const r = b.getBoundingClientRect();
      const o = document.createElement("i");
      o.className = "onde";
      const d = Math.max(r.width, r.height) * 2.2;
      o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(b).borderRadius};--ox:${e.clientX - r.left}px;--oy:${e.clientY - r.top}px;--od:${d}px`;
      document.body.append(o);
      setTimeout(() => o.remove(), 650);
    };
    if (souris) addEventListener("pointermove", bouge, { passive: true });
    addEventListener("pointerdown", touche, { passive: true });
    return () => { removeEventListener("pointermove", bouge); removeEventListener("pointerdown", touche); cancelAnimationFrame(image); };
  }, []);
  return null;
}
