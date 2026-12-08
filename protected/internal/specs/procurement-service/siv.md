---
title: "SIV — Factures fournisseurs"
sidebar_label: "SIV — Factures fournisseurs"
sidebar_position: 6
description: "Couche métier de la fonction SIV du service Achats : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# SIV — Factures fournisseurs

Fonction du [service Achats (PRC)](./index.md).

## Vue d'ensemble

Une **facture fournisseur** enregistre ce qu'un fournisseur facture pour un bon de commande **commandé**,
c'est-à-dire au statut ORDERED, PARTIALLY_RECEIVED, RECEIVED ou CLOSED. **Le bon de commande fixe le site et
le fournisseur** de la facture, et sa saisie n'interroge aucun autre service. Ses **lignes** désignent chacune
une ligne du bon, saisies une à une ou **préremplies** par ce qui a été reçu et n'est pas encore facturé, puis
corrigées d'après la facture du fournisseur. Les montants sont exprimés dans la monnaie unique de
l'installation.

Saisir une facture ne modifie rien d'autre. Son **approbation** est le seul moment où elle agit sur le reste
de la plateforme : elle rapproche la facture du bon de commande et des réceptions, ajoute les quantités
facturées aux lignes du bon, puis elle est publiée. Une facture approuvée est définitive pour ses montants ;
elle est ensuite marquée payée.

La facture porte des documents et des notes ; elle est imprimable, et exportable avec ses lignes. Elle ne
porte pas de classification et ne s'importe pas.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| SIV/BL/VD01 | `InvoiceStatus` | Statut d'une facture fournisseur |

Les lignes de facture reprennent le type de ligne d'achat (PRQ/BL/VD02) de la ligne de bon de commande
qu'elles désignent.

### SIV/BL/VD01 — Statut d'une facture fournisseur

| Code | Description |
|---|---|
| DRAFT | Brouillon : la facture est en cours de saisie ; elle est modifiable et n'a aucun effet. |
| SUBMITTED | Soumise : la facture attend une décision ; elle est verrouillée. |
| REJECTED | Rejetée : la facture est renvoyée avec un motif ; elle est modifiable, puis resoumise ou annulée. |
| APPROVED | Approuvée : la facture a passé le rapprochement avec le bon de commande et les réceptions ; ses quantités sont portées aux lignes du bon et publiées. Ses montants sont définitifs. |
| PAID | Payée : la facture est réglée. |
| CANCELLED | Annulée : la facture est abandonnée avant son approbation, sans effet. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| SIV/BL/BO01 | `Invoice` | Facture fournisseur | (siteCode, invoiceNumber) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### SIV/BL/BO01 — Facture fournisseur

La facture est identifiée par son numéro au sein de son site : le même numéro peut exister sur deux sites.
Elle référence son bon de commande et conserve une copie de son numéro ainsi que du code et du nom du contact
fournisseur. Le numéro que le fournisseur a donné à sa facture est unique pour un même fournisseur, de sorte
que la même facture ne se saisit pas deux fois. Le sous-total (somme des montants des lignes), le total
(sous-total plus taxes) et le nombre de lignes sont calculés à chaque lecture et ne sont pas enregistrés.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SIV/BL/BO01/R01 | Ligne de facture | `InvoiceLine` | Ce que le fournisseur facture pour une ligne du bon de commande : la quantité et le prix unitaire, dans l'unité commandée de la ligne du bon, et cette quantité dans l'unité de base de la ligne du bon, celle des quantités reçues. Le montant de la ligne est calculé : quantité multipliée par le prix unitaire, arrondie à deux décimales. Une facture porte au plus une ligne par ligne de bon de commande. | — |
| POR/BL/BO01 | Bon de commande | `PurchaseOrder` | Bon de commande facturé, choisi à la création et non modifiable ; il fixe le site et le fournisseur de la facture. | DOC, NOT, STA, SEQ |
| POR/BL/BO01/R01 | Ligne de bon de commande | `PurchaseOrderLine` | Ligne commandée à laquelle se rapporte chaque ligne de facture : elle donne ce qui a été commandé, la quantité reçue et la quantité déjà facturée, que l'approbation de la facture augmente. | — |
| VND/BL/BO01 | Fournisseur | `Vendor` | Fournisseur du bon de commande. La facture ne le référence pas directement : elle conserve une copie du code et du nom de son contact. | DOC, IMP |
| Service Plateforme | Site | — | Site de la facture, référencé par son code ; c'est celui du bon de commande. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine SIV/BL/VD01. Chaque transition passe par le changement de statut
(SIV/BL/BO01/SEP10) et exige le privilège `INVOICE_STATUS_<statut cible>` ; aucun statut n'est posé par le
système. Les statuts PAID et CANCELLED sont définitifs, et une facture approuvée peut seulement être marquée
payée : une erreur découverte après l'approbation ne se corrige pas par un changement de statut.

