---
title: "WOR — Bons de travail"
sidebar_label: "WOR — Bons de travail"
sidebar_position: 2
description: "Couche métier de la fonction WOR du service Maintenance : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# WOR — Bons de travail

Fonction du [service Maintenance (MNT)](./index.md).

## Vue d'ensemble

Un **bon de travail** décrit une intervention de maintenance : ce qu'il faut faire, sur quel site,
éventuellement sur quel actif et à quel emplacement, avec quel type et quelle priorité. Il porte la
planification de l'intervention (échéance, dates prévue et réelle, planificateur, superviseur, travailleur
affecté, heures estimées) et suit un **cycle de vie** qui va de la rédaction à la clôture en passant
obligatoirement par la soumission et l'approbation ; il peut être mis en attente pendant les travaux, ou
annulé tant qu'il n'est pas terminé.

Une **étape** est une ligne de la liste des opérations d'un bon de travail. Les ressources d'un bon sont
tenues en **deux phases**, le prévu et le réalisé ; chaque phase compte ses étapes, ses **intervenants**
(travailleurs et heures) et ses **articles** (matériels consommés et outils empruntés). À l'approbation, tout
le prévu est copié dans le réalisé, chaque copie gardant la référence de la ligne prévue dont elle provient,
ce qui permet de comparer les deux.

Les **bons préventifs** sont créés par la fonction PMP à partir des plans échus, puis suivent ce même cycle.

**Indicateurs** (par site, étapes exclues ; un bon « ouvert » est au statut SUBMITTED, APPROVED, IN_PROGRESS
ou ON_HOLD) :

- `open_work_orders` : bons ouverts ;
- `overdue_work_orders` : bons ouverts dont l'échéance est dépassée ;
- `emergency_work_orders_open` : bons ouverts de type EMERGENCY ;
- `work_orders_awaiting_approval`, `work_orders_ready`, `work_orders_in_progress`, `work_orders_on_hold` :
  bons au statut SUBMITTED, APPROVED, IN_PROGRESS, ON_HOLD ;
- `work_orders_due_7d` : bons ouverts dont l'échéance tombe dans les sept jours ;
- `backlog_hours`, `ready_backlog_hours` : heures estimées des bons ouverts, des bons APPROVED ;
- `breakdowns_90d` : bons CORRECTIVE ou EMERGENCY créés depuis 90 jours ;
- `completed_work_orders_30d`, `actual_hours_30d` : bons terminés depuis 30 jours, et leurs heures réelles.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| WOR/BL/VD01 | `WorkOrderType` | Type de bon de travail |
| WOR/BL/VD02 | `WorkOrderPriority` | Priorité |
| WOR/BL/VD03 | `WorkOrderStatus` | Statut d'un bon de travail |
| WOR/BL/VD04 | `WorkOrderKind` | Nature d'un enregistrement |
| WOR/BL/VD05 | `WorkOrderPhase` | Phase |
| WOR/BL/VD06 | `WorkOrderItemKind` | Nature d'un article |

### WOR/BL/VD01 — Type de bon de travail

| Code | Description |
|---|---|
| CORRECTIVE | Maintenance corrective. |
| EMERGENCY | Intervention d'urgence. |
| INSPECTION | Inspection. |
| PREVENTIVE | Maintenance préventive. Type des bons créés par la génération préventive (fonction PMP) ; il peut aussi être choisi à la saisie. |
| TASK | Étape d'un bon de travail. Réservé aux étapes. |

### WOR/BL/VD02 — Priorité

| Code | Description |
|---|---|
| LOW | Basse. |
| MEDIUM | Moyenne. Valeur par défaut. |
| HIGH | Haute. |
| CRITICAL | Critique. |

### WOR/BL/VD03 — Statut d'un bon de travail

