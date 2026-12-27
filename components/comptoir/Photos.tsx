"use client";

import { useRef, useState } from "react";
import { Icone } from "@/components/anime";
import { notifier } from "@/lib/bulles";
import { changer, lireDossiers } from "@/lib/comptoir/dossiers";
import s from "./comptoir.module.css";

/** Réduit une photo avant de la garder : un téléphone en donne de plusieurs mégaoctets. */
async function reduire(f: File): Promise<string> {
  const image = await createImageBitmap(f), k = Math.min(1, 720 / Math.max(image.width, image.height));
  const c = document.createElement("canvas");
  c.width = Math.round(image.width * k); c.height = Math.round(image.height * k);
  c.getContext("2d")!.drawImage(image, 0, 0, c.width, c.height);
  image.close();
  return c.toDataURL("image/jpeg", 0.65);
}

export default function Photos({ dossier, angles }: { dossier: string; angles: string[] }) {
  const champ = useRef<HTMLInputElement>(null);
  const [vise, setVise] = useState(angles[0]);
  const photos = lireDossiers().find((d) => d.id === dossier)?.photos ?? {};
  const prendre = async (f?: File) => {
    if (!f) return;
    try {
      const image = await reduire(f);
      changer(dossier, { photos: { ...lireDossiers().find((d) => d.id === dossier)?.photos, [vise]: image } });
    } catch {
      notifier({ titre: "Atelio", texte: "Cette photo n’a pas pu être ouverte." });
    }
  };
  return (
    <div className={s.photos}>
      <input ref={champ} type="file" accept="image/*" capture="environment" hidden onChange={(e) => { prendre(e.target.files?.[0]); e.target.value = ""; }} />
      {angles.map((a) => (
        <button key={a} type="button" data-prise={!!photos[a]} aria-label={`${photos[a] ? "Refaire" : "Prendre"} la photo : ${a}`} onClick={() => { setVise(a); champ.current?.click(); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {photos[a] ? <img src={photos[a]} alt="" /> : <Icone d="M4 8h3l2-3h6l2 3h3v11H4zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0" />}
          <span>{a}</span>
        </button>
      ))}
    </div>
  );
}
