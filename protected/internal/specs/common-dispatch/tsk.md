---
title: "TSK — Tâches"
sidebar_label: "TSK — Tâches"
sidebar_position: 3
description: "Couche métier de la fonction TSK de la Mise à disposition commune : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TSK — Tâches

Fonction de la [Mise à disposition commune (DSP)](./index.md).

## Vue d'ensemble

Une **tâche** est une action que le dispatcheur définit librement pour piloter un ordre du mode, par exemple
« vérifier que l'endoscope est disponible lundi à 8 h » : un intitulé, un responsable, une échéance et un
statut. Elle est rattachée à un ordre de transfert en centre de retraitement (DSA, fonction TRF), à un ordre
de mise à disposition en mode intra-hospitalier (DSS, fonction DOR).

Les tâches de tous les ordres se suivent dans une liste commune, où chaque tâche nomme son ordre. Une tâche
d'**investigation** documente ce qu'il faut vérifier sur du matériel reçu avec un problème.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| TSK/BL/VD01 | `DispatchOrderKind` | Genre d'un ordre |
| TSK/BL/VD02 | `TransferTaskStatus` | Statut d'une tâche |
| TSK/BL/VD03 | `TransferTaskType` | Type d'une tâche |

### TSK/BL/VD01 — Genre d'un ordre

| Code | Description |
|---|---|
| TRANSFER_ORDER | Ordre de transfert du service Mise à disposition avancée (DSA, TRF/BL/BO01) : genre de tous les ordres d'une installation en centre de retraitement. |
| DISPATCH_ORDER | Ordre de mise à disposition du service Mise à disposition standard (DSS, DOR/BL/BO01) : genre de tous les ordres d'une installation en mode intra-hospitalier. |

### TSK/BL/VD02 — Statut d'une tâche

| Code | Description |
|---|---|
| TODO | À faire. Statut initial. |
| IN_PROGRESS | En cours. |
| DONE | Faite : la date de réalisation est enregistrée. Statut final. |
| CANCELLED | Abandonnée. Statut final. |

Les tâches **ouvertes** sont celles des statuts TODO et IN_PROGRESS.

### TSK/BL/VD03 — Type d'une tâche

| Code | Description |
|---|---|
| STANDARD | Standard : tâche de pilotage définie librement. Type par défaut. |
| INVESTIGATION | Investigation : documente ce qu'il faut vérifier sur du matériel reçu avec un problème (perdu, non conforme, endommagé). En centre de retraitement, elle est exigée pour recevoir une ligne d'ordre de transfert dans un emplacement d'investigation (TSK/BL/BO01/XEP02). |

Ces valeurs sont aussi celles du domaine système TransferTaskType du service Plateforme, où l'état des tâches
ouvertes choisit un type.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TSK/BL/BO01 | `DispatchTask` | Tâche | (orderKind, siteCode, orderCode, number) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TSK/BL/BO01 — Tâche

La tâche est identifiée par son numéro au sein de son ordre, et l'ordre par son genre (TSK/BL/VD01), son site
et son code : la tâche ne garde de l'ordre que cette clé d'affaires, fixée à la création. Elle porte un type
(TSK/BL/VD03), un statut (TSK/BL/VD02) et, à côté du code de son responsable, le nom de celui-ci. Son statut
n'est pas un statut suivi : il n'a ni privilège par statut, ni valeur de statut, ni historique. La tâche ne
porte ni document ni note.