Parmi les rôles standards du service Plateforme, l'acheteur (STD-BUYER) peut saisir, soumettre et annuler une
facture ; le responsable des achats (STD-PROCUREMENT_MANAGER) peut en outre l'approuver, la rejeter et la
marquer payée.

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création
    DRAFT --> SUBMITTED: soumission
    DRAFT --> CANCELLED: annulation
    SUBMITTED --> APPROVED: approbation
    SUBMITTED --> REJECTED: rejet
    REJECTED --> SUBMITTED: resoumission
    REJECTED --> CANCELLED: annulation
    APPROVED --> PAID: paiement constaté
    PAID --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | SUBMITTED | La facture a au moins une ligne (SIV/BL/BO01/SEP10/VR01). | La facture attend une décision ; elle est verrouillée. |
| DRAFT | CANCELLED | Aucune. | La facture est abandonnée sans effet. |
| SUBMITTED | APPROVED | La facture a au moins une ligne ; aucune ligne ne dépasse ce qui a été reçu et n'est pas encore facturé sur sa ligne de bon de commande, ni le prix unitaire commandé (SIV/BL/BO01/SEP10/VR01, VR03, VR04). | Les quantités facturées sont ajoutées aux lignes du bon de commande ; l'événement de facture approuvée et la demande de notification sont publiés (SIV/BL/BO01/SEP10/PC01, PC02). Les montants sont définitifs. |
| SUBMITTED | REJECTED | Un motif est fourni (SIV/BL/BO01/SEP10/VR02). | La facture peut être corrigée ou supprimée. |
| REJECTED | SUBMITTED | La facture a au moins une ligne (SIV/BL/BO01/SEP10/VR01). | La facture corrigée est resoumise. |
| REJECTED | CANCELLED | Aucune. | La facture est abandonnée sans effet. |
| APPROVED | PAID | Aucune. | La facture est réglée. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) sont décrites par le service de base. Les spécificités portent les règles.

