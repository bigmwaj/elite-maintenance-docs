---
title: "POR — Bons de commande"
sidebar_label: "POR — Bons de commande"
sidebar_position: 4
description: "Couche métier de la fonction POR du service Achats : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# POR — Bons de commande

Fonction du [service Achats (PRC)](./index.md).

## Vue d'ensemble

Un **bon de commande** engage l'organisation auprès d'un fournisseur, pour un site et, le cas échéant, un
magasin de destination. Il est saisi à la main, copié d'un autre bon, ou créé à l'approbation d'une demande
d'achat (fonction PRQ), dont il recopie les lignes. Ses **lignes** suivent la structure et les types de ligne
d'achat de la fonction PRQ ; à la différence d'une ligne de demande, elles sont vérifiées auprès du catalogue
du service Inventaire dès leur saisie.

Le bon suit un cycle d'approbation, puis il est passé au fournisseur, ce qui ouvre la réception (fonction
RCV) et la facturation (fonction SIV) : les réceptions acceptées ajoutent les quantités reçues à ses lignes et
font avancer son statut ; les factures approuvées y ajoutent les quantités facturées, dans la limite du reçu,
sans changer son statut. Il est enfin clôturé, ou annulé tant que rien n'a été reçu.

Le bon porte des documents et des notes ; il est imprimable avec son fournisseur et ses lignes, et exportable
avec ses lignes et ses réceptions.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| POR/BL/VD01 | `PurchaseOrderStatus` | Statut d'un bon de commande |

