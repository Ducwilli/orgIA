# OrgIA

OrgIA est une secrétaire IA en ligne : elle réunit l'emploi du temps de la fac, le planning du travail, les mails et le rythme de vie dans un seul agenda, et l'organise. Elle peut modifier l'agenda seule, mais chaque modification est notifiée, expliquée et annulable.

Projet personnel d'apprentissage, construit étape par étape avec la méthode d'une équipe en entreprise : cahier des charges, user stories, livraison par lots.

## Statut

Phase 1, lot 0 : mise en place du socle. Rien n'est encore en ligne.

## Feuille de route

| Phase | Contenu | Lots |
| --- | --- | --- |
| 1. Calendrier sans IA | Comptes, événements (créer, modifier, supprimer), vues jour, semaine et mois, événements répétés, import ADE (iCal), abonnement iCal | 0 à 3 |
| 2. Mails sans IA | Gmail et messagerie de la fac dans une seule boîte, lecture, recherche | 4 |
| 3. L'IA | Clé d'API (Mistral, OpenAI, Anthropic), suivi des coûts, secrétaire, notifications annulables, résumés de mails, import du planning 4escape | 5 à 7 |

## Stack

- **Langage :** TypeScript
- **Application :** Next.js (React, routes d'API)
- **Base de données :** PostgreSQL, avec Prisma
- **Tâches de fond :** un worker Node.js
- **Environnement :** Docker et Docker Compose
- **Hébergement prévu :** VPS OVHcloud

## Prérequis

| Outil | Version |
| --- | --- |
| Node.js | v26.13.0 |
| npm | 11.20.0 |
| Git | 2.55.0 |
| Docker | 29.10.1 |

## Lancer le projet

Les instructions arriveront avec le lot 0.

## Auteur

William Desmuliers, L3 Informatique, ISTIC, Université de Rennes.
