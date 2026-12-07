---
sidebar_position: 5
title: "Avis de retour"
description: "Annoncer au centre de retraitement que des instruments peuvent être récupérés dans un magasin, puis en faire un ordre de retour."
---

# Avis de retour

Une chirurgie vient de se terminer. Les instruments utilisés attendent dans le magasin du bloc. Pour que
le centre de retraitement vienne les chercher, quelqu'un doit le dire : c'est le rôle de l'**avis de
retour**. Il est volontairement **court** — l'équipe du bloc n'a pas de temps à perdre : il dit **où**
des instruments peuvent être récupérés, et rien de plus.

:::info[Centre de retraitement]
Les avis de retour n'existent que dans les installations **en centre de retraitement**. Ne les
confondez pas avec les [avis de retraitement](../retraitement/avis.md), qui ouvrent la prise en charge
des instruments à l'URDM.
:::

Les avis se trouvent dans <span class="ui">Mise à disposition</span> ›
<span class="ui">Avis de retour</span>.

## Avant de commencer

- Le **magasin** où les instruments attendent doit exister, avec ses casiers s'il en a. Voir
  [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md).

:::note[Droits nécessaires]
- Créer, modifier, fermer et rattacher un avis : Demandeur ou Répartiteur (`RETURN_NOTICE_WRITE`).
- Créer un ordre de retour à partir d'un avis : Répartiteur (`TRANSFER_ORDER_WRITE` en plus).
:::

## Créer un avis

1. Ouvrez <span class="ui">Avis de retour</span> et cliquez sur <span class="ui">Nouvel avis de retour</span>.
2. Choisissez le <span class="ui">Site</span> (votre site par défaut est proposé) et le
   <span class="ui">Magasin</span> où les instruments peuvent être récupérés.
3. Saisissez un <span class="ui">Numéro d'avis de retour</span> ou cliquez sur l'icône de génération (il
   faut avoir choisi le site d'abord : les numéros se comptent par site).
4. Si le magasin a des casiers, choisissez le <span class="ui">Casier / Emplacement</span> où se
   trouvent les instruments. Voir la règle plus bas.
5. Facultatif : ajoutez une <span class="ui">Description</span> (1 000 caractères au plus).
6. Cliquez sur <span class="ui">Créer l'avis</span>.

Le **site, le magasin et le numéro sont fixés à la création**. Un avis n'a ni documents, ni notes, ni
historique de statut.

### La règle du casier

| Le magasin… | Le casier est… |
|---|---|
| a des casiers actifs | **obligatoire**, et doit être un casier actif de ce magasin. |
| n'a pas de casiers | **interdit**. |

La plateforme dit pourquoi : « Le magasin a des emplacements : un emplacement est obligatoire », ou
« Le magasin n'a pas d'emplacements : l'emplacement ne peut pas être indiqué ».

## Les statuts

```mermaid
stateDiagram-v2
  [*] --> Ouvert
  Ouvert --> Rattaché
  Ouvert --> Fermé
  Rattaché --> Ouvert
```

| Statut | Signification | Comment on y arrive |
|---|---|---|
| <span class="statut">Ouvert</span> | Des instruments attendent d'être récupérés. | Création, ou détachement d'un ordre. |
| <span class="statut">Rattaché</span> | Un ordre de retour a pris l'avis en charge. | Création d'un ordre depuis l'avis, ou rattachement. |
| <span class="statut">Fermé</span> | L'avis est clos sans ordre. | <span class="ui">Fermer l'avis</span>. |

**Seul un avis ouvert peut être modifié, rattaché ou fermé.** Tant qu'il est ouvert, le casier et la
description restent modifiables.

## Le transformer en ordre de retour

Depuis un avis **ouvert**, les actions sont dans l'en-tête de la fiche (et dans le menu des options) :

- **<span class="ui">Créer un ordre de retour</span>** : une fenêtre reprend le site et le magasin de
  l'avis (fixés), demande le magasin de destination et les dates prévues, puis crée l'ordre et **y
  rattache l'avis**. L'ordre s'ouvre. Bouton grisé si vous n'avez pas le droit d'écrire les ordres de
  transfert.
- **<span class="ui">Rattacher à un ordre de retour</span>** : la liste montre les **ordres de retour
  planifiés qui récupèrent dans ce magasin**. Choisissez-en un : l'avis lui est rattaché.
- **<span class="ui">Fermer l'avis</span>** : après confirmation, l'avis est clos. Il « ne sera plus
  proposé pour un ordre de retour ».

L'avis rattaché affiche l'**ordre de retour** (<span class="ui">Ordre de retour</span>) avec un lien.

Depuis l'**ordre de retour**, l'onglet <span class="ui">Avis de retour</span> permet aussi de
<span class="ui">Rattacher des avis</span> ouverts du magasin d'origine de l'ordre, ou de
<span class="ui">Détacher l'avis</span> (il redevient ouvert). Le rattachement et le détachement se font
tant que l'ordre est planifié.

### Plusieurs avis, un ordre

Un ordre de retour peut porter **plusieurs avis**, ou **aucun**. Tous les avis d'un même ordre doivent
concerner **le même magasin**, qui est le magasin d'origine de l'ordre : la plateforme refuse un avis
d'un autre magasin.

La suite se passe dans [Ordres de transfert](./ordres-de-transfert.md) : l'ordre de retour est
préparé, part avec le véhicule, puis est reçu à l'URDM.

## Règles à connaître

- Un avis fermé ne revient pas : créez-en un nouveau si besoin.
- L'avis ne déplace aucun stock : seul l'ordre de retour le fait.

## Pour aller plus loin

- [Ordres de transfert](./ordres-de-transfert.md)
- [Groupages, routes et tournées](./groupages-routes-tournees.md)
- [Avis de retraitement](../retraitement/avis.md)
