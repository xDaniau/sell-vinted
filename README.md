# Annonces Vinted

Générateur d'annonces prêtes à poster sur Vinted. Tu déposes les photos et saisis le prix, la marque,
la taille et l'état : l'app rédige le titre, la description, les hashtags et propose la catégorie Vinted,
avec un bouton « copier » sur chaque bloc.

Tout tourne côté navigateur : aucune photo ni donnée n'est envoyée sur un serveur. Le brouillon
(hors photos) est conservé en `localStorage`.

## Démarrer

Node 22 est requis (voir `.nvmrc`).

```bash
nvm use
npm install
npm run dev
```

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Vérification TypeScript puis build de production |
| `npm run preview` | Sert le build de production |
| `npm run lint` | oxlint |

## Structure

- `src/lib/data.ts` — états Vinted, règles de catégories, marques, tailles et couleurs.
- `src/lib/listing.ts` — génération du titre, de la description, des hashtags et du conseil de prix.
- `src/components/PhotoDropzone.tsx` — dépôt, réordonnancement et suppression des photos.
- `src/components/CopyBlock.tsx` — bloc de texte avec bouton de copie.
