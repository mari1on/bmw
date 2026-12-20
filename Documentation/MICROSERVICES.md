# Microservices prévus

| Service | Responsabilité principale |
|---|---|
| User Service | Comptes, profils, rôles et utilisateurs |
| Vehicle Service | Catalogue, informations, disponibilité et stock des véhicules |
| Reservation & Order Service | Réservations, commandes et suivi du processus de paiement |
| Event Service | Événements et inscriptions |
| Reclamation Service | Création, suivi et traitement des réclamations |
| Maintenance Service | Interventions et suivi de maintenance |
| Loyalty Service | Points, niveaux, récompenses et avantages de fidélité |

## Composants d'infrastructure

- **API Gateway** : point d'entrée unique et routage vers les services.
- **Discovery Server** : registre/découverte des instances de services (si Eureka est retenu).
- **Identity Provider** : gestion centralisée de l'identité et des jetons (par exemple Keycloak si retenu).

Les responsabilités sont proposées à partir des noms de services et des écrans déjà présents. Les contrats REST, les entités, les événements et les règles métier doivent être confirmés par l'équipe.

## État de l'intégration frontend

Le frontend fourni contient des clients/API pour User, Vehicle, Reservation & Order, Event, Reclamation et Maintenance. Le service Loyalty est demandé dans l'architecture cible, mais ses endpoints et ses appels frontend restent à ajouter.