### SIV/BL/BO01 — Facture fournisseur

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SIV/BL/BO01/CEP02 | Exporter des factures fournisseurs avec leurs lignes. |
| SIV/BL/BO01/SEP01 | Créer une facture fournisseur en brouillon contre un bon de commande. |
| SIV/BL/BO01/SEP02 | Modifier l'en-tête d'une facture en brouillon ou rejetée. |
| SIV/BL/BO01/SEP03 | Supprimer une facture en brouillon ou rejetée, avec ses lignes. |
| SIV/BL/BO01/SEP04 | Consulter une facture, avec son sous-total, son total et son nombre de lignes. |
| SIV/BL/BO01/SEP05 | Rechercher des factures, ou lister celles d'un bon de commande. |
| SIV/BL/BO01/SEP10 | Changer le statut d'une facture : la soumettre, l'approuver, la rejeter, la marquer payée ou l'annuler. |
| SIV/BL/BO01/R01/SEP01 | Ajouter à une facture une ligne qui facture une ligne du bon de commande. |
| SIV/BL/BO01/R01/SEP02 | Modifier la quantité et le prix unitaire d'une ligne de facture. |
| SIV/BL/BO01/R01/SEP03 | Retirer une ligne d'une facture. |
| SIV/BL/BO01/R01/SEP04 | Consulter les lignes d'une facture, avec ce à quoi le rapprochement les compare. |
| SIV/BL/BO01/R01/XEP01 | Préremplir les lignes d'une facture par ce qui a été reçu et n'est pas encore facturé sur le bon de commande. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SIV/BL/BO01/CEP02 | SIV/BL/BO01/CEP02/NR01 | L'export des factures peut joindre leurs lignes ; il exige le privilège `INVOICE_READ`. |
| SIV/BL/BO01/SEP01 | SIV/BL/BO01/SEP01/VR01 | Le site, le bon de commande, le numéro de facture du fournisseur et la date de facture sont obligatoires ; le montant des taxes ne peut pas être négatif. |
| SIV/BL/BO01/SEP01 | SIV/BL/BO01/SEP01/VR02 | Le bon de commande doit exister et être au statut ORDERED, PARTIALLY_RECEIVED, RECEIVED ou CLOSED ; sinon la facture est refusée en nommant le bon et son statut (`error.procurement.orderNotInvoiceable`). L'approbation ne revérifie pas cette règle. |
| SIV/BL/BO01/SEP01 | SIV/BL/BO01/SEP01/VR03 | Le site de la facture doit être celui du bon de commande ; sinon la création est refusée en nommant les deux sites (`error.procurement.invoiceSiteMismatch`). Un bon sans site accepte le site de la facture. |
| SIV/BL/BO01/SEP01, SEP02 | SIV/BL/BO01/SEP01/VR04 | Le numéro de facture du fournisseur, sans ses espaces de début et de fin, doit être unique pour le fournisseur du bon ; sinon l'enregistrement est refusé en nommant le fournisseur et le numéro (`error.procurement.invoiceDuplicate`). À la modification, la règle n'est vérifiée que si le numéro change. Une facture annulée garde son numéro, qui ne peut pas être repris. |
| SIV/BL/BO01/SEP01, SEP02 | SIV/BL/BO01/SEP01/VR05 | L'échéance, si elle est indiquée, ne peut pas précéder la date de facture (`error.procurement.invoiceDueBeforeDate`). |
| SIV/BL/BO01/SEP01 | SIV/BL/BO01/SEP01/NR01 | La facture est créée au statut DRAFT, sans ligne. Son numéro est saisi ou généré à partir de la séquence IV de son site ; il est unique au sein de ce site. |
| SIV/BL/BO01/SEP01 | SIV/BL/BO01/SEP01/NR02 | Le numéro du bon de commande et le code et le nom du contact de son fournisseur sont recopiés sur la facture à la création et restent figés, même si le fournisseur du bon est renommé. Un montant de taxes absent vaut 0 ; une description vide n'est pas conservée. |
| SIV/BL/BO01/SEP02 | SIV/BL/BO01/SEP02/VR01 | Une facture n'est modifiable, en-tête et lignes, qu'aux statuts DRAFT et REJECTED ; sinon l'opération est refusée en nommant son statut (`error.procurement.invoiceNotEditable`). |
| SIV/BL/BO01/SEP02 | SIV/BL/BO01/SEP02/NR01 | La modification porte sur le numéro de facture du fournisseur, la date de facture, l'échéance, le montant des taxes (0 s'il est absent) et la description, écrits en entier. Le numéro de la facture, son site, son bon de commande et son fournisseur ne changent jamais : pour un autre bon, il faut supprimer la facture et en saisir une autre. |
| SIV/BL/BO01/SEP03 | SIV/BL/BO01/SEP02/VR01 | Règle de modification selon le statut : seule une facture DRAFT ou REJECTED se supprime. |
| SIV/BL/BO01/SEP03 | SIV/BL/BO01/SEP03/PC01 | La suppression emporte les lignes de la facture et rien d'autre, puisqu'une facture jamais approuvée n'a augmenté aucune quantité facturée. Elle est publiée (SIV/BL/BO01/SEP03/EV01). |
| SIV/BL/BO01/SEP04 | SIV/BL/BO01/SEP04/NR01 | La consultation renvoie, avec l'en-tête, la description du bon de commande, le sous-total, le total et le nombre de lignes. Elle ne propose pas d'inclusion de dépendances : les lignes se lisent par SIV/BL/BO01/R01/SEP04. |
| SIV/BL/BO01/SEP05 | SIV/BL/BO01/SEP05/NR01 | La liste est triée par défaut sur le numéro de la facture, croissant ; le bon de commande se cherche par son numéro ou sa description, le fournisseur par son code ou son nom. Les montants, calculés, ne sont ni filtrables ni triables. La liste des factures d'un bon de commande est rendue entière, triée par numéro. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/VR01 | Une facture sans ligne ne peut être ni soumise ni approuvée (`error.procurement.invoiceHasNoLines`). |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/VR02 | Le rejet exige un motif (`error.procurement.invoiceRejectReasonRequired`). |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/VR03 | À l'approbation, la quantité de chaque ligne, en unité de base, ne doit pas dépasser le reste à facturer de sa ligne de bon de commande : la quantité reçue par les réceptions acceptées moins la quantité déjà facturée par les factures approuvées, sans descendre sous 0. Sinon l'approbation est refusée en nommant la ligne (son article, ou sa description), la quantité, l'unité de base et le reste à facturer (`error.procurement.invoiceOverReceived`). Les factures en brouillon, soumises ou rejetées du même bon ne sont pas comptées. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/VR04 | À l'approbation, le prix unitaire de chaque ligne ne doit pas dépasser celui de sa ligne de bon de commande ; sinon l'approbation est refusée en nommant la ligne et les deux prix (`error.procurement.invoicePriceAboveOrder`). Un prix inférieur est accepté ; aucune tolérance n'est appliquée, et le montant des taxes n'est pas contrôlé. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/NR01 | Valeur de statut, comme en PRQ/BL/BO01/SEP10/NR02, dans le domaine système InvoiceStatus. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/NR02 | Les règles VR01 à VR04 sont vérifiées après la transition et le privilège ; un refus ne change ni le statut ni l'historique. La facture est verrouillée pendant le changement, ainsi que, à l'approbation, les lignes de bon de commande concernées, de sorte que deux factures du même bon approuvées en même temps restent ensemble dans la limite de ce qui a été reçu. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/PC01 | À l'approbation, la quantité de chaque ligne, en unité de base, est ajoutée à la quantité facturée de sa ligne de bon de commande (POR/BL/BO01/R01). Le statut du bon de commande n'est pas modifié, et aucun autre changement de statut ne touche ces quantités. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/PC02 | Après les quantités, l'événement SIV/BL/BO01/SEP10/EV01 puis la demande de notification SIV/BL/BO01/SEP10/EV02 sont publiés. |
| SIV/BL/BO01/R01/SEP01, SEP02, SEP03, XEP01 | SIV/BL/BO01/SEP02/VR01 | Règle de modification selon le statut de la facture. |
| SIV/BL/BO01/R01/SEP01 | SIV/BL/BO01/R01/SEP01/VR01 | La ligne de bon de commande désignée doit exister et appartenir au bon de commande de la facture ; sinon la ligne est refusée en nommant la ligne et le bon. |
| SIV/BL/BO01/R01/SEP01 | SIV/BL/BO01/R01/SEP01/VR02 | Une seconde ligne pour la même ligne du bon est refusée (`error.procurement.invoiceLineDuplicate`). |
| SIV/BL/BO01/R01/SEP01, SEP02 | SIV/BL/BO01/R01/SEP01/VR03 | La quantité est obligatoire et strictement positive ; le prix unitaire est obligatoire et ne peut pas être négatif. La quantité reçue et le prix commandé ne sont pas contrôlés à la saisie : ils le sont à l'approbation (SIV/BL/BO01/SEP10/VR03, VR04). |
| SIV/BL/BO01/R01/SEP01, SEP02 | SIV/BL/BO01/R01/SEP01/NR01 | La quantité est convertie dans l'unité de base de la ligne de bon de commande selon le rapport que cette ligne porte entre sa quantité de base et sa quantité commandée, arrondie à deux décimales ; si la ligne du bon n'a pas de quantité de base ou a une quantité commandée nulle, la quantité est reprise telle quelle. Le service Inventaire n'est pas interrogé. |
| SIV/BL/BO01/R01/SEP02, SEP03 | SIV/BL/BO01/R01/SEP02/VR01 | La ligne doit appartenir à la facture désignée ; sinon elle est introuvable. Une ligne ne change jamais de ligne de bon de commande. |
| SIV/BL/BO01/R01/SEP04 | SIV/BL/BO01/R01/SEP04/NR01 | Les lignes sont rendues dans l'ordre de leur création, chacune avec son montant et avec ce que porte sa ligne de bon de commande : type de ligne, article, description, unité, quantité et prix unitaire commandés, unité de base, quantité reçue et quantité déjà facturée. |
| SIV/BL/BO01/R01/XEP01 | SIV/BL/BO01/R01/XEP01/NR01 | Une ligne est ajoutée pour chaque ligne du bon de commande absente de la facture et dont la quantité reçue dépasse la quantité déjà facturée par les factures approuvées. Sa quantité est ce reste à facturer, converti de l'unité de base vers l'unité commandée et arrondi à deux décimales ; son prix unitaire est le prix commandé. Une ligne dont la quantité convertie s'arrondit à zéro n'est pas ajoutée. Les lignes déjà saisies ne sont pas modifiées. |
| SIV/BL/BO01/R01/XEP01 | SIV/BL/BO01/R01/XEP01/PC01 | Le résultat donne toutes les lignes de la facture. Quand tout ce qui a été reçu est déjà facturé ou déjà sur la facture, rien n'est ajouté et ce n'est pas une erreur. |

