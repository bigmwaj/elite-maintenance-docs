---
title: "PRQ — Demandes d'achat"
sidebar_label: "PRQ — Demandes d'achat"
sidebar_position: 3
description: "Couche métier de la fonction PRQ du service Achats : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# PRQ — Demandes d'achat

Fonction du [service Achats (PRC)](./index.md).

## Vue d'ensemble

Une **demande d'achat** exprime un besoin : un demandeur, un site et, le cas échéant, un magasin de
destination, un fournisseur pressenti, une priorité, une date de besoin et des **lignes**, qui décrivent
chacune un achat. La structure de ligne d'achat, ses domaines et ses règles, définis ici, valent aussi pour
les bons de commande (fonction POR).

**Enregistrer une demande ou une ligne n'interroge aucun autre service pour décider** : les codes saisis sont
conservés tels quels, pour que la saisie reste possible quand le service Plateforme ou le service Inventaire
est indisponible. Les références sont vérifiées à l'**approbation**, seul moment où la demande engage
l'organisation et qui crée le bon de commande correspondant ; la demande suit ensuite ce bon.

La demande est classée dans les systèmes de classification du service Plateforme ; elle porte des documents et
des notes, et elle est imprimable et exportable avec ses lignes.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| PRQ/BL/VD01 | `PurchaseRequestStatus` | Statut d'une demande d'achat |
| PRQ/BL/VD02 | `LineType` | Type de ligne d'achat |
| PRQ/BL/VD03 | `Priority` | Priorité |

Les domaines PRQ/BL/VD02 et PRQ/BL/VD03 sont aussi utilisés par les bons de commande (fonction POR) ; le type
de ligne est repris par les réceptions (RCV) et les factures fournisseurs (SIV).

### PRQ/BL/VD01 — Statut d'une demande d'achat

| Code | Description |
|---|---|
| DRAFT | Brouillon : la demande est en cours de saisie. |
| SUBMITTED | Soumise : la demande attend une décision ; elle reste modifiable. |
| APPROVED | Approuvée : la demande a été vérifiée et son bon de commande créé. |
| REJECTED | Rejetée : la demande peut être corrigée puis resoumise. |
| IN_PROGRESS | En cours : le bon de commande issu de la demande est approuvé. Statut posé par le système. |
| COMPLETED | Terminée : le bon de commande issu de la demande est clôturé. Statut posé par le système. |
| CANCELLED | Annulée : par une action sur la demande, ou parce que son bon de commande est annulé. |

### PRQ/BL/VD02 — Type de ligne d'achat

| Code | Description |
|---|---|
| STANDARD_MATERIAL | Matériel catalogué. La ligne référence un article de type STANDARD_MATERIAL du service Inventaire ; son unité est de la même famille que celle de l'article. Il est reçu dans un magasin. |
| STANDARD_SERVICE | Service catalogué. La ligne référence un article de type STANDARD_SERVICE ; il est compté dans l'unité de base de la famille comptage et n'est reçu dans aucun magasin. |
| TOOL | Outil catalogué. La ligne référence un article de type TOOL ; il n'existe pas d'outil hors catalogue. Il est commandé dans une unité de comptage, reçu en unités entières et dans un magasin. |
| MATERIAL | Matériel hors catalogue, décrit en texte libre. La ligne ne référence aucun article et n'est reçue dans aucun magasin. |
| SERVICE | Service hors catalogue, décrit en texte libre. La ligne ne référence aucun article ; il est compté dans l'unité de base de la famille comptage. |

### PRQ/BL/VD03 — Priorité

| Code | Description |
|---|---|
| LOW | Basse. |
| MEDIUM | Moyenne. Valeur par défaut. |
| HIGH | Haute. |
| CRITICAL | Critique. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| PRQ/BL/BO01 | `PurchaseRequest` | Demande d'achat | (siteCode, prNumber) | DOC, NOT, CLS, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### PRQ/BL/BO01 — Demande d'achat

La demande est identifiée par son numéro au sein de son site : le même numéro peut exister sur deux sites.
Elle référence son fournisseur par son identifiant ; le demandeur, le site et le magasin sont des références
externes, conservées par leur code avec une copie du nom du demandeur et du magasin.

