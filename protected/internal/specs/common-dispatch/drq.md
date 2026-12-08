---
title: "DRQ — Demandes de mise à disposition"
sidebar_label: "DRQ — Demandes de mise à disposition"
sidebar_position: 2
description: "Couche métier de la fonction DRQ de la Mise à disposition commune : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# DRQ — Demandes de mise à disposition

Fonction de la [Mise à disposition commune (DSP)](./index.md).

## Vue d'ensemble

Une **demande de mise à disposition** est formulée par un médecin ou un spécialiste (le requérant) pour une
intervention, le cas échéant pour une autre personne (le médecin du patient, l'équipe d'un confrère), qu'elle
nomme. Elle précise les articles demandés (kits, outils, consommables), la période de l'intervention, sa
**priorité** et le **magasin d'intervention**, qui correspond à l'institution où se déroule l'intervention.
Elle ne nomme aucun emplacement et ne porte ni équipe d'intervenants ni service standard : les emplacements
sont nommés sur les lignes de l'ordre qui exécute la demande.

Le **dispatcheur** traite la demande soumise : il effectue les **réservations magasin** dans le service
Inventaire à partir du **magasin d'entreposage**, peut libérer une réservation ou renvoyer la demande en
révision au requérant, complète la préparation puis **approuve** la demande. L'approbation fait générer par le
service hôte l'**ordre du mode** : un ordre de transfert d'envoi en centre de retraitement (DSA, fonction
TRF), un ordre de mise à disposition en mode intra-hospitalier (DSS, fonction DOR). La réception ou la
livraison de cet ordre termine la demande.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| DRQ/BL/VD01 | `DispatchRequestStatus` | Statut d'une demande |
| DRQ/BL/VD02 | `DispatchLineType` | Type d'une ligne de demande |
| DRQ/BL/VD03 | `ReservationState` | État d'une réservation tracée |
| DRQ/BL/VD04 | `DispatchPriority` | Priorité d'une demande |

L'ordre du mode reprend la priorité de sa demande (DRQ/BL/VD04) et ses lignes le type des lignes de la
demande (DRQ/BL/VD02).

### DRQ/BL/VD01 — Statut d'une demande

| Code | Description |
|---|---|
| DRAFT | Brouillon : la demande est en cours de saisie par le requérant. |
| SUBMITTED | Soumise : la demande attend le traitement du dispatcheur. |
| IN_REVISION | En révision : le dispatcheur a renvoyé la demande au requérant pour révision ou confirmation. |
| APPROVED | Approuvée : chaque ligne est couverte par des réservations et l'ordre du mode est généré. |
| DELIVERED | Livrée : valeur du domaine qu'aucune transition ne fixe. |
| COMPLETED | Terminée : l'ordre de la demande est reçu (ordre de transfert) ou livré (ordre de mise à disposition). Statut final, fixé par le système. |
| CANCELLED | Annulée : les réservations ouvertes ont été libérées. Statut final. |

Ces valeurs sont les groupes du domaine système DispatchRequestStatus du service Plateforme, dont les valeurs
précisent un statut (DRQ/BL/BO01/SEP10/NR01).

### DRQ/BL/VD02 — Type d'une ligne de demande

| Code | Description |
|---|---|
| KIT | Kit : article de type KIT du service Inventaire, demandé en nombre entier et réservé dans le stock des outils sur la période de la demande. Chaque kit demandé donne une ligne de l'ordre du mode. |
| TOOL | Outil : article de type TOOL, demandé, réservé et repris dans l'ordre comme un kit. |
| MATERIAL | Consommable : article de type STANDARD_MATERIAL, réservé dans le stock du matériel et repris dans l'ordre en une ligne, avec sa quantité. |

### DRQ/BL/VD03 — État d'une réservation tracée

| Code | Description |
|---|---|
| OPEN | Ouverte : la réservation couvre sa ligne dans le service Inventaire. |
| RELEASED | Libérée : la réservation a été annulée à la demande du dispatcheur (DRQ/BL/BO01/XEP03) ou à l'annulation de la demande (DRQ/BL/BO01/SEP10/PC02). |
| DEPARTED | Partie : la réservation a été annulée au départ de l'ordre de la demande, juste avant le transfert de sa ligne (DRQ/BL/BO01/XEP04). |

