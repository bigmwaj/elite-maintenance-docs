---
sidebar_position: 4
title: "Rôles et profils"
description: "Les rôles livrés avec la plateforme, le métier hospitalier de chacun et ce qu'il ouvre."
---

# Rôles et profils

Ce que vous voyez et ce que vous pouvez faire dépend des **rôles** que votre administrateur vous a
attribués. Un rôle correspond à un métier : il ouvre les écrans de ce métier, les actions qu'il fait,
et le tableau de bord qui le sert.

La plateforme est livrée avec des **rôles standard**, dont le nom commence par `STD-`. Votre
établissement peut les utiliser tels quels, les compléter ou créer les siens (voir
[Utilisateurs et accès](../administration/utilisateurs-et-acces.md)).

## Au cœur de l'hôpital

| Rôle | Pour qui | Ce qu'il permet |
|---|---|---|
| `STD-REPROCESSING_REQUESTER` — Émetteur d'avis | Le bloc opératoire, une unité de soins, un chirurgien | Signaler des instruments à retraiter : [émettre un avis](../retraitement/avis.md). |
| `STD-REPROCESSING_OPERATOR` — Opérateur de retraitement | Le préposé de l'unité de retraitement | Prendre les instruments en charge et conduire leur retraitement : [prises en charge](../retraitement/prises-en-charge.md), groupes, gammes, désassemblage, tâches de suivi. |
| `STD-DISPATCH_REQUESTER` — Demandeur de mise à disposition | Le bloc, une unité de soins | [Demander](../mise-a-disposition/demandes.md) des kits, des outils, des consommables et suivre leur livraison. |
| `STD-DISPATCHER` — Répartiteur | Le répartiteur, la logistique | Traiter les demandes : réserver, approuver, préparer, livrer et faire revenir le matériel ; émettre des avis de retraitement. |
| `STD-STORE_KEEPER` — Magasinier | Le magasin | Les magasins, le stock, les outils, la préparation des kits, la réception. |
| `STD-INVENTORY_MANAGER` — Gestionnaire d'inventaire | Le responsable du magasin | Le catalogue, les niveaux de stock, les magasins. |

## Par extension

| Rôle | Pour qui | Ce qu'il permet |
|---|---|---|
| `STD-MAINTENANCE_MANAGER` | Le chef du service biomédical ou technique | Piloter la maintenance des équipements. |
| `STD-MAINTENANCE_PLANNER` | Le planificateur | Planifier la maintenance, préventive en particulier. |
| `STD-MAINTENANCE_SUPERVISOR` | Le superviseur | Superviser l'exécution des bons de travail. |
| `STD-MAINTENANCE_TECHNICIAN` | Le technicien biomédical | Exécuter les bons de travail. |
| `STD-REQUESTER` | Tout membre du personnel | Signaler une panne : demander une intervention de maintenance. |
| `STD-ASSET_MANAGER` | Le gestionnaire des équipements | Le registre des actifs et leur état. |
| `STD-RELIABILITY_ENGINEER` | L'ingénieur fiabilité | Analyser les pannes, améliorer la fiabilité des équipements. |
| `STD-BUYER` | L'acheteur | Demandes d'achat, bons de commande, fournisseurs. |
| `STD-PROCUREMENT_MANAGER` | Le responsable des achats | Les achats, les dépenses, les fournisseurs. |
| `STD-WORKFORCE_MANAGER` | Le gestionnaire du personnel | Les équipes, les horaires, les certifications. |

## Administration

| Rôle | Ce qu'il permet |
|---|---|
| `STD-CORE_USER` | Ce dont chaque compte a besoin : son profil, ses requêtes sauvegardées, ses exports, son tableau de bord. **Tout compte le reçoit à sa création.** |
| `STD-PLATFORM_ADMIN` | Tout, sans exception. Ses titulaires reçoivent aussi toutes les notifications. |
| `STD-AUDITOR` | Lire, sans rien modifier : journaux d'audit et données. |

:::tip[Un rôle par métier, plusieurs rôles par personne]
Une même personne peut avoir plusieurs rôles : un répartiteur qui émet aussi des avis, un magasinier
qui prépare les kits et réceptionne les livraisons. Ses droits sont la somme de ses rôles.
:::

:::note[Un menu absent, un bouton grisé]
Un écran n'apparaît dans le menu que si vos rôles ouvrent **à la fois** l'écran et ses données. Si
vous pouvez lire une fiche mais pas la modifier, elle s'ouvre en lecture seule : le crayon devient un
œil, et le bouton <span class="ui">Enregistrer</span> disparaît.
:::

## Pour aller plus loin

- [Se repérer dans l'application](../prendre-en-main/se-reperer.md)
- [Utilisateurs et accès](../administration/utilisateurs-et-acces.md), pour l'administrateur.
