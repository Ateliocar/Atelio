// Convertit les écrans de la maquette (maquette/*.html, format « design canvas »)
// en pages Next.js (app/<route>/). À relancer si la maquette change :
//   node scripts/convertir-maquette.mjs
// Attention : écrase les fichiers Ecran.tsx / styles.ts générés.
import { parse, NodeType } from "node-html-parser";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "maquette");

export const ROUTES = {
  "Presentation.dc.html": { file: "Presentation.html", route: "/", dir: "", title: "Atelio – Le logiciel d’atelier" },
  "Connexion.dc.html": { file: "Connexion.html", route: "/connexion", dir: "connexion", title: "Connexion" },
  "OffrePro.dc.html": { file: "OffrePro.html", route: "/fonctionnalites-et-tarifs", dir: "fonctionnalites-et-tarifs", title: "Fonctionnalités et tarifs" },
  "Inscription.dc.html": { file: "Inscription.html", route: "/inscription", dir: "inscription", title: "Créer mon compte" },
  "Direction.dc.html": { file: "Direction.html", route: "/direction", dir: "direction", title: "Espace direction" },
  "Collaborateur.dc.html": { file: "Collaborateur.html", route: "/collaborateur", dir: "collaborateur", title: "Espace collaborateur",
    // écran mobile : pleine largeur sur téléphone, centré sur ordinateur
    fix: [["width: 390px; height: 844px;", "width: 100%; max-width: 430px; height: 100dvh; margin: 0 auto; box-shadow: 0 0 60px rgba(15,59,44,.12);"]] },
  "SuiviClient.dc.html": { file: "SuiviClient.html", route: "/suivi", dir: "suivi", title: "Suivi de ma voiture" },
  "RendezVous.dc.html": { file: "RendezVous.html", route: "/rendez-vous", dir: "rendez-vous", title: "Prendre rendez-vous" },
  "Vitrine.dc.html": { file: "Vitrine.html", route: "/vitrine", dir: "vitrine", title: "Page vitrine de l’atelier" },
  "CreerGarage.dc.html": { file: "CreerGarage.html", route: "/creer-mon-garage", dir: "creer-mon-garage", title: "Créer mon garage" },
  "AdminAtelio.dc.html": { file: "AdminAtelio.html", route: "/espace-atelio", dir: "espace-atelio", title: "Espace Atelio", noindex: true },
};

const BLOBS = {
  "/_blob/7cbf1c0c244d5c7275a00593a152071d": "/video/atelio-presentation.mp4",
  "/_blob/71b60d7585bac2788131843f4eecd3c6": "/video/atelio-presentation-poster.jpg",
};

const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", colspan: "colSpan", rowspan: "rowSpan",
  readonly: "readOnly", maxlength: "maxLength", minlength: "minLength", autocomplete: "autoComplete",
  autofocus: "autoFocus", playsinline: "playsInline", crossorigin: "crossOrigin", srcset: "srcSet",
  enterkeyhint: "enterKeyHint", inputmode: "inputMode", spellcheck: "spellCheck", contenteditable: "contentEditable",
  datetime: "dateTime", "accept-charset": "acceptCharset", "http-equiv": "httpEquiv", "xlink:href": "xlinkHref",
  "xml:space": "xmlSpace", novalidate: "noValidate", formnovalidate: "formNoValidate", allowfullscreen: "allowFullScreen",
};
const BOOL = new Set(["muted", "controls", "loop", "autoplay", "playsinline", "checked", "disabled", "required", "open", "selected", "readonly", "multiple", "hidden", "autofocus", "novalidate", "default", "reversed"]);
const EVENTS = { onclick: "onClick", onchange: "onChange", oninput: "onInput", onmouseenter: "onMouseEnter", onmouseleave: "onMouseLeave", onpointerdown: "onPointerDown", onpointerup: "onPointerUp", onkeydown: "onKeyDown", onkeyup: "onKeyUp", onsubmit: "onSubmit", onfocus: "onFocus", onblur: "onBlur", onscroll: "onScroll" };
const NO_WS = new Set(["table", "thead", "tbody", "tfoot", "tr", "colgroup", "select", "svg", "g", "defs", "clippath", "lineargradient", "radialgradient"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", mdash: "—", ndash: "–", eacute: "é", egrave: "è", agrave: "à", euro: "€", middot: "·", laquo: "«", raquo: "»", times: "×", copy: "©", deg: "°", rarr: "→", larr: "←", bull: "•", thinsp: " ", ccedil: "ç", ocirc: "ô", ecirc: "ê", acirc: "â", ucirc: "û", icirc: "î", uuml: "ü", euml: "ë", iuml: "ï", ugrave: "ù", Eacute: "É", hearts: "♥", check: "✓", larrow: "←" };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    if (e in ENT) return ENT[e];
    throw new Error("Entité inconnue " + m);
  });
}

