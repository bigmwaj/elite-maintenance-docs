---
title: "FUP — Tâches de suivi"
sidebar_label: "FUP — Tâches de suivi"
sidebar_position: 5
description: "Couche métier de la fonction FUP du service Retraitement : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# FUP — Tâches de suivi

Fonction du [service Retraitement (RPR)](./index.md).

## Vue d'ensemble

Une **tâche de suivi** explique une situation d'une prise en charge (fonction ORD) : un instrument perdu ou
endommagé, un incident, un contrôle à faire. Elle porte sur la prise en charge, jamais sur un outil. Les
contrôles et le devenir des instruments ne sont pas des étapes du module : une fois la prise en charge
terminée, ce qui reste à faire (contrôle, outil endommagé, reconstitution d'un kit à demander) est diligenté
par ses tâches de suivi.

Une tâche à faire empêche la clôture de sa prise en charge, rien d'autre. Les tâches de toutes les prises en
charge sont aussi listées ensemble, sur l'écran des tâches de suivi.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| FUP/BL/VD01 | `FollowUpTaskStatus` | Statut d'une tâche de suivi |

### FUP/BL/VD01 — Statut d'une tâche de suivi

| Code | Description |
|---|---|
| TODO | À faire. |
| DONE | Faite. Statut final. |
| CANCELLED | Annulée. Statut final. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| FUP/BL/BO01 | `ReprocessingFollowUpTask` | Tâche de suivi | (prise en charge, number) | DOC, NOT |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes, **TRA** traductions. Un tiret signifie qu'aucune capacité n'est
portée.

### FUP/BL/BO01 — Tâche de suivi

La tâche est identifiée par son numéro au sein de sa prise en charge, attribué dans l'ordre de création. Elle
a un intitulé, une description et un statut, et porte des documents (photos) et des notes.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| ORD/BL/BO01 | Prise en charge | `ReprocessingOrder` | Prise en charge que la tâche suit ; une prise en charge a zéro, une ou plusieurs tâches. | DOC, NOT, STA, SEQ |

#### Cycle de vie

Le statut de la tâche prend ses valeurs dans le domaine FUP/BL/VD01. Il est modifié par la modification de la
tâche (FUP/BL/BO01/SEP02), sans flux de statut du service de base ni privilège de statut : la tâche naît TODO
et passe à DONE ou CANCELLED, deux statuts finaux.

```mermaid
stateDiagram-v2
    [*] --> TODO: ajout (SEP01)
    TODO --> DONE: modification (SEP02)
    TODO --> CANCELLED: modification (SEP02)
    DONE --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | TODO | Ajout de la tâche à une prise en charge qui n'est ni clôturée ni annulée (FUP/BL/BO01/SEP01). | La prise en charge ne peut pas être clôturée tant que la tâche est à faire. |
| TODO | DONE | Modification de la tâche avec le statut DONE (FUP/BL/BO01/SEP02). | La date de réalisation est enregistrée ; la tâche est figée. |
| TODO | CANCELLED | Modification de la tâche avec le statut CANCELLED (FUP/BL/BO01/SEP02). | La tâche est figée. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code, traductions) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### FUP/BL/BO01 — Tâche de suivi

#### Vue d'ensemble

| Ref | Description |
|---|---|
| FUP/BL/BO01/CEP02 | Exporter des tâches de suivi, chacune avec sa prise en charge. |
| FUP/BL/BO01/SEP01 | Ajouter une tâche à une prise en charge. |
| FUP/BL/BO01/SEP02 | Modifier une tâche, dont son statut. |
| FUP/BL/BO01/SEP03 | Supprimer une tâche. |
| FUP/BL/BO01/SEP04 | Consulter une tâche, ou les tâches d'une prise en charge par numéro. |
| FUP/BL/BO01/SEP05 | Rechercher des tâches à travers les prises en charge. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| FUP/BL/BO01/SEP01 | FUP/BL/BO01/SEP01/NR01 | La tâche est créée au statut TODO, quel que soit le statut demandé, avec le numéro qui suit le plus grand numéro des tâches de la prise en charge. L'intitulé est obligatoire, la description facultative. |
| FUP/BL/BO01/SEP01, SEP02, SEP03 | FUP/BL/BO01/SEP01/VR01 | Les tâches ne sont ajoutées, modifiées ou supprimées que tant que la prise en charge n'est ni CLOSED ni CANCELLED, quel que soit son autre statut. |
| FUP/BL/BO01/SEP02 | FUP/BL/BO01/SEP02/VR01 | Une tâche DONE ou CANCELLED n'est pas modifiable. Désignée sous une prise en charge, la tâche doit être l'une des siennes. |
| FUP/BL/BO01/SEP02 | FUP/BL/BO01/SEP02/NR01 | Une modification sans statut conserve le statut de la tâche ; le passage au statut DONE enregistre la date de réalisation. |
| FUP/BL/BO01/SEP03 | FUP/BL/BO01/SEP03/PC01 | La suppression de la tâche est annoncée au service Plateforme (FUP/BL/BO01/SEP03/EV01), qui supprime ses documents et ses notes. |
| FUP/BL/BO01/SEP05 | FUP/BL/BO01/SEP05/NR01 | La liste traverse les prises en charge, les tâches les plus récentes d'abord, et donne pour chaque tâche le code, le site et le statut de sa prise en charge ; les tâches à faire sont celles du statut TODO. |
| FUP/BL/BO01/SEP01 à SEP05 | FUP/BL/BO01/SEP01/BR01 | Les tâches relèvent des privilèges de la prise en charge : `REPROCESSING_ORDER_READ` pour les lire, `REPROCESSING_ORDER_WRITE` pour les écrire. |

:::warning[À valider]

- Une tâche DONE ou CANCELLED, figée pour la modification, peut encore faire l'objet d'une suppression tant
  que la prise en charge est ouverte, et le numéro de la dernière tâche ainsi libéré est réattribué à la tâche
  suivante. Faut-il refuser la suppression d'une tâche close et ne jamais réutiliser un numéro ?
- Une tâche peut passer de TODO à DONE ou CANCELLED à tout moment, avant même le démarrage, et une prise en
  charge terminée sans tâche se clôture aussitôt. Faut-il créer des tâches de suivi types à la fin d'une prise
  en charge (contrôle, reconstitution des kits désassemblés) ?

:::

## Événements

La fonction ne demande aucune notification.

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| FUP/BL/BO01/SEP03 | FUP/BL/BO01/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'une tâche ; consommé par le service Plateforme, qui supprime les documents et les notes de la tâche. |