Les bons de commande utilisent aussi les domaines PRQ/BL/VD02 (type de ligne d'achat) et PRQ/BL/VD03
(priorité), définis par la fonction PRQ.

### POR/BL/VD01 — Statut d'un bon de commande

| Code | Description |
|---|---|
| DRAFT | Brouillon : le bon est en cours de saisie. |
| SUBMITTED | Soumis : le bon attend une décision ; il reste modifiable. |
| REJECTED | Rejeté : le bon peut être corrigé puis resoumis. |
| APPROVED | Approuvé : les références et les lignes ont été vérifiées ; le bon peut être passé au fournisseur. |
| ORDERED | Commandé : le bon a été transmis au fournisseur ; il peut être réceptionné et facturé. |
| PARTIALLY_RECEIVED | Reçu en partie : les réceptions acceptées couvrent une partie des quantités. Statut posé par le système. |
| RECEIVED | Reçu : toutes les quantités ont été reçues. Statut posé par le système. |
| CLOSED | Clôturé : le bon est terminé, qu'il ait été reçu en totalité ou non. |
| CANCELLED | Annulé. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| POR/BL/BO01 | `PurchaseOrder` | Bon de commande | (siteCode, poNumber) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### POR/BL/BO01 — Bon de commande

Le bon de commande est identifié par son numéro au sein de son site. Il référence son fournisseur et, s'il en
est issu, sa demande d'achat, dont il conserve une copie du numéro. Le site et le magasin sont des références
externes conservées par leur code, avec une copie du nom du magasin. Les réceptions et les factures
fournisseurs le référencent et recopient son numéro ; les événements et le service Inventaire le désignent par
son site et son numéro.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| POR/BL/BO01/R01 | Ligne de bon de commande | `PurchaseOrderLine` | Ligne d'achat du bon (même structure que PRQ/BL/BO01/R01). Elle porte en plus la quantité commandée convertie dans l'unité de base de sa famille, mesure de toutes les réceptions, la quantité reçue, dont se déduit la quantité restante, et la quantité facturée, dans la même unité de base. Une ligne issue d'une demande référence sa ligne de demande d'origine ; les autres ont été ajoutées par l'acheteur. | — |
| VND/BL/BO01 | Fournisseur | `Vendor` | Fournisseur du bon. Obligatoire. | DOC, IMP |
| PRQ/BL/BO01 | Demande d'achat | `PurchaseRequest` | Demande d'achat d'origine, pour un bon créé à l'approbation d'une demande. | DOC, NOT, CLS, STA, SEQ |
| RCV/BL/BO01 | Réception | `Reception` | Réceptions enregistrées contre le bon. | DOC, NOT, STA, SEQ |
| SIV/BL/BO01 | Facture fournisseur | `Invoice` | Factures saisies contre le bon, qui en fixe le site et le fournisseur. | DOC, NOT, STA, SEQ |
| Service Plateforme | Site | — | Site du bon, référencé par son code. | — |
| Service Inventaire | Magasin, Article, Unité de mesure | — | Magasin de destination, désigné par son site et son code ; article, unité commandée et unité de base de chaque ligne. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine POR/BL/VD01. Chaque transition passe par le changement de statut
(POR/BL/BO01/SEP10) et exige le privilège `PURCHASE_ORDER_STATUS_<statut cible>`, sauf PARTIALLY_RECEIVED et
RECEIVED, posés par le système lorsqu'une réception est acceptée (RCV/BL/BO01/SEP10/PC01).

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création
    DRAFT --> SUBMITTED: soumission
    SUBMITTED --> APPROVED: approbation
    SUBMITTED --> REJECTED: rejet
    REJECTED --> SUBMITTED: resoumission
    APPROVED --> ORDERED: passation
    ORDERED --> PARTIALLY_RECEIVED: réception partielle (système)
    ORDERED --> RECEIVED: tout reçu (système)
    PARTIALLY_RECEIVED --> RECEIVED: tout reçu (système)
    PARTIALLY_RECEIVED --> CLOSED: clôture
    RECEIVED --> CLOSED: clôture
    DRAFT --> CANCELLED: annulation
    SUBMITTED --> CANCELLED: annulation
    REJECTED --> CANCELLED: annulation
    APPROVED --> CANCELLED: annulation
    ORDERED --> CANCELLED: annulation
    CLOSED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | SUBMITTED | Aucune. | Le bon attend une décision ; il reste modifiable. |
| SUBMITTED | APPROVED | Le bon a un site ; le site, le magasin et les lignes sont valides (POR/BL/BO01/SEP10/VR01, NR01). | Les lignes sont réécrites d'après le catalogue et leur quantité de base recalculée ; le bon est verrouillé. La demande d'origine passe à IN_PROGRESS. |
| SUBMITTED | REJECTED | Aucune. | Le bon peut être corrigé. |
| REJECTED | SUBMITTED | Aucune. | Le bon corrigé est resoumis. |
| APPROVED | ORDERED | Aucune. | Le bon est transmis au fournisseur ; il peut être réceptionné et facturé. |
| ORDERED | PARTIALLY_RECEIVED | Système : une réception acceptée laisse une quantité restante sur au moins une ligne. | — |
| ORDERED ou PARTIALLY_RECEIVED | RECEIVED | Système : aucune ligne n'a de quantité restante. | La réception du bon est fermée. |
| PARTIALLY_RECEIVED ou RECEIVED | CLOSED | Aucune réception du bon n'est en brouillon. | La demande d'origine passe à COMPLETED. |
| DRAFT, SUBMITTED, REJECTED, APPROVED ou ORDERED | CANCELLED | Rien n'a été reçu et aucune réception du bon n'est en brouillon. | La demande d'origine passe à CANCELLED. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) sont décrites par le service de base. Les spécificités portent les règles.

### POR/BL/BO01 — Bon de commande

#### Vue d'ensemble

| Ref | Description |
|---|---|
| POR/BL/BO01/CEP02 | Exporter des bons de commande avec leurs lignes et leurs réceptions. |
| POR/BL/BO01/SEP01 | Créer un bon de commande. |
| POR/BL/BO01/SEP02 | Modifier un bon de commande, y compris son fournisseur. |
| POR/BL/BO01/SEP04 | Consulter un bon de commande, avec à la demande ses dépendances. |
| POR/BL/BO01/SEP05 | Rechercher des bons de commande. |
| POR/BL/BO01/SEP10 | Changer le statut d'un bon de commande : le soumettre, l'approuver, le rejeter, le passer au fournisseur, le clôturer ou l'annuler. |
| POR/BL/BO01/XEP01 | Copier un bon de commande, avec ses lignes, sous un autre numéro. |
| POR/BL/BO01/R01/SEP01 | Ajouter une ligne à un bon de commande. |
| POR/BL/BO01/R01/SEP02 | Modifier une ligne de bon de commande. |
| POR/BL/BO01/R01/SEP03 | Retirer une ligne d'un bon de commande. |
| POR/BL/BO01/R01/SEP04 | Consulter les lignes d'un bon de commande, avec leur quantité restante et leur quantité facturée. |
| POR/BL/BO01/R01/XEP01 | Ajouter en lot des lignes tirées d'une sélection d'articles du catalogue. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| POR/BL/BO01/CEP02 | POR/BL/BO01/CEP02/NR01 | L'export des bons peut joindre leurs lignes et leurs réceptions. |
| POR/BL/BO01/SEP01 | POR/BL/BO01/SEP01/NR01 | Le bon est créé au statut DRAFT, sans lien avec une demande d'achat. Son numéro est saisi ou généré à partir de la séquence PO de son site ; il est unique au sein de ce site. Sans valeur fournie, la priorité vaut MEDIUM. Le nom du magasin est recopié depuis le service Inventaire, ou son code s'il ne peut pas être lu. |
| POR/BL/BO01/SEP01, SEP02 | PRQ/BL/BO01/SEP01/VR01 | Règle de destination : un magasin n'est accepté qu'avec son site ; le fournisseur doit exister. |
| POR/BL/BO01/SEP01 | POR/BL/BO01/SEP01/PC01 | La création du bon est publiée (POR/BL/BO01/SEP01/EV01). |
| POR/BL/BO01/SEP02 | PRQ/BL/BO01/SEP02/VR01 | Règle de modification selon le statut. |
| POR/BL/BO01/SEP02 | PRQ/BL/BO01/SEP02/VR02 | Règle du site non modifiable. |
| POR/BL/BO01/SEP04 | POR/BL/BO01/SEP04/NR01 | La consultation peut joindre au bon ses lignes et, pour chacune, la ligne de demande à laquelle elle répond (privilège `PURCHASE_REQUEST_READ`), le fournisseur (`VENDOR_READ`), la demande d'origine (`PURCHASE_REQUEST_READ`), les réceptions avec leurs lignes (`RECEPTION_READ`), les notes, les documents et l'historique des statuts. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/VR01 | Un bon doit avoir un site pour être approuvé ; le site doit exister dans le service Plateforme et le magasin, s'il est indiqué, sur ce site dans le service Inventaire. Une référence qui ne désigne rien refuse l'approbation. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/VR02 | Un bon ne peut être ni clôturé ni annulé tant qu'une de ses réceptions est en brouillon. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/VR03 | Un bon dont une quantité a été reçue ne peut pas être annulé. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/NR01 | À l'approbation, les lignes sur lesquelles rien n'a été reçu sont confrontées au catalogue comme en PRQ/BL/BO01/SEP10/NR01, puis leur quantité et leur unité de base sont recalculées (POR/BL/BO01/R01/SEP01/NR01). |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/NR02 | Valeur de statut, comme en PRQ/BL/BO01/SEP10/NR02, dans le domaine système PurchaseOrderStatus ; les statuts posés par le système l'effacent. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/ED01 | L'approbation interroge le service Plateforme et le service Inventaire avec les droits de l'utilisateur : outre `PURCHASE_ORDER_STATUS_APPROVED`, il doit détenir `SITE_READ`, `STORE_ROOM_READ`, `ITEM_READ` et `UNIT_OF_MEASURE_READ`. Si l'un de ces services ne répond pas, l'approbation est refusée. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/PC01 | Chaque changement de statut, y compris ceux posés par le système, est publié (POR/BL/BO01/SEP10/EV01). |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/PC02 | Pour un bon issu d'une demande d'achat, le système répercute le changement sur la demande, avec un motif : APPROVED la fait passer à IN_PROGRESS, CLOSED à COMPLETED et CANCELLED à CANCELLED ; une demande déjà au statut visé est laissée telle quelle. |
| POR/BL/BO01/XEP01 | POR/BL/BO01/XEP01/NR01 | La copie est créée au statut DRAFT sur le site du bon d'origine, sous le numéro fourni, unique au sein de ce site, sans lien avec une demande d'achat. Elle reprend le fournisseur, les dates, la description, la priorité et le magasin ; chaque ligne est recopiée telle quelle, quantités de base comprises, sans interroger le catalogue et sans quantité reçue. |
| POR/BL/BO01/XEP01 | POR/BL/BO01/XEP01/PC01 | La création de la copie est publiée (POR/BL/BO01/SEP01/EV01). |
| POR/BL/BO01/R01/SEP01, SEP02, SEP03, XEP01 | PRQ/BL/BO01/SEP02/VR01 | Règle de modification selon le statut du bon ; l'ajout en lot la vérifie avant toute lecture du catalogue. |
| POR/BL/BO01/R01/SEP01 | PRQ/BL/BO01/R01/SEP01/VR01 | Règle de type de ligne : un article pour une ligne cataloguée, aucun pour une ligne hors catalogue. |
| POR/BL/BO01/R01/SEP01, SEP02 | POR/BL/BO01/R01/SEP01/VR01 | La ligne est vérifiée auprès du catalogue : l'article doit exister et son type être celui de la ligne. Une ligne STANDARD_SERVICE ou SERVICE est comptée dans l'unité de base de la famille comptage, quelle que soit l'unité saisie. Une ligne STANDARD_MATERIAL prend par défaut l'unité de l'article, et une autre unité doit être de la même famille. Une ligne TOOL est commandée dans une unité de la famille comptage. Une ligne MATERIAL doit indiquer une unité. Une unité choisie autre que celle de l'article doit être active. |
| POR/BL/BO01/R01/SEP01, SEP02 | POR/BL/BO01/R01/SEP01/NR01 | La quantité commandée est convertie dans l'unité de base de la famille de son unité ; si la famille n'a pas d'unité de base, l'unité de la ligne en tient lieu. Une quantité convertie trop grande pour être enregistrée est refusée. |
| POR/BL/BO01/R01/SEP01 | POR/BL/BO01/R01/SEP01/ED01 | L'ajout et la modification d'une ligne interrogent le service Inventaire avec les droits de l'utilisateur (`ITEM_READ`, `UNIT_OF_MEASURE_READ`) ; si ce service ne répond pas, la ligne est refusée. |
| POR/BL/BO01/R01/SEP02 | PRQ/BL/BO01/R01/SEP02/VR02 | Le type et l'article d'une ligne peuvent être corrigés ; la paire corrigée passe la règle de type de ligne puis la vérification auprès du catalogue (POR/BL/BO01/R01/SEP01/VR01), qui fixe l'unité comme à l'ajout. |
| POR/BL/BO01/R01/SEP02, SEP03 | POR/BL/BO01/R01/SEP02/VR01 | Le type, l'article et l'unité d'une ligne sur laquelle une quantité a été reçue sont figés (`error.procurement.itemChangeAfterReceipt`, `error.procurement.unitChangeAfterReceipt`), et cette ligne ne peut pas être enlevée. |
| POR/BL/BO01/R01/SEP04 | POR/BL/BO01/R01/SEP04/NR01 | La quantité facturée d'une ligne est la somme, en unité de base, des quantités des lignes de factures fournisseurs approuvées qui la désignent. Elle vaut 0 à la création ; seule l'approbation d'une facture l'augmente (SIV/BL/BO01/SEP10/PC01), en la maintenant au plus égale à la quantité reçue. |
| POR/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/VR01, VR02 | Sélection de 1 à 200 articles, acceptée ou refusée en entier. |
| POR/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/NR01, NR02 | Une ligne de quantité 1 par article au coût du catalogue, kit décomposé en ses composants, doublons cumulés, y compris sur une ligne existante du même type, du même article et de la même unité. |
| POR/BL/BO01/R01/XEP01 | POR/BL/BO01/R01/XEP01/PC01 | Chaque ligne à créer est ajoutée comme en POR/BL/BO01/R01/SEP01, donc vérifiée auprès du catalogue et convertie dans l'unité de base. Une ligne existante augmentée voit sa quantité de base recalculée et reste soumise à POR/BL/BO01/R01/SEP02/VR01. Si une ligne est refusée, aucune ligne de la sélection n'est enregistrée. |
| POR/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/ED01 | Lecture du service Inventaire avec les droits de l'utilisateur, comme pour une demande. |

:::warning[À valider]

- Retirer d'un bon de commande une ligne issue d'une demande d'achat est refusé par la base de données, car
  la ligne de demande la référence ; aucun message propre n'explique ce refus.
- POR/BL/BO01/R01/SEP02/VR01 ne peut pas se produire, puisqu'un bon n'est modifiable qu'avant d'être
  commandé ; la règle est-elle gardée pour d'éventuels avenants ?
- La clôture et l'annulation d'un bon ne tiennent pas compte de ses factures fournisseurs
  (POR/BL/BO01/SEP10/VR02 ne regarde que les réceptions) : un bon peut être clôturé avec des factures en
  brouillon ou soumises, et un bon annulé peut garder des factures qui ne pourront jamais être approuvées.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| POR/BL/BO01/SEP01 | POR/BL/BO01/SEP01/EV01 | Création d'un bon de commande (`procurement.purchase-order.created`), publiée aussi pour une copie (POR/BL/BO01/XEP01) et pour le bon créé à l'approbation d'une demande (PRQ/BL/BO01/SEP10). L'événement désigne le bon par son site et son numéro, avec son fournisseur, sa demande d'origine et l'auteur. Aucun service ne le consomme. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/EV01 | Changement de statut d'un bon de commande (`procurement.purchase-order.status-changed`), publié à chaque changement, y compris ceux posés par les réceptions, avec le statut précédent, le statut atteint et l'auteur. Aucun service ne le consomme. |
| POR/BL/BO01/SEP10 | POR/BL/BO01/SEP10/EV02 | Demande de notification PRC-PO-APPROVE (`platform.notification.requested`, NTR/BL/BO01/XEP01), publiée lorsqu'un bon de commande passe au statut APPROVED, une fois le changement enregistré et répercuté sur la demande d'origine ; une approbation refusée et les autres statuts ne demandent rien. Clés transmises au modèle : `purchaseOrderId`, `purchaseOrderNumber`, `description`, `vendorCode` et `vendorName` (contact fournisseur), `siteCode`, `storeRoomCode`, `expectedDeliveryDate`, `lineCount`, `totalAmount` (somme des quantités multipliées par les prix unitaires des lignes qui ont les deux, arrondie à deux décimales) et `actor` (code de contact de l'approbateur). Le service Plateforme la consomme. |
