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

## Extension Chrome

`extension/` contient une extension qui remplit directement le formulaire de mise en vente Vinted à
partir de l'annonce préparée dans l'app (ordinateur uniquement).

1. Ouvrir `chrome://extensions`, activer le « Mode développeur ».
2. « Charger l'extension non empaquetée » et sélectionner le dossier `extension/`.
3. Préparer l'annonce dans l'app, ouvrir <https://www.vinted.fr/items/new>, puis cliquer sur l'icône
   de l'extension et sur « Remplir la page Vinted ».

Les photos restent à déposer à la main : une extension ne peut pas alimenter un champ de fichier.
Sur mobile, l'app propose à la place un collage guidé champ par champ.

## Structure

- `src/lib/data.ts` — états Vinted, règles de catégories, marques, tailles et couleurs.
- `src/lib/listing.ts` — génération du titre, de la description, des hashtags et du conseil de prix.
- `src/components/PhotoDropzone.tsx` — dépôt, réordonnancement et suppression des photos.
- `src/components/CopyBlock.tsx` — bloc de texte avec bouton de copie.
