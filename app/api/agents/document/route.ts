import Anthropic from "@anthropic-ai/sdk";
import { CONSIGNE_DOC, verifier } from "@/lib/atelier/documents-regles";
import { trop } from "@/lib/serveur/frein";

/**
 * Lit un document déposé dans l'atelier et dit de quoi il s'agit. Le fichier n'est pas gardé.
 * Sans ANTHROPIC_API_KEY, la route répond 503 et le document est classé d'après son nom.
 */
export const maxDuration = 60;

const LIMITE = 4_200_000;
const IMAGES = ["image/jpeg", "image/png", "image/webp"] as const;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ erreur: "IA non branchée" }, { status: 503 });
  if (trop(req)) return Response.json({ erreur: "Trop de documents" }, { status: 429 });
  if (Number(req.headers.get("content-length")) > LIMITE + 10_000) return Response.json({ erreur: "Document trop lourd" }, { status: 413 });
  const f = await req.formData().then((d) => d.get("document"), () => null);
  if (!(f instanceof File) || !f.size || f.size > LIMITE) return Response.json({ erreur: "Document illisible" }, { status: 400 });

  const image = IMAGES.find((t) => t === f.type);
  let piece: Anthropic.Beta.BetaContentBlockParam;
  if (f.type === "application/pdf") piece = { type: "document", source: { type: "base64", media_type: "application/pdf", data: Buffer.from(await f.arrayBuffer()).toString("base64") } };
  else if (image) piece = { type: "image", source: { type: "base64", media_type: image, data: Buffer.from(await f.arrayBuffer()).toString("base64") } };
  else if (/^text\//.test(f.type) || /\.(csv|txt)$/i.test(f.name)) piece = { type: "document", source: { type: "text", media_type: "text/plain", data: (await f.text()).slice(0, 60_000) } };
  else return Response.json({ erreur: "Format non pris en charge" }, { status: 415 });

  try {
    const r = await new Anthropic().beta.messages
      .stream(
        {
          model: "claude-opus-5-6",
          max_tokens: 4000,
          output_config: { effort: "low" },
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: CONSIGNE_DOC,
          messages: [{ role: "user", content: [piece, { type: "text", text: `Nom du fichier : ${f.name.replace(/[\u0000-\u001f]/g, " ").slice(0, 80)}` }] }],
        },
        { signal: req.signal },
      )
      .finalMessage();
    const dit = r.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    const lu = verifier(JSON.parse(dit.slice(dit.indexOf("{"), dit.lastIndexOf("}") + 1) || "null"));
    if (lu) return Response.json(lu, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("Document", e instanceof Anthropic.APIError ? e.status : "réponse illisible");
    if (e instanceof Anthropic.AuthenticationError) return Response.json({ erreur: "IA non branchée" }, { status: 503 });
  }
  return Response.json({ erreur: "Lecture impossible" }, { status: 502 });
}
