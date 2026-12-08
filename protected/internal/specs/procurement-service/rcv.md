---
title: "RCV — Réceptions"
sidebar_label: "RCV — Réceptions"
sidebar_position: 5
description: "Couche métier de la fonction RCV du service Achats : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# RCV — Réceptions

Fonction du [service Achats (PRC)](./index.md).

## Vue d'ensemble

Une **réception** constate ce qui a été livré contre un bon de commande **commandé**, c'est-à-dire au statut
ORDERED ou PARTIALLY_RECEIVED : avant la passation rien n'est commandé, sur un bon RECEIVED rien ne reste à
recevoir, et une livraison tardive sur un bon clôturé ou annulé fait l'objet d'un autre bon. Ses **lignes**
désignent chacune une ligne du bon et portent la quantité reçue et sa destination.

Une réception en brouillon n'a aucun effet. Son **acceptation** est le seul moment où elle agit sur le reste
de la plateforme : elle ajoute les quantités reçues aux lignes du bon, qui recalcule son statut, puis elle est
publiée pour que le service Inventaire crédite le stock. Un outil est reçu comme un matériel, en unités
entières ; ses exemplaires sont identifiés ensuite dans le service Inventaire.

La réception porte des documents et des notes ; elle est imprimable et exportable avec ses lignes.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| RCV/BL/VD01 | `ReceptionStatus` | Statut d'une réception |

### RCV/BL/VD01 — Statut d'une réception

| Code | Description |
|---|---|
| DRAFT | Brouillon : la réception est en cours de saisie ; elle n'a aucun effet. |
| RECEIVED | Reçue : la réception est acceptée ; ses quantités sont portées au bon de commande et publiées. |
| CANCELLED | Annulée : la réception est abandonnée sans effet. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| RCV/BL/BO01 | `Reception` | Réception | (siteCode, receptionNumber) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### RCV/BL/BO01 — Réception

La réception est identifiée par son numéro au sein de son site, qui est celui de son bon de commande. Elle
référence ce bon et conserve une copie de son numéro et de celui de la demande d'origine. Le réceptionnaire et
le livreur sont des contacts référencés par leur code, avec une copie de leur nom ; un livreur qui n'est pas
un contact est indiqué par son seul nom. Le service Inventaire désigne la réception par son numéro dans les
mouvements de stock qu'il crée.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| RCV/BL/BO01/R01 | Ligne de réception | `ReceptionLine` | Quantité reçue pour une ligne du bon de commande, telle qu'elle a été saisie et convertie dans l'unité de base de cette ligne, avec sa destination : magasin et emplacement pour un matériel catalogué ou un outil, aucune pour un service ou un matériel hors catalogue. | — |
| POR/BL/BO01 | Bon de commande | `PurchaseOrder` | Bon de commande reçu, choisi à la création et non modifiable. | DOC, NOT, STA, SEQ |
| POR/BL/BO01/R01 | Ligne de bon de commande | `PurchaseOrderLine` | Ligne commandée à laquelle se rapporte chaque ligne de réception, et dont elle consomme le reste à recevoir. La quantité reçue qu'elle y ajoute à l'acceptation est ce que les factures fournisseurs peuvent ensuite facturer (SIV/BL/BO01/SEP10/VR03). | — |
| Service Plateforme | Contact, Site | — | Réceptionnaire, livreur et site, référencés par leur code. | — |
| Service Inventaire | Magasin, Emplacement, Unité de mesure | — | Destination de chaque ligne (magasin du site, emplacement du magasin) ; unité de saisie de la quantité. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine RCV/BL/VD01. Chaque transition passe par le changement de statut
(RCV/BL/BO01/SEP10) et exige le privilège `RECEPTION_STATUS_<statut cible>`. Les deux statuts atteignables
depuis DRAFT sont définitifs.

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création
    DRAFT --> RECEIVED: acceptation
    DRAFT --> CANCELLED: annulation
    RECEIVED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | RECEIVED | Le bon de commande est ORDERED ou PARTIALLY_RECEIVED ; aucune ligne ne dépasse la quantité restante de sa ligne de bon de commande (RCV/BL/BO01/SEP10/VR01, VR02). | Les quantités reçues sont ajoutées aux lignes du bon de commande, qui passe à PARTIALLY_RECEIVED ou RECEIVED ; l'événement de réception est publié (RCV/BL/BO01/SEP10/PC01, PC02). |
