"use client";

import { useEffect, useRef, useState } from "react";
import type { EtatArticle } from "@/lib/atelier/suivi";
import type { PosteId, Semaine } from "@/lib/atelier/donnees";
import type { Cible, MoteurAtelier, Vue } from "./moteur";
import styles from "./atelier3d.module.css";

type Props = {
  semaine: Semaine;
  jour: number;
  mode?: "complet" | "decor";
  vue?: Vue;
  marge?: { droite?: number; bas?: number };
  /** Image affichée pendant le chargement, ou si l'appareil n'a pas la 3D. */
  image?: string;
  /** Heure affichée (7,5 à 20) : règle la lumière et la présence de l'équipe. */
  heure?: number;
  stock?: EtatArticle[];
  auClic?: (c: Cible | null) => void;
  auDepot?: (voiture: string, poste: PosteId) => void;
  auPret?: (m: MoteurAtelier | null) => void;
  className?: string;
  children?: React.ReactNode;
};

/** La scène 3D. Le moteur (three.js) n'est téléchargé que lorsqu'elle approche de l'écran. */
export default function Atelier3D({ semaine, jour, mode = "complet", vue = "ensemble", marge, image = "/atelier/ensemble.webp", heure = 10, stock, auDepot, auClic, auPret, className, children }: Props) {
  const hote = useRef<HTMLDivElement>(null);
  const moteur = useRef<MoteurAtelier | null>(null);
  const courant = useRef({ semaine, jour, vue, marge, heure, stock, auDepot, auClic, auPret });
  courant.current = { semaine, jour, vue, marge, heure, stock, auDepot, auClic, auPret };
  const [etat, setEtat] = useState<"charge" | "pret" | "sans3d">("charge");

  useEffect(() => {
    let fini = false;
    const el = hote.current!;
    const io = new IntersectionObserver(
      (e) => {
        if (!e[0].isIntersecting) return;
        io.disconnect();
        import("./moteur")
          .then(({ MoteurAtelier }) => {
            if (fini) return;
            const c = courant.current;
            const m = new MoteurAtelier(el, { mode, vue: c.vue, marge: c.marge, auClic: (x) => courant.current.auClic?.(x), auDepot: (v, p) => courant.current.auDepot?.(v, p) });
            moteur.current = m;
            m.majHeure(c.heure);
            m.majPlanning(c.semaine, c.jour);
            if (c.stock) m.majStock(c.stock);
            setEtat("pret");
            c.auPret?.(m);
          })
          .catch(() => {
            if (!fini) setEtat("sans3d");
          });
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      fini = true;
      io.disconnect();
      courant.current.auPret?.(null);
      moteur.current?.detruire();
      moteur.current = null;
    };
  }, [mode]);

  useEffect(() => moteur.current?.majPlanning(semaine, jour), [semaine, jour]);
  useEffect(() => moteur.current?.viser(vue), [vue]);
  useEffect(() => void moteur.current?.majHeure(heure), [heure]);
  useEffect(() => { if (stock) moteur.current?.majStock(stock); }, [stock]);
  const droite = marge?.droite ?? 0;
  const bas = marge?.bas ?? 0;
  useEffect(() => moteur.current?.regler({ droite, bas }), [droite, bas]);

  return (
    <div className={`${styles.scene} ${className ?? ""}`} data-etat={etat}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.attente} src={image} alt="" />
      <div ref={hote} className={styles.toile} />
      {etat === "pret" ? children : null}
    </div>
  );
}
