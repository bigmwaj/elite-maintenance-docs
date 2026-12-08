---
title: "TRF — Ordres de transfert"
sidebar_label: "TRF — Ordres de transfert"
sidebar_position: 2
description: "Couche métier de la fonction TRF du service Mise à disposition avancée : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TRF — Ordres de transfert

Fonction du [service Mise à disposition avancée (DSA)](./index.md).

## Vue d'ensemble

Un **ordre de transfert** organise le déplacement du matériel entre deux magasins d'un site. L'**ordre
d'envoi** achemine les articles d'une demande de mise à disposition (Mise à disposition commune (DSP),
fonction DRQ) du magasin d'entreposage au magasin d'intervention ; il est généré à l'approbation de la
demande. L'**ordre de retour** ramène des kits et des outils d'un magasin vers un autre, par exemple vers le
magasin d'entreposage ; il n'appartient à aucune demande : le dispatcheur le crée, à partir des avis de retour
ouverts d'un magasin (fonction RTN) ou à la main. Les consommables, utilisés pendant l'intervention, ne
reviennent pas.

Chaque ligne porte un kit ou un outil, ou un consommable en quantité, et l'opérateur y nomme l'outil qui
voyage, l'**emplacement d'origine** et l'**emplacement de destination**. L'ordre voyage dans un **magasin
mobile** du site (un chariot, un véhicule) confié à un **agent**, prévus puis réels ; le stock du service
Inventaire suit le matériel : chaque ligne passe de son emplacement d'origine au magasin mobile au départ,
puis du magasin mobile à son emplacement de destination à la réception.

Le dispatcheur pilote chaque ordre au moyen de **tâches**, qui désignent l'ordre par son site et son code
(Mise à disposition commune (DSP), fonction TSK). La livraison d'un ordre peut être confiée à un **groupage**
(fonction SHP), avec lequel l'ordre part, arrive et est reçu. Un ordre qui voyage seul est reçu à destination
: par le demandeur pour un ordre d'envoi, au magasin de destination pour un ordre de retour. Les références
DRQ de cet onglet renvoient à la spécification Mise à disposition commune (DSP).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| TRF/BL/VD01 | `TransferOrderType` | Type d'un ordre de transfert |
| TRF/BL/VD02 | `TransferOrderStatus` | Statut d'un ordre de transfert |

Le domaine TRF/BL/VD01 est aussi utilisé par les groupages (SHP/BL/BO01).

### TRF/BL/VD01 — Type d'un ordre de transfert

| Code | Description |
|---|---|
| SEND | Ordre d'envoi : du magasin d'entreposage vers le magasin d'intervention, pour une demande. |
| RETURN | Ordre de retour : d'un magasin vers un autre magasin du site, sans demande ; kits et outils seulement. |

### TRF/BL/VD02 — Statut d'un ordre de transfert

| Code | Description |
|---|---|
| PLANNED | Planifié : l'ordre se prépare (tâches, ressources prévues, outil et emplacements de chaque ligne ; avis de retour et lignes d'un ordre de retour). |
| IN_TRANSIT | En transit : l'ordre est parti ; ses lignes sont dans son magasin mobile. |
| ARRIVED | Arrivé : l'ordre est au magasin de destination ; ses lignes sont encore dans le magasin mobile et la réception reste à confirmer. |
| RECEIVED | Reçu : la réception est confirmée ; ses lignes sont dans leurs emplacements de destination. Statut final. |
| CANCELLED | Annulé : l'ordre d'envoi ne sera pas exécuté, sa demande étant annulée avant son départ. Statut final, fixé par le système. |

Des valeurs de statut peuvent préciser chaque statut ; elles sont définies dans le domaine système
TransferOrderStatus du service Plateforme (Base, STA).

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TRF/BL/BO01 | `TransferOrder` | Ordre de transfert | (siteCode, code) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TRF/BL/BO01 — Ordre de transfert

L'ordre est identifié par son code au sein de son site ; le code, jamais saisi, est généré à partir de la
séquence TRO du site (Base, SEQ). Le site est celui de la demande pour un ordre d'envoi, celui que nomme le
dispatcheur pour un ordre de retour. L'ordre relie un magasin d'origine et un magasin de destination, fixés
d'emblée, et distingue son plan (heures, magasin mobile et agent prévus) de son exécution (ressources et
heures réelles, auteur de la réception). Un ordre d'envoi désigne sa demande par son code au sein du site et
en garde la priorité (DRQ/BL/VD04) et la fin de période, copiées à la génération ; un ordre de retour n'en
porte pas.

