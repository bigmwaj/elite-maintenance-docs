---
sidebar_position: 1
title: "Aperçu de la mise à disposition"
description: "À quoi sert la mise à disposition à l'hôpital, comment une demande devient un ordre, et ce que la plateforme déplace réellement."
---

# Aperçu de la mise à disposition

Le bloc opératoire a une chirurgie jeudi matin. Il lui faut un plateau d'instruments, quelques outils
et des consommables stériles. Ce matériel est rangé au magasin de l'URDM ; la salle d'intervention est
ailleurs. La **mise à disposition** est la façon dont la plateforme organise ce trajet : le bloc
**demande**, le répartiteur **réserve** et **approuve**, le matériel **part**, puis il est **reçu** à
la salle d'intervention. Chaque étape laisse une trace : à tout moment, on sait où est le matériel.

Le menu <span class="ui">Mise à disposition</span> regroupe tout ce parcours. Il sert **les deux sens** :
l'équipement qui sort vers les salles d'intervention, et — en centre de retraitement — les
instruments qui reviennent pour être retraités.

## Ce que la mise à disposition ne fait pas

La mise à disposition **ne tient aucun stock**. Elle ne possède ni instruments ni consommables : elle
**commande des mouvements** au stock de l'inventaire.

- Une **réservation** met de côté du matériel dans le magasin d'entreposage pour la période de
  l'intervention. Le matériel reste au magasin, mais plus personne d'autre ne peut le prendre.
- Un **départ** (ou une livraison) est un **transfert** de stock : d'un casier du magasin d'origine vers
  un casier du magasin de destination. Les soldes et l'historique des magasins disent ensuite, à
  chaque instant, où se trouve chaque kit, outil ou consommable.

Conséquence pratique : si un écart apparaît entre ce que dit la demande et ce que contient le magasin,
c'est l'inventaire qui fait foi. Voir [Stock d'outils](../instruments-et-stock/stock-d-outils.md) et
[Stock d'articles](../instruments-et-stock/stock-d-articles.md).

## Deux modes, un même début

Toutes les installations ont la **demande de mise à disposition** et les **tâches**. Ce qui vient
**après l'approbation** dépend du mode d'installation (voir
[Modes d'installation](../decouvrir/modes-d-installation.md)).

:::info[Hôpital (intra-hospitalier)]
L'approbation génère un **ordre** (menu <span class="ui">Ordres</span>). Il déplace le matériel du
magasin d'entreposage vers le magasin d'intervention, **en une seule étape** : chaque ligne est prélevée
dans un casier d'origine et déposée dans un casier de destination. L'ordre passe de
<span class="statut">Planifié</span> à <span class="statut">Préparé</span>, puis à
<span class="statut">Livré</span>. Voir [Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md).
:::

:::info[Centre de retraitement]
L'approbation génère un **ordre de transfert d'envoi**. Le matériel voyage dans un **magasin mobile**
(chariot, véhicule) avec un agent : au départ, il passe du magasin d'origine au magasin mobile ; à la
réception, du magasin mobile au magasin de destination. Les ordres peuvent être regroupés en
**groupages**, suivre une **route** et partir en **tournée**. Au retour, le répartiteur crée un
**ordre de retour** à partir des **avis de retour**. Voir [Ordres de transfert](./ordres-de-transfert.md),
[Avis de retour](./avis-de-retour.md) et [Groupages, routes et tournées](./groupages-routes-tournees.md).
:::

## Le parcours d'une demande

### À l'hôpital

```mermaid
flowchart LR
  A[Demande en brouillon] --> B[Demande soumise]
  B --> C[Réservation du matériel]
  C --> D[Approbation]
  D --> E[Ordre planifié]
  E --> F[Ordre préparé]
  F --> G[Ordre livré]
  G --> H[Demande terminée]
```

### En centre de retraitement

```mermaid
flowchart LR
  A[Demande en brouillon] --> B[Demande soumise]
  B --> C[Réservation du matériel]
  C --> D[Approbation]
  D --> E[Ordre de transfert planifié]
  E --> F[Départ en transit]
  F --> G[Arrivé]
  G --> H[Reçu]
  H --> I[Demande terminée]
```

Dans les deux cas :

1. Le **demandeur** crée la demande, ajoute ses lignes (kits, outils, consommables) et la soumet.
2. Le **répartiteur** choisit le magasin d'entreposage, **réserve** le matériel, puis **approuve**.
3. L'approbation **génère l'ordre**. Le répartiteur le fait avancer jusqu'à la livraison ou la
   réception.
4. À la livraison (hôpital) ou à la réception de l'ordre d'envoi (centre), la demande passe
   automatiquement à <span class="statut">Terminée</span>. Personne ne choisit ce statut à la main.

## Qui fait quoi

| Rôle livré | Ce qu'il fait | Privilèges principaux |
|---|---|---|
| Demandeur de mise à disposition (`STD-DISPATCH_REQUESTER`) | Crée et soumet ses demandes, peut les annuler, suit les ordres qui les concernent. | `DISPATCH_REQUEST_WRITE`, `DISPATCH_REQUEST_STATUS_SUBMITTED`, `DISPATCH_REQUEST_STATUS_CANCELLED` |
| Répartiteur (`STD-DISPATCHER`) | Réserve, approuve ou renvoie en révision, prépare et livre les ordres, tient les tâches. | `DISPATCH_REQUEST_STATUS_APPROVED`, `DISPATCH_REQUEST_STATUS_IN_REVISION`, `DISPATCH_ORDER_WRITE` (hôpital), `TRANSFER_ORDER_WRITE` et `SHIPMENT_WRITE` (centre), `DISPATCH_TASK_WRITE` |

:::note[Droits nécessaires]
Chaque changement de statut demande son propre privilège (par exemple
`DISPATCH_REQUEST_STATUS_APPROVED` pour approuver). Le répartiteur a aussi besoin de lire et d'écrire
dans le stock (`ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`) : c'est ce qui lui permet de réserver et de
déplacer le matériel. Un administrateur peut composer les rôles autrement ; voir
[Rôles et profils](../decouvrir/roles-et-profils.md).
:::

En centre de retraitement, le demandeur peut en plus consulter les ordres de transfert, **recevoir** un
ordre à destination de sa salle et **émettre des avis de retour** pour dire que des instruments
peuvent être récupérés.

## Les pages de cette section

| Page | Pour |
|---|---|
| [Demandes de mise à disposition](./demandes.md) | Demander, réserver, approuver (tous les modes) |
| [Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md) | Préparer et livrer un ordre (hôpital) |
| [Ordres de transfert](./ordres-de-transfert.md) | Envoi et retour (centre) |
| [Avis de retour](./avis-de-retour.md) | Annoncer des instruments à récupérer (centre) |
| [Groupages, routes et tournées](./groupages-routes-tournees.md) | Regrouper, planifier et conduire les trajets (centre) |
| [Tâches](./taches.md) | Suivi des à-faire d'un ordre (tous les modes) |

## Pour aller plus loin

- Ce qui arrive aux instruments une fois de retour à l'URDM : [Aperçu du retraitement](../retraitement/apercu.md).
- Comment le stock se déplace réellement : [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md)
  et [Kits](../instruments-et-stock/kits.md).
- Mise en service du module : [Retraitement et mise à disposition](../mise-en-service/retraitement-et-mise-a-disposition.md).
