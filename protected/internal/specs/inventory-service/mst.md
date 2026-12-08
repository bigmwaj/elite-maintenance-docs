---
title: "MST — Gestion du stock du matériel"
sidebar_label: "MST — Gestion du stock du matériel"
sidebar_position: 3
description: "Couche métier de la fonction MST du service Inventaire : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# MST — Gestion du stock du matériel

Fonction du [service Inventaire (INV)](./index.md).

## Vue d'ensemble

La fonction tient le stock du **matériel**, c'est-à-dire des articles de type STANDARD_MATERIAL, par **solde** :
un solde par site, article et magasin, dont une partie peut être répartie par emplacement. Toute variation
passe par un mouvement inscrit dans le **registre des mouvements**, seul moyen de modifier le stock. Une
**réservation** met de côté une quantité pour une référence, par exemple un bon de travail.

Ce stock est un **stock logique** : l'opérateur déplace ce qui est physiquement sur l'étagère, si bien
qu'aucun mouvement, saisi ou fait par la plateforme (préparation d'un kit, mise à disposition), n'est refusé
faute de stock enregistré. Un solde peut donc passer sous zéro ; il est alors signalé jusqu'à ce qu'un
ajustement d'inventaire le corrige. Le stock des outils, lui, reste toujours positif ou nul (fonction TST).

La fonction crédite automatiquement les réceptions acceptées dans le service Achats, alerte lorsqu'un solde
atteint son point de commande et demande les notifications de stock bas, de stock négatif et d'ouverture d'une
demande d'entrée d'outils (fonction TIR).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| MST/BL/VD01 | `MovementType` | Type de mouvement |
| MST/BL/VD02 | `ReservationIssueStatus` | Statut de sortie d'une réservation |
| MST/BL/VD03 | `CostMethod` | Méthode de valorisation d'un solde |

Ces trois domaines sont partagés avec la fonction TST.

### MST/BL/VD01 — Type de mouvement

| Code | Description |
|---|---|
| RECEIPT | Réception : entrée en stock dans un magasin cible. Pour les outils, elle naît d'une réception d'outil ou de la création d'un kit. |
| ISSUE | Sortie d'un magasin source. Le matériel est consommé : il quitte le stock sans être rangé ailleurs. Les outils sont rangés dans le magasin virtuel du site. |
| TRANSFER | Transfert d'un lieu (magasin, emplacement) à un autre du même site : entre deux magasins, ou entre deux emplacements d'un même magasin. Entre deux sites, le stock passe par une sortie suivie d'une réception. C'est aussi le type des mouvements qui mettent un outil ou du matériel dans un kit ou l'en sortent. |
| ADJUSTMENT | Ajustement d'inventaire : fixe la quantité comptée dans un magasin ou un emplacement. Matériel seulement. |
| RETURN | Retour en stock, sous la référence d'une sortie, de ce qui a été sorti. |
| RESERVATION | Réservation d'une quantité pour une référence ; crée une réservation. Ne déplace rien. |
| RESERVATION_CANCELLATION | Annulation d'une réservation : la quantité restante est libérée. Ne déplace rien ; jamais saisi directement. |
| RESERVATION_COMPLETION | Clôture d'une réservation (libellé « Réservation clôturée ») : la quantité restante est libérée. Ne déplace rien ; jamais saisi directement. |
| SCRAP | Mise au rebut (libellé « Mis au rebut ») : matériel sorti d'un kit et de la plateforme, depuis le magasin des kits du site, sans magasin cible, sous le numéro du kit. Écrit seulement par la mise au rebut du matériel d'un kit (TST/BL/BO01/XEP10) ; jamais saisi directement. Il ne compte pas comme une sortie sous sa référence : rien ne peut être retourné à son titre. |

### MST/BL/VD02 — Statut de sortie d'une réservation

| Code | Description |
|---|---|
| PENDING | En attente : rien n'est encore sorti. |
| ISSUING | En cours de sortie : une partie de la quantité réservée est sortie. |
| ISSUED | Terminée : la quantité réservée est entièrement sortie, ou la réservation a été clôturée. |
| CANCELED | Annulée avant toute sortie. |

### MST/BL/VD03 — Méthode de valorisation d'un solde

