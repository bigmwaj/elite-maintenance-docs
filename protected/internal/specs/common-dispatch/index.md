---
title: "DSP — Mise à disposition commune"
sidebar_label: "Spécification de la bibliothèque"
sidebar_position: 1
description: "Spécification fonctionnelle de la Mise à disposition commune (bibliothèque common-dispatch) : introduction, acteurs et fonctions."
---

# DSP — Mise à disposition commune

| Identifiant | Code | Fonctions |
|---|---|---|
| `common-dispatch` | DSP | [DRQ — Demandes de mise à disposition](./drq.md), [TSK — Tâches](./tsk.md) |

## Introduction

La Mise à disposition commune (common-dispatch) est la bibliothèque qui porte ce que la mise à disposition du
matériel d'intervention a de commun aux deux modes d'application : les **demandes de mise à disposition**, avec
leurs lignes et leurs réservations, et les **tâches** qui pilotent les ordres. Un médecin ou un spécialiste
demande des kits, des outils et des consommables pour une intervention, avec une **priorité**. Le
**dispatcheur** (planificateur d'outils) traite la demande : il réserve le matériel dans le service Inventaire
à partir d'un magasin d'entreposage, puis approuve la demande.

La bibliothèque s'exécute dans le processus du service de mise à disposition du mode, son **hôte** (Base,
onglet racine, Module hébergé) : le service Mise à disposition avancée (DSA) en centre de retraitement, le
service Mise à disposition standard (DSS) en mode intra-hospitalier. Elle y garde sa propre identité,
common-dispatch : ses routes, ses vues, ses privilèges, sa séquence, ses documents, ses notes, son historique
des statuts, ses états, ses indicateurs et ses widgets sont classés sous ce nom, quel que soit l'hôte.
L'approbation d'une demande fait générer par l'hôte l'**ordre** qui l'exécute, un ordre de transfert d'envoi
(DSA) ou un ordre de mise à disposition (DSS), dans la même transaction ; la réception ou la livraison de cet
ordre termine la demande.

La bibliothèque ne tient aucun stock : les articles, les magasins et les réservations restent dans le service
Inventaire, qu'elle référence par leurs clés d'affaires, et chaque réservation est un mouvement du service
Inventaire sous le code de la demande. Ses tables résident dans le schéma de son hôte. Ses objets utilisent
les capacités du service de base.

## Acteurs

