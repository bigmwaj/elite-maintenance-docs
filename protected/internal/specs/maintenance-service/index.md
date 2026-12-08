---
title: "MNT — Service Maintenance"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Maintenance (maintenance-service) : introduction, acteurs et fonctions."
---

# MNT — Service Maintenance

| Identifiant | Code | Fonctions |
|---|---|---|
| `maintenance-service` | MNT | [WOR — Bons de travail](./wor.md), [PMP — Maintenance préventive](./pmp.md) |

## Introduction

Le service Maintenance gère les interventions de maintenance de la plateforme Elite Maintenance : les bons de
travail, correctifs, d'urgence, d'inspection ou préventifs, avec leurs étapes, les intervenants, les matériels
et les outils qu'ils prévoient puis qu'ils mobilisent réellement, et leur cycle de vie, de la rédaction à la
clôture. Il s'adresse aux demandeurs, aux planificateurs, aux superviseurs et aux techniciens.

Il tient aussi les plans de maintenance préventive, qui fixent pour un actif la périodicité d'une
intervention. Une tâche de fond crée pour chaque plan échu un bon de travail préventif au statut DRAFT, que le
planificateur fait ensuite avancer comme les autres. Bons de travail et plans sont numérotés par site.

Le service publie un événement à chaque changement de statut d'un bon de travail et à chaque génération
préventive. Il demande une notification à la création d'un bon, à chaque changement de statut demandé par un
utilisateur et à chaque génération préventive, réussie ou en échec.

## Acteurs

| Ref | Intitulé |
|---|---|
| MNT | [Service Maintenance](#mnt) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| PLT | [Service Plateforme](#plt) |
| SYS | [Service Système](#sys) |
| AST | [Service Actifs](#ast) |
| WFC | [Service Main-d'œuvre](#wfc) |
| INV | [Service Inventaire](#inv) |
| BAS | [Service de base](#bas) |

### MNT — Service Maintenance {#mnt}

Système spécifié. Il détient les bons de travail et leurs étapes, leurs lignes d'intervenants et d'articles,
les plans de maintenance préventive, l'historique de leurs générations et le classement de ses
enregistrements. Il publie les événements `maintenance.work-order.status-changed` et
`maintenance.maintenance-plan.pm-generated` et n'en consomme aucun. Les références vers les autres services
sont des codes fournis par l'application, qu'il ne vérifie pas.

### WEB — Application web Elite Maintenance {#web}

Interface des demandeurs, planificateurs, superviseurs et techniciens : ils y saisissent et planifient les
bons de travail, font évoluer leur statut, enregistrent ce qui a été réalisé et gèrent les plans de
maintenance préventive. Elle lit les sites, les actifs, les emplacements, les compteurs, les travailleurs et
les articles dans les services qui les détiennent et transmet leurs codes au service Maintenance.

### GTW — Passerelle d'API {#gtw}

Transmet au service les appels de l'application web avec les privilèges de l'utilisateur (service de base) :
`WORK_ORDER_READ` et `WORK_ORDER_WRITE` pour lire et écrire les bons de travail, `WORK_ORDER_STATUS_<statut>`
pour les faire passer à chaque statut cible (SUBMITTED, APPROVED, IN_PROGRESS, ON_HOLD, COMPLETED,
CANCELLED), `MAINTENANCE_PLAN_READ` et `MAINTENANCE_PLAN_WRITE` pour lire et écrire les plans, génération à
la demande comprise. Les indicateurs se lisent avec le privilège de lecture de leur objet.

### PLT — Service Plateforme {#plt}

Détient les sites, auxquels appartiennent les bons de travail et les plans, les systèmes de classification
qui servent à les classer, les valeurs du domaine système WorkOrderStatus qui précisent le statut d'un bon,
et les modèles des états imprimables. Il conserve les documents, les notes et l'historique des statuts du
service, crée les notifications que le service demande, et ses tableaux de bord lisent les indicateurs du
service.

### SYS — Service Système {#sys}

Reçoit les événements que le service publie et lance la tâche de fond `maintenance.pm-generation`, qui
génère les bons de travail préventifs : il en tient l'horaire et le délai d'anticipation, et le service lui
signale le résultat de chaque exécution.

### AST — Service Actifs {#ast}

Détient les actifs, les emplacements et les compteurs. Un bon de travail, une étape et un plan référencent
un actif par son numéro ; un bon de travail et un plan, un emplacement par son code ; un plan à l'usage, un
compteur par son code.

### WFC — Service Main-d'œuvre {#wfc}

Détient les travailleurs, identifiés par le code de leur contact. Un bon de travail référence par ce code son
planificateur, son superviseur et ses intervenants prévus ou réels ; il désigne le travailleur à qui il est
affecté par son identifiant.

### INV — Service Inventaire {#inv}

Détient le catalogue des articles, que les matériels et les outils d'un bon de travail référencent par leur
numéro. Le service Maintenance ne réserve ni ne sort aucun stock : les mouvements de stock liés à une
intervention sont enregistrés dans le service Inventaire.

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service. Elle fournit les capacités branchées sur ses objets : documents,
notes, suivi de statut, génération des codes, classification, recherche et requêtes enregistrées, export,
impression des états, indicateurs, demandes de notification, publication des événements et exécution des
tâches de fond.

## Fonctions

| Ref | Intitulé |
|---|---|
| WOR | [Bons de travail](./wor.md) |
| PMP | [Maintenance préventive](./pmp.md) |

### WOR — Bons de travail

**Description.** Gérer les bons de travail, leurs étapes et les ressources qu'ils prévoient puis qu'ils
mobilisent réellement (intervenants, matériels, outils), et faire évoluer leur statut de la rédaction à la
clôture.

**Périmètre.** La fonction couvre la tenue des bons de travail et de leurs étapes, leur affectation, leur
cycle de vie, les ressources prévues et réelles, et les indicateurs des bons.

Elle ne couvre pas la génération des bons préventifs à partir des plans (fonction PMP), les mouvements de
stock (service Inventaire), la gestion des travailleurs (service Main-d'œuvre), ni celle des actifs, des
emplacements et des compteurs (service Actifs).

### PMP — Maintenance préventive

**Description.** Tenir les plans de maintenance préventive des actifs et créer, selon leur périodicité, les
bons de travail préventifs qu'ils prévoient.

**Périmètre.** La fonction couvre la tenue des plans, la génération des bons préventifs, planifiée ou à la
demande, l'historique des générations et les indicateurs des plans.

Elle ne couvre pas le suivi des bons préventifs une fois créés, qui sont des bons de travail ordinaires
(fonction WOR), le réglage et l'historique des exécutions de la tâche de fond (service Système, fonction
BGT), ni les relevés de compteur (service Actifs).

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 6-Maintenance-service ». |