### DRQ/BL/VD04 — Priorité d'une demande

| Code | Description |
|---|---|
| LOW | Basse : le matériel peut attendre. |
| NORMAL | Normale : priorité par défaut. |
| HIGH | Haute : la demande est à traiter avant les demandes normales. |
| URGENT | Urgente : la demande indique le motif de l'urgence. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| DRQ/BL/BO01 | `DispatchRequest` | Demande de mise à disposition | (siteCode, code) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### DRQ/BL/BO01 — Demande de mise à disposition

La demande est identifiée par son code au sein de son site ; le code est saisi ou généré par la séquence DSR
du site, et le site est celui du magasin d'intervention. Sa **préparation** désigne le magasin d'entreposage
d'où le matériel est tiré et l'heure de départ prévue du matériel. Elle garde, à côté du code de chacun de ses
deux magasins, le nom qu'il porte dans le service Inventaire. Elle est imprimable : états
STD-RPT-DSP-DRQ-SHEET (la demande, ses lignes et leur couverture, ses réservations et l'ordre qui l'exécute,
avec son genre, son code et son statut) et STD-RPT-DSP-DRQ-LIST (liste des demandes, filtrable par statut, par
priorité et par début de la période).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| DRQ/BL/BO01/R01 | Ligne de demande | `DispatchRequestLine` | Un kit, un outil ou un consommable demandé (DRQ/BL/VD02), référencé par son numéro d'article dans le service Inventaire, avec sa quantité dans l'unité de l'article. Unique par (demande, article). Elle porte un numéro de ligne au sein de la demande, par lequel l'ordre du mode la désigne. Une ligne ne nomme aucun outil physique. | — |
| DRQ/BL/BO01/R03 | Réservation tracée | `DispatchReservationRef` | Trace d'une réservation effectuée pour une ligne dans le service Inventaire, dans le stock des outils (avec une période) ou dans celui du matériel, avec son état connu (DRQ/BL/VD03). Elle ne garde que des clés d'affaires : la réservation est relue dans le service Inventaire quand il faut la libérer. | — |
| TRF/BL/BO01 (DSA) | Ordre de transfert | `TransferOrder` | En centre de retraitement, ordre d'envoi généré à l'approbation, qui nomme la demande par son site et son code et reprend sa priorité ; une demande a au plus un ordre d'envoi. | DOC, NOT, STA, SEQ |
| DOR/BL/BO01 (DSS) | Ordre de mise à disposition | `DispatchOrder` | En mode intra-hospitalier, ordre généré à l'approbation, qui nomme la demande par son site et son code et reprend sa priorité ; une demande a au plus un ordre. | DOC, NOT, STA, SEQ |
| Service Inventaire | Magasin, Article, Réservation | — | Magasin d'intervention et magasin d'entreposage, article de chaque ligne, réservations créées sous le code de la demande. | — |
| Service Plateforme | Site, Contact, Domaine système | — | Site, requérant et personne pour qui le matériel est demandé, référencés par leur code ; valeur de statut du domaine système DispatchRequestStatus. | — |

#### Cycle de vie

Le statut de la demande prend ses valeurs dans le domaine DRQ/BL/VD01. Il est modifié par la fonctionnalité
de changement de statut (DRQ/BL/BO01/SEP10) et, pour COMPLETED, par la fin de la demande (DRQ/BL/BO01/XEP05),
changement du système qu'aucun privilège ne permet de choisir. COMPLETED et CANCELLED sont des statuts
finaux.

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création (SEP01)
    DRAFT --> SUBMITTED: soumission
    DRAFT --> CANCELLED: annulation
    SUBMITTED --> IN_REVISION: renvoi en révision
    IN_REVISION --> SUBMITTED: nouvelle soumission
    SUBMITTED --> APPROVED: approbation
    APPROVED --> COMPLETED: ordre reçu ou livré (XEP05)
    APPROVED --> CANCELLED: annulation
    COMPLETED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | SUBMITTED | La demande a au moins une ligne et une période valide (DRQ/BL/BO01/SEP10/VR01). | La demande est visible du dispatcheur ; demande de notification DSP-DRQ-SUBMIT. |