function mapHref(h) {
  if (BLOBS[h]) return BLOBS[h];
  const m = /^([A-Za-z]+\.dc\.html)(#.*)?$/.exec(h);
  if (m) {
    const r = ROUTES[m[1]];
    if (!r) throw new Error("Lien inconnu " + h);
    return r.route + (m[2] || "");
  }
  return h;
}

function camelSvg(name) {
  if (name.startsWith("aria-") || name.startsWith("data-")) return name;
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function makeConverter() {
  const scope = [];
  const expr = (raw) => {
    const p = raw.trim();
    if (/^(true|false|null|\d+(\.\d+)?)$/.test(p)) return p;
    if (!/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(p)) throw new Error("Expression non gérée : " + p);
    const [head, ...rest] = p.split(".");
    const base = scope.includes(head) ? head : "v." + head;
    return [base, ...rest].join("?.");
  };
  const ONE = /^\s*\{\{([^}]+)\}\}\s*$/;
  const interp = (s) => {
    // retourne une expression JS (chaîne) pour une valeur pouvant contenir {{ }}
    const one = ONE.exec(s);
    if (one) return expr(one[1]);
    if (!s.includes("{{")) return JSON.stringify(decode(s));
    const parts = s.split(/(\{\{[^}]+\}\})/);
    return "`" + parts.map((x) => {
      const m = /^\{\{([^}]+)\}\}$/.exec(x);
      return m ? "${" + expr(m[1]) + " ?? \"\"}" : decode(x).replace(/[`\\$]/g, (c) => "\\" + c);
    }).join("") + "`";
  };

  const styleObj = (css) => {
    // style statique → objet littéral
    const out = [];
    let buf = "", depth = 0, quote = "";
    const parts = [];
    for (const ch of decode(css)) {
      if (quote) { if (ch === quote) quote = ""; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === "(") depth++;
      else if (ch === ")") depth--;
      else if (ch === ";" && depth === 0) { parts.push(buf); buf = ""; continue; }
      buf += ch;
    }
    parts.push(buf);
    for (const d of parts) {
      const i = d.indexOf(":");
      if (i < 0) continue;
      let k = d.slice(0, i).trim();
      const val = d.slice(i + 1).trim();
      if (!k || !val) continue;
      if (!k.startsWith("--")) k = (k.startsWith("-ms-") ? k.slice(1) : k).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      out.push([k, val]);
    }
    const seen = new Map();
    for (const [k, val] of out) { seen.delete(k); seen.set(k, val); }
    return "{ " + [...seen].map(([k, val]) => JSON.stringify(k) + ": " + JSON.stringify(val)).join(", ") + " }";
  };

  const attrs = (el, tag) => {
    const raw = el.rawAttrs;
    const list = [];
    const re = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    let m;
    while ((m = re.exec(raw))) list.push([m[1], m[2] ?? m[3] ?? m[4]]);
    const names = new Set(list.map(([n]) => n.toLowerCase()));
    const hasHandler = names.has("onchange") || names.has("oninput");
    const out = [];
    for (let [name, val] of list) {
      const low = name.toLowerCase();
      if (low.startsWith("hint-")) continue;
      if (low in EVENTS) {
        let ev = EVENTS[low];
        if (ev === "onInput" && (tag === "input" || tag === "textarea") && !names.has("onchange")) ev = "onChange";
        // la maquette contenait parfois {x} au lieu de {{x}} (boutons inactifs) : on corrige
        const single = /^\{([\w.]+)\}$/.exec(val.trim());
        out.push(`${ev}={${single ? expr(single[1]) : interp(val)}}`);
        continue;
      }
      if (low === "ref") { out.push(`ref={${interp(val)}}`); continue; }
      if (low === "style") {
        out.push(val.includes("{{") ? `style={sx(${interp(val)})}` : `style={${styleObj(val)}}`);
        continue;
      }
      let jsx = ATTR[low] || (tag !== low && /-/.test(low) ? camelSvg(name) : name);
      if (["svg", "path", "circle", "rect", "line", "polyline", "polygon", "g", "ellipse", "text", "tspan", "defs", "lineargradient", "stop", "clippath", "mask", "use"].includes(tag)) jsx = ATTR[low] || camelSvg(name);
      if (val === undefined) {
        if (low === "checked" && !hasHandler) jsx = "defaultChecked";
        if (BOOL.has(low) || true) { out.push(`${jsx}`); continue; }
      }
      if ((low === "value") && (tag === "input" || tag === "textarea" || tag === "select") && !hasHandler) jsx = "defaultValue";
      if (low === "checked" && !hasHandler) jsx = "defaultChecked";
      if ((low === "href" || low === "src" || low === "poster") && !val.includes("{{")) val = mapHref(val);
      const js = interp(val);
      if (js.startsWith('"') && !/[{}\\]/.test(js) && !js.includes("\\")) out.push(`${jsx}=${js}`);
      else out.push(`${jsx}={${js}}`);
    }
    return out.length ? " " + out.join(" ") : "";
  };

  const textOf = (s, parentTag) => {
    if (!s.includes("{{")) {
      const t = decode(s).replace(/[ \t\r\n]+/g, " ");
      if (t === " " && NO_WS.has(parentTag)) return "";
      if (t === "") return "";
      return "{" + JSON.stringify(t) + "}";
    }
    return s.split(/(\{\{[^}]+\}\})/).map((x) => {
      const m = /^\{\{([^}]+)\}\}$/.exec(x);
      if (m) return "{" + expr(m[1]) + "}";
      const t = decode(x).replace(/[ \t\r\n]+/g, " ");
      return t ? "{" + JSON.stringify(t) + "}" : "";
    }).join("");
  };

  const node = (n, parentTag, ind) => {
    if (n.nodeType === NodeType.TEXT_NODE) return textOf(n.rawText, parentTag);
    if (n.nodeType === NodeType.COMMENT_NODE) return "";
    const tag = n.rawTagName.toLowerCase();
    const real = tag.startsWith("sc-") ? parentTag : tag;
    const kids = () => n.childNodes.map((c) => node(c, real, ind + "  ")).filter(Boolean).join("\n" + ind + "  ");
    if (tag === "sc-for") {
      const listE = expr(/^\{\{([^}]+)\}\}$/.exec(n.getAttribute("list").trim())[1]);
      const as = n.getAttribute("as");
      scope.push(as);
      const body = kids();
      scope.pop();
      return `{list(${listE}).map((${as}: any, __i: number) => (\n${ind}  <Fragment key={__i}>\n${ind}  ${body}\n${ind}  </Fragment>\n${ind}))}`;
    }
    if (tag === "sc-if") {
      const c = interp(n.getAttribute("value"));
      return `{${c} ? (\n${ind}  <>\n${ind}  ${kids()}\n${ind}  </>\n${ind}) : null}`;
    }
    if (tag === "helmet" || tag === "script") return "";
    if (tag === "textarea" && n.childNodes.length) {
      const txt = n.rawText;
      const a2 = attrs(n, tag);
      return `<textarea${a2} defaultValue={${interp(txt)}} />`;
    }
    const a = attrs(n, tag);
    if (VOID.has(tag)) return `<${tag}${a} />`;
    const body = kids();
    return body ? `<${tag}${a}>\n${ind}  ${body}\n${ind}</${tag}>` : `<${tag}${a}></${tag}>`;
  };
  return node;
}

