"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SalleId } from "@/lib/atelier/salles";
import { resumes } from "@/lib/atelier/resumes";
import { useSuivi, type EtatArticle } from "@/lib/atelier/suivi";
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
  /** Joue l'arrivée depuis la rue (sinon on descend du ciel). */
  arrivee?: boolean;
  auLieu?: (s: SalleId | null) => void;
  auProgres?: (k: number) => void;
  /** L'appareil n'a pas la 3D, ou la scène n'a pas pu être chargée. */
  auEchec?: () => void;
  /** Personnage de chaque salle et nom peint sur la façade. */
  visages?: Record<SalleId, SalleId>;
  garage?: string;
  auClic?: (c: Cible | null) => void;
  auDepot?: (voiture: string, poste: PosteId) => void;
  auPret?: (m: MoteurAtelier | null) => void;
  className?: string;
  children?: React.ReactNode;
};

/** La scène 3D. Le moteur (three.js) n'est téléchargé que lorsqu'elle approche de l'écran. */
export default function Atelier3D({ semaine, jour, mode = "complet", vue = "ensemble", marge, image = "/atelier/ensemble.webp", heure = 10, stock, arrivee, auLieu, auProgres, auEchec, visages, garage, auDepot, auClic, auPret, className, children }: Props) {
  const hote = useRef<HTMLDivElement>(null);
  const moteur = useRef<MoteurAtelier | null>(null);
  const suivi = useSuivi();
  const ecrans = useMemo(() => resumes({ semaine, jour, suivi }), [semaine, jour, suivi]);
  const courant = useRef({ ecrans, semaine, jour, vue, marge, heure, stock, arrivee, auLieu, auProgres, auEchec, visages, garage, auDepot, auClic, auPret });
  courant.current = { ecrans, semaine, jour, vue, marge, heure, stock, arrivee, auLieu, auProgres, auEchec, visages, garage, auDepot, auClic, auPret };
  const [etat, setEtat] = useState<"charge" | "pret" | "sans3d">("charge");

  useEffect(() => {
    let fini = false;
    const el = hote.current!;
    const io = new IntersectionObserver(
      (e) => {
        if (!e[0].isIntersecting) return;
        io.disconnect();
        import("./moteur")
          .then(({ MoteurAtelier }) => fini ? null : MoteurAtelier.creer(el, { mode, vue: courant.current.vue, arrivee: courant.current.arrivee, visages: courant.current.visages, garage: courant.current.garage, marge: courant.current.marge, auProgres: (k) => courant.current.auProgres?.(k), auLieu: (x) => courant.current.auLieu?.(x), auClic: (x) => courant.current.auClic?.(x), auDepot: (v, p) => courant.current.auDepot?.(v, p) }))
          .then((m) => {
            if (!m) return;
            if (fini) return m.detruire();
            const c = courant.current;
            moteur.current = m;
            m.majHeure(c.heure);
            m.majPlanning(c.semaine, c.jour);
            if (c.stock) m.majStock(c.stock);
            m.majEcrans(c.ecrans);
            m.viser(c.vue ?? "ensemble");
            setEtat("pret");
            c.auPret?.(m);
          })
          .catch((e) => {
            console.error("Atelier 3D", e);
            if (fini) return;
            setEtat("sans3d");
            courant.current.auEchec?.();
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
  useEffect(() => moteur.current?.majEcrans(ecrans), [ecrans]);
  useEffect(() => { if (visages) moteur.current?.majVisages(visages); }, [visages]);
  useEffect(() => { if (garage) moteur.current?.majGarage(garage); }, [garage]);
  const droite = marge?.droite ?? 0;
  const bas = marge?.bas ?? 0;
  useEffect(() => moteur.current?.regler({ droite, bas }), [droite, bas]);

  return (
    <div className={`${styles.scene} ${className ?? ""}`} data-etat={etat}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.attente} src={image} alt="" />
      <div ref={hote} className={styles.toile} />
      {etat === "charge" ? null : children}
    </div>
  );
}
