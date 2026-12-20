# Installer, lancer et tester le projet sur un PC

Ce guide concerne d'abord le frontend contenu dans l'archive AI Studio. Le backend n'était pas inclus dans le ZIP initial ; il n'est donc pas possible de tester les vrais microservices à ce stade.

## 1. Prérequis

- Node.js 22.12 ou supérieur (Node 24 convient).
- npm.
- Git, pour cloner le dépôt.

Dans un terminal, vérifier les versions :

```bash
node -v
npm -v
```

Sous Windows, tu peux utiliser PowerShell ou Ubuntu via WSL. Si tu travailles déjà dans Ubuntu/WSL, exécute les commandes suivantes dans ce terminal.

## 2. Récupérer le dépôt

Après avoir poussé le projet sur GitHub :

```bash
git clone <URL_DU_DEPOT>
cd bmw-vehicle-management/Frontend
```

Remplace `<URL_DU_DEPOT>` par l'URL HTTPS ou SSH de ton dépôt GitHub.

## 3. Préparer l'environnement frontend

Depuis le dossier `Frontend` :

```bash
cp .env.example .env
npm install
```

Ouvre `Frontend/.env` et vérifie ces valeurs :

```env
VITE_API_GATEWAY_URL="http://localhost:8080"
VITE_USE_PREVIEW_DATA="true"
```

`VITE_USE_PREVIEW_DATA=true` active les données de démonstration. La Gateway n'a pas besoin d'être lancée pour tester l'interface dans ce mode. Aucune clé Gemini n'est nécessaire pour le parcours d'aperçu de base ; ne renseigne une clé que si une fonctionnalité qui l'utilise est réellement activée.

## 4. Lancer l'application

Toujours dans `Frontend` :

```bash
npm run dev
```

Vite affiche une adresse locale, normalement :

```text
http://localhost:3000
```

Ouvre cette adresse dans Chrome, Edge ou Firefox. Pour arrêter le serveur : `Ctrl + C` dans le terminal.

## 5. Tester les parcours disponibles

1. Ouvre `http://localhost:3000/login`.
2. Clique sur **Customer Preview** pour tester l'espace client : accueil, catalogue, détails d'un véhicule, événements, réservations, réclamations et profil.
3. Déconnecte-toi puis ouvre `/login` de nouveau.
4. Clique sur **Admin Back Office** pour tester le tableau de bord et les écrans de gestion : utilisateurs, véhicules, réservations/commandes, événements, réclamations et maintenance.
5. Essaie les formulaires, filtres, recherches et changements d'état disponibles dans l'interface.

Les sessions de prévisualisation n'utilisent pas de compte ni de mot de passe réel. Les données sont gérées par un objet en mémoire dans le navigateur : les changements ne sont pas persistés dans une vraie base de données et peuvent disparaître après un rechargement.

Le rôle `TECHNICIEN` n'est pas encore proposé sur l'écran de connexion du code reçu.

## 6. Vérifier le code et préparer une version de production

Depuis `Frontend` :

```bash
npm run lint
npm run build
```

- `lint` lance TypeScript en mode vérification (`tsc --noEmit`).
- `build` génère la version de production dans `Frontend/dist/`.

Pour servir localement cette version après le build :

```bash
npm run preview
```

Vite indique alors l'URL locale, normalement `http://localhost:4173`.

## 7. Connecter le vrai backend plus tard

Quand les microservices et la Gateway seront implémentés et démarrés :

1. Vérifie que la Gateway écoute bien sur l'adresse configurée.
2. Vérifie que les routes backend correspondent à `Frontend/src/services/api/endpoints.ts`.
3. Configure CORS pour autoriser l'origine frontend `http://localhost:3000`.
4. Dans `Frontend/.env`, change :

```env
VITE_API_GATEWAY_URL="http://localhost:8080"
VITE_USE_PREVIEW_DATA="false"
```

5. Redémarre le serveur Vite après toute modification du fichier `.env`.
6. Teste l'authentification réelle et chaque endpoint via la Gateway.

Attention : avec le mode aperçu désactivé, le frontend attend de vraies réponses API. Il ne suffit donc pas de désactiver le mode aperçu : les services backend doivent être fonctionnels. Le service de fidélité et le rôle `TECHNICIEN` restent aussi à intégrer au frontend.

## 8. Problèmes fréquents

- **`npm` ou `node` introuvable** : installe Node.js puis ferme et rouvre le terminal.
- **Erreur de version Node/Vite** : vérifie `node -v` et utilise Node 22.12+ ou 24.
- **Port 3000 déjà utilisé** : lance `npm run dev -- --port 3001`, puis ouvre `http://localhost:3001`.
- **Page blanche ou erreur de dépendance** : arrête Vite, exécute `npm install`, puis relance `npm run dev` et consulte les erreurs du terminal et de la console du navigateur.
- **Erreur de connexion Gateway en mode démo** : vérifie que `VITE_USE_PREVIEW_DATA=true`, puis redémarre Vite.
- **Ne pas committer les secrets** : le fichier `.env` est ignoré par Git ; seul `.env.example` doit être partagé.