| DRAFT | CANCELLED | Aucune. | La réception est abandonnée sans effet. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) sont décrites par le service de base. Les spécificités portent les règles.

### RCV/BL/BO01 — Réception

#### Vue d'ensemble

| Ref | Description |
|---|---|
| RCV/BL/BO01/CEP02 | Exporter des réceptions avec leurs lignes. |
| RCV/BL/BO01/SEP01 | Créer une réception pour un bon de commande, avec ou sans lignes. |
| RCV/BL/BO01/SEP02 | Modifier les informations d'une réception : date de réception, réceptionnaire, numéro du bon de livraison et livreur. |
| RCV/BL/BO01/SEP04 | Consulter une réception, avec ses lignes et, à la demande, ses dépendances. |
| RCV/BL/BO01/SEP05 | Rechercher des réceptions, ou lister celles d'un bon de commande. |
| RCV/BL/BO01/SEP10 | Changer le statut d'une réception : l'accepter ou l'annuler. |
| RCV/BL/BO01/R01/SEP01 | Enregistrer les lignes d'une réception pour un ensemble de lignes du bon de commande, à la place de celles déjà saisies pour ces lignes. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| RCV/BL/BO01/CEP02 | RCV/BL/BO01/CEP02/NR01 | L'export des réceptions peut joindre leurs lignes. |
| RCV/BL/BO01/SEP01 | RCV/BL/BO01/SEP01/VR01 | Le site de la réception doit être celui du bon de commande ; sinon la création est refusée en nommant les deux sites. Un bon sans site accepte le site de la réception. |
| RCV/BL/BO01/SEP01 | RCV/BL/BO01/SEP01/VR02 | Le bon de commande doit être au statut ORDERED ou PARTIALLY_RECEIVED ; sinon la réception est refusée en nommant le bon et son statut. |
| RCV/BL/BO01/SEP01 | RCV/BL/BO01/SEP01/NR01 | La réception est créée au statut DRAFT. Son numéro est saisi ou généré à partir de la séquence RC de son site ; il est unique au sein de ce site. |
| RCV/BL/BO01/SEP01, SEP02 | RCV/BL/BO01/SEP01/NR02 | Le nom du réceptionnaire et celui du livreur sont recopiés depuis le service Plateforme ; si le contact ne peut pas être lu, son code est recopié à la place. Sans code de livreur, le nom saisi est conservé tel quel. |
| RCV/BL/BO01/SEP01 | RCV/BL/BO01/SEP01/PC01 | Les lignes fournies à la création sont enregistrées comme en RCV/BL/BO01/R01/SEP01. |
| RCV/BL/BO01/SEP02 | RCV/BL/BO01/SEP02/VR01 | La date de réception ne peut être changée qu'au statut DRAFT. Le réceptionnaire, le numéro du bon de livraison et le livreur restent modifiables à tout statut. |
| RCV/BL/BO01/SEP04 | RCV/BL/BO01/SEP04/NR01 | La consultation renvoie toujours les lignes. Elle peut joindre le bon de commande (privilège `PURCHASE_ORDER_READ`) et, sous lui, les dépendances de POR/BL/BO01/SEP04/NR01, ainsi que les notes, les documents et l'historique des statuts. |
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/VR01 | À l'acceptation, la quantité de chaque ligne ne doit pas dépasser la quantité restante de sa ligne de bon de commande : la quantité commandée en unité de base moins l'apport des réceptions acceptées. |
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/VR02 | À l'acceptation, le bon de commande doit être encore ORDERED ou PARTIALLY_RECEIVED. Le bon et ses lignes sont verrouillés pendant le contrôle, de sorte que deux réceptions acceptées en même temps ne dépassent pas ensemble le reste à recevoir. |
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/NR01 | Valeur de statut, comme en PRQ/BL/BO01/SEP10/NR02, dans le domaine système ReceptionStatus. |
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/PC01 | À l'acceptation, les quantités sont ajoutées aux lignes du bon de commande, que le système fait passer à PARTIALLY_RECEIVED s'il reste une quantité à recevoir sur une ligne, à RECEIVED sinon (POR/BL/BO01/SEP10/PC01). |
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/PC02 | Après les quantités, l'événement RCV/BL/BO01/SEP10/EV01 est publié. |
| RCV/BL/BO01/R01/SEP01 | RCV/BL/BO01/R01/SEP01/VR01 | Les lignes ne s'enregistrent qu'au statut DRAFT. Chaque ligne de bon de commande désignée doit appartenir au bon de la réception, et chaque ligne fournie doit porter sur l'une des lignes de bon désignées. |
| RCV/BL/BO01/R01/SEP01 | RCV/BL/BO01/R01/SEP01/NR01 | Pour chaque ligne de bon de commande désignée, la ligne de réception déjà saisie est effacée, puis les lignes fournies sont enregistrées : une ligne de bon désignée sans ligne fournie sort donc de la réception. |
| RCV/BL/BO01/R01/SEP01 | RCV/BL/BO01/R01/SEP01/VR02 | La quantité est saisie dans l'unité de base de la ligne de bon de commande, par défaut, ou dans une autre unité de la même famille, puis convertie dans l'unité de base. Un service (STANDARD_SERVICE, SERVICE) ne se reçoit que dans son unité. La quantité convertie ne doit ni s'arrondir à zéro, ni être trop grande pour être enregistrée ; pour un outil, elle doit être un nombre entier. |
| RCV/BL/BO01/R01/SEP01 | RCV/BL/BO01/R01/SEP01/VR03 | La quantité convertie ne doit pas dépasser la quantité restante de la ligne de bon de commande au moment de la saisie ; l'acceptation la revérifie (RCV/BL/BO01/SEP10/VR01). |
| RCV/BL/BO01/R01/SEP01 | RCV/BL/BO01/R01/SEP01/VR04 | Une ligne STANDARD_MATERIAL ou TOOL doit indiquer un magasin ; une ligne STANDARD_SERVICE, SERVICE ou MATERIAL ne doit indiquer ni magasin ni emplacement. Un emplacement n'est accepté qu'avec son magasin. Le site d'une ligne est celui de la réception : une ligne sans site le reprend, une ligne d'un autre site est refusée. |
| RCV/BL/BO01/R01/SEP01 | RCV/BL/BO01/R01/SEP01/ED01 | Le magasin doit exister sur le site, et l'emplacement dans ce magasin, dans le service Inventaire ; une unité de saisie autre que l'unité de base y est lue pour la conversion. Ces lectures sont faites dès la saisie, avec les droits de l'utilisateur (`STORE_ROOM_READ`, `UNIT_OF_MEASURE_READ`) ; si le service Inventaire ne répond pas, la réception ne peut pas être saisie. |

