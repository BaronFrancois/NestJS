# Front (optionnel)

Ce dossier est prévu pour **ajouter un front** si le TP le demande.

Tu peux y mettre par exemple :

- Un projet **React** ou **Vue** (create-react-app, Vite, etc.) qui appelle l’API NestJS sur `http://localhost:3000`
- Une simple **page HTML + JavaScript** qui fait des `fetch()` vers les routes de l’API (user, auth, ta ressource personnalisée)

L’API reste dans `src/` à la racine du projet. Le front n’a pas besoin de modifier le backend, seulement d’appeler les routes.

**Exemple d’URL de l’API :**

- Swagger : `http://localhost:3000/api`
- Users : `http://localhost:3000/user`
- Auth (login) : selon ton `AuthController` (ex. `POST http://localhost:3000/auth/login`)

Si le TP ne demande pas de front, tu peux laisser ce dossier tel quel.
