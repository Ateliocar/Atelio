import type { Metadata } from "next";
import Marque from "@/components/Marque";
import Comptoir from "@/components/comptoir/Comptoir";

export const metadata: Metadata = { title: "Comptoir" };

export default function Page() {
  return (
    <div className="pg" style={{ minHeight: "100vh" }}>
      <header>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href="/" aria-label="Atelio, accueil" style={{ display: "flex", minHeight: 44, alignItems: "center" }}><Marque taille={34} /></a>
          <nav aria-label="Espaces" style={{ display: "flex", gap: 24 }}>
            <a href="/comptoir" aria-current="page" style={{ color: "var(--texte)", textDecoration: "none", fontWeight: 600 }}>Comptoir</a>
            <a href="/atelier" style={{ color: "var(--texte-2)", textDecoration: "none", fontWeight: 600 }}>Atelier</a>
            <a href="/direction" style={{ color: "var(--texte-2)", textDecoration: "none", fontWeight: 600 }}>Direction</a>
          </nav>
        </div>
      </header>
      <main><Comptoir /></main>
    </div>
  );
}