| Code | Description |
|---|---|
| DRAFT | Brouillon : statut à la création. |
| SUBMITTED | Soumis pour approbation. |
| APPROVED | Approuvé : les travaux peuvent commencer. |
| IN_PROGRESS | En cours. |
| ON_HOLD | En attente : travaux suspendus. |
| COMPLETED | Terminé. Statut final. |
| CANCELLED | Annulé. Statut final. |

### WOR/BL/VD04 — Nature d'un enregistrement

| Code | Description |
|---|---|
| WORK_ORDER | Bon de travail à part entière : sans parent, il figure dans la liste des bons de travail. |
| TASK | Étape d'un bon de travail : elle a toujours un parent et n'est atteinte que par lui. |

### WOR/BL/VD05 — Phase

| Code | Description |
|---|---|
| PLANNED | Prévu : ce que l'intervention devait mobiliser. |
| ACTUAL | Réalisé : ce que l'intervention a réellement mobilisé, y compris ce qui n'avait pas été prévu. |

### WOR/BL/VD06 — Nature d'un article

| Code | Description |
|---|---|
| MATERIAL | Matériel consommé. |
| TOOL | Outil emprunté. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| WOR/BL/BO01 | `WorkOrder` | Bon de travail | Numéro du bon, dans son site | DOC, NOT, CLS, SEQ, STA |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### WOR/BL/BO01 — Bon de travail

Le bon de travail appartient à un site, choisi à la création. Son numéro est saisi par l'utilisateur ou
généré à partir de la séquence WO (préfixe WO, six chiffres) ; les numéros sont tenus par site, si bien que
c'est le couple (site, numéro) qui désigne le bon. Il garde l'auteur de sa création : le demandeur, ou
l'acteur système SCHEDULER pour un bon préventif créé par la génération planifiée.

Une étape est elle-même un bon de travail, de nature TASK, rattaché à son bon parent : elle a son propre
numéro et porte, comme lui, des documents, des notes, une classification et un statut. Elle se coche
lorsqu'elle est réalisée, sans parcourir le cycle de vie.

Le bon de travail s'imprime par des états de liste et des états d'enregistrement ; ces derniers disposent du
bon, de ses étapes, de ses matériels, de ses outils et de ses intervenants des deux phases, le modèle
choisissant la phase par son paramètre.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| WOR/BL/BO01/R01 | Étape | `WorkOrder` (kind = TASK) | Étape du bon de travail, prévue ou réalisée (WOR/BL/VD05), ordonnée par son rang. Elle peut viser un autre actif que son bon. Une étape copiée à l'approbation référence l'étape prévue d'origine. Sa suppression suit celle de son parent. | DOC, NOT, CLS, SEQ, STA |
| WOR/BL/BO01/R02 | Intervenant | `WorkOrderWorker` | Travailleur prévu ou réel sur le bon de travail, avec ses heures prévues ou effectuées. Unique par (bon, phase, travailleur). Une copie référence la ligne prévue d'origine. Sa suppression suit celle du bon. | — |
| WOR/BL/BO01/R03 | Article | `WorkOrderItem` | Matériel ou outil (WOR/BL/VD06) prévu ou réel, avec sa quantité, strictement positive. Unique par (bon, phase, article), quelle que soit sa nature. Une copie référence la ligne prévue d'origine. Sa suppression suit celle du bon. | — |
| PMP/BL/BO01/R01 | Génération préventive | `PMWorkOrderGeneration` | Trace de la génération qui a créé un bon préventif. Le bon lui-même ne référence pas son plan. | SEQ |
| Service Plateforme | Site | — | Site du bon de travail, référencé par son code. Obligatoire, fixé à la création ; une étape reprend celui de son parent. | — |
| Service Plateforme | Valeur de statut | `StatusValueLabel` | Valeur du domaine système WorkOrderStatus qui précise, de façon facultative, le statut du bon ou de l'étape. | — |
| Service Actifs | Actif, emplacement | — | Actif et emplacement de l'intervention, référencés par leur code, facultatifs et modifiables. | — |
| Service Main-d'œuvre | Travailleur | — | Planificateur, superviseur et intervenants (R02), référencés par le code du contact du travailleur ; travailleur affecté, référencé par son identifiant. | — |
| Service Inventaire | Article | — | Article d'une ligne de matériel ou d'outil (R03), référencé par son numéro. | — |

