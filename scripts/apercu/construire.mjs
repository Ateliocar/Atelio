// Construit l'aperçu cliquable (une page statique) : npm i --no-save esbuild && node scripts/apercu/construire.mjs <dossier de sortie>
// esbuild n'est pas une dépendance du site : si l'import échoue, donner son chemin dans la variable ESBUILD.
import { readFile } from "node:fs/promises";
import path from "node:path";
const { build } = await import(process.env.ESBUILD || "esbuild");
const racine = path.resolve(import.meta.dirname, "../.."), sortie = path.resolve(process.argv[2] || "out");
const adapter = (t) => t
  .replaceAll("location.search", "window.__recherche").replaceAll("history.replaceState(", "window.__rien(").replaceAll("location.assign(", "window.__aller(")
  .replace(/(["'`])\/(atelier\/(?:plan|portraits|captures))\//g, "$1$2/");
await build({
  entryPoints: { app: path.join(racine, "scripts/apercu/entree.tsx") }, outdir: sortie, bundle: true, minify: true, format: "esm", splitting: false, target: "es2022", jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' }, alias: { "@": racine }, nodePaths: [path.join(racine, "node_modules")], external: ["atelier/*", "polices/*"],
  plugins: [{ name: "apercu", setup(b) {
    b.onResolve({ filter: /^next\/dynamic$/ }, () => ({ path: "dynamic", namespace: "faux" }));
    b.onLoad({ filter: /.*/, namespace: "faux" }, () => ({ resolveDir: racine, loader: "tsx", contents: 'import { lazy, Suspense } from "react"; export default (f, o) => { const L = lazy(f); return (p) => <Suspense fallback={o.loading()}><L {...p} /></Suspense>; };' }));
    b.onLoad({ filter: /[\\/](app|components|lib)[\\/].*\.(tsx?|css)$/ }, async ({ path: p }) => {
      if (p.includes("node_modules")) return;
      const t = await readFile(p, "utf8");
      return p.endsWith(".css") ? { contents: t.replaceAll("url(/atelier/", "url(atelier/").replaceAll("url(/polices/", "url(polices/"), loader: p.endsWith(".module.css") ? "local-css" : "css" } : { contents: adapter(t), loader: p.endsWith("x") ? "tsx" : "ts" };
    });
  } }],
});