| DRAFT | CANCELLED | Décision du requérant, avec un motif (DRQ/BL/BO01/SEP10/VR03). | Aucune réservation n'existe : rien à libérer ; demande de notification DSP-DRQ-CANCEL. |
| SUBMITTED | IN_REVISION | Décision du dispatcheur, avec un motif (DRQ/BL/BO01/SEP10/VR03). | La période et les lignes sont modifiables par le requérant ; les réservations ouvertes sont conservées ; demande de notification DSP-DRQ-REVISE. |
| IN_REVISION | SUBMITTED | Les contrôles de la soumission sont rejoués (DRQ/BL/BO01/SEP10/VR01). | La demande revient au dispatcheur ; demande de notification DSP-DRQ-SUBMIT. |
| SUBMITTED | APPROVED | Lignes entièrement réservées, préparation complète, magasins valides (DRQ/BL/BO01/SEP10/VR02). | L'ordre du mode est généré dans la même transaction (DRQ/BL/BO01/SEP10/PC01) ; événement `dispatch.dispatch-request.approved` ; demande de notification DSP-DRQ-APPROVE. |
| APPROVED | COMPLETED | Système : l'ordre de la demande est reçu ou livré (DRQ/BL/BO01/XEP05). | La mise à disposition est terminée (DRQ/BL/BO01/XEP05/PC01). |
| APPROVED | CANCELLED | Décision, avec un motif ; l'ordre de la demande n'a pas commencé à partir (DRQ/BL/BO01/SEP10/VR03, VR04). | L'ordre est annulé, ses tâches ouvertes sont abandonnées et les réservations ouvertes sont libérées (DRQ/BL/BO01/SEP10/PC02) ; événement `dispatch.dispatch-request.cancelled` ; demande de notification DSP-DRQ-CANCEL. |

:::warning[À valider]

- Une demande soumise ou en révision ne peut pas être annulée ; elle doit être approuvée avant de l'être.
  Faut-il ajouter les transitions SUBMITTED vers CANCELLED et IN_REVISION vers CANCELLED, avec libération des
  réservations ouvertes ?

:::

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### DRQ/BL/BO01 — Demande de mise à disposition

#### Vue d'ensemble

