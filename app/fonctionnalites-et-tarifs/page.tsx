import { redirect } from "next/navigation";

/** Tout est sur la page d'accueil. L'adresse reste valable pour les liens déjà donnés. */
export default function Page() {
  redirect("/#tarifs");
}
