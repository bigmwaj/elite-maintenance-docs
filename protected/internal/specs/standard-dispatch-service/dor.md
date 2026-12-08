---
title: "DOR — Ordres de mise à disposition"
sidebar_label: "DOR — Ordres de mise à disposition"
sidebar_position: 2
description: "Couche métier de la fonction DOR du service Mise à disposition standard : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# DOR — Ordres de mise à disposition

Fonction du [service Mise à disposition standard (DSS)](./index.md).

## Vue d'ensemble

Un **ordre de mise à disposition** exécute une demande de mise à disposition approuvée (spécification DSP,
fonction DRQ) à l'intérieur d'un hôpital : il porte les articles de la demande du **magasin d'entreposage**
au **magasin d'intervention** du même site, sans véhicule ni étape intermédiaire. Il est généré à
l'approbation de la demande, jamais saisi, et une demande en a un seul.

Chaque ligne porte un kit ou un outil, ou un consommable en quantité. Le dispatcheur y nomme l'outil emporté,
l'**emplacement d'origine** et l'**emplacement de destination**, puis déclare l'ordre préparé et confirme sa
livraison. La livraison déplace le stock du service Inventaire et termine la demande ; l'annulation d'une
demande approuvée annule son ordre tant que rien n'est déplacé.

Le dispatcheur peut piloter l'ordre au moyen de tâches (spécification DSP, fonction TSK), qui le désignent
par son site et son code.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| DOR/BL/VD01 | `DispatchOrderStatus` | Statut d'un ordre de mise à disposition |

La priorité d'un ordre et le type de ses lignes prennent leurs valeurs dans les domaines de la demande
(DRQ/BL/VD04 et DRQ/BL/VD02).

### DOR/BL/VD01 — Statut d'un ordre de mise à disposition

| Code | Description |
|---|---|
| PLANNED | Planifié : l'ordre se prépare (outil et emplacements de chaque ligne). |
| PREPARED | Préparé : chaque ligne sait ce qu'elle porte et où elle est prélevée ; l'ordre attend sa livraison. |
| DELIVERED | Livré : le matériel est au magasin d'intervention, dans ses emplacements de destination. Statut final. |
| CANCELLED | Annulé : l'ordre ne sera pas exécuté, sa demande étant annulée avant toute livraison. Statut final, fixé par le système. |

Des valeurs de statut peuvent préciser chaque statut ; elles sont définies dans le domaine système
DispatchOrderStatus du service Plateforme (Base, STA).

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| DOR/BL/BO01 | `DispatchOrder` | Ordre de mise à disposition | (siteCode, code) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### DOR/BL/BO01 — Ordre de mise à disposition

L'ordre est identifié par son code au sein de son site, celui de sa demande ; le code, jamais saisi, est
généré à partir de la séquence DOR du site (Base, SEQ). Il désigne sa demande par le code de celle-ci et ses
deux magasins par leur code au site ; il garde la priorité, la période d'intervention et l'heure de départ
prévue de la demande, copiées à la génération et figées comme les magasins. Seuls changent son statut, les
traces de sa préparation et de sa livraison (heure et auteur) et ce que le dispatcheur renseigne sur ses
lignes. Ses mouvements de stock portent le code de la demande.

L'ordre porte des documents et des notes (Base, DOC et NOT) et un statut suivi (Base, STA). Son état
imprimable (Base, PRT) est la fiche d'ordre (STD-RPT-DSS-DOR-SHEET), qui accompagne le matériel : trajet,
plan et exécution, lignes avec outils et emplacements et, au choix, blocs de signature de la remise.

