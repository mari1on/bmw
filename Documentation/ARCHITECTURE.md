# Architecture du projet

## Vue d'ensemble

```text
                    Navigateur web
                          |
                          v
                 Frontend React / Vite
                          |
                          v
                      API Gateway
                          |
       +------------------+-------------------+
       |         |        |        |          |
       v         v        v        v          v
    User     Vehicle  Reservation Event  Reclamation
   Service   Service  & Order     Service  Service
       |         |        |        |          |
       +---------+--------+--------+----------+
                          |
              Maintenance Service
                          |
                 Loyalty Service

       Discovery Server : découverte des services
       Identity Provider : authentification/autorisation
```

Ce schéma représente l'architecture cible à réaliser, pas une architecture backend déjà présente dans le ZIP. Les services, le gateway et le serveur de découverte doivent encore être codés/configurés.

## Frontend actuellement fourni

Le frontend utilise React, TypeScript et Vite. Les appels HTTP sont centralisés dans `src/services/api/httpClient.ts`; les routes sont centralisées dans `src/services/api/endpoints.ts`. Les services frontend basculent vers `src/data/preview/previewGateway.ts` lorsque le mode aperçu est actif.

## Acteurs et accès

- Administrateur : rôle `ADMIN` présent dans le frontend.
- Client : rôle `CUSTOMER` présent dans le frontend.
- Technicien : acteur prévu par le projet, mais rôle, écrans et autorisations non implémentés dans le frontend reçu.

Les règles d'autorisation doivent être contrôlées côté backend, même si le frontend masque certaines pages.
