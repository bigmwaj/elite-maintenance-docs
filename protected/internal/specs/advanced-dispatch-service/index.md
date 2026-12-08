---
title: "DSA — Service Mise à disposition avancée"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Mise à disposition avancée (advanced-dispatch-service) : introduction, acteurs et fonctions."
---

# DSA — Service Mise à disposition avancée

| Identifiant | Code | Fonctions |
|---|---|---|
| `advanced-dispatch-service` | DSA | [TRF — Ordres de transfert](./trf.md), [SHP — Groupage et routes](./shp.md), [RTN — Avis de retour](./rtn.md) |

## Introduction

Le service Mise à disposition avancée (advanced-dispatch-service) exécute les demandes de mise à disposition
du matériel d'intervention dans une installation en mode centre de retraitement. L'approbation d'une demande
génère son **ordre d'envoi**, un **ordre de transfert** qui achemine les kits, les outils et les consommables
du magasin d'entreposage jusqu'au magasin d'intervention ; la confirmation de sa réception achève la demande.
Les kits et les outils reviennent par des **ordres de retour**, qui n'appartiennent à aucune demande : un
magasin signale par un **avis de retour** que des instruments peuvent y être collectés, et le dispatcheur crée
l'ordre de retour à partir des avis ouverts de ce magasin, ou à la main.

Chaque ordre voyage dans un **magasin mobile** (un chariot, un véhicule) confié à un agent. La livraison
s'exécute par **groupage** : les ordres de même type qui vont d'un même magasin vers un même autre magasin
partent, arrivent et sont livrés ensemble. Des **routes** et des **tournées** planifient ces livraisons, à
l'envoi comme au retour. Les services employés pour la livraison (transport, manutention…) sont des **services
standards**, articles de type STANDARD_SERVICE du service Inventaire, rattachés aux groupages.

Le service ne tient aucun stock : les articles, les magasins, les emplacements et les outils restent dans le
service Inventaire, qu'il référence par leurs clés d'affaires, et chaque ligne d'ordre y donne lieu à deux
transferts, du magasin d'origine vers le magasin mobile au départ et du magasin mobile vers le magasin de
destination à la réception, sous le code de la demande ou, pour un ordre de retour, sous celui de l'ordre. Il
héberge la bibliothèque Mise à disposition commune (common-dispatch), qui détient les demandes et les tâches,
et inclut le service de base, dont ses objets utilisent les capacités. Il refuse de démarrer dans une
installation qui n'est pas en mode centre de retraitement (mode d'application : Base, onglet racine).

## Acteurs

