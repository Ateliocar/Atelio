import Anthropic from "@anthropic-ai/sdk";
import { consigne } from "@/lib/atelier/consigne";
import { EQUIPE, JOURS, LIEUX, VOITURES, type Affectation, type Semaine } from "@/lib/atelier/donnees";
import { SALLES, type SalleId } from "@/lib/atelier/salles";
import type { Suivi } from "@/lib/atelier/suivi-regles";

/**
 * La voix des agents : une vraie IA (Claude), côté serveur pour que la clé reste secrète.
 * Sans ANTHROPIC_API_KEY, la route répond 503 et l'atelier utilise les règles de agents.ts.
 */
export const maxDuration = 60;

const MODELE = "claude-opus-5-6";
const texte = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "");
const objet = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

/** Le planning vient du navigateur : on ne garde que ce qui a la bonne forme. */
function lireSemaine(v: unknown): Semaine | null {
  const s: Semaine = {};
  for (const t of EQUIPE) {
    const l = objet(v)[t.id];
    if (!Array.isArray(l) || l.length !== JOURS.length) return null;
    s[t.id] = l.map((x): Affectation => {
      const a = objet(x);
      return { voiture: VOITURES.some((c) => c.id === a.voiture) ? (a.voiture as string) : null, tache: texte(a.tache, 60), lieu: (typeof a.lieu === "string" && a.lieu in LIEUX ? a.lieu : "absent") as Affectation["lieu"], attente: !!a.attente };
    });
  }
  return s;
}
function lireSuivi(v: unknown): Suivi {
  const o = objet(v);
  const vrais = (x: unknown) => Object.fromEntries(Object.entries(objet(x)).slice(0, 40).filter(([, b]) => b === true)) as Record<string, boolean>;
  return {
    commandes: Object.fromEntries(Object.entries(objet(o.commandes)).slice(0, 40).filter(([, j]) => Number.isInteger(j))) as Record<string, number>,
    relances: vrais(o.relances), controles: vrais(o.controles), rappels: vrais(o.rappels),
    conge: o.conge === "accepte" || o.conge === "refuse" ? o.conge : "attente",
  };
}

/** Frein simple contre les abus, par adresse et par instance. À remplacer par les comptes. */
const passages = new Map<string, number[]>();
function trop(ip: string) {
  const t = Date.now(), l = (passages.get(ip) ?? []).filter((x) => t - x < 3_600_000);
  if (passages.size > 5000) passages.clear();
  passages.set(ip, l);
  if (l.length >= 80 || l.filter((x) => t - x < 60_000).length >= 12) return true;
  l.push(t);
  return false;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ erreur: "IA non branchée" }, { status: 503 });
  if (trop(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return Response.json({ erreur: "Trop de questions" }, { status: 429 });
  const brut = await req.text();
  let corps: Record<string, unknown> = {};
  try { if (brut.length < 60_000) corps = objet(JSON.parse(brut)); } catch { /* rejeté juste après */ }
  const salle = SALLES.find((s) => s.id === corps.salle)?.id;
  const question = texte(corps.question, 400), semaine = lireSemaine(corps.semaine), jour = Number(corps.jour);
  if (!salle || !question || !semaine || !Number.isInteger(jour) || !JOURS[jour]) return Response.json({ erreur: "Demande incomplète" }, { status: 400 });

  const noms = Object.fromEntries(SALLES.map((s) => [s.id, texte(objet(corps.noms)[s.id], 16) || s.nom])) as Record<SalleId, string>;
  const messages: { role: "user" | "assistant"; content: string }[] = [];
  for (const t of (Array.isArray(corps.fil) ? corps.fil.slice(-10) : []).map(objet)) {
    const role = t.de === "moi" ? "user" : "assistant", content = texte(t.texte, 1200);
    // Les rôles alternent et la conversation commence par le responsable.
    if (content && role === (messages.length % 2 ? "assistant" : "user")) messages.push({ role, content });
  }
  if (messages.length % 2) messages.pop();
  messages.push({ role: "user", content: question });

  const flux = new Anthropic().beta.messages.stream(
    {
      model: MODELE,
      max_tokens: 4000,
      output_config: { effort: "low" },
      cache_control: { type: "ephemeral" },
      // Si le modèle décline une demande, l'API la confie d'elle-même à un autre modèle.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: consigne(salle, noms, texte(corps.garage, 40) || "notre atelier", { semaine, jour, suivi: lireSuivi(corps.suivi) }),
      messages,
    },
    { signal: req.signal },
  );
  const enc = new TextEncoder();
  // On attend le premier mot avant de répondre : une erreur garde ainsi son vrai code.
  const it = flux[Symbol.asyncIterator]();
  const suivant = async (): Promise<string | null> => {
    for (;;) {
      const { done, value } = await it.next();
      if (done) return null;
      if (value.type === "content_block_delta" && value.delta.type === "text_delta") return value.delta.text;
      if (value.type === "message_delta" && value.delta.stop_reason === "refusal") return " Je préfère ne pas répondre à cela. Parlons plutôt de l’atelier.";
    }
  };
  let premier: string | null;
  try {
    premier = await suivant();
  } catch (e) {
    console.error("Agents", e instanceof Anthropic.APIError ? e.status : e);
    return Response.json({ erreur: "IA indisponible" }, { status: e instanceof Anthropic.AuthenticationError ? 503 : 502 });
  }
  return new Response(
    new ReadableStream({
      async start(c) {
        try {
          for (let t = premier; t !== null; t = await suivant()) c.enqueue(enc.encode(t));
          c.close();
        } catch (e) {
          c.error(e);
        }
      },
      cancel: () => flux.abort(),
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } },
  );
}
