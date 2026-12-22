import type { Metadata, Viewport } from "next";
import Vivant from "@/components/anime/Vivant";
import Bulles from "@/components/Bulles";
import "./theme.css";
import "./icones.css";

export const metadata: Metadata = {
  title: { default: "Atelio – Le logiciel d’atelier", template: "%s · Atelio" },
  description:
    "Atelio, le logiciel qui fait tourner l’atelier : la direction pilote, les collaborateurs travaillent, les clients suivent leur voiture.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a110f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        {children}
        <Bulles />
        <Vivant />
      </body>
    </html>
  );
}