Trois indicateurs (Base, IND), lus avec `DISPATCH_ORDER_READ` et comptés par site, alimentent les tableaux de
bord : les ordres à préparer (statut PLANNED), les ordres à livrer (statut PREPARED) et les ordres livrés
aujourd'hui (statut DELIVERED, livraison à la date du jour du serveur de base de données). La liste des
ordres alimente les widgets des ordres à préparer et à livrer.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| DOR/BL/BO01/R01 | Ligne d'ordre | `DispatchOrderLine` | Article porté, d'un type du domaine DRQ/BL/VD02 : un kit ou un outil (quantité 1, unité EA) ou un consommable en quantité. La ligne garde le numéro de la ligne de demande dont elle vient, nomme l'outil (ligne de kit ou d'outil seulement), l'emplacement d'origine et l'emplacement de destination, et retient l'heure à laquelle le service Inventaire a accepté son transfert. | — |
| DRQ/BL/BO01 | Demande de mise à disposition | `DispatchRequest` | Demande que l'ordre exécute, désignée par son code au site ; une demande a au plus un ordre. | DOC, NOT, STA, SEQ |
| TSK/BL/BO01 | Tâche | `DispatchTask` | Tâches de pilotage de l'ordre, qui le désignent par son genre (DISPATCH_ORDER), son site et son code. | — |
| Service Inventaire | Magasin, Emplacement, Article, Outil | — | Magasin d'entreposage et magasin d'intervention et leurs emplacements ; articles et outils des lignes ; mouvements TRANSFER de la livraison. | — |
| Service Plateforme | Site, Contact, Domaine système | — | Site de l'ordre ; auteurs de la préparation et de la livraison, référencés par leur code ; valeurs de statut du domaine système DispatchOrderStatus. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine DOR/BL/VD01. Il change par le changement de statut
(DOR/BL/BO01/SEP10) et par l'annulation de la demande (DOR/BL/BO01/XEP02). Les transitions vers PREPARED,
PLANNED et DELIVERED exigent les privilèges `DISPATCH_ORDER_STATUS_PREPARED`, `DISPATCH_ORDER_STATUS_PLANNED`
et `DISPATCH_ORDER_STATUS_DELIVERED` ; aucun privilège ne permet de choisir CANCELLED.

