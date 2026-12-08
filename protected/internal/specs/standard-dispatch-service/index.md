---
title: "DSS — Service Mise à disposition standard"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Mise à disposition standard (standard-dispatch-service) : introduction, acteurs et fonctions."
---

# DSS — Service Mise à disposition standard

| Identifiant | Code | Fonctions |
|---|---|---|
| `standard-dispatch-service` | DSS | [DOR — Ordres de mise à disposition](./dor.md) |

## Introduction

Le service Mise à disposition standard (standard-dispatch-service) exécute, à l'intérieur d'un hôpital, les
demandes de mise à disposition du matériel d'intervention de la plateforme Elite Maintenance. L'approbation
d'une demande génère un **ordre de mise à disposition**, qui porte les kits, les outils et les consommables
demandés du **magasin d'entreposage** au **magasin d'intervention** du même site. Le **dispatcheur** prépare
l'ordre, en nommant pour chaque ligne l'outil emporté et les emplacements de prélèvement et de rangement,
puis confirme sa livraison, qui termine la demande. Le **requérant** suit les ordres de son site.

Le service ne tient aucun stock : les articles, les magasins, les emplacements et les outils restent dans le
service Inventaire, qu'il référence par leurs clés d'affaires. Une livraison y déplace chaque ligne une seule
fois, de son emplacement d'origine à son emplacement de destination, sous le code de la demande. Les
demandes, leurs réservations et les tâches appartiennent à la Mise à disposition commune (DSP), bibliothèque
que le service héberge.

Le service est celui du mode intra-hospitalier, le mode d'application par défaut (Base, onglet système) :
dans une installation en mode centre de retraitement, il refuse de démarrer, avant de recevoir le moindre
appel, avec un message qui nomme le service à déployer à sa place (advanced-dispatch-service). Il inclut le
service de base, dont ses objets utilisent les capacités.

## Acteurs