| Ref | Description |
|---|---|
| DRQ/BL/BO01/CEP02 | Exporter des demandes avec leurs lignes et leurs réservations tracées. |
| DRQ/BL/BO01/SEP01 | Créer une demande, au brouillon. |
| DRQ/BL/BO01/SEP02 | Modifier une demande selon son statut. |
| DRQ/BL/BO01/SEP04 | Consulter une demande, avec ses lignes et leur couverture. |
| DRQ/BL/BO01/SEP05 | Rechercher des demandes, triées au besoin par priorité. |
| DRQ/BL/BO01/SEP10 | Changer le statut d'une demande : la soumettre, la renvoyer en révision, l'approuver ou l'annuler ; consulter l'historique des statuts. |
| DRQ/BL/BO01/XEP02 | Effectuer les réservations magasin d'une demande soumise et les tracer sur la demande (DRQ/BL/BO01/R03). |
| DRQ/BL/BO01/XEP03 | Libérer une réservation tracée. |
| DRQ/BL/BO01/XEP04 | Libérer les réservations des lignes qui partent, au départ de l'ordre de la demande (appel du service hôte). |
| DRQ/BL/BO01/XEP05 | Terminer la demande dont l'ordre est reçu ou livré (appel du service hôte). |
| DRQ/BL/BO01/R01/SEP01 | Ajouter une ligne à une demande. |
| DRQ/BL/BO01/R01/SEP02 | Modifier la quantité d'une ligne. |
| DRQ/BL/BO01/R01/SEP03 | Retirer une ligne d'une demande. |
| DRQ/BL/BO01/R01/SEP04 | Consulter les lignes d'une demande, avec la quantité réservée pour chacune. |
| DRQ/BL/BO01/R03/SEP04 | Consulter les réservations tracées d'une demande. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| DRQ/BL/BO01/SEP01 | DRQ/BL/BO01/SEP01/NR01 | La demande est créée au statut DRAFT. Son code, saisi ou généré, est unique au sein du site. |
| DRQ/BL/BO01/SEP01, SEP02 | DRQ/BL/BO01/SEP01/VR01 | Le magasin d'intervention est un magasin réel et actif du site dans le service Inventaire (`error.dispatch.storeRoomUnknown`, `error.dispatch.storeRoomInactive`) ; un magasin VIRTUAL ou ADDED_TO_KIT est refusé (`error.dispatch.storeRoomRestricted`). Il fixe le site de la demande. Cette règle vaut pour tout magasin que nomme une demande. |
| DRQ/BL/BO01/SEP01, SEP02, SEP10 | DRQ/BL/BO01/SEP01/VR04 | La fin de la période suit son début (`error.dispatch.periodInverted`). |
| DRQ/BL/BO01/SEP01, SEP02 | DRQ/BL/BO01/SEP01/NR03 | Le nom du requérant et celui de la personne pour qui le matériel est demandé sont copiés depuis le service Plateforme quand leur code change ; si le contact ne peut pas être lu, son code est copié à la place. La personne pour qui le matériel est demandé est facultative. |
| DRQ/BL/BO01/SEP01, SEP02 | DRQ/BL/BO01/SEP01/NR04 | Une priorité absente conserve la priorité enregistrée, NORMAL à la création. Le motif de l'urgence n'est conservé que pour une demande URGENT. La priorité est figée à l'approbation. |
| DRQ/BL/BO01/SEP01, SEP02 | DRQ/BL/BO01/SEP01/NR05 | Le nom du magasin d'intervention et celui du magasin d'entreposage sont copiés depuis le service Inventaire quand leur code est écrit ; le nom du magasin d'entreposage est effacé avec son code. |
| DRQ/BL/BO01/SEP01, SEP02 | DRQ/BL/BO01/SEP01/VR05 | Une demande URGENT indique le motif de l'urgence (`error.dispatch.urgentReasonRequired`) ; la base de données le garantit aussi. |
| DRQ/BL/BO01/SEP01, SEP02, SEP10, XEP02, XEP03, XEP04, R01/SEP01 | DRQ/BL/BO01/SEP01/ED01 | Le service Inventaire est interrogé avec les droits de l'utilisateur : `STORE_ROOM_READ` pour les magasins, `ITEM_READ` pour les articles, `ITEM_STOCK_WRITE` et `TOOL_STOCK_WRITE` pour créer ou annuler une réservation ; les noms des contacts sont lus dans le service Plateforme (`CONTACT_READ`). Un refus du service Inventaire est renvoyé avec son message ; s'il ne répond pas, l'opération est refusée. |
| DRQ/BL/BO01/SEP02 | DRQ/BL/BO01/SEP02/BR01 | Ce que la modification applique dépend du statut. Au statut DRAFT : le magasin d'intervention, le requérant, la personne pour qui le matériel est demandé, l'intervention, la période, la priorité et la préparation, que la création applique aussi. Au statut IN_REVISION : la période et la priorité, les lignes restant modifiables par leurs propres fonctionnalités. Au statut SUBMITTED : la priorité, que le dispatcheur peut requalifier, et la préparation. Le reste est ignoré et le code ne change jamais. À tout autre statut, la demande n'est pas modifiable (`error.dispatch.notEditable`). |
| DRQ/BL/BO01/SEP02 | DRQ/BL/BO01/SEP02/VR01 | Le site d'une demande ne peut pas être changé (`error.dispatch.siteImmutable`). |
| DRQ/BL/BO01/SEP01, SEP02 | DRQ/BL/BO01/SEP02/VR02 | Le magasin d'entreposage, facultatif jusqu'à la réservation, est un magasin réel et actif du site (SEP01/VR01). En centre de retraitement, il diffère du magasin d'intervention (`error.dispatch.storageIsInterventionRoom`) ; en mode intra-hospitalier, il peut être le magasin d'intervention, le matériel passant alors d'un emplacement à un autre du même magasin. Il ne peut pas être changé tant que la demande a des réservations ouvertes (`error.dispatch.storageRoomChanged`). |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et que l'utilisateur détient le privilège du statut cible ; sinon, le changement est refusé avant tout appel à un autre service. DELIVERED et COMPLETED ne sont jamais des cibles offertes. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/VR01 | Soumission : la demande a au moins une ligne (`error.dispatch.noLines`) et une période valide (SEP01/VR04). La soumission n'appelle aucun autre service. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/VR02 | Approbation : chaque ligne est entièrement couverte par des réservations ouvertes (`error.dispatch.lineNotReserved`, qui cite la quantité réservée et la quantité demandée) ; le magasin d'entreposage (`error.dispatch.storageRoomRequired`) et l'heure de départ prévue (`error.dispatch.departureRequired`) sont indiqués ; les deux magasins, relus dans le service Inventaire, sont encore des magasins réels et actifs du site (SEP01/VR01). |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/VR03 | Renvoi en révision et annulation : le motif est obligatoire (`error.dispatch.reasonRequired`). Une demande livrée ou terminée n'est pas annulable (`error.dispatch.alreadyDelivered`). |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/VR04 | Annulation d'une demande approuvée : le service hôte refuse d'annuler un ordre qui a commencé à partir (`error.dispatch.fulfilmentStarted`). Un ordre de transfert est au statut PLANNED et aucune de ses lignes n'a été transférée ; un ordre de mise à disposition n'est pas livré et aucune de ses lignes n'a bougé. Ce contrôle précède toute libération. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/PC01 | À l'approbation, la bibliothèque demande au service hôte, par l'interface `DispatchFulfilment` qu'il implémente, de générer l'ordre de la demande (DSA, fonction TRF ; DSS, fonction DOR). Elle lui remet la demande par son site et son code, sa priorité et le motif de l'urgence, ses deux magasins, sa période, l'heure de départ prévue et chaque ligne par son numéro. L'appel est interne au processus et partage la transaction de l'approbation : un refus de la génération refuse l'approbation, et rien n'est enregistré. Une demande a au plus un ordre : une seconde génération rend l'ordre existant. L'événement EV01 est publié. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/PC02 | À l'annulation d'une demande approuvée, le service hôte annule d'abord l'ordre de la demande (VR04), puis les tâches ouvertes de cet ordre sont abandonnées (TSK/BL/BO01/XEP01), puis les réservations tracées encore ouvertes sont annulées dans le service Inventaire, avec le motif `dispatch.reservation.released`, et passent à l'état RELEASED. Un refus à l'une de ces étapes refuse le changement de statut. L'événement EV02 est publié. L'annulation d'un brouillon n'a pas d'autre effet. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/NR01 | Le changement de statut peut nommer une valeur de statut, choisie dans le groupe du statut cible du domaine système DispatchRequestStatus (service de base, fonction STA). La valeur ne décide de rien : le flux, les privilèges, les événements et les demandes de notification ne lisent que le statut. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/PC03 | Chaque changement de statut, d'un utilisateur ou du système, est publié (EV04) et alimente l'historique des statuts de la demande (service de base, fonction STA). |
| DRQ/BL/BO01/SEP05 | DRQ/BL/BO01/SEP05/NR01 | La liste filtre les demandes sur la priorité, le motif de l'urgence et la valeur de statut. Elle les trie par le rang de la priorité, jamais par son code : URGENT, HIGH, NORMAL, LOW ; un tri décroissant met les plus urgentes d'abord. |
| DRQ/BL/BO01/XEP02 | DRQ/BL/BO01/XEP02/BR01 | Les réservations sont faites à partir du seul magasin d'entreposage de la demande. Pour chaque ligne qui n'est pas encore couverte par une réservation ouverte, une réservation est créée dans le service Inventaire (mouvement RESERVATION, sous le code de la demande) : dans le stock du matériel pour un consommable, dans le stock des outils, en quantité et sur la période de la demande, pour un kit ou un outil. Chaque réservation est tracée sur la demande à l'état OPEN. |
| DRQ/BL/BO01/XEP02 | DRQ/BL/BO01/XEP02/VR01 | La demande est au statut SUBMITTED (`error.dispatch.notSubmitted`) et indique son magasin d'entreposage (`error.dispatch.storageRoomRequiredToReserve`), contrôlé comme à la saisie (SEP02/VR02) ; une réservation ouverte tirée d'un autre magasin refuse l'opération (`error.dispatch.storageRoomChanged`). |
| DRQ/BL/BO01/XEP02 | DRQ/BL/BO01/XEP02/BR02 | L'écriture du service Inventaire et la trace ne forment pas une transaction : si une réservation est refusée, celles que l'appel a déjà créées sont annulées, de sorte qu'un appel refusé ne laisse aucune réservation. |
| DRQ/BL/BO01/XEP03 | DRQ/BL/BO01/XEP03/VR01 | Une réservation n'est libérée que si elle appartient à la demande, que la demande est au statut SUBMITTED ou IN_REVISION (`error.dispatch.notSubmitted`) et que la réservation est ouverte (`error.dispatch.reservationNotOpen`). |
| DRQ/BL/BO01/XEP03 | DRQ/BL/BO01/XEP03/PC01 | La réservation est annulée dans le service Inventaire, avec le motif `dispatch.reservation.released`, puis passe à l'état RELEASED ; un refus du service Inventaire refuse la libération et rien n'est marqué. |
| DRQ/BL/BO01/XEP04 | DRQ/BL/BO01/XEP04/BR01 | Au départ de l'ordre d'une demande, le service hôte nomme la demande par son site et son code et les lignes qui partent par leur numéro. Chaque réservation ouverte de ces lignes est annulée dans le service Inventaire, avec le motif `dispatch.reservation.departed`, juste avant le transfert des lignes, que la réservation interdirait. Un refus du service Inventaire refuse le départ. |
| DRQ/BL/BO01/XEP04 | DRQ/BL/BO01/XEP04/BR02 | Chaque réservation annulée passe aussitôt à l'état DEPARTED, dans une transaction propre : un départ refusé plus loin puis repris ne l'annule pas une seconde fois, et une réservation qui n'est pas ouverte n'est pas touchée. |
| DRQ/BL/BO01/XEP05 | DRQ/BL/BO01/XEP05/PC01 | Quand l'ordre d'une demande est reçu (ordre de transfert) ou livré (ordre de mise à disposition), le service hôte le signale dans la transaction qui reçoit ou livre l'ordre. Une demande au statut APPROVED ou DELIVERED passe au statut COMPLETED, par un changement du système dont le mémo nomme l'ordre ; à tout autre statut, la demande reste telle quelle. Ce changement est publié (EV04) et ne demande aucune notification. |
| DRQ/BL/BO01/R03/SEP04 | DRQ/BL/BO01/R03/SEP04/BR01 | L'application web affiche à côté des réservations tracées celles que le service Inventaire tient dans le magasin d'entreposage sous le code de la demande, dans le stock du matériel et dans celui des outils (`ITEM_STOCK_READ`, `TOOL_STOCK_READ`), et signale de chaque côté une réservation que l'autre n'a pas. |
| DRQ/BL/BO01/R01/SEP01 | DRQ/BL/BO01/R01/SEP01/VR01 | L'article existe (`error.dispatch.itemUnknown`), est actif (`error.dispatch.itemInactive`) et est du type attendu par la ligne : KIT, TOOL ou STANDARD_MATERIAL (`error.dispatch.itemTypeMismatch`). Un article n'apparaît qu'une fois dans une demande (`error.dispatch.lineExists`). |
| DRQ/BL/BO01/R01/SEP01, SEP02 | DRQ/BL/BO01/R01/SEP01/VR02 | La quantité est positive ; celle d'un kit ou d'un outil est un nombre entier (`error.dispatch.quantityNotWhole`). |
| DRQ/BL/BO01/R01/SEP01, SEP02, SEP03 | DRQ/BL/BO01/R01/SEP01/VR03 | L'ajout, la modification et le retrait d'une ligne exigent le statut DRAFT ou IN_REVISION (`error.dispatch.notEditable`). |
| DRQ/BL/BO01/R01/SEP01 | DRQ/BL/BO01/R01/SEP01/NR01 | La description et l'unité de l'article sont copiées à l'ajout de la ligne. Le type et l'article sont fixés à l'ajout : la modification ne change que la quantité. La ligne reçoit à l'ajout son numéro, le plus grand numéro des lignes de la demande augmenté de un, qui reste le sien. |
| DRQ/BL/BO01/R01/SEP02, SEP03 | DRQ/BL/BO01/R01/SEP02/VR01 | Une ligne couverte par une réservation ouverte n'admet ni modification ni retrait (`error.dispatch.lineReserved`) : le dispatcheur libère d'abord sa réservation (XEP03). Le retrait d'une ligne laisse ses réservations libérées, détachées de toute ligne. |

