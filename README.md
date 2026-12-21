# Kasa

Application de location immobilière développée avec React.

**Prérequis** — Node.js, npm et Git.

## Étape 1 — Récupérer le projet

```bash
git clone https://github.com/sylvain74pro-tech/projet-8-kasa.git
cd projet-8-kasa
```

## Étape 2 — Lancer le backend

Dans un premier terminal, depuis la racine du projet, exécuter les commandes suivantes.

```bash
cd backend
npm install
node server.js
```

## Étape 3 — Lancer le frontend

Dans un deuxième terminal, depuis la racine du projet, exécuter les commandes suivantes.

```bash
cd frontend
npm install
npm start
```

Le site est accessible par défaut sur [http://localhost:5173](http://localhost:5173).

## Étape 4 — Exécuter les tests

Dans un troisième terminal, depuis la racine du projet, exécuter les commandes suivantes.

```bash
cd frontend
npx vitest run
```

Les tests utilisent Vitest et React Testing Library pour vérifier le fonctionnement des composants `Card` et `Collapse`.
