---
title: "AST — Service Actifs"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Actifs (asset-service) : introduction, acteurs et fonctions."
---

# AST — Service Actifs

| Identifiant | Code | Fonctions |
|---|---|---|
| `asset-service` | AST | [ACT — Actifs](./act.md), [LOC — Emplacements](./loc.md), [MTR — Compteurs](./mtr.md) |

## Introduction

Le service Actifs tient le registre des actifs physiques de la plateforme Elite Maintenance : équipements,
véhicules, bâtiments et outils, organisés en hiérarchie et rangés dans des emplacements eux-mêmes
hiérarchisés. Il tient aussi les compteurs relevés sur les actifs et les emplacements (heures de marche,
consommations, états qualitatifs) et leurs relevés. Il s'adresse aux responsables d'actifs et aux techniciens.

Les actifs, les emplacements et les compteurs appartiennent à un site et sont numérotés par site : leur clé
d'affaires est le couple (site, code), par lequel le service Maintenance les référence. Un actif ne change
jamais de site : son déplacement vers un autre site le laisse au statut MOVED et le continue par un actif du
site cible.

Le service publie les modifications d'un actif et les relevés de compteur sous forme d'événements. Ses objets
sont imprimables et alimentent des indicateurs des tableaux de bord.

## Acteurs

| Ref | Intitulé |
|---|---|
| AST | [Service Actifs](#ast) |
| WEB | [Application web Elite Maintenance](#web) |
| PLT | [Service Plateforme](#plt) |
| SYS | [Service Système](#sys) |
| INV | [Service Inventaire](#inv) |
| MNT | [Service Maintenance](#mnt) |

### AST — Service Actifs {#ast}

Système spécifié. Il détient les actifs, leurs pièces de rechange et l'historique de leurs déplacements, les
emplacements, les compteurs et leurs relevés, ainsi que les classements de ses actifs et de ses emplacements.
Il publie les événements `asset.asset.updated`, `asset.meter.reading-recorded`, `platform.status.changed` et
`platform.carrier.deleted`. Il ne consomme aucun événement, n'exécute aucune tâche planifiée et ne demande
aucune notification. La séquence des compteurs est créée au démarrage du service.

### WEB — Application web Elite Maintenance {#web}

Interface des responsables d'actifs et des techniciens pour toutes les fonctions du service. Pour enregistrer
un outil comme actif, elle lit l'outil dans le service Inventaire et transmet ses informations au service
Actifs : elle demande le site de l'outil, l'outil puis l'emplacement de l'actif, et l'actif reprend le site
et le numéro de l'outil.

### PLT — Service Plateforme {#plt}

Détient les sites, que le service Actifs référence par leur code sans vérifier leur existence. Il contrôle,
avec le jeton de l'utilisateur, le classement d'un actif ou d'un emplacement lorsqu'il change, le domaine
plateforme et les valeurs d'un compteur de caractéristique (privilège `PLATFORM_DOMAIN_READ`, détenu par tout
compte) et la valeur de statut nommée par un changement de statut d'un actif (domaine système AssetStatus).

Il conserve les documents et les notes des actifs et des emplacements et l'historique des statuts des actifs
(Plateforme, ATT), les requêtes enregistrées et les exports des écrans du service (Plateforme, SHR) et la
configuration de ses séquences (Plateforme, AGG). Il consomme `platform.status.changed`, qu'il ajoute à
l'historique des statuts, et `platform.carrier.deleted`, sur lequel il supprime les documents de
l'emplacement supprimé. Il tient les états que le service imprime (Plateforme, RPT), et ses tableaux de bord
lisent les indicateurs du service (Plateforme, TDB).

### SYS — Service Système {#sys}

Reçoit les événements que le service Actifs publie et les envoie (Base, OBX ; Système, MSG). Le service
Actifs ne déclare aucune tâche de fond.

### INV — Service Inventaire {#inv}

Détient les articles et les outils. Le service Actifs référence un article comme pièce de rechange d'un actif
par son numéro, et l'outil pour lequel un actif est enregistré par le couple (site de l'outil, numéro
d'outil). Aucune de ces références n'est vérifiée auprès du service Inventaire : un actif s'enregistre même
si celui-ci est indisponible.

### MNT — Service Maintenance {#mnt}

Référence l'actif et l'emplacement d'un ordre de travail ou d'un plan de maintenance et, pour un plan fondé
sur l'usage, le compteur, chacun par son code au site de l'ordre ou du plan.

## Fonctions

| Ref | Intitulé |
|---|---|
| ACT | [Actifs](./act.md) |
| LOC | [Emplacements](./loc.md) |
| MTR | [Compteurs](./mtr.md) |

### ACT — Actifs

**Description.** Tenir le registre des actifs physiques de l'organisation, leur hiérarchie, leur cycle de
vie, leurs déplacements, y compris d'un site à un autre, et leurs pièces de rechange.

**Périmètre.** La fonction couvre la tenue des actifs (création, modification, consultation, recherche,
import, export), l'enregistrement d'un outil du service Inventaire comme actif, le changement de statut, le
déplacement et son historique, les sous-actifs et les pièces de rechange. Elle ne couvre pas les emplacements
(LOC), les compteurs (MTR), les sites et les classifications (service Plateforme), les outils et les articles
(service Inventaire), ni les ordres de travail et les plans de maintenance (service Maintenance).

### LOC — Emplacements

**Description.** Tenir la hiérarchie des emplacements d'un site où se trouvent les actifs : bâtiments,
ateliers, zones de stockage ou de production.

**Périmètre.** La fonction couvre la tenue des emplacements (création, modification, suppression,
consultation, recherche, import, export). Elle ne couvre pas les sites (service Plateforme), ni les magasins
et les emplacements de stockage du service Inventaire, qui sont des objets distincts.

### MTR — Compteurs

**Description.** Tenir les compteurs relevés sur les actifs et les emplacements, et enregistrer leurs
relevés, numériques ou qualitatifs.

**Périmètre.** La fonction couvre la tenue des compteurs (création, modification, suppression, consultation,
recherche, export), leur rattachement à un actif, à un emplacement ou aux deux, et l'enregistrement et la
consultation des relevés. Elle ne couvre pas les domaines plateforme dont proviennent les valeurs des
compteurs de caractéristique (service Plateforme), ni le déclenchement de la maintenance fondée sur l'usage
(service Maintenance).

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 5-Asset-service ». |