:::warning[À valider]

- Une réception acceptée ou annulée reste modifiable pour son réceptionnaire, son numéro de bon de livraison
  et son livreur (RCV/BL/BO01/SEP02/VR01), alors que l'événement de réception est déjà publié avec le
  réceptionnaire.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/EV01 | Réception acceptée (`procurement.reception.posted`). L'événement désigne la réception et le bon de commande par leur site et leur numéro, avec le code de contact du fournisseur, la date de réception, le réceptionnaire et, par ligne, la ligne de bon de commande, le type de ligne, l'article et son type, la quantité en unité de base et cette unité, le prix unitaire et l'unité pour laquelle il est donné (celle de la ligne de bon de commande), et la destination. Il ne porte pas le détail des outils reçus. Le service Inventaire le consomme et ne l'applique qu'une fois par réception : une ligne de matériel catalogué crédite le stock et fixe son dernier coût, les lignes d'outils ouvrent une demande de prise en charge d'outils, les autres lignes sont ignorées. |
| RCV/BL/BO01/SEP10 | RCV/BL/BO01/SEP10/EV02 | Demande de notification PRC-RCP-ACCEPT (`platform.notification.requested`, NTR/BL/BO01/XEP01), publiée lorsqu'une réception passe au statut RECEIVED, après l'événement RCV/BL/BO01/SEP10/EV01 ; une acceptation refusée, par exemple pour une quantité qui dépasse le reste à recevoir, et l'annulation ne demandent rien. Clés transmises au modèle : `receptionId`, `receptionNumber`, `purchaseOrderNumber`, `vendorCode` et `vendorName` (fournisseur du bon de commande), `siteCode`, `receivedDate`, `receivedByName`, `deliverySlipNumber` (numéro du bon de livraison), `lineCount` et `actor` (code de contact de l'auteur de l'acceptation). Le service Plateforme la consomme. |