L'ordre porte des documents et des notes (Base, DOC et NOT) et un statut suivi (Base, STA). Ses états
imprimables (Base, PRT) sont le bon de transfert, qui accompagne l'ordre (STD-RPT-DSP-TRO-SHEET), le bon de
préparation, trié par emplacement d'origine (STD-RPT-DSP-TRO-PICK), le planning des départs et des retours
(STD-RPT-DSP-TRO-PLANNING) et les kits et outils sortis vers les magasins d'intervention par un ordre d'envoi
reçu et qu'aucun ordre de retour créé depuis et reçu n'a ramenés, en retard quand la fin de période copiée sur
l'ordre est passée (STD-RPT-DSP-EQUIP-OUT).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TRF/BL/BO01/R01 | Ligne d'ordre | `TransferOrderLine` | Article transféré, d'un type du domaine DRQ/BL/VD02 : un kit ou un outil (quantité 1, unité EA) ou, sur un ordre d'envoi seulement, un consommable en quantité. Sur un ordre d'envoi, la ligne est copiée d'une ligne de la demande, dont elle garde le numéro ; sur un ordre de retour, elle est ajoutée par le dispatcheur. Elle nomme l'outil ou le kit qui voyage, par son numéro au sein du site, et ses emplacements d'origine et de destination, vides pour un magasin sans emplacement, et garde l'instant de chacun de ses deux transferts de stock. Un outil n'est porté que par une ligne de l'ordre. | — |
| DRQ/BL/BO01 | Demande de mise à disposition | `DispatchRequest` | Demande dont l'ordre d'envoi est issu, désignée par son code au sein du site ; une demande a au plus un ordre d'envoi. | DOC, NOT, STA, SEQ |
| Mise à disposition commune (DSP), fonction TSK | Tâche | `DispatchTask` | Tâches de pilotage de l'ordre, qui le désignent par son site et son code ; une tâche d'investigation est exigée pour recevoir une ligne dans un emplacement d'investigation (TRF/BL/BO01/XEP02/VR02). | — |
| RTN/BL/BO01 | Avis de retour | `ReturnNotice` | Avis rattachés à un ordre de retour planifié, qui les reprend ; un ordre de retour en a zéro, un ou plusieurs, un ordre d'envoi aucun. | SEQ |
| SHP/BL/BO01 | Groupage | `Shipment` | Groupage qui exécute la livraison de l'ordre, le cas échéant, avec ses ressources ou celles de sa tournée. | DOC, NOT, STA, SEQ |
| Service Inventaire | Magasin, Emplacement, Article, Outil | — | Magasins d'origine et de destination et leurs emplacements, dont les emplacements d'investigation ; magasins mobiles (type MOBILE, sans emplacement) ; articles des lignes et outils nommés ; mouvements de transfert. | — |
| Service Plateforme | Contact, Domaine système | — | Agents, référencés par leur code, avec leur nom copié ; valeurs de statut du domaine système TransferOrderStatus. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine TRF/BL/VD02. Il change par le changement de statut
(TRF/BL/BO01/SEP10), par la confirmation de la réception (TRF/BL/BO01/XEP02), par le départ, l'arrivée et la
livraison du groupage qui livre l'ordre (SHP/BL/BO01/SEP10/PC01, PC03, PC04) et par l'annulation de la demande
(DRQ/BL/BO01/SEP10/PC02). Les transitions vers IN_TRANSIT, ARRIVED et RECEIVED exigent les privilèges
`TRANSFER_ORDER_STATUS_IN_TRANSIT`, `TRANSFER_ORDER_STATUS_ARRIVED` et `TRANSFER_ORDER_STATUS_RECEIVED` ;
aucun privilège ne permet de choisir CANCELLED.