Chaque classement conserve une copie figée de son libellé (nom et titres traduits du système et de chaque
nœud du chemin), fournie par le service Plateforme à l'enregistrement de la branche : une classification
renommée ensuite garde sur la demande le libellé qu'elle avait. Si le service Plateforme ne peut pas le
fournir, la branche est enregistrée sans libellé et le reçoit au prochain enregistrement de la demande.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| PRQ/BL/BO01/R01 | Ligne de demande d'achat | `PurchaseRequestLine` | Ligne d'achat de la demande : un type (PRQ/BL/VD02), l'article du catalogue pour une ligne cataloguée, une description, une quantité, un prix unitaire et une unité. Une fois convertie en ligne de bon de commande, elle référence la ligne créée et elle est verrouillée. | — |
| VND/BL/BO01 | Fournisseur | `Vendor` | Fournisseur pressenti. Facultatif à la saisie, obligatoire pour approuver la demande. | DOC, IMP |
| POR/BL/BO01 | Bon de commande | `PurchaseOrder` | Bon de commande créé à l'approbation de la demande ; il la référence, recopie son numéro et fait évoluer son statut. | DOC, NOT, STA, SEQ |
| Service Plateforme | Contact, Site, Classification | — | Demandeur et site, référencés par leur code ; classifications référencées par système, racine et chemin de codes. | — |
| Service Inventaire | Magasin, Article, Unité de mesure | — | Magasin de destination, désigné par son site et son code ; article et unité de chaque ligne. | — |
| Capacité CLS | Classification, valeur d'attribut | `ClassificationRef`, `AttributeValue` | Au plus une classification par racine de chaque système, avec son libellé, et les valeurs des attributs qu'elles définissent. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine PRQ/BL/VD01. Les transitions choisies par un utilisateur passent
par le changement de statut (PRQ/BL/BO01/SEP10) et exigent chacune le privilège
`PURCHASE_REQUEST_STATUS_<statut cible>` ; celles qui suivent le bon de commande sont posées par le système
(POR/BL/BO01/SEP10/PC02) et ne peuvent pas être choisies.

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création
    DRAFT --> SUBMITTED: soumission
    DRAFT --> CANCELLED: annulation
    SUBMITTED --> APPROVED: approbation
    SUBMITTED --> REJECTED: rejet
    SUBMITTED --> CANCELLED: annulation
    REJECTED --> SUBMITTED: resoumission
    REJECTED --> CANCELLED: annulation
    APPROVED --> IN_PROGRESS: bon de commande approuvé (système)
    IN_PROGRESS --> COMPLETED: bon de commande clôturé (système)
    APPROVED --> CANCELLED: bon de commande annulé (système)
    IN_PROGRESS --> CANCELLED: bon de commande annulé (système)
    COMPLETED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | SUBMITTED | Aucune. | La demande attend une décision ; elle reste modifiable. |
| DRAFT | CANCELLED | Aucune. | La demande est abandonnée. |
| SUBMITTED | APPROVED | La demande a un site et un fournisseur ; ses références et ses lignes sont valides (PRQ/BL/BO01/SEP10/VR02, VR03, NR01). | Les lignes sont réécrites d'après le catalogue et le bon de commande est créé au statut DRAFT (PRQ/BL/BO01/SEP10/PC01). La demande est verrouillée. |
| SUBMITTED | REJECTED | Aucune. | La demande peut être corrigée. |
| SUBMITTED | CANCELLED | Aucune. | La demande est abandonnée. |
| REJECTED | SUBMITTED | Aucune. | La demande corrigée est resoumise. |
| REJECTED | CANCELLED | Aucune. | La demande est abandonnée. |
| APPROVED | IN_PROGRESS | Système : le bon de commande issu de la demande est approuvé. | — |
| IN_PROGRESS | COMPLETED | Système : le bon de commande est clôturé. | — |
| APPROVED ou IN_PROGRESS | CANCELLED | Système : le bon de commande est annulé. | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) sont décrites par le service de base. Les spécificités portent les règles.

### PRQ/BL/BO01 — Demande d'achat

#### Vue d'ensemble