#### Cycle de vie

Le statut (WOR/BL/VD03) vaut DRAFT à la création, manuelle ou préventive, et n'est modifié que par le
changement de statut (WOR/BL/BO01/SEP10). Le cycle de vie, les privilèges, les événements et les
notifications ne lisent que le statut, jamais la valeur de statut qui le précise. Le même cycle s'applique
aux étapes ; le cochage d'une étape est indépendant de son statut.

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création
    DRAFT --> SUBMITTED: soumission
    SUBMITTED --> APPROVED: approbation (SEP10/PC03)
    APPROVED --> IN_PROGRESS: début des travaux (SEP10/PC01)
    IN_PROGRESS --> ON_HOLD: suspension
    ON_HOLD --> IN_PROGRESS: reprise
    IN_PROGRESS --> COMPLETED: fin des travaux (SEP10/PC02)
    DRAFT --> CANCELLED: annulation
    SUBMITTED --> CANCELLED: annulation
    APPROVED --> CANCELLED: annulation
    IN_PROGRESS --> CANCELLED: annulation
    ON_HOLD --> CANCELLED: annulation
    COMPLETED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | SUBMITTED | Privilège `WORK_ORDER_STATUS_SUBMITTED`. | Le bon de travail est soumis pour approbation. |
| SUBMITTED | APPROVED | Privilège `WORK_ORDER_STATUS_APPROVED`. | Le prévu est copié dans le réalisé (WOR/BL/BO01/SEP10/PC03). |
| APPROVED | IN_PROGRESS | Privilège `WORK_ORDER_STATUS_IN_PROGRESS`. | Début des travaux (WOR/BL/BO01/SEP10/PC01). |
| IN_PROGRESS | ON_HOLD | Privilège `WORK_ORDER_STATUS_ON_HOLD`. | Les travaux sont suspendus. |
| ON_HOLD | IN_PROGRESS | Privilège `WORK_ORDER_STATUS_IN_PROGRESS`. | Les travaux reprennent. |
| IN_PROGRESS | COMPLETED | Privilège `WORK_ORDER_STATUS_COMPLETED`. | Fin des travaux (WOR/BL/BO01/SEP10/PC02). |
| DRAFT, SUBMITTED, APPROVED, IN_PROGRESS ou ON_HOLD | CANCELLED | Privilège `WORK_ORDER_STATUS_CANCELLED`. | Le bon de travail est annulé. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### WOR/BL/BO01 — Bon de travail

#### Vue d'ensemble

| Ref | Description |
|---|---|
| WOR/BL/BO01/CEP02 | Exporter les bons de travail de la liste, avec leurs étapes, leurs articles et leurs intervenants. |
| WOR/BL/BO01/SEP01 | Créer un bon de travail. |
| WOR/BL/BO01/SEP02 | Modifier un bon de travail. |
| WOR/BL/BO01/SEP03 | Supprimer un bon de travail ou une étape. |
| WOR/BL/BO01/SEP04 | Consulter un bon de travail ou une étape. |
| WOR/BL/BO01/SEP05 | Rechercher des bons de travail. |
| WOR/BL/BO01/SEP10 | Changer le statut d'un bon de travail ou d'une étape ; consulter son statut et l'historique de ses statuts. |
| WOR/BL/BO01/XEP01 | Consulter les bons de travail d'un actif. |
| WOR/BL/BO01/XEP02 | Affecter un bon de travail à un travailleur. |
| WOR/BL/BO01/R01/SEP01 | Ajouter une étape prévue ou réalisée. |
| WOR/BL/BO01/R01/SEP02 | Modifier une étape. |
| WOR/BL/BO01/R01/SEP04 | Consulter les étapes prévues ou réalisées d'un bon de travail. |
| WOR/BL/BO01/R01/XEP01 | Cocher une étape comme réalisée, ou la rouvrir. |
| WOR/BL/BO01/R02/SEP01 | Ajouter un intervenant prévu ou réel. |
| WOR/BL/BO01/R02/SEP02 | Modifier un intervenant. |
| WOR/BL/BO01/R02/SEP03 | Retirer un intervenant. |
| WOR/BL/BO01/R02/SEP04 | Consulter les intervenants prévus ou réels d'un bon de travail. |
| WOR/BL/BO01/R03/SEP01 | Ajouter un matériel ou un outil prévu ou réel. |
| WOR/BL/BO01/R03/SEP02 | Modifier une ligne de matériel ou d'outil. |
| WOR/BL/BO01/R03/SEP03 | Retirer un matériel ou un outil. |
| WOR/BL/BO01/R03/SEP04 | Consulter les matériels, ou les outils, prévus ou réels d'un bon de travail. |

