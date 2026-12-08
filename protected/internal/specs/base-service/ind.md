---
title: "IND — Indicateurs et données des widgets"
sidebar_label: "IND — Indicateurs et données des widgets"
sidebar_position: 10
description: "Couche métier de la fonction IND du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# IND — Indicateurs et données des widgets

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Les tableaux de bord (Plateforme, TDB) lisent leurs valeurs dans chaque service de domaine, de deux façons.

Un **indicateur** est un chiffre que le service prépare dans sa base, par site. Sa valeur est la somme des
valeurs des sites retenus par la **portée** demandée.

Les **données de widget** sont calculées à partir d'un écran de liste exportable (QRY/BL/BO02) : le nombre de
lignes que des critères sélectionnent, les premières de ces lignes réduites à quelques colonnes, ou un agrégat
d'un champ numérique. Un widget compte exactement ce que l'écran afficherait à l'utilisateur : montré à tout
un rôle, il ne montre à chacun que ce qu'il peut lire.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| IND/BL/VD01 | `MetricScope` | Portée d'un indicateur |
| IND/BL/VD02 | `WidgetAggregate` | Agrégat d'un widget |

### IND/BL/VD01 — Portée d'un indicateur

| Code | Description |
|---|---|
| ALL_SITES | Tous les sites. Portée par défaut. |
| MY_SITES | Les sites de l'utilisateur, portés par son jeton. |
| DEFAULT_SITE | Le site par défaut de l'utilisateur, porté par son jeton. |

### IND/BL/VD02 — Agrégat d'un widget

| Code | Description |
|---|---|
| SUM | Somme. |
| AVG | Moyenne. |
| MIN | Minimum. |
| MAX | Maximum. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| IND/BL/BO01 | `metric_value` | Indicateur | `metric_key` | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### IND/BL/BO01 — Indicateur

Un indicateur est l'ensemble des lignes de la vue `metric_value` du service qui portent sa clé : chacune
donne, pour un site ou pour aucun, une valeur additive (un compte ou une somme, jamais une moyenne), avec le
privilège de lecture et l'icône de l'indicateur. L'indicateur n'est pas saisi : il est défini dans le script
de la vue, propre à chaque service et limité à son schéma, et calculé par la base à chaque lecture. Ajouter un
indicateur se fait dans ce script, sans code. Un indicateur déclaré sans donnée vaut 0. Un module hébergé a sa
propre vue, dans le schéma de son hôte, et sert ses indicateurs sous son préfixe (onglet principal, Module
hébergé).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Service Plateforme | Widget | — | Widget de type METRIC qui affiche l'indicateur, avec une portée et, par défaut, son icône ; widgets LIST et KPI qui lisent les données de widget d'un écran. | — |
| QRY/BL/BO02 | Vue de liste | `ExportView` | Écran dont les données de widget sont calculées ; il fixe le privilège de lecture et les champs. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Ces fonctionnalités sont offertes par chaque service de domaine, en lecture seule. Les données de widget
portent sur un écran de liste (QRY/BL/BO02) ; elles sont rattachées à cette fonction parce qu'elles n'existent
que pour les tableaux de bord.

### IND/BL/BO01 — Indicateur

#### Vue d'ensemble

| Ref | Description |
|---|---|
| IND/BL/BO01/SEP05 | Lister les indicateurs du service que l'utilisateur peut lire, avec leur privilège et leur icône. |
| IND/BL/BO01/SEP04 | Consulter la valeur d'un indicateur pour une portée de sites. |
| IND/BL/BO01/XEP01 | Compter les lignes qu'un écran sélectionne pour des critères. Objet : QRY/BL/BO02. |
| IND/BL/BO01/XEP02 | Lire les premières lignes qu'un écran sélectionne, réduites à des colonnes choisies. Objet : QRY/BL/BO02. |
| IND/BL/BO01/XEP03 | Calculer la somme, la moyenne, le minimum ou le maximum d'un champ numérique sur les lignes sélectionnées. Objet : QRY/BL/BO02. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes les fonctionnalités de IND | IND/BL/VR01 | L'utilisateur doit détenir `WIDGET_DATA_READ` et, pour chaque lecture, le privilège de lecture de l'indicateur ou de l'écran lu ; sinon l'accès est refusé. |
| IND/BL/BO01/SEP05 | IND/BL/BO01/SEP05/NR01 | Seuls les indicateurs dont l'utilisateur détient le privilège de lecture sont listés, dans l'ordre de leur clé. |
| IND/BL/BO01/SEP04 | IND/BL/BO01/SEP04/VR01 | La clé doit être déclarée dans la vue du service ; sinon l'indicateur est introuvable. |
| IND/BL/BO01/SEP04 | IND/BL/BO01/SEP04/BR01 | Valeur = somme des valeurs des lignes dont le site est dans la portée, et des lignes sans site, qui comptent dans toutes les portées ; une valeur vide compte pour 0. ALL_SITES retient tous les sites ; MY_SITES les sites de l'utilisateur ; DEFAULT_SITE son site par défaut, ou aucun site s'il n'en a pas (seules comptent alors les lignes sans site). |
| IND/BL/BO01/XEP01, XEP02, XEP03 | IND/BL/BO01/XEP01/NR01 | Les critères suivent la grammaire de la recherche de l'écran (QRY/BL/BO02/XEP03), valeurs dynamiques comprises. |
| IND/BL/BO01/XEP02 | IND/BL/BO01/XEP02/VR01 | Chaque colonne demandée doit être un champ de l'objet principal de l'écran ; sans colonne demandée, tous les champs sont rendus. |
| IND/BL/BO01/XEP02 | IND/BL/BO01/XEP02/NR01 | Le nombre de lignes rendues est borné ; la réponse donne aussi le nombre total de lignes sélectionnées. |
| IND/BL/BO01/XEP03 | IND/BL/BO01/XEP03/VR01 | Le champ doit être un champ numérique de l'objet principal de l'écran, et les critères sélectionnent au maximum 5 000 lignes : l'agrégat n'est jamais calculé sur une partie des lignes. |
| IND/BL/BO01/XEP03 | IND/BL/BO01/XEP03/BR01 | Les valeurs vides sont ignorées. La somme de zéro valeur vaut 0 ; la moyenne, le minimum et le maximum de zéro valeur sont vides. La réponse donne aussi le nombre de lignes lues. |

:::warning[À valider]

- La portée des indicateurs, la valeur dynamique `{mySite}` et les paramètres d'état sont les seuls usages des
  sites de l'utilisateur ; aucun écran n'est filtré sur ses sites.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