| Ref | Description |
|---|---|
| PRQ/BL/BO01/CEP02 | Exporter des demandes d'achat avec leurs lignes. |
| PRQ/BL/BO01/SEP01 | Créer une demande d'achat, avec sa classification et ses valeurs d'attributs. |
| PRQ/BL/BO01/SEP02 | Modifier une demande d'achat, sa classification et ses valeurs d'attributs. |
| PRQ/BL/BO01/SEP04 | Consulter une demande d'achat, avec à la demande ses dépendances, ou seulement ses valeurs d'attributs. |
| PRQ/BL/BO01/SEP05 | Rechercher des demandes d'achat, y compris par classification et par valeur d'attribut. |
| PRQ/BL/BO01/SEP10 | Changer le statut d'une demande d'achat : la soumettre, l'approuver, la rejeter ou l'annuler. |
| PRQ/BL/BO01/XEP01 | Copier une demande d'achat, avec ses lignes et son classement, sous un autre numéro. |
| PRQ/BL/BO01/R01/SEP01 | Ajouter une ligne à une demande d'achat. |
| PRQ/BL/BO01/R01/SEP02 | Modifier une ligne de demande d'achat. |
| PRQ/BL/BO01/R01/SEP03 | Retirer une ligne d'une demande d'achat. |
| PRQ/BL/BO01/R01/SEP04 | Consulter les lignes d'une demande d'achat. |
| PRQ/BL/BO01/R01/XEP01 | Ajouter en lot des lignes tirées d'une sélection d'articles du catalogue. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| PRQ/BL/BO01/CEP02 | PRQ/BL/BO01/CEP02/NR01 | L'export des demandes peut joindre leurs lignes. |
| PRQ/BL/BO01/SEP01 | PRQ/BL/BO01/SEP01/NR01 | La demande est créée au statut DRAFT. Son numéro est saisi ou généré à partir de la séquence PR de son site ; il est unique au sein de ce site. Sans valeur fournie, la priorité vaut MEDIUM et la date de demande est l'instant de la création. |
| PRQ/BL/BO01/SEP01, SEP02 | PRQ/BL/BO01/SEP01/VR01 | Un magasin n'est accepté qu'avec son site, car un code de magasin n'est unique qu'au sein de son site. Le fournisseur, s'il est indiqué, doit exister. |
| PRQ/BL/BO01/SEP01, SEP02 | PRQ/BL/BO01/SEP01/NR02 | Le nom du demandeur et celui du magasin sont recopiés depuis le service Plateforme et le service Inventaire ; si l'un ne peut pas être lu, son code est recopié à la place, sans refuser l'enregistrement. |
| PRQ/BL/BO01/SEP02 | PRQ/BL/BO01/SEP02/VR01 | Une demande d'achat ou un bon de commande n'est modifiable, en-tête et lignes, qu'aux statuts DRAFT, SUBMITTED ou REJECTED. Les écritures du système (réécriture des lignes à l'approbation, quantités reçues et facturées) ne sont pas concernées. |
| PRQ/BL/BO01/SEP02 | PRQ/BL/BO01/SEP02/VR02 | Le site d'une demande d'achat ou d'un bon de commande est obligatoire et non modifiable, car le numéro n'est unique qu'au sein du site : pour un autre site, il faut créer un autre enregistrement. Seul un enregistrement sans site peut en recevoir un. |
| PRQ/BL/BO01/SEP02 | PRQ/BL/BO01/SEP02/NR01 | La date de demande prend la valeur reçue ; la priorité n'est changée que si une valeur est fournie. |
| PRQ/BL/BO01/SEP04 | PRQ/BL/BO01/SEP04/NR01 | La consultation peut joindre à la demande ses lignes et, pour chacune, la ligne de bon de commande issue d'elle (privilège `PURCHASE_ORDER_READ`), le fournisseur (`VENDOR_READ`), les notes, les documents et l'historique des statuts. |
| PRQ/BL/BO01/SEP05 | PRQ/BL/BO01/SEP05/NR01 | La liste accepte la recherche par classification (sous un nœud, sur le nœud seul ou hors du nœud) et par valeur d'attribut de classification, décrite par la fonction CLS du service de base. Ces critères ne sont pas triables ; ils valent aussi pour les requêtes enregistrées, les widgets, les exports et les états des demandes. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/VR01 | Seule une demande SUBMITTED peut être approuvée. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/VR02 | Une demande doit avoir un site et un fournisseur pour être approuvée. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/VR03 | À l'approbation, les références de l'en-tête sont vérifiées : le site doit exister dans le service Plateforme ; le demandeur, s'il est indiqué, doit être un contact existant, et le magasin, s'il est indiqué, doit exister sur le site dans le service Inventaire (leurs noms sont alors relus). Une référence qui ne désigne rien refuse l'approbation en la nommant ; rien n'est corrigé. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/NR01 | À l'approbation, chaque ligne est confrontée au catalogue comme une ligne de bon de commande à sa saisie (POR/BL/BO01/R01/SEP01/VR01) : un article ou une unité qui ne désigne rien, un type d'article qui ne correspond pas ou une unité non admise refuse l'approbation ; le numéro d'article et l'unité retenus sont réécrits sur la ligne. Le nombre de lignes dont une valeur saisie a été contredite par le catalogue est ajouté au motif du changement de statut. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/NR02 | Un changement de statut choisi par un utilisateur peut préciser une valeur du statut cible, prise dans le domaine système PurchaseRequestStatus (fonction STA du service de base) ; elle est sans effet sur les transitions, les privilèges et les événements. Un changement sans valeur, dont ceux posés par le système, efface la valeur précédente. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/ED01 | L'approbation interroge le service Plateforme et le service Inventaire avec les droits de l'utilisateur : outre `PURCHASE_REQUEST_STATUS_APPROVED`, il doit détenir `SITE_READ`, `CONTACT_READ`, `STORE_ROOM_READ`, `ITEM_READ` et `UNIT_OF_MEASURE_READ`. Si un droit manque ou si l'un de ces services ne répond pas, l'approbation est refusée. |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/PC01 | À l'approbation, le bon de commande est créé au statut DRAFT sur le site de la demande, avec son fournisseur, son magasin et sa priorité ; son numéro est toujours généré à partir de la séquence PO du site, et l'approbation est refusée s'il ne peut pas l'être. Chaque ligne de la demande y est copiée, avec sa quantité convertie dans l'unité de base de sa famille, et référence la ligne de bon de commande créée. La demande passe ensuite à APPROVED, avec le motif saisi ou « Approved; purchase order raised ». |
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/PC02 | La création du bon de commande est publiée (POR/BL/BO01/SEP01/EV01). |
| PRQ/BL/BO01/XEP01 | PRQ/BL/BO01/XEP01/NR01 | La copie est créée au statut DRAFT sur le site de la demande d'origine, sous le numéro fourni, unique au sein de ce site. Elle reprend le demandeur, le magasin, le fournisseur, la priorité, la description et la date de besoin ; sa date de demande est l'instant de la copie. |
| PRQ/BL/BO01/XEP01 | PRQ/BL/BO01/XEP01/PC01 | La classification, ses libellés et les valeurs d'attributs de la demande d'origine sont recopiés tels quels, sans interroger le service Plateforme ; chaque ligne est recopiée sans lien avec un bon de commande. |
| PRQ/BL/BO01/R01/SEP01 | PRQ/BL/BO01/R01/SEP01/VR01 | Une ligne STANDARD_MATERIAL, STANDARD_SERVICE ou TOOL doit référencer un article ; une ligne MATERIAL ou SERVICE ne doit en référencer aucun. |
| PRQ/BL/BO01/R01/SEP01 | PRQ/BL/BO01/R01/SEP01/NR01 | La ligne est enregistrée telle qu'elle a été saisie, sans interroger le catalogue : l'existence et le type de l'article et l'unité sont vérifiés à l'approbation (PRQ/BL/BO01/SEP10/NR01). |
| PRQ/BL/BO01/R01/SEP01, SEP02, SEP03, XEP01 | PRQ/BL/BO01/SEP02/VR01 | Règle de modification selon le statut de la demande ; l'ajout en lot la vérifie avant toute lecture du catalogue. |
| PRQ/BL/BO01/R01/SEP02 | PRQ/BL/BO01/R01/SEP02/VR02 | Le type et l'article d'une ligne peuvent être corrigés tant que la demande est modifiable ; la paire corrigée respecte la règle de type de ligne (PRQ/BL/BO01/R01/SEP01/VR01) et, comme à l'ajout, le catalogue n'est pas interrogé. |
| PRQ/BL/BO01/R01/SEP02, SEP03 | PRQ/BL/BO01/R01/SEP02/VR01 | Une ligne déjà convertie en ligne de bon de commande ne peut être ni modifiée ni enlevée. |
| PRQ/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/VR01 | La sélection contient de 1 à 200 articles. |
| PRQ/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/VR02 | La sélection est acceptée ou refusée en entier, avant toute écriture, en nommant l'article en cause. La refusent : un article absent du catalogue, un article inactif, choisi ou composant d'un kit choisi (`error.procurement.batchItemInactive`), un kit sans composant (`error.procurement.batchKitEmpty`), un article d'un type qu'aucune ligne ne porte, par exemple un kit composant d'un kit (`error.procurement.batchItemNotOrderable`). |
| PRQ/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/NR01 | Chaque article choisi donne une ligne de quantité 1, dont le type suit celui de l'article (STANDARD_MATERIAL, TOOL ou STANDARD_SERVICE), avec la description de l'article (ou son numéro s'il n'en a pas), son coût unitaire du catalogue arrondi à deux décimales comme prix unitaire (0 s'il n'en a pas) et son unité ; une ligne STANDARD_SERVICE est comptée dans l'unité de base de la famille comptage. Un kit n'est jamais une ligne : il est décomposé en ses composants, contenant compris, chacun à la quantité que contient un kit, dans l'unité du composant. |
| PRQ/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/NR02 | Les doublons sont cumulés : un article choisi deux fois, choisi et contenu dans un kit choisi, ou contenu dans deux kits, donne une seule ligne portant la somme des quantités ; les lignes suivent l'ordre de première apparition de leur article. Si la demande porte déjà une ligne du même type, du même article et de la même unité, sa quantité est augmentée au lieu d'ajouter une ligne, sous la règle PRQ/BL/BO01/R01/SEP02/VR01 ; son prix unitaire et sa description ne changent pas. |
| PRQ/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/PC01 | Chaque ligne à créer est ajoutée comme en PRQ/BL/BO01/R01/SEP01. Le résultat donne les lignes créées ou augmentées, dans l'ordre de la sélection. |
| PRQ/BL/BO01/R01/XEP01 | PRQ/BL/BO01/R01/XEP01/ED01 | À la différence de l'ajout d'une ligne, l'ajout en lot interroge le service Inventaire avec les droits de l'utilisateur : les articles choisis et les composants des kits (`ITEM_READ`), et l'unité de base de la famille comptage pour un service (`UNIT_OF_MEASURE_READ`). Si ce service ne répond pas, l'ajout est refusé. |

:::warning[À valider]

- La modification d'une demande (PRQ/BL/BO01/SEP02) écrit la date de demande reçue, même vide, alors que la
  création la remplit avec l'instant courant.
- L'ajout en lot (PRQ/BL/BO01/R01/XEP01) met un prix de 0 quand l'article n'a pas de coût, sans le signaler,
  et une ligne existante augmentée garde son prix même s'il diffère du coût du catalogue. Est-ce voulu ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| PRQ/BL/BO01/SEP10 | PRQ/BL/BO01/SEP10/EV01 | Demande de notification PRC-PR-APPROVE (`platform.notification.requested`, NTR/BL/BO01/XEP01), publiée lorsqu'une demande d'achat passe au statut APPROVED, une fois l'approbation enregistrée et le bon de commande créé ; une approbation refusée et les autres statuts ne demandent rien. Clés transmises au modèle, lues sur la demande approuvée : `purchaseRequestId`, `purchaseRequestNumber`, `description`, `siteCode`, `storeRoomCode`, `requestedByCode`, `requestedByName`, `neededBy` (date de besoin), `lineCount` et `actor` (code de contact de l'approbateur). Le service Plateforme la consomme. |
