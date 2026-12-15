# Kasa – Application de location immobilière

Kasa permet de parcourir les annonces, de consulter les photos et les équipements d’un logement et de découvrir son hôte. L’interface React utilise Vite et React Router. Une API Express fournit les données des logements.

## 1. Vérifier les prérequis

Installer [Git](https://git-scm.com/) et [Node.js](https://nodejs.org/) (version 24 recommandée). Node.js inclut npm.

Vérifier que ces trois commandes affichent un numéro de version.

```bash
git --version
node -v
npm -v
```

## 2. Récupérer le projet

```bash
git clone https://github.com/sylvain74pro-tech/projet-8-kasa.git
cd projet-8-kasa
```

Si le projet est déjà présent sur l’ordinateur, ouvrir directement un terminal dans le dossier `projet-8-kasa`. Ce dossier contient `backend` et `frontend`.

## 3. Démarrer l’API dans le premier terminal

Depuis la racine du projet, installer les dépendances et lancer le serveur.

```bash
cd backend
npm install
node server.js
```

Attendre le message `Listening on port 8080`. Ouvrir [la liste des logements](http://localhost:8080/api/properties) pour vérifier que le navigateur affiche les données au format JSON.

**Garder ce terminal ouvert** pendant toute l’utilisation du site.

## 4. Démarrer le site dans un deuxième terminal

Ouvrir un deuxième terminal à la racine du projet, dans `projet-8-kasa`.

```bash
cd frontend
npm install
npm start
```

Sous Windows, si PowerShell bloque npm, utiliser `npm.cmd install` et `npm.cmd start` à la place des commandes npm correspondantes.

Vite ouvre le site dans le navigateur. Si la page ne s’ouvre pas, utiliser l’adresse affichée dans le terminal, généralement [http://localhost:5173](http://localhost:5173).

Vérifier que les cartes apparaissent sur la page d’accueil et ouvrir une fiche de logement. Si les données ne s’affichent pas, vérifier que l’API de l’étape 3 répond sur le port 8080.
