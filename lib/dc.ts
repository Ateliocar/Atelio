"use client";

import { Component } from "react";
import type { CSSProperties } from "react";

/**
 * Base des écrans repris de la maquette.
 * Chaque écran garde sa logique d'origine (état + renderVals) ; render() est généré.
 */
export class DCLogic<P = Record<string, unknown>, S = any> extends Component<P, S> {
  declare state: S;
  renderVals(): Record<string, any> {
    return {};
  }
}

const cache = new Map<string, CSSProperties>();

function camel(prop: string): string {
  if (prop.startsWith("--")) return prop;
  const p = prop.startsWith("-ms-") ? prop.slice(1) : prop;
  return p.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
}

/** Transforme une chaîne de style CSS ("color: red; margin: 0") en objet React. */
export function sx(css: string | null | undefined): CSSProperties {
  if (!css) return {};
  const hit = cache.get(css);
  if (hit) return hit;
  const out: Record<string, string> = {};
  let buf = "";
  let depth = 0;
  let quote = "";
  const parts: string[] = [];
  for (const ch of css) {
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === ";" && depth === 0) {
      parts.push(buf);
      buf = "";
      continue;
    }
    buf += ch;
  }
  parts.push(buf);
  for (const decl of parts) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (k && val) out[camel(k)] = val;
  }
  cache.set(css, out as CSSProperties);
  return out as CSSProperties;
}

/** Liste sûre pour les boucles. */
export function list<T>(x: T[] | null | undefined): T[] {
  return Array.isArray(x) ? x : [];
}
