import type { Metadata, Viewport } from "next";
import Bulles from "@/components/Bulles";
import "./polices.css";
import "./theme.css";

export const metadata: Metadata = {
  title: { default: "Atelio – Le logiciel d’atelier", template: "%s · Atelio" },
  description:
    "Atelio, le logiciel qui fait tourner l’atelier : la direction pilote, les collaborateurs travaillent, les clients suivent leur voiture.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/polices/archivo.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/polices/inter.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* L'ouverture animée ne se joue qu'une fois par visite : on le sait avant le premier affichage. */}
        <script dangerouslySetInnerHTML={{ __html: `try{for(const c of ["site","garage","client"])if(sessionStorage["atelio-vu-"+c])document.documentElement.setAttribute("data-vu-"+c,"")}catch{}` }} />
      </head>
      <body>
        {children}
        <Bulles />
      </body>
    </html>
  );
}
