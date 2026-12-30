# Kasa

Application de location immobilière développée avec React et Vite dans le cadre du projet 8 OpenClassrooms.

**Prérequis** — Node.js, npm et Git.

## Étape 1 — Récupérer le projet

Si le projet est déjà installé, ouvrez le dossier `projet-8-kasa` dans VS Code et passez directement aux étapes 2 à 4.

Pour une nouvelle installation, clonez le dépôt puis ouvrez le dossier obtenu dans VS Code.

```bash
git clone https://github.com/sylvain74pro-tech/projet-8-kasa.git
cd projet-8-kasa
```

## Étape 2 — Lancer le backend

Dans un premier terminal, depuis la racine du projet, exécutez les commandes suivantes.

```bash
cd backend
npm install
node server.js
```

[Voir les logements au format JSON](http://localhost:8080/api/properties)

## Étape 3 — Lancer le frontend

Dans un deuxième terminal, depuis la racine du projet, exécutez les commandes suivantes.

```bash
cd frontend
npm install
npm run dev
```

[Ouvrir le site Kasa](http://localhost:5173/).

Si Vite indique un autre port, utilisez le lien affiché dans le terminal.

Gardez les deux terminaux ouverts. Pour les prochains démarrages, vous pouvez sauter les commandes `npm install` si les dépendances sont déjà à jour.

## Étape 4 — Lancer les tests unitaires

Ouvrez un troisième terminal dans VS Code à la racine du projet (`projet-8-kasa`), puis exécutez les commandes suivantes.

```bash
cd frontend
npx vitest run
```

Si le terminal est déjà dans `frontend`, lancez uniquement `npx vitest run`.

Les tests utilisent Vitest et React Testing Library pour vérifier le fonctionnement des composants `Card` et `Collapse`.