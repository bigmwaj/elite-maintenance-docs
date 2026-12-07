---
sidebar_position: 8
title: "Unités de mesure"
description: "Les unités dans lesquelles sont exprimées les quantités d'articles, leurs familles et leur unité de base."
---

# Unités de mesure

Un détergent se compte en litres, un fil de suture en unités, des champs stériles en douzaines, une tubulure
en mètres. Le catalogue des **unités de mesure** dit à la plateforme ce que signifie chaque quantité, et comment
passer d'une unité à une autre de la même famille (une douzaine, c'est douze unités).

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Unités de mesure</span>.

:::note[Droits nécessaires]
Rôle Gestionnaire d'inventaire (`STD-INVENTORY_MANAGER`) : `UNIT_OF_MEASURE_READ` pour consulter,
`UNIT_OF_MEASURE_WRITE` pour créer et modifier.
:::

## Les familles et l'unité de base

Chaque unité appartient à une **famille** : ce qu'elle mesure.

| Famille | Exemple d'unités livrées |
|---|---|
| <span class="ui">Nombre</span> | EA (chacun), DZ (douzaine), PR (paire) |
| <span class="ui">Masse</span> | KG, G, MG, LB, OZ, T |
| <span class="ui">Volume</span> | L, ML, M3, GAL |
| <span class="ui">Longueur</span> | M, CM, MM, FT, IN |
| <span class="ui">Surface</span> | CM2, MM2, FT2… |
| <span class="ui">Durée</span> | S, MIN, H, D, WK |

Dans une famille, une unité est **l'unité de base** : celle à laquelle toutes les autres se rapportent. Chaque
autre unité porte un **facteur vers l'unité de base** : « combien d'unités de base représente une de ces
unités » (une douzaine : 12 ; un gramme : 0,001 kg). Une famille compte **au plus une unité de base** ; son facteur
vaut 1.

Une unité ne se convertit qu'**à l'intérieur de sa famille** : on ne convertit pas des litres en kilogrammes.

## Pourquoi c'est important à l'hôpital

- Un **article** a une unité (celle de son stock). Un mouvement peut être saisi dans une autre unité de la
  famille : la plateforme convertit en unité du stock et garde la mention « Saisi comme… ».
- Une **réception** peut être saisie dans une autre unité que celle de la commande (la livraison arrive en
  caisses de douze, le bon de commande est en unités) : la quantité reçue est convertie, et c'est la **quantité
  en unité de base** qui sert à comparer à ce qui a été commandé. Voir [Réceptions](../approvisionnement/receptions.md).
- Un **outil** se compte uniquement en unités de la famille <span class="ui">Nombre</span> ; un **service** et un
  **kit** en « EA — Chacun ». Voir [Le catalogue d'articles](articles.md).

## Créer une unité

1. Cliquez sur <span class="ui">Ajouter une unité de mesure</span>.
2. Dans le bloc <span class="ui">Identification</span>, saisissez le <span class="ui">Code</span> et le
   <span class="ui">Nom</span>.
3. Dans le bloc <span class="ui">Conversion</span>, choisissez la <span class="ui">Famille</span>, le
   <span class="ui">Facteur vers l'unité de base</span> (strictement supérieur à zéro) et cochez
   <span class="ui">Unité de base</span> si c'est l'unité de référence de sa famille.
4. Cliquez sur <span class="ui">Créer l'unité de mesure</span>.

La liste signale l'unité de base d'une famille (« sa famille se mesure par rapport à cette unité »).

## Un code figé, un seul champ modifiable

Une fois l'unité créée, **seul le nom peut être modifié**. Le code, la famille, le facteur et l'indicateur d'unité de base sont
ce par quoi toute quantité déjà enregistrée dans cette unité a été convertie : les changer réinterpréterait
chaque chiffre existant. Pour corriger l'un d'eux, **désactivez l'unité et créez-en une autre**.

L'action de suppression de la liste **désactive** l'unité (<span class="ui">Désactiver l'unité de mesure</span>) ;
elle n'est jamais supprimée. Une unité désactivée « n'est plus utilisée » : elle n'est plus proposée.

## Règles à connaître

| Ce que la plateforme refuse | Pourquoi |
|---|---|
| Convertir entre deux familles différentes. | « Ces unités ne mesurent pas la même chose. » |
| Une quantité qui s'arrondirait à zéro dans l'unité du stock. | Elle serait perdue. |
| Une quantité trop grande pour être enregistrée dans l'unité du stock. | Le chiffre ne tiendrait pas. |
| Une unité inactive. | Elle n'est plus utilisée. |
| Un facteur nul ou négatif. | Il doit être supérieur à zéro. |

Si une famille n'a aucune unité de base définie, la plateforme **n'empêche pas** de travailler : elle prend alors
l'unité de la ligne elle-même, pour ne pas bloquer une commande à cause d'un trou dans le catalogue.

## Pour aller plus loin

- [Le catalogue d'articles](articles.md).
- [Stock d'articles](stock-d-articles.md) : les mouvements saisis dans une autre unité.
- [Mise en service : catalogue et magasins](../mise-en-service/catalogue-et-magasins.md).