```mermaid
stateDiagram-v2
    [*] --> PLANNED: approbation de la demande (XEP01)
    PLANNED --> PREPARED: préparation
    PREPARED --> PLANNED: retour en préparation
    PREPARED --> DELIVERED: livraison
    PLANNED --> CANCELLED: demande annulée (XEP02)
    PREPARED --> CANCELLED: demande annulée (XEP02)
    DELIVERED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | PLANNED | Approbation de la demande (DOR/BL/BO01/XEP01). | L'ordre et ses lignes sont générés ; l'ordre se prépare. |
| PLANNED | PREPARED | Décision du dispatcheur ; outil de chaque ligne de kit ou d'outil et emplacements d'origine nommés (DOR/BL/BO01/SEP10/VR01). | Heure et auteur de la préparation enregistrés (DOR/BL/BO01/SEP10/NR01) ; le stock ne bouge pas. |
| PREPARED | PLANNED | Décision du dispatcheur ; aucune ligne déplacée dans le stock (DOR/BL/BO01/SEP10/VR02). | Heure et auteur de la préparation effacés (DOR/BL/BO01/SEP10/NR01). |
| PREPARED | DELIVERED | Décision du dispatcheur ; lignes prêtes à être livrées (DOR/BL/BO01/SEP10/VR03). | Réservations des lignes libérées et lignes transférées au magasin d'intervention (DOR/BL/BO01/SEP10/PC01) ; heure et auteur de la livraison enregistrés ; demande terminée (DOR/BL/BO01/SEP10/PC02) ; demande de notification DSS-DOR-DELIVER. |
| PLANNED, PREPARED | CANCELLED | Système : la demande approuvée est annulée alors qu'aucune ligne n'est déplacée (DOR/BL/BO01/XEP02). | L'ordre ne sera pas exécuté ; aucune notification n'est demandée. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métier, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### DOR/BL/BO01 — Ordre de mise à disposition

#### Vue d'ensemble

| Ref | Description |
|---|---|
| DOR/BL/BO01/CEP02 | Exporter des ordres avec leurs lignes. |
| DOR/BL/BO01/SEP04 | Consulter un ordre, avec ses lignes. |
| DOR/BL/BO01/SEP05 | Rechercher des ordres, triés au besoin par priorité dans l'ordre métier. |
| DOR/BL/BO01/SEP10 | Changer le statut d'un ordre (le déclarer préparé, le remettre en préparation, confirmer sa livraison) et consulter l'historique de ses statuts. |
| DOR/BL/BO01/XEP01 | Générer l'ordre d'une demande à son approbation. |
| DOR/BL/BO01/XEP02 | Annuler l'ordre d'une demande approuvée qui est annulée. |
| DOR/BL/BO01/XEP03 | Donner à la Mise à disposition commune l'ordre d'une demande ou l'ordre auquel une tâche est rattachée. |
| DOR/BL/BO01/R01/SEP02 | Renseigner une ligne : outil ou kit, emplacement d'origine, emplacement de destination. |
| DOR/BL/BO01/R01/SEP04 | Consulter les lignes d'un ordre. |

Un utilisateur ne crée pas d'ordre, ne modifie pas son en-tête et ne l'efface pas ; les lignes d'un ordre
sont celles de sa demande, sans ajout ni retrait.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| DOR/BL/BO01/XEP01 | DOR/BL/BO01/XEP01/NR01 | L'ordre est créé au statut PLANNED, au site de la demande, avec un code généré à partir de la séquence DOR du site. Il reprend de la demande sa priorité (NORMAL à défaut), le motif de l'urgence pour une priorité URGENT seulement, le magasin d'entreposage, le magasin d'intervention, la période d'intervention et l'heure de départ prévue. Le nom de chaque magasin est copié quand le service Inventaire le donne ; un magasin inconnu ou une indisponibilité du service Inventaire laisse le nom vide sans refuser la génération. |
| DOR/BL/BO01/XEP01 | DOR/BL/BO01/XEP01/NR02 | L'ordre reprend les lignes de la demande, dans l'ordre de leurs numéros : une ligne de quantité 1, unité EA, par kit ou outil demandé, et une ligne entière par consommable, avec sa quantité et son unité. Chaque ligne garde le numéro de la ligne de demande dont elle vient ; aucun outil ni emplacement n'est prérempli (R01/SEP02). |
| DOR/BL/BO01/XEP01 | DOR/BL/BO01/XEP01/VR01 | Une demande a au plus un ordre, et un ordre a toujours sa demande. Une génération demandée pour une demande qui a déjà son ordre rend cet ordre, inchangé. |
| DOR/BL/BO01/XEP01 | DOR/BL/BO01/XEP01/VR02 | La priorité est une valeur du domaine DRQ/BL/VD04 ; chaque ligne a un type du domaine DRQ/BL/VD02 et un numéro unique ; la quantité d'une ligne de kit ou d'outil est un nombre entier. La génération s'exécute dans la transaction de l'approbation : son refus refuse l'approbation de la demande. |
| DOR/BL/BO01/XEP02 | DOR/BL/BO01/XEP02/VR01 | L'annulation est refusée lorsque l'ordre est livré ou qu'une de ses lignes est déjà déplacée dans le stock (`error.dispatch.fulfilmentStarted`) ; l'annulation de la demande est alors refusée. |
| DOR/BL/BO01/XEP02 | DOR/BL/BO01/XEP02/PC01 | L'ordre, au statut PLANNED ou PREPARED, passe au statut CANCELLED par un changement du système, à la date du jour, dont le mémo nomme la demande annulée. Un ordre déjà annulé est rendu tel quel. L'abandon des tâches ouvertes de l'ordre et la libération des réservations de la demande sont le fait de la Mise à disposition commune (DSP, fonctions TSK et DRQ). |
| DOR/BL/BO01/XEP03 | DOR/BL/BO01/XEP03/VR01 | L'ordre est désigné par le site et le code de sa demande, ou par son site et son code pour une tâche ; seul le genre d'ordre DISPATCH_ORDER est connu du service. Un ordre absent est introuvable, sauf pour la lecture de l'ordre d'une demande, qui rend alors une réponse vide. |
| DOR/BL/BO01/SEP05 | DOR/BL/BO01/SEP05/NR01 | Par défaut, les ordres sont triés par code décroissant, puis par site. Le tri par priorité suit l'ordre métier (URGENT, HIGH, NORMAL, LOW), non l'ordre alphabétique. L'ordre d'une demande se retrouve par le code de celle-ci. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et que l'utilisateur détient le privilège `DISPATCH_ORDER_STATUS_<STATUT>` du statut cible ; sinon, le changement est refusé avant tout appel à un autre service (Base, STA). |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/VR01 | La préparation (statut PREPARED) exige que chaque ligne de kit ou d'outil nomme son outil et, dans un magasin d'entreposage qui a des emplacements actifs, que chaque ligne nomme son emplacement d'origine, emplacement actif de ce magasin. Le magasin d'entreposage existe au site, est actif et n'est ni VIRTUAL ni ADDED_TO_KIT. Rien ne bouge dans le stock et les outils ne sont pas relus. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/VR02 | Le retour au statut PLANNED est refusé dès qu'une ligne est déplacée dans le stock (`error.dispatch.dispatchOrderStarted`) : une livraison interrompue se reprend, elle ne se corrige pas. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/VR03 | À la livraison (statut DELIVERED), avant que la moindre ligne bouge, chaque ligne qui n'est pas encore déplacée est contrôlée. Une ligne de kit ou d'outil nomme son outil. Les deux magasins existent au site, sont actifs et ne sont ni VIRTUAL ni ADDED_TO_KIT ; dans un magasin qui a des emplacements actifs, chaque ligne nomme son emplacement, actif, dans ce magasin : l'emplacement d'origine au magasin d'entreposage, l'emplacement de destination au magasin d'intervention ; un emplacement nommé dans un magasin sans emplacement est refusé. Chaque outil, relu dans le service Inventaire, existe encore, est opérationnel, n'est dans aucun kit, se trouve dans le magasin d'entreposage et, quand la ligne en nomme un, dans son emplacement d'origine. L'emplacement d'origine d'un consommable contient encore du stock de son article. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/NR01 | La préparation enregistre son heure et son auteur, que le retour au statut PLANNED efface ; la livraison enregistre son heure et son auteur. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/PC01 | À la livraison, les contrôles passés, les réservations de la demande qui portent sur les lignes à déplacer sont libérées par la Mise à disposition commune (DSP, fonction DRQ), car le service Inventaire ne déplace pas un stock réservé. Chaque ligne est ensuite transférée dans le service Inventaire (mouvement TRANSFER) du magasin d'entreposage, depuis son emplacement d'origine, vers le magasin d'intervention, dans son emplacement de destination : un consommable pour sa quantité, un kit ou un outil par son outil. Le mouvement porte le code de la demande pour référence et une note qui nomme l'ordre et la demande. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/BR02 | La livraison reprend là où elle s'est arrêtée : chaque transfert accepté par le service Inventaire et chaque réservation libérée sont marqués aussitôt, dans une transaction propre. Une livraison refusée en cours de route laisse l'ordre au statut PREPARED ; la tentative suivante ne contrôle et ne transfère que les lignes qui restent, et un ordre dont toutes les lignes sont déplacées passe au statut DELIVERED sans autre contrôle. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/PC02 | L'ordre passe ensuite au statut DELIVERED et, dans la même transaction, la Mise à disposition commune termine la demande (statut COMPLETED, changement du système qui nomme l'ordre ; DSP, fonction DRQ). Une demande qui n'attend pas son ordre est laissée telle quelle. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/ED01 | La préparation lit le magasin d'entreposage et ses emplacements dans le service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`). La livraison y agit de même : lectures (`STORE_ROOM_READ`, `ITEM_READ`, `ITEM_STOCK_READ`, `TOOL_READ`) et transferts (`ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`). Un refus du service Inventaire est rendu avec son message ; une indisponibilité refuse le changement de statut. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/NR02 | Le changement de statut peut nommer une valeur de statut, choisie parmi les valeurs actives du groupe du statut cible dans le domaine système DispatchOrderStatus (Base, STA). La valeur ne décide de rien : le flux, les privilèges, les événements et la demande de notification ne lisent que le statut. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/PC03 | Chaque changement de statut, d'un utilisateur ou du système, est publié (EV02) et figure dans l'historique des statuts de l'ordre (Base, STA). |
| DOR/BL/BO01/CEP02 | DOR/BL/BO01/CEP02/ED01 | L'export (Base, EXP) exige le privilège `DISPATCH_ORDER_READ` ; chaque ordre est exporté avec ses lignes. |
| DOR/BL/BO01/R01/SEP02 | DOR/BL/BO01/R01/SEP02/VR01 | Les lignes d'un ordre livré ou annulé sont figées (`error.dispatch.dispatchOrderClosed`). L'outil et l'emplacement d'origine changent tant que l'ordre est au statut PLANNED et que la ligne n'est pas déplacée dans le stock ; l'emplacement de destination change jusqu'à la livraison de l'ordre. |
| DOR/BL/BO01/R01/SEP02 | DOR/BL/BO01/R01/SEP02/VR02 | Un outil n'est nommé que sur une ligne de kit ou d'outil, et n'est porté que par une ligne de l'ordre. Il existe au site de l'ordre, est un outil de l'article de la ligne, est opérationnel, n'est dans aucun kit, se trouve dans le magasin d'entreposage et, dès que la ligne nomme son emplacement d'origine, dans cet emplacement. |
| DOR/BL/BO01/R01/SEP02 | DOR/BL/BO01/R01/SEP02/VR03 | L'emplacement d'origine est un emplacement du magasin d'entreposage ; celui d'un consommable contient du stock de son article, sans contrôle de quantité, car le stock logique d'un consommable peut être négatif. L'emplacement de destination est un emplacement du magasin d'intervention. Le magasin concerné existe au site, est actif et n'est ni VIRTUAL ni ADDED_TO_KIT. |
| DOR/BL/BO01/R01/SEP02 | DOR/BL/BO01/R01/SEP02/NR01 | L'outil et les deux emplacements sont nommés à la main et enregistrés ensemble ; une valeur vide est enregistrée vide, la préparation et la livraison refusant ce qui manque encore (SEP10/VR01, VR03). Seule une valeur qui change est contrôlée ; un changement de l'outil ou de l'emplacement d'origine fait recontrôler l'un avec l'autre. |
| DOR/BL/BO01/R01/SEP02 | DOR/BL/BO01/R01/SEP02/ED01 | La saisie exige le privilège `DISPATCH_ORDER_WRITE` et lit le service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`, `TOOL_READ`, `ITEM_STOCK_READ`). |

:::warning[À valider]

- Le service contrôle l'emplacement saisi sur une ligne parmi tous les emplacements du magasin, actifs ou
  non, alors que la préparation et la livraison n'acceptent que les emplacements actifs. Faut-il refuser un
  emplacement inactif dès la saisie ?
- L'emplacement de destination d'une ligne déjà déplacée dans le stock reste modifiable tant que l'ordre
  n'est pas livré (livraison interrompue) ; la ligne peut alors nommer un autre emplacement que celui où le
  matériel a été rangé. Faut-il figer l'emplacement de destination d'une ligne déplacée ?
- Une livraison refusée par le service Inventaire au premier transfert laisse les réservations des lignes
  libérées sans qu'aucune ligne soit déplacée : l'ordre peut alors revenir au statut PLANNED et le matériel
  d'une demande approuvée n'est pas réservé. Faut-il refaire les réservations, ou interdire le retour au
  statut PLANNED dès que les réservations sont libérées ?
- Le magasin d'entreposage peut être le magasin d'intervention ; l'ordre demande alors au service Inventaire
  un transfert d'un magasin vers lui-même, y compris sans emplacement. Ce transfert est-il accepté par le
  service Inventaire, et faut-il alors exiger deux emplacements distincts ?
- Le requérant détient `DISPATCH_ORDER_READ` sans restriction et son widget STD-DSS-ARRIVING-LIST liste les
  ordres planifiés ou préparés de son site, non ceux de ses propres demandes. Est-ce voulu ?
- Les messages du service et la fiche d'ordre parlent d'« ordre de dispatch » et de « casier », alors que le
  domaine système, les widgets et la notification parlent d'« ordre de mise à disposition » ; le widget
  STD-DSS-ARRIVING-LIST s'intitule « Matériel en préparation » et son tableau de bord « Matériel en
  chemin ». Faut-il harmoniser ces libellés ?
- Le widget STD-DSS-ORDERS-DELIVERED-TODAY annonce les ordres livrés depuis minuit (UTC), alors que
  l'indicateur compare la date de livraison à la date du jour du serveur de base de données. Les deux
  coïncident-ils dans toutes les installations ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/EV01 | Demande de notification DSS-DOR-DELIVER (Base, NTR) : émise une fois la livraison d'un ordre validée ; elle nomme l'ordre, sa demande, le site, la priorité, le magasin d'intervention et l'auteur de la livraison. Un changement refusé, la préparation, le retour en préparation et l'annulation d'un ordre avec sa demande ne demandent rien. |
| DOR/BL/BO01/SEP10 | DOR/BL/BO01/SEP10/EV02 | `platform.status.changed` : publié à chaque changement de statut d'un ordre, d'un utilisateur ou du système. Consommé par le service Plateforme, qui tient l'historique des statuts (Base, STA). |