:::warning[À valider]

- Les qualifications et certifications exigées par un kit ou un outil sont portées par l'article du service
  Inventaire, mais la demande ne porte pas d'équipe et aucune règle ne les contrôle. Faut-il les montrer au
  dispatcheur ou au requérant pendant le traitement, ou les contrôler autrement ?
- Le stock logique d'un matériel peut être négatif, si bien que le service Inventaire accepte une réservation
  de consommable sans stock ; l'approbation, qui ne contrôle que la couverture des lignes, ne garantit donc
  pas la disponibilité des consommables au magasin d'entreposage. Faut-il un contrôle de disponibilité à la
  réservation ou à l'approbation ?
- À l'annulation d'une demande approuvée, si le service Inventaire refuse une annulation de réservation après
  en avoir accepté d'autres, le changement de statut est annulé avec l'annulation de l'ordre, mais les
  réservations déjà annulées dans le service Inventaire le restent et leurs traces restent OPEN ; une seconde
  tentative les annule une seconde fois. Faut-il marquer chaque libération dans une transaction propre, comme
  au départ de l'ordre ?
- La préparation est saisissable dès la création et au brouillon par quiconque détient
  `DISPATCH_REQUEST_WRITE`, donc par le requérant, et les réservations sont faites à partir de ce magasin sans
  que le dispatcheur le choisisse. Faut-il réserver le choix du magasin d'entreposage au dispatcheur ?
