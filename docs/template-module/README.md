# Template module (Article)

Ce dossier est un **squelette de module** à copier pour créer une ressource personnalisée (Article, Produit, Tâche, etc.).

## Utilisation

### Option 1 – Garder "Article" tel quel

1. Copier tout le dossier `docs/template-module/` vers `src/article/`.
2. Dans `app.module.ts` :
   - `import { ArticleModule } from './article/article.module';`
   - Ajouter `ArticleModule` dans le tableau `imports`.

Tu auras alors les routes `POST/GET/PUT/DELETE /article` et `/article/:id`.

### Option 2 – Une autre entité (ex. Produit, Tâche)

1. Copier tout le dossier `docs/template-module/` vers `src/ma-ressource/` (ex. `src/product/`).
2. Renommer les fichiers : `article.*` → `ma-ressource.*` (ex. `product.schema.ts`, `product.controller.ts`, etc.).
3. Dans tous les fichiers, faire **Rechercher / Remplacer** :
   - `Article` → `MaRessource` (ex. `Product`)
   - `article` → `ma-ressource` ou `maRessource` selon le contexte (ex. `product`, `productId`, `ProductService`).
4. Adapter le schéma et les DTOs : remplacer les champs `title`, `content`, `published` par tes champs.
5. Dans `app.module.ts`, importer et déclarer `MaRessourceModule`.

Tu peux t’aider de `docs/personnalisation.schema.json` et de `docs/generateur-personnalisation.html` pour définir le nom et les champs, puis appliquer les remplacements ci-dessus.