// Les sélecteurs CSS du type [style*="border: 1px"] doivent suivre le format écrit par React ("border:1px").
function fixCss(css) {
  return css
    .replace(/\[style\*="([a-z-]+):\s+/g, '[style*="$1:')
    .replace(/url\((["']?)(\/_blob\/[0-9a-f]+)\1\)/g, (m, q, b) => `url(${q}${BLOBS[b] || b}${q})`);
}

function convert(key, cfg) {
  let html = fs.readFileSync(path.join(SRC, cfg.file), "utf8");
  // icône « œil » mal formée dans la maquette (erreur SVG dans la console)
  html = html.split("M2 12s4-7 10-7 10 7-4 7-10 7S2 12 2 12z").join("M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z");
  for (const [a, b] of cfg.fix || []) {
    if (!html.includes(a)) throw new Error(key + " : correctif introuvable " + a);
    html = html.replace(a, b);
  }
  const root = parse(html, { comment: false, lowerCaseTagName: false, blockTextElements: { script: true, style: true } });
  const xdc = root.querySelector("x-dc");
  const helmet = xdc.childNodes.find((c) => c.rawTagName?.toLowerCase() === "helmet");
  const css = helmet.querySelectorAll("style").map((s) => s.rawText).join("\n");
  const scriptEl = root.querySelectorAll("script").find((s) => s.getAttribute("type") === "text/x-dc");
  let logic = scriptEl ? scriptEl.rawText.trim() : "class Component extends DCLogic {}";
  if (!/class Component extends DCLogic/.test(logic)) throw new Error("Logique inattendue dans " + key);
  const top = xdc.childNodes.filter((c) => c !== helmet && !(c.nodeType === NodeType.TEXT_NODE && !c.rawText.trim()));
  if (top.length !== 1) throw new Error(key + " : plusieurs racines");
  const jsx = makeConverter()(top[0], "x-dc", "      ");
  const name = cfg.dir || "accueil";
  const dir = path.join(ROOT, "app", cfg.dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "styles.ts"), `// Généré depuis maquette/${cfg.file} par scripts/convertir-maquette.mjs\nexport const css = ${JSON.stringify(fixCss(css))};\n`);
  const usesLink = false;
  const src = `// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/${cfg.file}) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { css } from "./styles";

${logic}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      ${jsx}
      </>
    );
  }
}
`;
  fs.writeFileSync(path.join(dir, "Ecran.tsx"), src);
  const meta = `import type { Metadata } from "next";
import Ecran from "./Ecran";

export const metadata: Metadata = {
  title: ${JSON.stringify(cfg.title)},${cfg.noindex ? "\n  robots: { index: false, follow: false }," : ""}
};

export default function Page() {
  return <Ecran />;
}
`;
  fs.writeFileSync(path.join(dir, "page.tsx"), meta);
  console.log("✓", cfg.route, "←", cfg.file, usesLink ? "" : "");
}

for (const [k, cfg] of Object.entries(ROUTES)) convert(k, cfg);
