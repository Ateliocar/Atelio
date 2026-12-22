# Atelio – notes pour Claude

- Propriétaire : marin, débutant, parle français. Répondre en français simple.
- Next.js 16 (App Router), React 19, TypeScript non strict. Voir AGENTS.md (règles Next.js).
- Les écrans `app/*/Ecran.tsx` sont générés depuis `maquette/*.html` par `scripts/convertir-maquette.mjs` (logique d'origine = classe `Component extends DCLogic` avec `renderVals()`, voir `lib/dc.ts`). Ils sont maintenant du code normal : les modifier à la main, puis ne plus relancer le script pour ces écrans.
- Les styles de chaque écran sont dans `styles.ts` (injectés dans la page). Beaucoup de sélecteurs CSS ciblent `[style*="prop:valeur"]` : React écrit les styles sans espace après les deux-points.
- Palette : crème #FAF8F4, vert anglais #0F3B2C / #1E5B44, laiton #C9A45C, rouge #9B2C2C. Polices Archivo, Inter, IBM Plex Mono.
- Atelier 3D : `/atelier` (scène dans `components/atelier3d/`, données dans `lib/atelier/`). Le planning est la seule source pour les voitures et l'équipe, `lib/atelier/suivi.ts` pour les actions (commandes, relances…), `reglages.ts` pour les prénoms, visages et informations affichées ; ne pas recopier ces données ailleurs. `suivi-regles.ts` et `consigne.ts` servent aussi au serveur : pas de hooks ni de « use client » dedans.
- Agents : `app/api/agents` appelle Claude si `ANTHROPIC_API_KEY` existe, sinon les règles de `agents.ts`. Un agent propose une action (`actions.ts`), le responsable la confirme toujours.
- `components/atelier3d/reperes.ts` et `scripts/atelier3d/batiment.py` décrivent le même bâtiment : garder les deux d'accord. Après un changement de murs, relancer la cuisson (25 min) ; `public/atelier/batiment/plan.json` place les meubles et les lampes.
- Style commun : `app/theme.css`, écrit en sélecteurs plus forts « html body .pg » ; cibler les styles en ligne sous les deux formes (`#ECE7DE` et `rgb(236, 231, 222)`).
- Règle métier : ne jamais afficher de durée de travaux au client avant le devis.
- Prévu : Supabase (comptes, données, photos), Stripe (abonnements), déploiement Vercel.