| Ref | Intitulé |
|---|---|
| DSS | [Service Mise à disposition standard](#dss) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| DSP | [Mise à disposition commune (bibliothèque common-dispatch)](#dsp) |
| PLT | [Service Plateforme](#plt) |
| INV | [Service Inventaire](#inv) |
| SYS | [Service Système](#sys) |
| BAS | [Service de base](#bas) |

### DSS — Service Mise à disposition standard {#dss}

Système spécifié. Il détient les ordres de mise à disposition et leurs lignes. Il publie chaque changement de
statut d'un ordre et la demande de notification DSS-DOR-DELIVER, émise à la livraison ; il ne publie aucun
autre événement et n'en consomme aucun. Il fournit aux tableaux de bord les indicateurs et les listes de ses
ordres (fonction DOR).

### WEB — Application web Elite Maintenance {#web}

Interface des dispatcheurs, qui consultent les ordres, renseignent leurs lignes, les préparent et confirment
leur livraison, et des requérants, qui consultent les ordres. Tous ses appels passent par la passerelle
d'API.

### GTW — Passerelle d'API {#gtw}

Elle transmet au service les appels de l'utilisateur authentifié, avec ses privilèges (service de base,
onglet système). Le service exige `DISPATCH_ORDER_READ` pour consulter, rechercher, exporter et imprimer les
ordres et leurs lignes, et `DISPATCH_ORDER_WRITE` pour renseigner les lignes et pour changer le statut d'un
ordre. Un changement de statut exige en outre le privilège du statut cible : `DISPATCH_ORDER_STATUS_PREPARED`,
`DISPATCH_ORDER_STATUS_PLANNED` (retour à la préparation) et `DISPATCH_ORDER_STATUS_DELIVERED`. Aucun
privilège ne permet de choisir le statut CANCELLED, réservé au système. Les appels destinés à la
bibliothèque hébergée sont ouverts par les privilèges de celle-ci (spécification DSP).

Les privilèges du service sont livrés avec les données de plateforme du mode intra-hospitalier (Plateforme,
SEC). Le rôle STD-DISPATCHER (dispatcheur) les détient tous, avec le privilège de menu
`MENU_DISPATCH_ORDER`. Le rôle STD-DISPATCH_REQUESTER (requérant) détient `DISPATCH_ORDER_READ` et
`MENU_DISPATCH_ORDER`. La préparation et la livraison exigent aussi les privilèges du service Inventaire que
leurs appels utilisent (acteur INV).

### DSP — Mise à disposition commune (bibliothèque common-dispatch) {#dsp}

Bibliothèque hébergée dans le processus du service, sous sa propre identité (Base, onglet système : module
hébergé). Elle détient les demandes de mise à disposition, leurs réservations et les tâches (spécification
DSP, fonctions DRQ et TSK), conservées dans la base du service.

Le service réalise pour elle l'exécution des demandes, dans la transaction de l'appelant : il génère l'ordre
à l'approbation d'une demande, l'annule quand une demande approuvée est annulée, lui donne l'ordre d'une
demande et vérifie l'ordre auquel une tâche est rattachée. En retour, à la livraison d'un ordre, il lui fait
libérer les réservations des lignes livrées et terminer la demande. Un refus de l'un est le refus de
l'opération de l'autre.

### PLT — Service Plateforme {#plt}

Détient les sites et les contacts, que le service référence par leur code (le site de l'ordre, les auteurs
de la préparation et de la livraison). Il conserve pour le service les documents, les notes et l'historique
des statuts des ordres, ses requêtes enregistrées et ses exports, et la configuration de la séquence DOR. Il
détient le domaine système DispatchOrderStatus, dont les valeurs précisent un statut, ainsi que les
privilèges du service. Il consomme sa demande de notification et ses changements de statut.

Dans une installation intra-hospitalière, il livre les tableaux de bord Ordres de mise à disposition
(STD-DSS-DISPATCHER, rôles STD-DISPATCHER et STD-PLATFORM_ADMIN) et Matériel en chemin (STD-DSS-REQUESTER,
rôle STD-DISPATCH_REQUESTER), avec leurs widgets STD-DSS-, le modèle de la notification DSS-DOR-DELIVER,
adressée au groupe STD-NOTIF_DISPATCH_FOLLOWUP (le suivi du requérant), et le modèle d'état de la fiche
d'ordre (STD-RPT-DSS-DOR-SHEET), attribué aux rôles STD-PLATFORM_ADMIN, STD-DISPATCHER et
STD-DISPATCH_REQUESTER.

### INV — Service Inventaire {#inv}

Détient le catalogue, les outils physiques, les magasins avec leurs emplacements, et les stocks. Le service y
lit les magasins et leurs emplacements, les outils, les articles et les emplacements où un consommable a du
stock ; il y transfère les lignes des ordres livrés (mouvements TRANSFER). Un magasin VIRTUAL ou
ADDED_TO_KIT n'est jamais un magasin de mise à disposition.

Chaque appel est fait avec les droits de l'utilisateur (`STORE_ROOM_READ`, `ITEM_READ`, `TOOL_READ`,
`ITEM_STOCK_READ`, `ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE` selon l'appel) et refuse plutôt que de se
dégrader : un refus de droit reste un refus de droit, une clé inconnue est introuvable, tout autre refus est
rendu avec le message du service Inventaire et une indisponibilité refuse l'opération.

### SYS — Service Système {#sys}

Reçoit les événements que le service publie, les enregistre et les envoie (publication : service de base,
fonction OBX ; boîte d'envoi : service Système, fonction MSG). Aucune tâche de fond du service Système ne
s'exécute dans le service.

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service. Elle fournit les capacités de ses objets (documents, notes, suivi de
statut, génération du code, export, impression), la recherche et les requêtes enregistrées, les indicateurs,
les demandes de notification et la publication des événements, décrites dans la spécification du service de
base.

## Fonctions

| Ref | Intitulé |
|---|---|
| DOR | [Ordres de mise à disposition](./dor.md) |

### DOR — Ordres de mise à disposition

**Description.** Exécuter une demande de mise à disposition approuvée par un ordre qui porte le matériel du
magasin d'entreposage au magasin d'intervention.

**Périmètre.** La fonction couvre la génération de l'ordre à l'approbation de la demande, ses lignes, sa
préparation, sa livraison, son annulation avec la demande, sa recherche, son export et son impression.

Elle ne couvre pas les demandes, leurs réservations ni les tâches (spécification DSP, fonctions DRQ et TSK),
ni la tenue du stock (service Inventaire).

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-25 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 11-Standard-dispatch-service ». |
