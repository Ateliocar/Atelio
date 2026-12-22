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

- `components/atelier3d/` : la scène ([three.js](https://threejs.org)), entièrement dessinée par le code (aucun modèle 3D à télécharger).
- `lib/atelier/donnees.ts` : l’équipe, les voitures et la semaine d’exemple. **Le planning est la source** : la scène, les agents et la rubrique Planning en sont déduits.
- `lib/atelier/planning.ts` : le planning modifié est gardé dans le navigateur, en attendant la base de données.
- `lib/atelier/suivi.ts` : les actions du responsable (pièces commandées, relances, contrôles, rappels, congé), le stock qui en découle et les horaires de la journée. Partagé avec `/direction`, gardé dans le navigateur.
- `app/atelier/Contenu.tsx` : les listes et boutons de chaque salle. Dans la scène, on peut aussi faire glisser une voiture vers un pont, régler l’heure et suivre la visite guidée.
- `lib/atelier/agents.ts` : les réponses des agents. Ce sont des règles calculées sur les données d’exemple, **pas encore une vraie IA**.
- `app/theme.css` : le style commun à toutes les pages, accordé à la scène.
- `public/atelier/` : images de la scène, utilisées en décor et pendant le chargement. À refaire si la scène change.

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