L'état imprimable STD-RPT-DSP-OPEN-TASKS (Base, PRT), lancé depuis la liste des tâches, présente les tâches
ouvertes des ordres d'un site (TSK/BL/BO01/SEP05/BR01). L'indicateur des tâches en retard compte, par site,
les tâches ouvertes dont l'échéance est passée (Base, IND).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TRF/BL/BO01 (DSA) | Ordre de transfert | `TransferOrder` | En centre de retraitement, ordre d'envoi ou de retour que la tâche pilote, référencé par (genre, site, code) ; un ordre a zéro, une ou plusieurs tâches. | DOC, NOT, STA, SEQ |
| DOR/BL/BO01 (DSS) | Ordre de mise à disposition | `DispatchOrder` | En mode intra-hospitalier, ordre que la tâche pilote, référencé de la même façon. | DOC, NOT, STA, SEQ |
| Service Plateforme | Contact, Domaine système | — | Responsable de la tâche, référencé par son code, avec son nom copié ; domaine système TransferTaskType du paramètre de l'état des tâches ouvertes. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine TSK/BL/VD02. Il change par la modification de la tâche
(TSK/BL/BO01/SEP02), sous le privilège `DISPATCH_TASK_WRITE`, et par l'abandon des tâches ouvertes d'un ordre
annulé (TSK/BL/BO01/XEP01). DONE et CANCELLED sont des statuts finaux.

