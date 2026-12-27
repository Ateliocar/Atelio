# Atelio – notes pour Claude

- Propriétaire : marin, débutant, parle français. Répondre en français simple.
- Next.js 16 (App Router), React 19, TypeScript non strict. Voir AGENTS.md (règles Next.js).
- Les écrans `app/*/Ecran.tsx` sont générés depuis `maquette/*.html` par `scripts/convertir-maquette.mjs` (logique d'origine = classe `Component extends DCLogic` avec `renderVals()`, voir `lib/dc.ts`). Ils sont maintenant du code normal : les modifier à la main, puis ne plus relancer le script pour ces écrans.
- Style : mode sombre partout. `app/theme.css` donne les couleurs (variables `--fond`, `--carte`, `--texte`, `--vert`, `--laiton`…) et l'habillage commun ; les écrans écrivent `style={{ color: "var(--texte)" }}`. Les sélecteurs `[style*="…var(--trait)"]` en dépendent. Sur un fond menthe ou laiton, le texte est `var(--sur-plein)`.
- Palette : nuit verte #0A110F, menthe #92E5C3 / #A9EFD3, laiton #E0B96F, rouge #FF9A8F. Pas de noir + orange. Polices Archivo, Inter, IBM Plex Mono.
- Atelier vu de dessus : `/atelier` (plan dans `components/plan/`, données dans `lib/atelier/`). Peu de choses à l'écran, c'est voulu. Le planning est la seule source pour les voitures et l'équipe, `lib/atelier/suivi.ts` pour les actions, `documents.ts` pour les papiers rangés, `reglages.ts` pour les prénoms, visages et rubriques cachées ; ne pas recopier ces données ailleurs. `suivi-regles.ts`, `documents-regles.ts` et `consigne.ts` servent aussi au serveur : pas de hooks ni de « use client » dedans.
- Comptoir : `lib/comptoir/dossiers.ts` est la seule source des passages (comptoir, téléphone du collaborateur, compte client). La rubrique « Réception et restitution » affiche le même composant. Une seule action forte par écran. Le client ne voit ni remarques internes, ni temps passé.
- Agents : `app/api/agents` appelle Claude si `ANTHROPIC_API_KEY` existe, sinon les règles de `agents.ts`. Un agent propose une action (`actions.ts`), le responsable la confirme toujours. `app/api/agents/document` lit un papier déposé (même clé), sinon il est classé d'après son nom.
- `lib/atelier/plan.ts` et `scripts/atelier/vue_dessus.py` décrivent le même bâtiment : garder les deux d'accord. Après un changement de murs, relancer le rendu (Blender, environ 45 min) puis `images.py`.
- Notifications : toujours `notifier()` de `lib/bulles.ts` (bulle façon téléphone), jamais un encart. Animations communes dans `components/anime/`.
- Règle métier : ne jamais afficher de durée de travaux au client avant le devis.
- Prévu : Supabase (comptes, données, photos), Stripe (abonnements), déploiement Vercel.