| Ref | Intitulé |
|---|---|
| DSP | [Mise à disposition commune (bibliothèque common-dispatch)](#dsp) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| DSA | [Service Mise à disposition avancée](#dsa) |
| DSS | [Service Mise à disposition standard](#dss) |
| PLT | [Service Plateforme](#plt) |
| INV | [Service Inventaire](#inv) |
| SYS | [Service Système](#sys) |
| BAS | [Service de base](#bas) |

### DSP — Mise à disposition commune {#dsp}

Système spécifié. Il détient les demandes de mise à disposition (lignes, période, magasins, traces des
réservations) et les tâches des ordres. Il publie l'approbation d'une demande et l'annulation d'une demande
approuvée (`dispatch.dispatch-request.approved`, `dispatch.dispatch-request.cancelled`), ses quatre demandes
de notification (DSP-DRQ-SUBMIT, DSP-DRQ-APPROVE, DSP-DRQ-REVISE, DSP-DRQ-CANCEL) et chaque changement de
statut d'une demande. Il ne consomme aucun événement.

Il fournit aux tableaux de bord ses indicateurs, lus dans une vue qui lui est propre, à côté de celle de son
hôte : demandes soumises, en révision et approuvées, demandes terminées sur trente jours, interventions des
sept prochains jours (demandes approuvées, livrées ou terminées), tâches en retard.

### WEB — Application web Elite Maintenance {#web}

Interface des requérants (médecins et spécialistes), qui saisissent, soumettent et suivent leurs demandes, et
des dispatcheurs, qui traitent les demandes et gèrent les tâches des ordres. Elle s'adresse à la bibliothèque
de la même façon dans les deux modes. Tous ses appels passent par la passerelle d'API.

### GTW — Passerelle d'API {#gtw}

Elle transmet les appels de l'utilisateur authentifié, avec ses privilèges, au service de mise à disposition
du mode, qui héberge la bibliothèque (Base, onglet racine). La bibliothèque n'a pas de configuration de
sécurité propre : son hôte applique ses règles avec les siennes, et une route de la bibliothèque qu'aucune
règle ne nomme est fermée à tous. La bibliothèque exige `DISPATCH_REQUEST_READ` et `DISPATCH_REQUEST_WRITE`
pour les demandes, leurs lignes et leurs réservations, `DISPATCH_TASK_READ` et `DISPATCH_TASK_WRITE` pour les
tâches. Le changement de statut d'une demande exige en outre le privilège du statut cible :
`DISPATCH_REQUEST_STATUS_SUBMITTED`, `_IN_REVISION`, `_APPROVED` et `_CANCELLED`.

Deux rôles sont livrés avec la plateforme, dans les deux modes. Le rôle STD-DISPATCH_REQUESTER (requérant)
détient la lecture et l'écriture des demandes, les statuts SUBMITTED et CANCELLED d'une demande, ainsi que
`CONTACT_READ`, `ITEM_READ`, `SITE_READ`, `STORE_ROOM_READ`, `TOOL_READ` et `WORKER_READ` et les privilèges de
stock du service Inventaire que ses appels exigent (`ITEM_STOCK_READ`, `ITEM_STOCK_WRITE`, `TOOL_STOCK_READ`,
`TOOL_STOCK_WRITE` : annulation des réservations d'une demande approuvée). Le rôle STD-DISPATCHER
(dispatcheur) détient tous les privilèges de la bibliothèque, ceux du service Inventaire que ses appels
exigent (`ITEM_READ`, `ITEM_STOCK_READ`, `ITEM_STOCK_WRITE`, `STORE_ROOM_READ`, `TOOL_READ`,
`TOOL_STOCK_READ`, `TOOL_STOCK_WRITE`, `UNIT_OF_MEASURE_READ`), `CONTACT_READ`, `SITE_READ` et `WORKER_READ`,
et `REPROCESSING_NOTICE_READ` et `REPROCESSING_NOTICE_WRITE` du service Retraitement. Privilèges de menu :
`MENU_DISPATCH_REQUEST` pour les deux rôles, `MENU_DISPATCH_TASK` pour le dispatcheur seulement. Les
privilèges que les deux rôles détiennent sur les ordres du mode sont décrits dans les spécifications DSA et
DSS ; en centre de retraitement, le requérant y reçoit aussi `DISPATCH_TASK_READ`.

:::warning[À valider]

- Les deux rôles détiennent `WORKER_READ` alors qu'une demande ne porte aucune équipe d'intervenants, et la
  liste des privilèges du rôle STD-DISPATCHER contient une ligne STD-DISPATCH_REQUESTER, qui est le nom d'un
  rôle. Faut-il ôter ces deux lignes des données de référence ?
- Le requérant détient `DISPATCH_TASK_READ` en centre de retraitement seulement, sans `MENU_DISPATCH_TASK`,
  alors que le contrôle de la tâche d'investigation à la réception d'un ordre (TSK/BL/BO01/XEP02) est un appel
  interne qui n'exige aucun privilège. Ce privilège du requérant est-il voulu, et dans un seul mode ?

:::

### DSA — Service Mise à disposition avancée {#dsa}

Hôte de la bibliothèque en centre de retraitement. À l'approbation d'une demande, il génère son ordre de
transfert d'envoi ; il annule cet ordre quand la demande approuvée est annulée, et répond de l'existence de
l'ordre auquel une tâche est rattachée. En retour, il demande à la bibliothèque de libérer les réservations
des lignes qui partent, de terminer la demande dont l'ordre est reçu, et lui demande si un ordre porte une
tâche d'investigation. Ces échanges sont des appels internes au processus, dans la transaction de
l'appelant.

### DSS — Service Mise à disposition standard {#dss}

Hôte de la bibliothèque en mode intra-hospitalier. Il échange avec elle comme le service Mise à disposition
avancée, pour ses ordres de mise à disposition : génération à l'approbation, annulation avec la demande,
existence de l'ordre d'une tâche, libération des réservations au départ du matériel et fin de la demande à la
livraison de l'ordre.

### PLT — Service Plateforme {#plt}

Détient les sites et les contacts, que la bibliothèque référence par leur code : le site, le requérant et la
personne pour qui le matériel est demandé, les responsables des tâches. Il conserve sous le nom
common-dispatch les documents, les notes et l'historique des statuts des demandes, les requêtes enregistrées
et les exports des deux listes, et la configuration de la séquence DSR. Il détient le domaine système
DispatchRequestStatus, dont les valeurs précisent un statut, le domaine système TransferTaskType, où l'état
des tâches ouvertes choisit un type de tâche, ainsi que les privilèges et les rôles. Il consomme les demandes
de notification et les changements de statut.

Il livre, dans les deux modes, les tableaux de bord Mise à disposition (STD-DSP-DISPATCHER) du rôle
STD-DISPATCHER, attribué aussi à STD-PLATFORM_ADMIN, et Mes demandes de mise à disposition
(STD-DSP-REQUESTER) du rôle STD-DISPATCH_REQUESTER, avec leurs widgets STD-DSP-. Il livre les modèles des
quatre notifications DSP-DRQ-, qui portent la priorité de la demande et le motif de l'urgence :
DSP-DRQ-SUBMIT va au groupe STD-NOTIF_DISPATCH_DESK (le travail du dispatcheur), les trois autres au groupe
STD-NOTIF_DISPATCH_FOLLOWUP (le suivi du requérant), et toutes aux administrateurs de la plateforme
(STD-PLATFORM_ADMIN).

Il livre enfin trois modèles d'états : la fiche et la liste des demandes (STD-RPT-DSP-DRQ-SHEET,
STD-RPT-DSP-DRQ-LIST) et les tâches ouvertes (STD-RPT-DSP-OPEN-TASKS), attribués au rôle STD-DISPATCHER et,
pour la fiche de la demande, au rôle STD-DISPATCH_REQUESTER. Les tâches ouvertes lisent la source de données
`dispatch.open-tasks` de la bibliothèque.

### INV — Service Inventaire {#inv}

Détient le catalogue (kits, outils, matériel), les magasins et les stocks avec leurs réservations. La
bibliothèque y lit les articles et les magasins et y crée et annule les réservations de matériel et d'outils
(mouvements RESERVATION). Un magasin VIRTUAL ou ADDED_TO_KIT n'est jamais un magasin de mise à disposition.

Chaque appel est fait avec les droits de l'utilisateur (`ITEM_READ`, `STORE_ROOM_READ`, `ITEM_STOCK_WRITE`,
`TOOL_STOCK_WRITE` selon l'appel) et refuse plutôt que de se dégrader : un refus de droit reste un refus de
droit, une clé inconnue est introuvable, tout autre refus est renvoyé avec le message du service Inventaire et
une indisponibilité refuse l'opération.

### SYS — Service Système {#sys}

Reçoit les événements que la bibliothèque publie, les enregistre et les envoie (publication : Base, OBX ;
boîte d'envoi : Système, MSG). Aucune tâche de fond du service Système ne s'exécute dans la bibliothèque.

### BAS — Service de base {#bas}

Bibliothèque incluse dans chaque service, dont l'hôte. Elle fournit les capacités des objets (documents,
notes, suivi de statut, génération du code, export, impression), la recherche et les requêtes enregistrées,
les indicateurs, les demandes de notification et la publication des événements, ainsi que l'hébergement d'un
module sous sa propre identité, décrits dans la spécification du service de base.

## Fonctions

| Ref | Intitulé |
|---|---|
| DRQ | [Demandes de mise à disposition](./drq.md) |
| TSK | [Tâches](./tsk.md) |

### DRQ — Demandes de mise à disposition

**Description.** Gérer les demandes de matériel et d'outils formulées pour une intervention et leur traitement
par le dispatcheur.

**Périmètre.** La fonction couvre les demandes et leurs lignes, leur priorité, leur préparation, les
réservations magasin et leur libération, l'approbation, qui fait générer l'ordre du mode, l'annulation et la
fin de la demande.

Elle ne couvre pas les stocks et les réservations eux-mêmes ni les exigences de qualification des articles
(service Inventaire), ni l'exécution des ordres (DSA, fonctions TRF, SHP et RTN ; DSS, fonction DOR).

### TSK — Tâches

**Description.** Piloter les ordres du mode par des tâches que le dispatcheur définit librement et suit dans
une liste commune à tous les ordres.

**Périmètre.** La fonction couvre les tâches des ordres de transfert et des ordres de mise à disposition :
leur création sur un ordre, leur suivi, leur recherche, leur export et l'état des tâches ouvertes.

Elle ne couvre pas les ordres eux-mêmes (DSA, fonction TRF ; DSS, fonction DOR).

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 7-Common-dispatch ». |
