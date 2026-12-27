# Atelio

Le logiciel des garages, de la voiture de collection à l’entretien courant : la direction pilote, les collaborateurs travaillent, les clients suivent leur voiture.

Tout suit un seul parcours : arrivée au comptoir, contrôle et travaux à l’atelier, remise des clés, compte du client. Les données sont encore des exemples : les comptes, la base de données, les photos (Supabase) et les abonnements (Stripe) viendront ensuite.

## Les pages

| Adresse | Écran |
| --- | --- |
| `/` | Présentation, tarifs et questions, sur une seule page (`/fonctionnalites-et-tarifs` y renvoie) |
| `/connexion` | Connexion (direction, collaborateur, client) |
| `/inscription` | Créer mon compte (essai gratuit) |
| `/creer-mon-garage` | Profil du garage et tarifs |
| `/atelier` | L’atelier du responsable vu de dessus : 8 bureaux, un agent par bureau, rubriques, documents à déposer |
| `/comptoir` | Le poste d’accueil (accueil, clés à rendre, facturation, factures reçues), puis une voiture de l’arrivée à la remise des clés, en quatre temps (Arrivée, Devis, Travaux, Départ) |
| `/direction` | Espace du garage : Aujourd’hui, Voitures, Planning, Clients, Factures, et Réglages |
| `/collaborateur` | Téléphone du mécanicien. `/collaborateur?cle=3` (le QR code de la clé 3) ouvre la voiture qui porte cette clé |
| `/suivi` | Espace client : suivi et accords. `/suivi?code=…` ouvre le compte d’un client du comptoir |
| `/rendez-vous` | Prise de rendez-vous et avis client |
| `/vitrine` | Page vitrine publique d’un atelier |
| `/espace-atelio` | Espace réservé à Atelio (satisfaction des garages) |

## Technique

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript, prêt pour [Vercel](https://vercel.com).
- Style : fond blanc, couleurs dans `app/theme.css`. La vue du dessus (`/atelier`) reste sombre.
- Chaque écran est dans `app/<page>/` : `page.tsx` (titre de la page), `Ecran.tsx` (l’écran, en React), `styles.ts` (ses styles et animations).
- `maquette/` garde les fichiers d’origine de la maquette, et `scripts/convertir-maquette.mjs` les a transformés en pages. Relancer ce script **écrase** les écrans : à ne faire que tant qu’ils n’ont pas été modifiés à la main.
- La vidéo de présentation est dans `public/video/`. Elle montre l’ancien style : elle n’est plus affichée sur le site.
- Le menu du garage est décrit dans `lib/menu.ts`. Les rubriques moins courantes sont dans Réglages › Autres outils.

## L’atelier vu de dessus

- `components/plan/` : le plan (`Monde.tsx`), son cadrage et ses zooms (`camera.ts`).
- `lib/atelier/plan.ts` : les pièces, les places des voitures et des agents.
- `lib/atelier/` : planning, suivi des actions, agents, documents rangés, réglages.
- `scripts/atelier/` : le rendu des images du plan (Blender), puis leur conversion.

Les agents répondent avec Claude si la variable `ANTHROPIC_API_KEY` existe sur le serveur ; sinon ils suivent des règles simples. Un document déposé est lu de la même façon, puis rangé dans le bon bureau. Le fichier lui-même n’est pas gardé.

## Le comptoir

- `lib/comptoir/dossiers.ts` : un dossier par passage (clé, état, devis, accords, travaux, points de contrôle, paiement, remise des clés). C’est aussi lui qui porte les étapes, les forfaits et la liste des points de contrôle.
- `components/comptoir/` : le comptoir, le téléphone du collaborateur, les étiquettes QR des clés, la facture et le PDF de revente.
- Le QR code appartient au numéro de clé, pas à la voiture : l’étiquette ressert pour la voiture suivante.
- Pièces : pas de fournisseurs. Le devis propose les pièces à commander, le garage appelle son magasin avec la plaque. Un devis peut se faire au téléphone, avant l’arrivée de la voiture.
- Factures de pièces (`lib/comptoir/factures.ts`) : rangées dans la voiture dont la plaque est écrite dessus ; sinon Atelio demande laquelle. Lire une photo ou un PDF demande la clé `ANTHROPIC_API_KEY`.
- Le stock (page Pièces, « Mon stock ») est facultatif.
- Simulé pour l’instant : l’envoi du mail et du SMS. La facture est un modèle, sans valeur comptable.
- Les points de contrôle s’inspirent des familles du contrôle technique, sans le remplacer.
- L’activité du garage (Collection, Généraliste, les deux) est dans `lib/atelier/reglages.ts`.
- `lib/appel.ts` : les disponibilités proposées pour l’appel de mise en place.
- Tout reste dans le navigateur : le téléphone du collaborateur et celui du client ne verront les dossiers du comptoir qu’avec la base de données.

`scripts/apercu/` construit l’aperçu cliquable, en une page sans serveur.

## Les agents et l’IA

`app/api/agents` fait répondre les agents par Claude (Anthropic), avec les vraies données de l’atelier. Il faut une clé, à créer sur [platform.claude.com](https://platform.claude.com) puis à mettre dans la variable `ANTHROPIC_API_KEY` (sur Vercel : Settings, Environment Variables ; sur son ordinateur : fichier `.env.local`). Ne jamais l’écrire dans le code.

- Sans clé, tout fonctionne : les agents répondent avec les règles de `lib/atelier/agents.ts`.
- Chaque question est payante. Avant d’ouvrir le site au public, réserver cette adresse aux comptes connectés : aujourd’hui seul un frein par adresse la protège.
- Les questions et les données de l’atelier envoyées à l’IA sont conservées 30 jours par Anthropic : à indiquer dans la politique de confidentialité.
- La voix est celle du navigateur.

## Lancer sur son ordinateur

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Prochaines étapes

1. Mise en ligne automatique avec Vercel (relié à ce dépôt).
2. Comptes et données avec Supabase (connexion direction / collaborateur par code / client par e-mail + code de suivi).
3. Abonnements avec Stripe (deux abonnements complets : Atelio, 59 € HT/mois ; Atelio avec téléphones, abonnement annuel obligatoire, prix des téléphones à fixer ; offre de lancement 19,99 € à confirmer).
