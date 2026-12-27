import { Icone } from "@/components/anime";
import s from "./comptoir.module.css";

/** Le numéro du porte-clés, toujours présenté pareil : au comptoir et sur le téléphone du collaborateur. */
export default function Cle({ n }: { n: number }) {
  return <span className={s.cle} aria-label={`Clé numéro ${n}`}><Icone d="M12.5 11.5L21 3M17 7l3 3M14.5 15.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0" taille={18} />{n}</span>;
}