```mermaid
stateDiagram-v2
    [*] --> PLANNED: génération de l'ordre d'envoi (XEP01) ou création d'un ordre de retour (SEP01)
    PLANNED --> IN_TRANSIT: départ, seul ou avec le groupage
    IN_TRANSIT --> ARRIVED: arrivée, seul ou avec le groupage
    ARRIVED --> RECEIVED: réception (XEP02) ou livraison du groupage
    PLANNED --> CANCELLED: demande annulée
    RECEIVED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | PLANNED | Génération de l'ordre d'envoi (TRF/BL/BO01/XEP01) ou création d'un ordre de retour (TRF/BL/BO01/SEP01). | L'ordre se prépare. |
| PLANNED | IN_TRANSIT | Décision du dispatcheur pour un ordre sans groupage, ou départ de son groupage ; ressources réelles connues et lignes prêtes à partir (TRF/BL/BO01/SEP10/VR01 à VR03). | Ressources et heure de départ réelles enregistrées (TRF/BL/BO01/SEP10/NR01) ; lignes transférées dans le magasin mobile (TRF/BL/BO01/SEP10/PC01) ; demande de notification DSP-TRO-DEPART. |
| IN_TRANSIT | ARRIVED | Décision du dispatcheur pour un ordre sans groupage, ou arrivée de son groupage (SHP/BL/BO01/SEP10/PC03). | Heure d'arrivée réelle enregistrée ; le stock ne bouge pas (TRF/BL/BO01/SEP10/PC02). |
| ARRIVED | RECEIVED | Confirmation de la réception d'un ordre sans groupage (TRF/BL/BO01/XEP02), ou livraison de son groupage (SHP/BL/BO01/SEP10/PC04) ; lignes prêtes à être reçues (TRF/BL/BO01/XEP02/VR02). | Lignes transférées à destination ; demande d'un ordre d'envoi achevée (TRF/BL/BO01/XEP02/PC02, PC01). Événement `dispatch.transfer-order.received` ; demande de notification DSP-TRO-RECEIVE. |
| PLANNED | CANCELLED | Système : la demande approuvée est annulée (DRQ/BL/BO01/SEP10/PC02). L'annulation est refusée quand l'ordre est au-delà du statut PLANNED ou qu'une de ses lignes est déjà partie (`error.dispatch.fulfilmentStarted`) ; ce refus refuse l'annulation de la demande. | L'ordre quitte son groupage ; ses tâches ouvertes sont abandonnées et les réservations de la demande libérées par la Mise à disposition commune (DSP). |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux fonctionnalités de
la vue d'ensemble.

### TRF/BL/BO01 — Ordre de transfert

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TRF/BL/BO01/CEP02 | Exporter des ordres de transfert avec leurs lignes. |
| TRF/BL/BO01/SEP01 | Créer un ordre de retour, à partir d'avis de retour ouverts ou à la main. |
| TRF/BL/BO01/SEP02 | Modifier le plan et les ressources réelles d'un ordre. |
| TRF/BL/BO01/SEP04 | Consulter un ordre, avec ses lignes, son groupage et ses avis de retour. |
| TRF/BL/BO01/SEP05 | Rechercher des ordres, triés au besoin par priorité dans l'ordre métier ; les ordres d'une demande se filtrent sur le code de celle-ci. |
| TRF/BL/BO01/SEP10 | Changer le statut d'un ordre (le faire partir, le faire arriver) et consulter l'historique de ses statuts. |
| TRF/BL/BO01/XEP01 | Générer l'ordre d'envoi d'une demande à son approbation, à l'appel de la Mise à disposition commune (DSP). |
| TRF/BL/BO01/XEP02 | Confirmer la réception d'un ordre arrivé à destination. |
| TRF/BL/BO01/XEP03 | Rattacher des avis de retour ouverts à un ordre de retour planifié. |
| TRF/BL/BO01/XEP04 | Détacher un avis de retour d'un ordre de retour planifié. |
| TRF/BL/BO01/XEP05 | Consulter les avis de retour d'un ordre, par code. |
| TRF/BL/BO01/R01/SEP01 | Ajouter une ligne à un ordre de retour planifié : un outil ou un kit choisi dans le stock du magasin d'origine. |
| TRF/BL/BO01/R01/SEP02 | Renseigner une ligne : outil ou kit, emplacement d'origine, emplacement de destination. |
| TRF/BL/BO01/R01/SEP03 | Retirer une ligne d'un ordre de retour planifié. |
| TRF/BL/BO01/R01/SEP04 | Consulter les lignes d'un ordre. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TRF/BL/BO01/SEP01 | TRF/BL/BO01/SEP01/NR01 | L'ordre de retour est créé au statut PLANNED, sans demande, sans priorité, sans ligne, sans magasin mobile ni agent. Les heures de départ et d'arrivée prévues sont facultatives (SEP02/VR02). |
| TRF/BL/BO01/SEP01 | TRF/BL/BO01/SEP01/VR01 | Le magasin d'origine est, à défaut d'être indiqué, celui des avis de retour choisis ; sans magasin d'origine ni avis, la création est refusée. Les magasins d'origine et de destination sont des magasins réels et actifs du site (DRQ/BL/BO01/SEP01/VR01). |
| TRF/BL/BO01/SEP01 | TRF/BL/BO01/SEP01/VR02 | Les avis de retour choisis, chacun pris une fois, sont ouverts et concernent tous le magasin d'origine de l'ordre, au site de l'ordre. Ces contrôles précèdent la génération du code : un avis refusé refuse toute la création. |
| TRF/BL/BO01/SEP01 | TRF/BL/BO01/SEP01/PC01 | Les avis choisis sont rattachés à l'ordre créé (XEP03/PC01). |
| TRF/BL/BO01/SEP01 | TRF/BL/BO01/SEP01/ED01 | La création exige le privilège `TRANSFER_ORDER_WRITE` et lit les magasins dans le service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`). |
| TRF/BL/BO01/SEP02 | TRF/BL/BO01/SEP02/VR01 | Un ordre reçu ou annulé n'est pas modifiable. |
| TRF/BL/BO01/SEP02 | TRF/BL/BO01/SEP02/VR02 | Lorsque les deux heures prévues sont indiquées, l'arrivée suit le départ. |
| TRF/BL/BO01/SEP02 | TRF/BL/BO01/SEP02/VR03 | Un magasin mobile, prévu ou réel, indiqué ou changé est un magasin réel et actif du site (DRQ/BL/BO01/SEP01/VR01), de type MOBILE et sans emplacement, car les transferts qui le traversent n'en nomment aucun. La règle vaut aussi pour les magasins mobiles des groupages et des tournées. |
| TRF/BL/BO01/SEP02 | TRF/BL/BO01/SEP02/NR01 | Une modification de ce qui est figé est ignorée. Le plan change tant que l'ordre est au statut PLANNED et que son groupage, s'il en a un, est en préparation ou planifié : un groupage ordonnancé le fige. Le magasin mobile réel change jusqu'au départ et l'agent réel jusqu'à la réception ; dès qu'une ligne est partie, les magasins mobiles prévu et réel sont figés, car une reprise du départ doit retrouver le même magasin. Les ressources réelles d'un ordre transporté par une tournée sont celles de la tournée et ne se saisissent pas sur l'ordre. Un magasin mobile ou un agent peut être effacé et rester vide jusqu'au départ. Le nom d'un agent est copié depuis le service Plateforme quand son code change ; s'il ne peut pas être lu, le code en tient lieu. Les magasins d'origine et de destination, le type, la demande et la priorité ne sont pas modifiables. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et que l'utilisateur détient le privilège `TRANSFER_ORDER_STATUS_<STATUT>` du statut cible ; sinon, le changement est refusé avant tout appel à un autre service (Base, STA). |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/VR01 | Un ordre groupé part, arrive et est reçu avec son groupage, jamais seul ; ces statuts ne lui sont pas proposés. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/VR02 | Le départ exige le magasin mobile réel et l'agent réel, fixés par NR01 ; le magasin mobile est contrôlé une seconde fois (SEP02/VR03). |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/VR03 | Avant que la moindre ligne parte, chaque ligne qui n'est pas encore partie est contrôlée. Une ligne de kit ou d'outil nomme son outil ; dans un magasin d'origine avec emplacements, chaque ligne nomme son emplacement d'origine, emplacement actif du magasin. Chaque outil, relu dans le service Inventaire, existe encore, n'est dans aucun kit, se trouve dans le magasin d'origine et dans l'emplacement de sa ligne et, sur un ordre d'envoi, est opérationnel. L'emplacement d'origine d'un consommable contient encore du stock de son article. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/NR01 | Au départ, l'ordre fixe ses ressources réelles : le magasin mobile et l'agent réels saisis, à défaut les prévus, à défaut ceux de son groupage (SHP/BL/BO01/SEP10/NR01) ; le plan reste intact. Sur une tournée, le magasin mobile et l'agent mobile réels de la tournée prévalent sur ceux du groupage et de l'ordre (SHP/BL/BO03/SEP10/PC02). L'heure de départ réelle est enregistrée. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/PC01 | Au départ, chaque ligne qui n'est pas encore partie est transférée dans le service Inventaire du magasin d'origine, depuis son emplacement d'origine, vers le magasin mobile réel : un consommable en quantité, un kit ou un outil par son outil. Le mouvement a pour référence le code de la demande, ou celui de l'ordre pour un ordre de retour. Sur un ordre d'envoi, avant le premier transfert, le service fait annuler par la Mise à disposition commune (DSP) les réservations ouvertes des lignes de la demande dont une ligne d'ordre reste à partir, désignées par leur numéro ; chaque réservation annulée passe à l'état DEPARTED et ne l'est qu'une fois. L'ordre passe ensuite au statut IN_TRANSIT. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/BR02 | Le départ reprend là où il s'est arrêté : chaque transfert accepté par le service Inventaire et chaque réservation annulée sont marqués aussitôt, dans une transaction propre. Un départ refusé en cours de route laisse l'ordre au statut PLANNED ; la tentative suivante ne transfère que les lignes qui restent. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/PC02 | À l'arrivée (statut ARRIVED), l'heure d'arrivée réelle est enregistrée ; les lignes restent dans le magasin mobile jusqu'à la réception. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/ED01 | Le départ agit dans le service Inventaire avec les droits de l'utilisateur : lectures (`STORE_ROOM_READ`, `ITEM_READ`, `ITEM_STOCK_READ`, `TOOL_READ`), annulation des réservations et transferts (`ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`). Un refus du service Inventaire est rendu avec son message ; une indisponibilité refuse le départ. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/NR02 | Le changement de statut peut nommer une valeur de statut, choisie parmi les valeurs actives du groupe du statut cible dans le domaine système TransferOrderStatus (Base, STA). La valeur ne décide de rien : le flux, les privilèges, les événements et les demandes de notification ne lisent que le statut. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/PC03 | Chaque changement de statut, d'un utilisateur ou du système, est publié (EV02) et figure dans l'historique des statuts de l'ordre (Base, STA). |
| TRF/BL/BO01/XEP01 | TRF/BL/BO01/XEP01/NR01 | L'ordre d'envoi est créé au statut PLANNED, au site de la demande, dont il garde le code, la priorité (NORMAL à défaut) et la fin de période. Il va du magasin d'entreposage vers le magasin d'intervention, part à l'heure de départ prévue de la demande et doit arriver au début de sa période. Il reprend les lignes de la demande, chacune avec son numéro : une ligne de quantité 1, unité EA, par kit ou outil demandé, et une ligne entière par consommable ; aucun outil ni emplacement n'est prérempli (R01/SEP02). |
| TRF/BL/BO01/XEP01 | TRF/BL/BO01/XEP01/VR01 | Une demande a au plus un ordre d'envoi, et un ordre d'envoi a toujours sa demande : une génération répétée pour la même demande rend l'ordre existant. La génération s'exécute dans la transaction de l'approbation ; son refus refuse l'approbation. |
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/VR01 | L'ordre est au statut ARRIVED. Un ordre groupé est reçu à la livraison de son groupage (SEP10/VR01). |
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/VR02 | Avant que la moindre ligne bouge, chaque ligne partie et pas encore arrivée est contrôlée : dans un magasin de destination avec emplacements, elle nomme son emplacement de destination, emplacement actif du magasin. Une ligne reçue dans un emplacement d'investigation exige sur l'ordre une tâche de type INVESTIGATION qui n'est pas abandonnée (Mise à disposition commune (DSP), fonction TSK). |
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/PC02 | À la réception, chaque ligne partie et pas encore arrivée est transférée dans le service Inventaire du magasin mobile réel, à défaut du magasin mobile prévu, vers son emplacement de destination. Chaque transfert accepté est marqué aussitôt sur sa ligne, dans une transaction propre : une réception refusée en cours de route peut être reprise. L'heure de livraison et l'auteur de la réception, l'utilisateur connecté, sont enregistrés. |
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/PC01 | L'ordre passe ensuite au statut RECEIVED et l'événement EV01 est publié dans la même transaction. Pour un ordre d'envoi, le service fait achever la demande par la Mise à disposition commune (DSP), dans la même transaction : une demande au statut APPROVED ou DELIVERED passe au statut COMPLETED, par un changement du système, et une demande dans un autre statut reste telle quelle ; la réception ne génère aucun ordre de retour. La réception d'un ordre de retour ne change aucun autre objet du service : ses avis de retour restent rattachés. |
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/ED01 | La réception agit dans le service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`, `ITEM_READ`, `TOOL_READ`, `ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`) ; un refus ou une indisponibilité refuse la réception. |
| TRF/BL/BO01/XEP03, XEP04 | TRF/BL/BO01/XEP03/VR01 | L'ordre est un ordre de retour au statut PLANNED. Le rattachement et le détachement exigent le privilège `TRANSFER_ORDER_WRITE`. |
| TRF/BL/BO01/XEP03 | TRF/BL/BO01/XEP03/VR02 | Au moins un avis est nommé ; chaque avis, pris une fois, est ouvert et concerne le magasin d'origine de l'ordre, au site de l'ordre. |
| TRF/BL/BO01/XEP03 | TRF/BL/BO01/XEP03/PC01 | Chaque avis passe au statut ATTACHED, à la date du jour, et nomme l'ordre (RTN/BL/BO01/SEP10). |
| TRF/BL/BO01/XEP04 | TRF/BL/BO01/XEP04/VR01 | L'avis est rattaché à cet ordre. |
| TRF/BL/BO01/XEP04 | TRF/BL/BO01/XEP04/PC01 | L'avis quitte l'ordre et repasse au statut OPEN, à la date du jour (RTN/BL/BO01/SEP10) : il peut être rattaché à un autre ordre de retour du magasin ou fermé. |
| TRF/BL/BO01/R01/SEP01, SEP03 | TRF/BL/BO01/R01/SEP01/VR01 | L'ajout et le retrait d'une ligne exigent un ordre de retour au statut PLANNED : les lignes d'un ordre d'envoi sont celles de sa demande. |
| TRF/BL/BO01/R01/SEP01 | TRF/BL/BO01/R01/SEP01/VR02 | L'outil, désigné par son numéro, existe au site de l'ordre et n'est porté par aucune autre ligne de l'ordre ; son article existe, actif ou non, et est un kit ou un outil. L'emplacement d'origine est un emplacement actif du magasin d'origine. L'outil n'est dans aucun kit et se trouve dans le magasin d'origine et dans cet emplacement, quel que soit son statut : ce qui revient peut être endommagé. |
| TRF/BL/BO01/R01/SEP01 | TRF/BL/BO01/R01/SEP01/NR01 | L'article, le type de ligne (KIT ou TOOL), la description, la quantité (1) et l'unité (EA) découlent de l'outil. L'emplacement d'origine est celui où l'outil a été choisi, à défaut celui de l'outil ; l'emplacement de destination reste à nommer (R01/SEP02). Une ligne d'ordre de retour ne porte jamais de consommable. |
| TRF/BL/BO01/R01/SEP01 | TRF/BL/BO01/R01/SEP01/ED01 | L'outil, son article, le magasin d'origine et ses emplacements sont lus dans le service Inventaire avec les droits de l'utilisateur (`TOOL_READ`, `ITEM_READ`, `STORE_ROOM_READ`) ; un refus ou une indisponibilité refuse l'ajout. |
| TRF/BL/BO01/R01/SEP03 | TRF/BL/BO01/R01/SEP03/VR01 | Une ligne partie reste sur l'ordre. |
| TRF/BL/BO01/R01/SEP02 | TRF/BL/BO01/R01/SEP02/VR01 | Les lignes d'un ordre reçu ou annulé sont figées. L'outil et l'emplacement d'origine changent tant que l'ordre est au statut PLANNED et que la ligne n'est pas partie ; l'emplacement de destination change tant que la ligne n'est pas arrivée. |
| TRF/BL/BO01/R01/SEP02 | TRF/BL/BO01/R01/SEP02/VR02 | Un outil n'est nommé que sur une ligne de kit ou d'outil, et n'est porté que par une ligne de l'ordre. Il existe au site de l'ordre, est un outil de l'article de la ligne, est opérationnel sur un ordre d'envoi, n'est dans aucun kit, se trouve dans le magasin d'origine et, dès que la ligne nomme son emplacement d'origine, dans cet emplacement. Les outils sont lus dans le service Inventaire avec les droits de l'utilisateur (`TOOL_READ`). |
| TRF/BL/BO01/R01/SEP02 | TRF/BL/BO01/R01/SEP02/VR03 | L'emplacement d'origine est un emplacement actif du magasin d'origine ; celui d'un consommable contient du stock de son article (lu avec `ITEM_STOCK_READ`), sans contrôle de quantité, car le stock logique d'un consommable peut être négatif. L'emplacement de destination est un emplacement actif du magasin de destination. |
| TRF/BL/BO01/R01/SEP02 | TRF/BL/BO01/R01/SEP02/NR01 | L'outil et les deux emplacements sont nommés à la main ; une valeur vide est enregistrée vide, le départ et la réception refusant ce qui manque encore (SEP10/VR03, XEP02/VR02). Seule une valeur qui change est contrôlée. |

:::warning[À valider]

-  La réception exige un ordre arrivé, mais le requérant, qui reçoit un ordre d'envoi, ne détient pas
  `TRANSFER_ORDER_STATUS_ARRIVED`, et un ordre groupé n'est reçu que sous `SHIPMENT_STATUS_DELIVERED`, que
  seul le dispatcheur détient. Faut-il donner `TRANSFER_ORDER_STATUS_ARRIVED` au requérant, ou confier
  l'arrivée et la réception au dispatcheur et à l'agent mobile ?
-  Il n'est pas établi que, pour un ordre reçu avec son groupage ou au passage de sa tournée (changement du
  système), l'événement `dispatch.transfer-order.received` est publié et la demande de l'ordre d'envoi
  achevée, alors que le service Retraitement dépend du premier pour un ordre de retour. Faut-il le garantir et
  le tester ?
-  Un ordre de retour créé par erreur ne peut être ni effacé ni annulé, et ses avis restent ATTACHED. Faut-il
  permettre au dispatcheur d'annuler un ordre de retour planifié, ses avis repassant au statut OPEN ?
-  Rien n'interdit un ordre de retour vers son propre magasin d'origine, et un ordre de retour part puis est
  reçu sans qu'aucun de ses avis change de statut. Faut-il refuser le premier cas ?
-  Les modèles des notifications DSP-TRO-DEPART et DSP-TRO-RECEIVE nomment la demande, vide pour un ordre de
  retour, et la description de DSP-TRO-RECEIVE dit qu'un ordre d'envoi reçu génère son ordre de retour.
  Faut-il revoir ces modèles ?
-  L'état STD-RPT-DSP-EQUIP-OUT prévoit le nom du requérant, que le service ne détient pas et laisse vide.
  Faut-il le copier sur l'ordre d'envoi à la génération, comme la fin de période, ou l'ôter de l'état ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/EV01 | `dispatch.transfer-order.received` : publié à la confirmation de la réception d'un ordre, d'envoi ou de retour (Base, OBX). Consommé par le service Retraitement, qui ouvre un avis de retraitement à la réception d'un ordre de retour ; la réception d'un ordre d'envoi n'y ouvre rien. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/EV01 | Demande de notification DSP-TRO-DEPART (Base, NTR) : émise lorsqu'un ordre part, seul ou avec son groupage (SHP/BL/BO01/SEP10/PC01), une fois le départ validé. Un départ refusé et l'arrivée ne demandent rien. |
| TRF/BL/BO01/XEP02 | TRF/BL/BO01/XEP02/EV02 | Demande de notification DSP-TRO-RECEIVE (Base, NTR) : émise une fois la réception validée, y compris pour un ordre reçu avec son groupage. L'annulation d'un ordre avec sa demande ne demande rien. |
| TRF/BL/BO01/SEP10 | TRF/BL/BO01/SEP10/EV02 | `platform.status.changed` : publié à chaque changement de statut d'un ordre, d'un utilisateur ou du système. Consommé par le service Plateforme, qui tient l'historique des statuts (Base, STA). |