| Ref | Intitulé |
|---|---|
| DSA | [Service Mise à disposition avancée](#dsa) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| DSP | [Mise à disposition commune (bibliothèque common-dispatch)](#dsp) |
| PLT | [Service Plateforme](#plt) |
| INV | [Service Inventaire](#inv) |
| RPR | [Service Retraitement](#rpr) |
| SYS | [Service Système](#sys) |
| BAS | [Service de base](#bas) |

### DSA — Service Mise à disposition avancée {#dsa}

Système spécifié. Il détient les avis de retour, les ordres de transfert avec leurs lignes, et les groupages,
routes et tournées qui organisent la livraison. Il publie la réception d'un ordre de transfert
(`dispatch.transfer-order.received`), ses trois demandes de notification (DSP-TRO-DEPART, DSP-TRO-RECEIVE,
DSP-SHP-DEPART), chaque changement de statut d'un ordre de transfert, d'un groupage ou d'une tournée, et la
suppression d'une route. Il ne consomme aucun événement.

Il fournit aux tableaux de bord ses indicateurs : avis de retour ouverts (retours à collecter), ordres d'envoi
à préparer, ordres en transit, ordres d'envoi en retard, retours en retard, groupages en préparation,
groupages en transit, tournées du jour.

### WEB — Application web Elite Maintenance {#web}

Interface des requérants (médecins et spécialistes), qui suivent l'ordre d'envoi de leur demande, confirment
la réception du matériel et émettent des avis de retour, et des dispatcheurs, qui gèrent les ordres de
transfert, créent les ordres de retour et organisent les groupages, les routes et les tournées. Tous ses
appels passent par la passerelle d'API.

### GTW — Passerelle d'API {#gtw}

Elle transmet au service les appels de l'utilisateur authentifié, avec ses privilèges (Base, onglet racine).
Le service exige `TRANSFER_ORDER_READ` et `TRANSFER_ORDER_WRITE` pour les ordres de transfert et leurs lignes,
y compris la création des ordres de retour et le rattachement et le détachement de leurs avis ;
`RETURN_NOTICE_READ` et `RETURN_NOTICE_WRITE` pour les avis de retour, qui n'ont aucun privilège de statut ;
`SHIPMENT_READ` et `SHIPMENT_WRITE` pour les groupages, les routes et les tournées. Un changement de statut
exige en outre le privilège du statut cible : `TRANSFER_ORDER_STATUS_IN_TRANSIT`, `_ARRIVED` et `_RECEIVED`
pour un ordre, `SHIPMENT_STATUS_PLANNED`, `_SCHEDULED`, `_IN_TRANSIT`, `_ARRIVED`, `_DELIVERED` et
`_CANCELLED` pour un groupage, `RUN_STATUS_IN_PROGRESS`, `_COMPLETED` et `_CANCELLED` pour une tournée. Les
routes de la bibliothèque hébergée sont ouvertes par ses propres privilèges (Mise à disposition commune (DSP),
acteur GTW) ; toute autre route du service ou de la bibliothèque est fermée à tous.

Ces privilèges, classés sous advanced-dispatch-service, et leur attribution sont livrés avec les données de
référence du mode centre de retraitement (Plateforme, SEC). Le rôle STD-DISPATCHER (dispatcheur) les détient
tous. Le rôle STD-DISPATCH_REQUESTER (requérant) détient la lecture des ordres de transfert et la confirmation
de leur réception (`TRANSFER_ORDER_STATUS_RECEIVED`), la lecture et l'écriture des avis de retour et la
lecture des tâches (`DISPATCH_TASK_READ`). Les autres privilèges de ces deux rôles, dont ceux du service
Inventaire que les départs et les réceptions exigent, sont décrits avec la Mise à disposition commune (DSP).
Privilèges de menu : `MENU_RETURN_NOTICE` pour les deux rôles ; `MENU_TRANSFER_ORDER`, `MENU_SHIPMENT`,
`MENU_ROUTE` et `MENU_RUN` pour le dispatcheur seulement.

:::warning[À valider]

-  Le rôle STD-DISPATCH_REQUESTER confirme la réception des ordres de transfert
  (`TRANSFER_ORDER_STATUS_RECEIVED`) sans détenir `MENU_TRANSFER_ORDER` : l'entrée « Ordres de transfert » du
  menu ne lui est pas montrée. Peut-il confirmer la réception depuis sa demande, ou faut-il lui donner ce
  privilège de menu ?

:::

### DSP — Mise à disposition commune (bibliothèque common-dispatch) {#dsp}

Bibliothèque hébergée dans le processus du service, sous sa propre identité (module hébergé : Base, onglet
racine). Elle détient les demandes de mise à disposition, leurs lignes et leurs réservations, ainsi que les
tâches, et ses données sont tenues dans la base du service. Le service réalise pour elle l'exécution des
demandes : à l'approbation d'une demande, il génère son ordre d'envoi (TRF/BL/BO01/XEP01) ; à l'annulation
d'une demande approuvée, il annule cet ordre tant qu'il n'est pas parti ; il lui indique l'ordre d'une demande
et confirme qu'un ordre de transfert existe quand une tâche y est créée.

En retour, le service lui fait libérer les réservations de la demande au départ de l'ordre d'envoi, achever la
demande à sa réception, et lui demande si un ordre porte une tâche d'investigation avant de recevoir une ligne
dans un emplacement d'investigation. Ces échanges ont lieu dans la transaction de l'opération en cours :
l'approbation et la génération de l'ordre, comme la réception et l'achèvement de la demande, sont validés ou
annulés ensemble. La demande est désignée par son site et son code, ses lignes par leur numéro, l'ordre par
son site et son code.

### PLT — Service Plateforme {#plt}

Détient les sites et les contacts, que le service référence par leur code : le site, les agents mobiles prévus
et réels des ordres de transfert, des groupages et des tournées, l'auteur d'une réception. Il conserve pour le
service, sous le nom advanced-dispatch-service, les documents, les notes et l'historique des statuts de ses
objets, ses requêtes enregistrées et ses exports (vues de préfixe advanced-dispatch), et la configuration de
ses séquences (TRO, RTN, SHP, RUN). Il détient les domaines système TransferOrderStatus, ShipmentStatus et
RunStatus, dont les valeurs précisent un statut, le domaine TransferOrderType, ainsi que les privilèges du
service. Il consomme ses demandes de notification, ses changements de statut et les suppressions de route.

Il livre, pour le mode centre de retraitement, les tableaux de bord Transferts (STD-DSA-DISPATCHER, attribué
aussi à STD-PLATFORM_ADMIN) et Livraison (STD-DSA-DELIVERY) du rôle STD-DISPATCHER, et Matériel en chemin
(STD-DSA-REQUESTER) du rôle STD-DISPATCH_REQUESTER, avec leurs widgets STD-DSA- (Plateforme, TDB). Il livre
les modèles des trois notifications du service, qui portent la priorité de l'ordre d'envoi : DSP-TRO-RECEIVE
va au groupe STD-NOTIF_DISPATCH_DESK (le travail du dispatcheur), DSP-TRO-DEPART et DSP-SHP-DEPART au groupe
STD-NOTIF_DISPATCH_FOLLOWUP (le suivi du requérant) (Plateforme, NTF).

Il livre enfin dix modèles d'états (Plateforme, RPT) : le bon de transfert, le bon de préparation et le
planning des départs et retours (STD-RPT-DSP-TRO-SHEET, STD-RPT-DSP-TRO-PICK, STD-RPT-DSP-TRO-PLANNING), le
matériel mis à disposition (STD-RPT-DSP-EQUIP-OUT), la fiche itinéraire (STD-RPT-DSP-ROUTE-SHEET), la feuille
de route, le manifeste de chargement, l'exécution de la tournée, les tournées du jour et la ponctualité des
livraisons (STD-RPT-DSP-RUN-ROADMAP, STD-RPT-DSP-RUN-MANIFEST, STD-RPT-DSP-RUN-EXEC, STD-RPT-DSP-RUN-DAY,
STD-RPT-DSP-PUNCTUALITY). Le matériel mis à disposition et la ponctualité lisent les sources de données du
service (`dispatch.equipment-out`, `dispatch.punctuality`).

### INV — Service Inventaire {#inv}

Détient le catalogue (kits, outils, matériel et services standards), les outils physiques, les magasins avec
leurs emplacements, et les stocks. Le service y lit les articles, les magasins, leurs emplacements, les
emplacements où un consommable a du stock et les outils ; il y transfère les lignes des ordres de transfert
(mouvements TRANSFER). Un magasin VIRTUAL ou ADDED_TO_KIT n'est jamais un magasin de mise à disposition ; un
magasin mobile est un magasin de type MOBILE. Un emplacement peut être un emplacement d'investigation, qui
reçoit le matériel arrivé avec un problème (perdu, non conforme, endommagé).

Chaque appel est fait avec les droits de l'utilisateur (`ITEM_READ`, `ITEM_STOCK_READ`, `STORE_ROOM_READ`,
`TOOL_READ`, `ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE` selon l'appel) et refuse plutôt que de se dégrader : un
refus de droit reste un refus de droit, une clé inconnue est introuvable, tout autre refus est renvoyé avec le
message du service Inventaire et une indisponibilité refuse l'opération.

### RPR — Service Retraitement {#rpr}

Consomme l'événement `dispatch.transfer-order.received` : à la réception d'un ordre de retour, il ouvre un
avis de retraitement pour le magasin de destination, qui détient alors des instruments utilisés ; la réception
d'un ordre d'envoi n'ouvre rien. Le service ne l'appelle pas et ne lit rien chez lui.

### SYS — Service Système {#sys}

Reçoit les événements que le service publie, les enregistre et les envoie (publication : Base, OBX ; boîte
d'envoi : Système, MSG). Aucune tâche de fond du service Système ne s'exécute dans le service.

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service. Elle fournit les capacités de ses objets (documents, notes, suivi de
statut, génération du code, export, impression), la recherche et les requêtes enregistrées, les indicateurs,
les demandes de notification et la publication des événements, décrites dans la spécification du service de
base.

## Fonctions

| Ref | Intitulé |
|---|---|
| TRF | [Ordres de transfert](./trf.md) |
| SHP | [Groupage et routes](./shp.md) |
| RTN | [Avis de retour](./rtn.md) |

### TRF — Ordres de transfert

**Description.** Exécuter le transfert du matériel par des ordres d'envoi et des ordres de retour, qui
voyagent dans un magasin mobile.

**Périmètre.** La fonction couvre la génération des ordres d'envoi et leur annulation avec leur demande, la
création des ordres de retour, le rattachement et le détachement de leurs avis, les lignes des ordres, leur
départ, leur arrivée et la confirmation de leur réception.

Elle ne couvre pas le traitement des demandes ni les tâches des ordres (Mise à disposition commune (DSP),
fonctions DRQ et TSK), l'émission et la fermeture des avis de retour (fonction RTN), le regroupement des
ordres pour la livraison (fonction SHP), ni la tenue du stock (service Inventaire).

### SHP — Groupage et routes

**Description.** Exécuter efficacement la livraison des ordres de transfert : les grouper par trajet et
planifier leur livraison sur des routes et des tournées.

**Périmètre.** La fonction couvre les groupages, avec leurs ordres et leurs services standards, les routes
(modèles réutilisables) et les tournées (exécutions datées d'une route par un véhicule, arrêt par arrêt).

Elle ne couvre pas les ordres de transfert eux-mêmes (fonction TRF).

### RTN — Avis de retour

**Description.** Signaler au dispatcheur que des instruments peuvent être collectés dans un magasin, pour
qu'il les reprenne dans un ordre de retour.

**Périmètre.** La fonction couvre l'émission des avis de retour, leur modification tant qu'ils sont ouverts,
leur recherche, leur export, leur impression et leur fermeture sans suite.

Elle ne couvre pas la création des ordres de retour ni le rattachement des avis à ces ordres et leur
détachement (fonction TRF).

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-25 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 10-Advanced-dispatch-service ». |