| Code | Description |
|---|---|
| LAST | Dernier coût : le coût unitaire de la dernière réception. |
| STANDARD | Coût standard : un coût unitaire fixe, saisi. Méthode d'un solde à sa création. |
| AVERAGE | Coût moyen. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| MST/BL/BO01 | `ItemStock` | Stock d'un article | (site, numéro d'article, code du magasin) | — |
| MST/BL/BO02 | `ItemStockReservation` | Réservation de matériel | (numéro d'article, magasin, numéro de référence), unique parmi les réservations ouvertes | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### MST/BL/BO01 — Stock d'un article

Le solde prend le site de son magasin. Ses quantités ne changent que par un mouvement. La quantité en stock
peut être négative ; la quantité réservée, jamais négative, peut dépasser la quantité en stock ; la quantité
disponible, qui vaut la première moins la seconde, peut donc être négative. Le solde est **sous son point de
commande** lorsqu'il en a un et que sa quantité en stock lui est inférieure ou égale ; il est **en stock
négatif** lorsque sa quantité en stock est inférieure à zéro.

Sa valorisation comprend une méthode (MST/BL/VD03), un coût standard saisi, le dernier coût unitaire et sa
date, écrits par le crédit des réceptions, et un coût moyen qu'aucune fonctionnalité ne modifie. Les coûts
sont exprimés par unité de stock de l'article, avec six décimales.

Seul le matériel est tenu dans ce stock : un mouvement portant sur un outil ou un kit est refusé avec un
message qui renvoie au stock des outils (`error.item.isATool`), et un mouvement portant sur un service est
refusé (`error.item.notStocked`). Le matériel entre dans un kit par le plan de préparation du kit et en sort
par un retour ou une mise au rebut (fonction TST), qui écrivent dans le même registre.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| MST/BL/BO01/R01 | Quantité par emplacement | `ItemStockBinQuantity` | Part du solde rangée dans un emplacement du magasin, unique par (solde, emplacement) ; elle peut être négative, comme le solde. Le reste du solde n'est rangé dans aucun emplacement. | — |
| MST/BL/BO01/R02 | Mouvement de stock | `ItemStockMovement` | Objet support : ligne du registre, écrite avant le débit et le crédit avec les quantités des deux magasins avant le mouvement. Immuable. | — |
| MST/BL/BO02 | Réservation de matériel | `ItemStockReservation` | Réservations portant sur l'article dans ce magasin. | — |
| REF/BL/BO01 | Article | `Item` | Article tenu en stock, de type STANDARD_MATERIAL. | DOC, CLS, SEQ, IMP |
| REF/BL/BO03 | Magasin | `StoreRoom` | Magasin qui porte le solde ; il fixe son site. | SEQ, IMP |
| Service Achats | Réception | — | Réception dont le matériel a été crédité ; le mouvement porte son numéro comme référence, et la trace de réception appliquée son identifiant. | — |

#### Cycle de vie

Sans objet : le solde ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### MST/BL/BO02 — Réservation de matériel

La réservation est créée par un mouvement de type RESERVATION, auquel elle reste liée. Elle est consommée par
les sorties enregistrées sous sa référence, ou se termine par une annulation ou une clôture, dont elle garde
le motif. Les mouvements qui la consomment ou la terminent la retrouvent par l'article, le magasin et la
référence.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| MST/BL/BO01/R02 | Mouvement de stock | `ItemStockMovement` | Mouvement de réservation qui a créé la réservation ; un et un seul. | — |
| REF/BL/BO01 | Article | `Item` | Article réservé. | DOC, CLS, SEQ, IMP |
| REF/BL/BO03 | Magasin | `StoreRoom` | Magasin dans lequel la quantité est réservée. | SEQ, IMP |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine MST/BL/VD02. Il change par les sorties enregistrées sous la
référence de la réservation et par l'annulation et la clôture, jamais par un changement de statut direct.

```mermaid
stateDiagram-v2
    [*] --> PENDING: mouvement RESERVATION
    PENDING --> ISSUING: sortie partielle
    ISSUING --> ISSUING: sortie partielle
    PENDING --> ISSUED: quantité entièrement sortie ou clôture (XEP04)
    ISSUING --> ISSUED: quantité entièrement sortie ou clôture (XEP04)
    PENDING --> CANCELED: annulation (XEP03)
    ISSUED --> [*]
    CANCELED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| PENDING ou ISSUING | ISSUING | Une sortie est enregistrée sous la référence sans épuiser la quantité réservée. | La quantité sortie augmente ; la quantité réservée du solde diminue d'autant. |
| PENDING ou ISSUING | ISSUED | La quantité réservée est entièrement sortie, ou la clôture est demandée (MST/BL/BO02/XEP04). | La réservation est terminée et ne retient aucune quantité. Une réservation clôturée garde la quantité réellement sortie. |
| PENDING | CANCELED | Annulation demandée (MST/BL/BO02/XEP03), rien n'ayant été sorti. | La quantité réservée est libérée ; le motif est enregistré sur la réservation et sur le mouvement qui y met fin. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les spécificités en précisent les règles. Les fonctionnalités des autres
capacités (documents, notes, classification, génération du code) sont décrites dans la spécification du
service de base.

### MST/BL/BO01 — Stock d'un article

#### Vue d'ensemble

| Ref | Description |
|---|---|
| MST/BL/BO01/CEP02 | Exporter la liste des soldes, avec leurs quantités par emplacement, leurs réservations et leurs mouvements. |
| MST/BL/BO01/SEP02 | Modifier la valorisation d'un solde. |
| MST/BL/BO01/SEP04 | Consulter un solde, avec sa valorisation. |
| MST/BL/BO01/SEP05 | Rechercher des soldes. |
| MST/BL/BO01/R01/SEP04 | Consulter les quantités d'un solde par emplacement. |
| MST/BL/BO01/R02/SEP01 | Enregistrer un mouvement de stock : réception, sortie, transfert, ajustement, retour ou réservation. |
| MST/BL/BO01/R02/SEP04 | Consulter l'historique des mouvements d'un solde. |
| MST/BL/BO01/R02/XEP01 | Consulter l'historique des mouvements d'un article, tous magasins confondus. |
| MST/BL/BO01/R02/XEP02 | Lister les articles encore sortis sous une référence, avec la quantité de chacun. |
| MST/BL/BO01/R02/XEP03 | Lister les dernières sorties d'un site dont du matériel est encore dehors. |
| MST/BL/BO01/R02/BT01 | Traiter une réception publiée par le service Achats (événement `procurement.reception.posted`) : créditer le matériel et ouvrir une demande d'entrée d'outils pour les outils. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| MST/BL/BO01/SEP02 | MST/BL/BO01/SEP02/BR01 | Seuls la méthode et le coût standard sont modifiables ; un coût standard absent efface le coût enregistré. Le dernier coût et le coût moyen sont tenus par le système, et les quantités du solde ne changent pas. |
| MST/BL/BO01/SEP02 | MST/BL/BO01/SEP02/VR01 | Le solde d'un article de type KIT n'a pas de valorisation propre : la modification est refusée (`error.stock.costingKit`). Règle commune aux deux stocks (TST/BL/BO02/SEP02). |
| MST/BL/BO01/SEP05 | MST/BL/BO01/SEP05/NR01 | Les critères « sous le point de commande » et « en stock négatif » sont filtrables et utilisables dans les requêtes enregistrées ; la liste et la fiche affichent un solde négatif au niveau de stock NEGATIVE (« Stock négatif »). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR01 | Seuls RECEIPT, ISSUE, TRANSFER, ADJUSTMENT, RETURN et RESERVATION sont acceptés (`error.stock.unknownMovementType`). La référence est obligatoire pour une réception, une sortie, un retour et une réservation ; le lieu de sortie n'est admis que sur une sortie ; un ajustement exige une note. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR02 | Le magasin source est obligatoire pour une sortie et un transfert, le magasin cible pour les autres types. Ni l'un ni l'autre ne peut être le magasin virtuel ou le magasin des kits (`error.stock.restrictedRoomNotAllowed`). Les deux magasins d'un transfert sont du même site (`error.stock.crossSiteTransfer`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR09 | Un transfert change de lieu, un lieu étant la paire (magasin, emplacement) : vers le même magasin, il est refusé lorsque l'emplacement cible est l'emplacement source (`error.stock.sameStoreRoomAndBin`), ou lorsque ni la source ni la cible ne nomment d'emplacement (`error.stock.sameStoreRoom`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR03 | Un emplacement appartient à son magasin. Il est obligatoire de chaque côté dont le magasin a des emplacements actifs, sauf pour une réservation, qui n'en accepte aucun (`error.stock.reservationTakesNoBin`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR04 | Une quantité saisie dans une autre unité que celle de l'article est convertie et arrondie à quatre décimales : l'unité doit être de la même famille, et la conversion ne doit ni s'arrondir à zéro ni dépasser la capacité de la quantité (`error.unitOfMeasure.tooSmall`, `error.unitOfMeasure.tooLarge`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/BR01 | Aucun mouvement n'est refusé faute de stock : une sortie, le côté source d'un transfert et une réservation sont acceptés quelles que soient les quantités du solde, de l'emplacement nommé ou de la part non rangée, qu'ils peuvent rendre négatives. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR06 | Retour : sous la référence donnée, la quantité sortie moins la quantité déjà retournée pour cet article doit être positive (`error.stock.returnWithoutOutstandingIssue`) et couvrir la quantité retournée (`error.stock.returnExceedsOutstanding`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR07 | Réservation : aucune réservation ouverte n'existe pour le même article, magasin et référence (`error.stock.reservationAlreadyOpen`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/VR08 | Ajustement sans emplacement : la quantité comptée ne peut pas être inférieure à la quantité rangée dans les emplacements (`error.stock.adjustmentBelowShelves`). |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC01 | Chaque mouvement est historisé par une seule ligne, y compris un transfert ; si la quantité a été saisie dans une autre unité, l'unité et la quantité saisies sont conservées à côté de la quantité convertie. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC02 | Le solde et la quantité par emplacement de chaque côté du mouvement, comme le solde du magasin d'une réservation, sont créés à zéro s'ils n'existent pas encore. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC03 | Réception et retour : la quantité en stock du solde et de l'emplacement cibles augmente. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC04 | Sortie : une réservation ouverte sous la même référence est consommée en premier, dans la limite de son reste : sa quantité sortie augmente, son statut passe à ISSUING ou ISSUED et la quantité réservée du solde diminue d'autant (jamais sous zéro). La quantité en stock du solde et de l'emplacement sources diminue ; rien n'est crédité ailleurs. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC05 | Transfert : le solde et l'emplacement sources sont débités, le solde et l'emplacement cibles sont crédités. Dans un même magasin, la quantité en stock du solde ne change pas : seuls l'emplacement source (ou la part non rangée) et l'emplacement cible varient. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC06 | Ajustement : avec un emplacement, la quantité de l'emplacement prend la valeur comptée et le solde varie de l'écart ; sans emplacement, la quantité en stock du solde prend la valeur comptée. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC07 | Réservation : une réservation de matériel (MST/BL/BO02) est créée au statut PENDING et la quantité réservée du solde augmente ; la quantité en stock ne change pas. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC08 | Après une réception, un retour, une sortie, un ajustement, et du côté cible d'un transfert, l'alerte de stock bas (EV01) est publiée si le solde est sous son point de commande : à chaque mouvement qui le laisse dans cet état, et pas seulement au franchissement du seuil. Ni la réservation ni le côté source d'un transfert ne la publient. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/PC09 | Lorsqu'un débit (sortie, côté source d'un transfert, y compris ceux de la plateforme) fait passer la quantité en stock d'un solde de zéro ou plus à moins de zéro, la notification INV-STOCK-NEGATIVE est demandée (EV03) : au passage sous zéro seulement, et non à chaque mouvement d'un solde déjà négatif. |
| MST/BL/BO01/R02/XEP02 | MST/BL/BO01/R02/XEP02/BR01 | Pour chaque article, la quantité encore sortie vaut la somme des sorties moins la somme des retours enregistrés sous la référence (une mise au rebut n'y compte pas) ; seuls les articles dont elle est positive sont listés. |
| MST/BL/BO01/R02/XEP03 | MST/BL/BO01/R02/XEP03/BR01 | Pour chaque référence sortie depuis un magasin du site pendant la fenêtre de retour (quatorze jours par défaut, paramètre `elite.item-stock.return-window`) et dont du matériel est encore dehors : date de la dernière sortie et quantité encore dehors. Sert à choisir la référence d'un retour. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/BR01 | Une réception n'est traitée qu'une fois : une trace de réception appliquée, qui n'est pas un objet métier, est enregistrée dans la même transaction que les crédits, et une réception déjà appliquée est ignorée. Le traitement est attribué à l'acteur système KAFKA. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/PC01 | Chaque ligne de matériel est créditée comme une réception (MST/BL/BO01/R02/SEP01, avec toutes ses règles) dans le magasin désigné par la paire (site, code) de la ligne, à l'emplacement de la ligne ou, à défaut, à l'emplacement par défaut du magasin, dans l'unité de la ligne ; la référence du mouvement est le numéro de la réception. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/PC02 | Si la réception contient des lignes d'outils, une demande d'entrée d'outils (TIR/BL/BO01) est ouverte au statut OPEN, historisé avec un motif, avec l'en-tête de la réception et une ligne PENDING par ligne d'outils. Toutes les lignes d'outils doivent être du même site, dans un magasin réel, pour un article tenu dans le stock des outils, et en nombre entier. Le prix unitaire de chaque ligne de la demande est le prix d'un outil : un prix donné pour une autre unité de comptage (la douzaine) est ramené à l'unité de l'article ; s'il ne peut pas l'être, le prix reçu est gardé tel quel. Aucun outil n'est créé. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/PC03 | Les autres lignes (services, kits, lignes sans article) sont ignorées. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/PC05 | Pour chaque ligne de matériel créditée, le dernier coût unitaire du solde et sa date (l'instant du traitement) sont mis à jour : le prix unitaire de la ligne de bon de commande, donné pour l'unité de cette ligne, est converti par unité de stock de l'article, avec six décimales. Une ligne sans prix ou sans unité de prix, une unité inconnue ou d'une autre famille que celle de l'article laissent le dernier coût inchangé. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/BR02 | Une réception qui désigne un article, un magasin, un emplacement ou une unité inconnus, une quantité d'outils non entière ou des outils sur deux sites est rejetée sans reprise ; toute autre erreur est retentée quatre fois avec un délai croissant. Une réception rejetée n'écrit rien et part sur le topic `procurement.reception.posted.DLT`. |

:::warning[À valider]

- aucune fonctionnalité ne permet de saisir le point de commande ni la quantité à commander d'un solde (ni
  écran, ni import). Tant qu'ils ne sont pas chargés en base, l'alerte de stock bas n'est jamais publiée et le
  filtre des soldes sous le point de commande reste vide.
- la méthode de valorisation est enregistrée mais rien ne s'en sert : aucun coût moyen ni aucune valeur de
  stock ne sont calculés. Le dernier coût n'est écrit que par le crédit des réceptions du service Achats : un
  mouvement saisi à la main ne le change pas, et un transfert ne le reporte pas sur le solde cible.
- la trace de réception appliquée et la demande d'entrée d'outils conservent l'identifiant de la réception du
  service Achats et de ses lignes, alors que la plateforme ne stocke d'un autre service que la clé d'affaires.
- l'échec du crédit d'une réception (MST/BL/BO01/R02/BT01/BR02) n'est signalé à personne : la notification
  INV-TIR-OPEN ne porte que le succès et rien ne surveille le topic `procurement.reception.posted.DLT`.
  Faut-il une notification d'échec, publiée hors de la transaction annulée ?
- un débit qui ne nomme pas d'emplacement n'est pas contrôlé contre la part non rangée, si bien que les
  emplacements peuvent porter davantage que le solde ; un ajustement sans emplacement reste alors refusé sous
  la quantité rangée dans les emplacements (VR08), même pour corriger un solde négatif, qu'il faut corriger
  emplacement par emplacement.
- une sortie est acceptée depuis un magasin qui n'a jamais détenu l'article, et une réservation peut promettre
  davantage que le stock enregistré. Le niveau NEGATIVE et la notification ne reflètent que la quantité en
  stock : une quantité disponible négative n'est pas signalée.
- un mouvement qui publie l'alerte de stock bas est refusé tant que le service Système est indisponible, alors
  que les autres mouvements passent. Il en va de même du crédit d'une réception qui publie un événement :
  après ses reprises, la réception part sur le topic `procurement.reception.posted.DLT`.

:::

### MST/BL/BO02 — Réservation de matériel

#### Vue d'ensemble

| Ref | Description |
|---|---|
| MST/BL/BO02/CEP02 | Exporter la liste des réservations de matériel. |
| MST/BL/BO02/SEP05 | Rechercher des réservations ; lister les réservations ouvertes d'un article dans un magasin. |
| MST/BL/BO02/XEP01 | Consulter les réservations d'un solde. |
| MST/BL/BO02/XEP02 | Lister les réservations d'un article dans un magasin qui peuvent être annulées. |
| MST/BL/BO02/XEP03 | Annuler une réservation, avec un motif. |
| MST/BL/BO02/XEP04 | Clôturer une réservation, avec un motif. |

Une réservation se crée en enregistrant un mouvement de type RESERVATION (MST/BL/BO01/R02/SEP01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| MST/BL/BO02/XEP02 | MST/BL/BO02/XEP02/BR01 | Une réservation peut être annulée lorsqu'elle est ouverte (PENDING ou ISSUING) et que rien n'a été sorti sous elle. |
| MST/BL/BO02/XEP03 | MST/BL/BO02/XEP03/VR01 | La réservation ouverte est désignée par l'article, le magasin et la référence ; rien ne doit avoir été sorti sous elle (`error.stock.reservationNotCancellable`). Une réservation inexistante ou déjà terminée est refusée avec son statut. |
| MST/BL/BO02/XEP03 | MST/BL/BO02/XEP03/PC01 | La réservation passe au statut CANCELED et garde le motif. Un mouvement RESERVATION_CANCELLATION est historisé pour la quantité restante, avec le motif pour notes ; la quantité réservée du solde diminue de cette quantité (jamais sous zéro) et la quantité en stock ne change pas. |
| MST/BL/BO02/XEP04 | MST/BL/BO02/XEP04/PC01 | La réservation passe au statut ISSUED, même si elle n'a été sortie qu'en partie, et garde sa quantité sortie et le motif. Un mouvement RESERVATION_COMPLETION est historisé pour la quantité restante, avec le motif pour notes ; la quantité réservée du solde diminue de cette quantité (jamais sous zéro). |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/EV01 | Alerte de stock bas : événement `inventory.stock.low` (clé : identifiant de l'article), publié dans les conditions de PC08. Il désigne l'article, le magasin et le site, et donne la quantité en stock, le point de commande et l'unité. Aucun service ne le consomme. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/EV02 | Demande de notification INV-STOCK-LOW (issue SUCCESS), chaque fois que l'alerte de stock bas (EV01) est publiée. Clés transmises au modèle : itemStockId, itemNumber, itemDescription, storeRoomCode, storeRoomName, siteCode, onHand, reorderPoint, reorderQuantity et unitOfMeasureCode ; les quantités sont écrites sans zéros inutiles et une valeur absente est transmise vide. Consommée par le service Plateforme. |
| MST/BL/BO01/R02/SEP01 | MST/BL/BO01/R02/SEP01/EV03 | Demande de notification INV-STOCK-NEGATIVE (issue SUCCESS), une fois par passage d'un solde sous zéro (PC09). Clés transmises au modèle : celles d'EV02 sans reorderPoint ni reorderQuantity, avec onHand négative et quantity (quantité débitée par le mouvement). Consommée par le service Plateforme. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/EV01 | Même alerte de stock bas pour le matériel crédité à partir d'une réception du service Achats, dans les conditions de MST/BL/BO01/R02/SEP01/PC08. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/EV02 | Demande de notification INV-STOCK-LOW (issue SUCCESS) pour ce même matériel, dans les conditions et avec les clés de MST/BL/BO01/R02/SEP01/EV02, sous l'acteur KAFKA. Seule la tentative de traitement validée envoie la demande. |
| MST/BL/BO01/R02/BT01 | MST/BL/BO01/R02/BT01/EV03 | Demande de notification INV-TIR-OPEN (issue SUCCESS), à l'ouverture d'une demande d'entrée d'outils (PC02), sous l'acteur KAFKA. Clés transmises au modèle : toolIntakeRequestId, receptionNumber, purchaseOrderNumber, vendorCode, siteCode, receivedDate, lineCount (nombre de lignes d'outils de la réception) et toolCount (nombre total d'outils à préparer). Consommée par le service Plateforme. |
