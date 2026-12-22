/** Frein simple contre les abus, par adresse et par instance. À remplacer par les comptes. */
const passages = new Map<string, number[]>();
export function trop(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const t = Date.now(), l = (passages.get(ip) ?? []).filter((x) => t - x < 3_600_000);
  if (passages.size > 5000) passages.clear();
  passages.set(ip, l);
  if (l.length >= 80 || l.filter((x) => t - x < 60_000).length >= 12) return true;
  l.push(t);
  return false;
}
