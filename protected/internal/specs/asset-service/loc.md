---
title: "LOC — Emplacements"
sidebar_label: "LOC — Emplacements"
sidebar_position: 3
description: "Couche métier de la fonction LOC du service Actifs : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# LOC — Emplacements

Fonction du [service Actifs (AST)](./index.md).

## Vue d'ensemble

Un **emplacement** est un lieu, au sein d'un site, où se trouvent des actifs : un bâtiment, un atelier, une
zone de stockage, une zone de production, un local technique. Il est numéroté par site, et le service
Maintenance le référence par le couple (site, code) sur ses ordres de travail et ses plans de maintenance. Les
emplacements d'un site forment une hiérarchie, et un emplacement peut porter des compteurs (fonction MTR), par
exemple un compteur d'eau qui dessert une zone quel que soit l'équipement qui s'y trouve.

**Indicateur** (privilège `LOCATION_READ`, par site) : nombre d'emplacements (`locations`).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| LOC/BL/VD01 | `LocationType` | Type d'emplacement |

### LOC/BL/VD01 — Type d'emplacement

| Code | Description |
|---|---|
| PHYSICAL | Emplacement physique. Type par défaut. |
| VIRTUAL | Emplacement virtuel. |
| STORAGE | Zone de stockage. |
| PRODUCTION | Zone de production. |
| UTILITY | Local ou réseau technique (utilités). |

Le type est purement descriptif : aucune règle n'en dépend.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| LOC/BL/BO01 | `Location` | Emplacement | (siteCode, code) | DOC, CLS, SEQ, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### LOC/BL/BO01 — Emplacement

L'emplacement est identifié par le couple (site, code) ; le code est saisi par l'utilisateur ou généré à
partir de la séquence LOC du site. Son site et son type (LOC/BL/VD01) sont fixés à la création. Il peut porter
des documents, par exemple un plan. Il est imprimable : fiche de l'emplacement et liste des emplacements.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| LOC/BL/BO01 | Emplacement parent | `Location` | Emplacement qui contient celui-ci, du même site. Facultatif. | DOC, CLS, SEQ, IMP |
| ACT/BL/BO01 | Actif | `Asset` | Actifs qui se trouvent dans l'emplacement, du même site. | DOC, NOT, CLS, STA, SEQ, IMP |
| MTR/BL/BO01 | Compteur | `Meter` | Compteurs rattachés à l'emplacement, du même site. | SEQ |
| Service Plateforme | Site | — | Site de l'emplacement, référencé par son code. Fait partie de la clé d'affaires. | — |
| Service Maintenance | Ordre de travail, plan de maintenance | — | Référencent l'emplacement par son code, au site de l'ordre ou du plan. | — |
| Capacité CLS | Classement | `ClassificationRef` | Classifications de l'emplacement, au plus une par racine d'un système de classification, et valeurs de leurs attributs (Base, CLS). | — |

#### Cycle de vie

Sans objet : l'emplacement ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### LOC/BL/BO01 — Emplacement

#### Vue d'ensemble

| Ref | Description |
|---|---|
| LOC/BL/BO01/CEP01 | Importer des emplacements. |
| LOC/BL/BO01/CEP02 | Exporter des emplacements. |
| LOC/BL/BO01/SEP01 | Créer un emplacement. |
| LOC/BL/BO01/SEP02 | Modifier un emplacement. |
| LOC/BL/BO01/SEP03 | Supprimer un emplacement. |
| LOC/BL/BO01/SEP04 | Consulter un emplacement. |
| LOC/BL/BO01/SEP05 | Rechercher des emplacements. |

Les compteurs d'un emplacement sont gérés par la fonction MTR.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| LOC/BL/BO01/CEP01 | LOC/BL/BO01/CEP01/NR01 | La clé d'une ligne est le couple (site, code). Le classeur désigne le parent par son code, cherché au site de la ligne ; le parent peut figurer sur une ligne précédente du même classeur. Un type vide vaut PHYSICAL. Le classeur n'a pas de colonne de classement. |
| LOC/BL/BO01/CEP01 | LOC/BL/BO01/CEP01/NR02 | En mise à jour, les règles de LOC/BL/BO01/SEP02/NR01 s'appliquent, et le classement et les valeurs d'attributs de l'emplacement sont conservés. |
| LOC/BL/BO01/CEP01 | LOC/BL/BO01/CEP01/PC01 | L'opération DELETE supprime l'emplacement, comme LOC/BL/BO01/SEP03. |
| LOC/BL/BO01/CEP02 | LOC/BL/BO01/CEP02/NR01 | Chaque emplacement exporté est accompagné des actifs qui s'y trouvent et de ses compteurs. |
| LOC/BL/BO01/SEP01, SEP02 | LOC/BL/BO01/SEP01/VR01 | Le code du site est obligatoire. Son existence dans le service Plateforme n'est pas vérifiée. |
| LOC/BL/BO01/SEP01, SEP02 | LOC/BL/BO01/SEP01/VR02 | Le parent, s'il est indiqué, doit exister et appartenir au site de l'emplacement. |
| LOC/BL/BO01/SEP01 | LOC/BL/BO01/SEP01/NR01 | Sans type indiqué, l'emplacement est de type PHYSICAL. |
| LOC/BL/BO01/SEP02 | LOC/BL/BO01/SEP02/VR01 | Le site ne peut pas être changé : une demande qui indique un autre site est refusée. |
| LOC/BL/BO01/SEP02 | LOC/BL/BO01/SEP02/NR01 | Le type reçu est ignoré : il reste celui de la création. Le parent n'est changé que si un parent est indiqué ; une demande sans parent laisse le parent existant. |
| LOC/BL/BO01/SEP03 | LOC/BL/BO01/SEP03/PC01 | Les compteurs rattachés à l'emplacement sont supprimés avec tous leurs relevés, y compris ceux qui sont aussi rattachés à un actif. |
| LOC/BL/BO01/SEP03 | LOC/BL/BO01/SEP03/PC02 | La suppression publie l'événement LOC/BL/BO01/SEP03/EV01. |
| LOC/BL/BO01/SEP05 | LOC/BL/BO01/SEP05/NR01 | La recherche accepte les critères de filtre par classification et par attribut de classification (Base, CLS et QRY). |

:::warning[À valider]

- Aucune règle n'empêche un emplacement d'être son propre parent ou de former un cycle avec ses descendants,
  et aucune fonctionnalité ne permet de le détacher de son parent.
- Le type d'un emplacement ne peut jamais être corrigé ; il est ignoré en modification sans message, alors que
  l'écran et le classeur le transmettent.
- La suppression d'un emplacement qui contient des actifs ou des sous-emplacements est refusée par la base de
  données, sans message métier ; elle ne vérifie pas que le service Maintenance référence encore son code, et
  elle supprime aussi les compteurs partagés avec un actif, avec leurs relevés.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| LOC/BL/BO01/SEP03 | LOC/BL/BO01/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'un emplacement, y compris par l'opération DELETE de l'import. Le service Plateforme le consomme et supprime les documents de l'emplacement. |