Une étape se consulte, se supprime et change de statut par les fonctionnalités du bon de travail (SEP03,
SEP04, SEP10). La création d'un bon préventif à partir d'un plan relève de la fonction PMP
(PMP/BL/BO01/XEP01 et BT01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| WOR/BL/BO01/CEP02 | WOR/BL/BO01/CEP02/VR01 | L'export exige le privilège `WORK_ORDER_READ`. |
| WOR/BL/BO01/CEP02 | WOR/BL/BO01/CEP02/NR01 | Les lignes principales sont les bons de travail que la recherche renvoie pour la même requête. Pour chacun, ses étapes, ses articles et ses intervenants sont exportés pour les deux phases, la phase étant indiquée sur chaque ligne. |
| WOR/BL/BO01/SEP01 | WOR/BL/BO01/SEP01/VR01 | Le type TASK est refusé (« Le type TÂCHE est réservé aux étapes d'un bon de travail »). |
| WOR/BL/BO01/SEP01 | WOR/BL/BO01/SEP01/NR01 | Le bon de travail est créé de nature WORK_ORDER, au statut DRAFT et non coché. Sans priorité, il prend la priorité MEDIUM. Les espaces entourant le numéro et le code du site sont ôtés ; le numéro est contrôlé dans le site du bon. |
| WOR/BL/BO01/SEP01 | WOR/BL/BO01/SEP01/ED01 | Le site, l'actif, l'emplacement, le planificateur et le superviseur sont enregistrés tels que transmis, sans vérification auprès des services Plateforme, Actifs et Main-d'œuvre. |
| WOR/BL/BO01/SEP02 | WOR/BL/BO01/SEP02/VR01 | Une demande qui nomme un autre site que celui du bon de travail est refusée (« Le site d'un bon de travail est fixé à sa création et ne peut pas être modifié ») ; renvoyer le même site est accepté. |
| WOR/BL/BO01/SEP02 | WOR/BL/BO01/SEP02/NR01 | Le numéro, le type, la nature et le statut ne sont pas modifiés. Sans priorité, la priorité enregistrée est conservée. |
| WOR/BL/BO01/SEP02 | WOR/BL/BO01/SEP02/NR02 | Le titre, la description, l'actif, l'emplacement, la date d'échéance, les dates prévue et réelle, le planificateur, le superviseur et les heures estimées sont enregistrés tels qu'ils sont envoyés : une valeur absente efface la valeur enregistrée. |
| WOR/BL/BO01/SEP03 | WOR/BL/BO01/SEP03/PC01 | La suppression d'un bon de travail emporte ses étapes, ses intervenants et ses articles des deux phases. |
| WOR/BL/BO01/SEP03 | WOR/BL/BO01/SEP03/PC02 | La suppression d'un bon de travail ou d'une étape est annoncée (WOR/BL/BO01/SEP03/EV01), afin que ses documents, ses notes et l'historique de ses statuts soient effacés (service Plateforme, ATT). |
| WOR/BL/BO01/SEP05 | WOR/BL/BO01/SEP05/NR01 | Seuls les bons de travail de nature WORK_ORDER sont renvoyés : aucun filtre ne fait figurer les étapes dans la liste. Sans tri demandé, la liste est triée par numéro. |
| WOR/BL/BO01/SEP05 | WOR/BL/BO01/SEP05/NR02 | La valeur de statut est un critère de filtre, comme le statut. |
| WOR/BL/BO01/SEP05 | WOR/BL/BO01/SEP05/NR03 | La recherche accepte les critères par classification et par attribut de classification (service de base, CLS). |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/VR01 | Seules les transitions du cycle de vie sont acceptées, chacune sous le privilège de son statut cible ; aucune ne part d'un statut final. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/VR02 | Une valeur de statut, si elle est indiquée, doit être une valeur active du groupe du statut cible dans le domaine système WorkOrderStatus (`error.status.valueUnknown` : « `{0}` n'est pas une valeur active du statut `{1}` »). Le contrôle est décrit dans le service de base (STA). |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/NR01 | Le changement porte une date d'effet, un motif et, de façon facultative, une valeur de statut. Le statut courant, les statuts possibles et l'historique se consultent comme pour tout porteur de statut (service de base, STA). |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/PC01 | Passage à IN_PROGRESS : la date de début des travaux prend l'instant du changement, seulement si elle est vide ; une reprise après une mise en attente la conserve. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/PC02 | Passage à COMPLETED : la date de fin des travaux prend l'instant du changement. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/PC03 | Passage à APPROVED, dans la même transaction : chaque étape prévue est copiée en étape réalisée (même rang, titre, description, heures estimées et actif ; numéro propre, tiré de la séquence WO du site du bon), chaque intervenant prévu en intervenant réel (même travailleur, mêmes heures) et chaque article prévu en article réel (même article, nature, description et quantité). Chaque copie référence la ligne prévue d'origine ; une ligne prévue déjà copiée n'est pas recopiée. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/PC04 | Chaque changement de statut, d'un bon de travail comme d'une étape, publie l'événement WOR/BL/BO01/SEP10/EV01 ; demandé par un utilisateur, il donne aussi lieu à la notification WOR/BL/BO01/SEP10/EV02. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/PC05 | La valeur de statut est enregistrée sur le bon de travail avec la copie figée de ses titres dans chaque langue ; un changement sans valeur efface la valeur précédente. Le changement est ajouté à l'historique des statuts (WOR/BL/BO01/SEP10/EV03). |
| WOR/BL/BO01/XEP01 | WOR/BL/BO01/XEP01/NR01 | L'actif est désigné par le code de son site et son numéro. Seuls les bons de travail de nature WORK_ORDER de ce site qui visent cet actif sont renvoyés ; les étapes qui le visent ne le sont pas. |
| WOR/BL/BO01/XEP02 | WOR/BL/BO01/XEP02/NR01 | Le travailleur affecté est enregistré par son identifiant dans le service Main-d'œuvre, sans vérification ; il prend la place du précédent. |
| WOR/BL/BO01/R01/SEP01 | WOR/BL/BO01/R01/SEP01/VR01 | Le parent doit être un bon de travail et non une étape (« Une tâche ne peut pas contenir de tâches »). |
| WOR/BL/BO01/R01/SEP01 | WOR/BL/BO01/R01/SEP01/NR01 | Le numéro de l'étape est saisi ou généré à partir de la séquence WO, et contrôlé dans le site du parent, comme celui d'un bon. L'étape est de nature TASK et de type TASK, reprend le site et la priorité de son parent et prend la phase indiquée par l'appelant, non modifiable ensuite. Sans rang, elle est placée après la dernière étape du parent (rang 1 s'il n'en a pas). |
| WOR/BL/BO01/R01/SEP02 | WOR/BL/BO01/R01/SEP02/VR01 | L'enregistrement modifié doit être une étape (« Cet enregistrement est un bon de travail, pas une étape »). |
| WOR/BL/BO01/R01/SEP02 | WOR/BL/BO01/R01/SEP02/NR01 | Le rang n'est modifié que s'il est fourni. Le titre, la description, les heures estimées et l'actif sont enregistrés tels qu'ils sont envoyés. Le numéro, la phase, le site et la priorité ne changent pas. |
| WOR/BL/BO01/R01/SEP04 | WOR/BL/BO01/R01/SEP04/NR01 | Les étapes de la phase demandée sont triées par rang. La liste est vide pour une étape. |
| WOR/BL/BO01/R01/XEP01 | WOR/BL/BO01/R01/XEP01/PC01 | Cochage : l'étape est marquée réalisée, avec son auteur (code de contact de l'utilisateur) et l'instant. Réouverture : ces trois informations sont effacées. Le statut n'est pas modifié. |
| WOR/BL/BO01/R02/SEP01 | WOR/BL/BO01/R02/SEP01/VR01 | Un même travailleur ne peut figurer qu'une fois par phase sur un bon de travail : des heures supplémentaires se saisissent sur sa ligne (« Cet intervenant est déjà affecté à ce bon de travail »). |
| WOR/BL/BO01/R02/SEP01 | WOR/BL/BO01/R02/SEP01/NR01 | La phase est indiquée par l'appelant et non modifiable ensuite. Les heures sont facultatives et ne peuvent être négatives. |
| WOR/BL/BO01/R02/SEP01 | WOR/BL/BO01/R02/SEP01/ED01 | Le travailleur est désigné par le code de son contact, sans vérification auprès du service Main-d'œuvre. |
| WOR/BL/BO01/R02/SEP02 | WOR/BL/BO01/R02/SEP02/VR01 | L'unicité du travailleur dans la phase (WOR/BL/BO01/R02/SEP01/VR01) vaut aussi à la modification. |
| WOR/BL/BO01/R02/SEP02 | WOR/BL/BO01/R02/SEP02/NR01 | Le travailleur et les heures sont enregistrés tels qu'ils sont envoyés ; la phase ne change pas. |
| WOR/BL/BO01/R02/SEP04 | WOR/BL/BO01/R02/SEP04/NR01 | Les intervenants de la phase demandée sont présentés dans leur ordre d'ajout. |
| WOR/BL/BO01/R03/SEP01 | WOR/BL/BO01/R03/SEP01/VR01 | Un même article ne peut figurer qu'une fois par phase sur un bon de travail, qu'il soit déclaré matériel ou outil (« Cet article est déjà associé à ce bon de travail »). |
| WOR/BL/BO01/R03/SEP01 | WOR/BL/BO01/R03/SEP01/NR01 | La phase et la nature de la ligne sont indiquées par l'appelant ; la phase est non modifiable ensuite. Aucune réservation ni sortie de stock n'est enregistrée. |
| WOR/BL/BO01/R03/SEP01 | WOR/BL/BO01/R03/SEP01/ED01 | L'article est désigné par son numéro, sans vérifier auprès du service Inventaire qu'il existe ni que sa nature correspond à son type. |
| WOR/BL/BO01/R03/SEP02 | WOR/BL/BO01/R03/SEP02/VR01 | L'unicité de l'article dans la phase (WOR/BL/BO01/R03/SEP01/VR01) vaut aussi à la modification. |
| WOR/BL/BO01/R03/SEP02 | WOR/BL/BO01/R03/SEP02/NR01 | L'article, la description, la nature et la quantité sont enregistrés tels qu'ils sont envoyés ; la phase ne change pas. |
| WOR/BL/BO01/R03/SEP04 | WOR/BL/BO01/R03/SEP04/NR01 | La phase et la nature (MATERIAL ou TOOL) sont toutes deux obligatoires ; les lignes sont présentées dans leur ordre d'ajout. |

:::warning[À valider]

- Aucune fonctionnalité ne tient compte du statut du bon de travail. Un bon terminé ou annulé peut encore
  être modifié ou supprimé, et recevoir des étapes, des intervenants et des articles dans l'une ou l'autre
  phase.
- La phase d'une étape ou d'une ligne est choisie par l'appelant, sans lien avec le statut du bon, alors
  qu'un commentaire du code la dit déduite du statut du parent.
- Le cochage (R01/XEP01) n'est pas limité aux étapes et peut s'appliquer à un bon de travail ; à l'inverse,
  une étape peut parcourir tout le cycle de vie, et chacun de ses changements de statut publie l'événement
  `maintenance.work-order.status-changed`.
- Le travailleur affecté est le seul renvoi vers un autre service enregistré par identifiant et non par
  code, contrairement à la règle de la plateforme.
- Les heures réelles d'un bon ne sont alimentées par aucune fonctionnalité, alors qu'elles sont filtrables et
  sommées par l'indicateur `actual_hours_30d`, qui vaut donc toujours 0.
- Le code du travailleur n'est pas obligatoire à l'ajout ou à la modification d'un intervenant alors que la
  base l'exige ; son absence produit une erreur technique au lieu d'un message.
- Aucun service ne consomme l'événement `maintenance.work-order.status-changed`. Un bon préventif ne
  référence pas le plan qui l'a créé : seul l'historique des générations du plan permet de remonter de l'un à
  l'autre.
- La suppression d'un bon de travail n'est annoncée que pour le bon, pas pour ses étapes : les documents, les
  notes et l'historique des statuts de ses étapes restent dans le service Plateforme.
- MNT-WO-STATUS est demandé pour une étape comme pour un bon de travail, alors que MNT-WO-CREATE ne l'est ni
  pour l'ajout d'une étape ni pour un bon préventif généré (notification MNT-PM-GENERATE) : un modèle de
  notification sur la création des bons ne voit pas les bons préventifs.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| WOR/BL/BO01/SEP01 | WOR/BL/BO01/SEP01/EV01 | Demande de notification MNT-WO-CREATE, à chaque création d'un bon de travail, une fois le bon enregistré. Une création refusée, l'ajout d'une étape et la création d'un bon préventif par une génération ne demandent rien. Clés transmises au modèle : `workOrderId`, `workOrderNumber`, `title`, `workType`, `priority`, `siteCode`, `assetNumber`, `locationCode`, `dueDate` et `actor` (code de contact de l'auteur). Consommée par le service Plateforme. |
| WOR/BL/BO01/SEP03 | WOR/BL/BO01/SEP03/EV01 | `platform.carrier.deleted`, à chaque suppression d'un bon de travail ou d'une étape. Consommé par le service Plateforme. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/EV01 | `maintenance.work-order.status-changed`, à chaque changement de statut d'un bon de travail ou d'une étape ; il désigne le bon (identifiant, site, numéro), le statut précédent, le statut atteint et l'auteur du changement. Aucun consommateur. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/EV02 | Demande de notification MNT-WO-STATUS, à chaque changement de statut d'un bon de travail ou d'une étape demandé par un utilisateur, quel que soit le statut cible, une fois le changement enregistré. Un changement refusé ou posé par le système ne demande rien. Clés transmises au modèle : `workOrderId`, `workOrderNumber`, `title`, `siteCode`, `previousStatus`, `status`, `memo` (motif) et `actor`. Consommée par le service Plateforme. |
| WOR/BL/BO01/SEP10 | WOR/BL/BO01/SEP10/EV03 | `platform.status.changed`, à chaque changement de statut d'un bon de travail ou d'une étape. Consommé par le service Plateforme, qui l'ajoute à l'historique des statuts. |