```mermaid
stateDiagram-v2
    [*] --> TODO: création (SEP01)
    TODO --> IN_PROGRESS: modification
    IN_PROGRESS --> TODO: modification
    TODO --> DONE: modification
    IN_PROGRESS --> DONE: modification
    TODO --> CANCELLED: modification ou ordre annulé (XEP01)
    IN_PROGRESS --> CANCELLED: modification ou ordre annulé (XEP01)
    DONE --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | TODO | Création de la tâche sur un ordre existant (TSK/BL/BO01/SEP01). | La tâche est ouverte. |
| TODO | IN_PROGRESS | Modification de la tâche (TSK/BL/BO01/SEP02). | — |
| IN_PROGRESS | TODO | Modification de la tâche (TSK/BL/BO01/SEP02). | — |
| TODO, IN_PROGRESS | DONE | Modification de la tâche (TSK/BL/BO01/SEP02). | La date de réalisation est enregistrée (TSK/BL/BO01/SEP02/NR01) ; la tâche est close. |
| TODO, IN_PROGRESS | CANCELLED | Modification de la tâche (TSK/BL/BO01/SEP02), ou système : l'ordre de la tâche est annulé avec sa demande (TSK/BL/BO01/XEP01). | La tâche est close. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### TSK/BL/BO01 — Tâche

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TSK/BL/BO01/CEP02 | Exporter les tâches de tous les ordres, chacune avec son ordre. |
| TSK/BL/BO01/SEP01 | Créer une tâche sur un ordre. |
| TSK/BL/BO01/SEP02 | Modifier une tâche, son statut compris. |
| TSK/BL/BO01/SEP03 | Retirer une tâche. |
| TSK/BL/BO01/SEP04 | Consulter une tâche. |
| TSK/BL/BO01/SEP05 | Rechercher les tâches de tous les ordres ; imprimer l'état des tâches ouvertes. |
| TSK/BL/BO01/XEP01 | Abandonner les tâches ouvertes d'un ordre annulé avec sa demande (traitement du système). |
| TSK/BL/BO01/XEP02 | Indiquer si un ordre porte une tâche d'investigation (appel du service hôte). |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TSK/BL/BO01/SEP01 | TSK/BL/BO01/SEP01/VR01 | La tâche nomme son ordre par son site et son code. Le genre de l'ordre n'est pas saisi : il est celui du mode de l'installation, TRANSFER_ORDER en centre de retraitement, DISPATCH_ORDER en mode intra-hospitalier. L'ordre doit exister dans le service hôte, qui en répond par l'interface `DispatchFulfilment` ; sinon la création est refusée. L'ordre n'est contrôlé qu'à la création. |
| TSK/BL/BO01/SEP01 | TSK/BL/BO01/SEP01/NR01 | Une tâche est créée au statut TODO et, à défaut de type indiqué, au type STANDARD. Son numéro est le plus grand numéro des tâches de l'ordre augmenté de un ; il est unique au sein de l'ordre et ne change pas. |
| TSK/BL/BO01/SEP01, SEP02, SEP03 | TSK/BL/BO01/SEP01/BR01 | La création, la modification et le retrait d'une tâche sont permis quel que soit le statut de son ordre, reçu, livré ou annulé compris : un suivi après la réception reste une tâche de cet ordre. |
| TSK/BL/BO01/SEP01, SEP02 | TSK/BL/BO01/SEP01/NR02 | Le nom du responsable est copié depuis le service Plateforme quand son code change ; s'il ne peut pas être lu, le code en tient lieu. Le responsable, la description et l'échéance sont facultatifs. |
| TSK/BL/BO01/SEP02 | TSK/BL/BO01/SEP02/VR01 | Une tâche DONE ou CANCELLED n'est pas modifiable (`error.dispatch.taskClosed`). |
| TSK/BL/BO01/SEP02 | TSK/BL/BO01/SEP02/NR01 | Une modification sans statut conserve le statut de la tâche, et une modification sans type son type. Une tâche ouverte passe librement à tout autre statut ; le passage au statut DONE enregistre la date de réalisation. L'ordre et le numéro de la tâche ne changent pas. |
| TSK/BL/BO01/SEP03 | TSK/BL/BO01/SEP03/BR01 | Le retrait d'une tâche est permis quel que soit son statut, DONE et CANCELLED compris. |
| TSK/BL/BO01/SEP05, CEP02 | TSK/BL/BO01/SEP05/NR01 | La liste commune nomme l'ordre de chaque tâche par son genre, son site et son code, et présente la plus proche échéance en premier, puis le numéro. Elle offre les requêtes enregistrées et l'export (Base, QRY et EXP). |
| TSK/BL/BO01/SEP05 | TSK/BL/BO01/SEP05/BR01 | L'état des tâches ouvertes (STD-RPT-DSP-OPEN-TASKS) présente les tâches aux statuts TODO et IN_PROGRESS des ordres d'un site, la plus proche échéance d'abord, au besoin d'un seul type choisi dans le domaine système TransferTaskType. Chaque tâche y nomme son ordre par son genre et son code, et une tâche dont l'échéance est passée y est signalée en retard. Il exige le privilège `DISPATCH_TASK_READ`. |
| TSK/BL/BO01/SEP01, SEP02, SEP03, SEP04, SEP05, CEP02 | TSK/BL/BO01/SEP05/ED01 | La lecture des tâches exige le privilège `DISPATCH_TASK_READ` ; la création, la modification et le retrait exigent `DISPATCH_TASK_WRITE`. L'entrée de menu des tâches est ouverte par `MENU_DISPATCH_TASK`. Aucun privilège des ordres n'est exigé. |
| TSK/BL/BO01/XEP01 | TSK/BL/BO01/XEP01/PC01 | Quand une demande approuvée est annulée (DRQ/BL/BO01/SEP10/PC02), les tâches ouvertes de son ordre passent au statut CANCELLED, dans la transaction de l'annulation. Une tâche DONE ou CANCELLED reste telle quelle. |
| TSK/BL/BO01/XEP02 | TSK/BL/BO01/XEP02/BR01 | Un ordre porte une tâche d'investigation quand une de ses tâches est du type INVESTIGATION et n'est pas au statut CANCELLED ; une tâche DONE compte. Le service Mise à disposition avancée pose la question à la réception d'une ligne dans un emplacement d'investigation (DSA, TRF/BL/BO01/XEP02/VR02). L'appel est interne au processus et n'exige aucun privilège. |

:::warning[À valider]

- Le numéro d'une tâche est le plus grand numéro de l'ordre augmenté de un ; après le retrait de la dernière
  tâche créée, son numéro est donc attribué à la tâche suivante. Faut-il garantir qu'un numéro ne sert
  qu'une fois ?
- Faut-il proposer des modèles de tâches (par exemple « Vérifier la disponibilité du matériel » à H-24)
  générés avec chaque ordre, et des notifications à l'approche des échéances ?
- Les tâches ne portent pas de notes. Faut-il les ajouter ?
- La tâche d'investigation n'est exigée que par la réception d'un ordre de transfert ; en mode
  intra-hospitalier, le type INVESTIGATION est proposé sans qu'aucune règle le lise. Est-ce voulu ?

:::

## Événements

La fonction ne publie ni ne consomme aucun événement et ne demande aucune notification.
