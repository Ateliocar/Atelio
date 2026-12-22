# Atelio

Le logiciel d’atelier pour la restauration de voitures de collection : la direction pilote, les collaborateurs travaillent, les clients suivent leur voiture.

Cette première version reprend fidèlement la **Maquette Atelio v2** (11 écrans). Les données sont encore des exemples : les comptes, la base de données, les photos (Supabase) et les abonnements (Stripe) viendront ensuite.

## Les pages

| Adresse | Écran |
| --- | --- |
| `/` | Accueil : présentation d’Atelio (responsable, collaborateurs, clients) |
| `/fonctionnalites-et-tarifs` | Site vitrine : produit, vidéo, tarifs |
| `/connexion` | Connexion (direction, collaborateur, client) |
| `/inscription` | Créer mon compte (essai gratuit) |
| `/creer-mon-garage` | Profil du garage et tarifs |
| `/atelier` | L’atelier du responsable en 3D : 8 salles, un agent par salle, planning modifiable, journée heure par heure |
| `/direction` | Espace direction / chef d’atelier (33 rubriques) |
| `/collaborateur` | Appli mobile collaborateur |
| `/suivi` | Espace client : suivi et accords |
| `/rendez-vous` | Prise de rendez-vous et avis client |
| `/vitrine` | Page vitrine publique d’un atelier |
| `/espace-atelio` | Espace réservé à Atelio (satisfaction des garages) |

## Technique

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript, prêt pour [Vercel](https://vercel.com).
- Chaque écran est dans `app/<page>/` : `page.tsx` (titre de la page), `Ecran.tsx` (l’écran, en React), `styles.ts` (ses styles et animations).
- `maquette/` garde les fichiers d’origine de la maquette, et `scripts/convertir-maquette.mjs` les a transformés en pages. Relancer ce script **écrase** les écrans : à ne faire que tant qu’ils n’ont pas été modifiés à la main.
- La vidéo de présentation est dans `public/video/`.

## L’atelier 3D

- On arrive par la rue, les portes s’ouvrent, puis on voit l’atelier d’en haut. Cliquer une salle y fait entrer à pied ; « Parler à… » ouvre un face-à-face avec l’agent.
- `components/atelier3d/` : la scène ([three.js](https://threejs.org)). `moteur.ts` l’anime, `reperes.ts` donne les places (salles, portes, points de vue), `eclairage.ts` la lumière, `personnes.ts` les gestes.
- `scripts/atelier3d/` : les programmes Python qui ont fabriqué les modèles et calculé la lumière du bâtiment (Blender). À relancer seulement pour changer les murs ou les meubles.
- `lib/atelier/donnees.ts` : l’équipe, les voitures et la semaine d’exemple. **Le planning est la source** : la scène, les agents et la rubrique Planning en sont déduits.
- `lib/atelier/planning.ts`, `suivi.ts`, `reglages.ts` : planning modifié, actions du responsable, prénoms, visages et informations choisies. Gardés dans le navigateur, en attendant la base de données.
- `app/theme.css` : le style commun à toutes les pages, accordé à la scène.
- `public/atelier/` : modèles, lumière et images de la scène. Les origines et licences sont dans `public/atelier/CREDITS.md`.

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
3. Abonnements avec Stripe (Essentiel 29 €, Pro 59 €, Atelier+ 99 € HT/mois, offre de lancement 19,99 €).