- La requalification de la priorité d'une demande soumise est ouverte à quiconque détient
  `DISPATCH_REQUEST_WRITE`, donc au requérant, qui peut ainsi rendre urgente sa propre demande après la
  soumission. Faut-il la réserver au dispatcheur ?
- L'état STD-RPT-DSP-DRQ-SHEET intitule « Ordres de transfert » la section de l'ordre de la demande, y compris
  en mode intra-hospitalier où cet ordre est un ordre de mise à disposition. Faut-il un intitulé commun aux
  deux modes ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/EV01 | `dispatch.dispatch-request.approved` : publié à l'approbation d'une demande. Aucun service ne le consomme. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/EV02 | `dispatch.dispatch-request.cancelled` : publié à l'annulation d'une demande approuvée seulement, avec le motif. Aucun service ne le consomme. |
| DRQ/BL/BO01/SEP10 | DRQ/BL/BO01/SEP10/EV03 | Demandes de notification DSP-DRQ-SUBMIT, DSP-DRQ-APPROVE, DSP-DRQ-REVISE et DSP-DRQ-CANCEL : publiées lorsqu'un utilisateur fait passer la demande au statut SUBMITTED, APPROVED, IN_REVISION ou CANCELLED, une fois le changement validé, avec la demande, sa priorité et le motif de l'urgence, le motif du changement et son auteur. Un changement refusé ne demande rien, ni le changement du système (COMPLETED). Le service Plateforme les consomme. |
| DRQ/BL/BO01/SEP10, XEP05 | DRQ/BL/BO01/SEP10/EV04 | `platform.status.changed` : publié à chaque changement de statut d'une demande, d'un utilisateur ou du système (COMPLETED à la réception ou à la livraison de l'ordre, DRQ/BL/BO01/XEP05). Le service Plateforme le consomme. |