:::warning[À valider]

- Une facture approuvée ne peut être ni annulée ni corrigée, et la quantité facturée d'une ligne de bon de
  commande n'est jamais diminuée ; aucun avoir n'existe. Comment reprendre une facture approuvée par erreur ?
- Le rapprochement (SIV/BL/BO01/SEP10/VR03, VR04) n'applique aucune tolérance et ne contrôle pas le montant
  des taxes ; un service facturé avant sa réception ne peut pas être approuvé.
- Le préremplissage (SIV/BL/BO01/R01/XEP01) arrondit la quantité à deux décimales dans l'unité commandée ;
  quand l'unité de base est plus fine (par exemple une boîte de 12 unités dont 5 sont reçues), la ligne
  proposée peut dépasser de quelques centièmes ce qui a été reçu et être refusée à l'approbation.
- Le statut PAID ne porte ni date ni référence de paiement propres, et aucun service ne consomme l'événement
  de facture approuvée.
- Le statut du bon de commande n'est vérifié qu'à la création de la facture (SIV/BL/BO01/SEP01/VR02) ; une
  facture peut rester en brouillon ou soumise sur un bon annulé ensuite.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| SIV/BL/BO01/SEP03 | SIV/BL/BO01/SEP03/EV01 | Suppression d'une facture (`platform.carrier.deleted`). Le service Plateforme le consomme et supprime les documents, les notes et l'historique des statuts de la facture. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/EV01 | Facture approuvée (`procurement.invoice.approved`). L'événement désigne la facture et le bon de commande par leur site et leur numéro, avec le numéro de facture du fournisseur, le code de contact du fournisseur, le magasin de destination du bon, la date de facture, l'échéance, le sous-total, les taxes et le total et, par ligne, la ligne de bon de commande, le type de ligne, l'article et son type, la quantité, l'unité commandée, le prix unitaire et le montant, la quantité en unité de base et cette unité. Aucun service ne le consomme. |
| SIV/BL/BO01/SEP10 | SIV/BL/BO01/SEP10/EV02 | Demande de notification PRC-INV-APPROVE (`platform.notification.requested`, NTR/BL/BO01/XEP01), publiée lorsqu'une facture passe au statut APPROVED, après l'événement SIV/BL/BO01/SEP10/EV01 ; une approbation refusée, par exemple pour une quantité qui dépasse ce qui a été reçu, et les autres statuts ne demandent rien. Clés transmises au modèle : `invoiceId`, `invoiceNumber`, `vendorInvoiceNumber`, `purchaseOrderNumber`, `vendorCode` et `vendorName` (copies portées par la facture), `siteCode`, `invoiceDate`, `dueDate`, `lineCount`, `subtotalAmount`, `taxAmount`, `totalAmount` et `actor` (code de contact de l'approbateur). Le service Plateforme la consomme et adresse par défaut les notifications au groupe STD-NOTIF_PURCHASING. |
