/** Le logo d'Atelio, partagé par les nouveaux écrans. */
export default function Marque({ taille = 38 }: { taille?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ flex: "none", display: "block" }}>
      <circle cx="20" cy="20" r="18" fill="none" stroke="var(--laiton)" strokeWidth="2" />
      <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="var(--laiton)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="22" r="1.4" fill="var(--vert)" />
    </svg>
  );
}
