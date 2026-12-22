import { salleDeRubrique } from "@/lib/atelier/salles";

/** En tête de chaque rubrique : la salle de l'atelier où elle se trouve, et le chemin pour y retourner. */
export default function BandeauSalle({ rubrique }: { rubrique: string }) {
  const s = salleDeRubrique(rubrique);
  return (
    <a key={s.id} className="bandeau-salle" href={`/atelier?salle=${s.id}`} style={{ "--salle": s.couleur } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/atelier/plan/bandeau-${s.id}.webp`} alt="" width={1650} height={540} />
      <span className="bandeau-texte">
        <strong>Bureau {s.nom}</strong>
        <span>{s.role}</span>
      </span>
      <span className="bandeau-bouton">Voir le bureau</span>
    </a>
  );
}
