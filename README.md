# BMW Vehicle Management Platform

Plateforme de gestion de véhicules BMW composée d'une application cliente et d'une architecture backend orientée microservices.

## Structure du dépôt

```text
bmw-vehicle-management/
├── Backend/
│   ├── api-gateway/
│   ├── discovery-server/
│   ├── user-service/
│   ├── vehicle-service/
│   ├── reservation-order-service/
│   ├── event-service/
│   ├── reclamation-service/
│   ├── maintenance-service/
│   └── loyalty-service/
├── Frontend/
│   ├── src/
│   ├── package.json
│   ├── .env.example
│   └── ...
├── Documentation/
│   ├── ARCHITECTURE.md
│   ├── MICROSERVICES.md
│   └── TESTING.md
├── .gitignore
└── README.md
```

> **État du dépôt fourni :** l'archive de départ contenait le frontend React/TypeScript uniquement. Les dossiers Backend ci-dessus sont des emplacements préparés pour recevoir le code des services ; ils ne contiennent pas encore d'implémentations Spring Boot. Le frontend peut néanmoins être lancé en mode démonstration avec des données locales.

## Fonctionnalités prévues

- Consultation du catalogue et des détails des véhicules.
- Gestion des utilisateurs et des profils.
- Réservations et commandes.
- Gestion des événements.
- Gestion des réclamations.
- Suivi de la maintenance.
- Gestion du programme de fidélité.
- Espaces et permissions selon les rôles de la plateforme.

## Acteurs

- **Administrateur (`ADMIN`)** : gestion et supervision de la plateforme.
- **Technicien (`TECHNICIEN`)** : opérations métier liées notamment à la maintenance, selon les permissions qui seront définies dans le backend.
- **Client (`CUSTOMER`)** : consultation du catalogue et utilisation des fonctionnalités client déjà présentes dans le frontend.

Attention : dans le code frontend reçu, les rôles actuellement déclarés sont `ADMIN` et `CUSTOMER`. Le rôle `TECHNICIEN` et son interface/permissions restent à intégrer.

## Technologies repérées dans le frontend

- React 19 et TypeScript
- Vite
- React Router
- TanStack Query
- Axios
- Tailwind CSS
- React Hook Form et Zod

L'architecture backend cible peut être réalisée avec Spring Boot / Spring Cloud, un API Gateway et un serveur de découverte. La configuration et les choix définitifs sont à documenter avec le code backend réellement développé.

## Démarrer le frontend

Prérequis : Node.js (version 22.12 ou supérieure recommandée pour la version actuelle de Vite) et npm.

```bash
cd Frontend
cp .env.example .env
npm install
npm run dev
```

Ouvrir ensuite : <http://localhost:3000>

Le mode aperçu est activé par défaut dans `.env.example`. Sur la page `/login`, choisir **Customer Preview** ou **Admin Back Office**. Aucun mot de passe n'est nécessaire pour ces sessions de démonstration.

Autres vérifications :

```bash
npm run lint
npm run build
```

Le guide détaillé est dans [Documentation/TESTING.md](Documentation/TESTING.md).

## Backend et intégration

Les services backend ne sont pas inclus dans l'archive de départ. Pour connecter le frontend à un backend réel :

1. Implémenter et démarrer les microservices ainsi que l'API Gateway.
2. Aligner les routes REST backend sur les chemins déclarés dans `Frontend/src/services/api/endpoints.ts`.
3. Configurer CORS et l'authentification/autorisation.
4. Dans `Frontend/.env`, définir `VITE_USE_PREVIEW_DATA=false` et renseigner `VITE_API_GATEWAY_URL`.
5. Ajouter l'intégration du service de fidélité, qui n'est pas encore présente dans les appels API du frontend fourni.

Ne jamais pousser de fichier `.env` ni de clé API dans Git. Seul `.env.example` doit être versionné.

## Documentation

- [Architecture](Documentation/ARCHITECTURE.md)
- [Responsabilités des microservices](Documentation/MICROSERVICES.md)
- [Installation et tests locaux](Documentation/TESTING.md)
