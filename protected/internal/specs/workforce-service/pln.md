---
title: "PLN — Planification"
sidebar_label: "PLN — Planification"
sidebar_position: 5
description: "Couche métier de la fonction PLN du service Main-d'œuvre : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# PLN — Planification

Fonction du [service Main-d'œuvre (WFC)](./index.md).

## Vue d'ensemble

Un **horaire** est un poste de travail planifié pour un travailleur, à une date, avec ses heures et son type de
poste. Un **congé** est une absence d'un travailleur entre deux dates et heures ; il se gère depuis la fiche du
travailleur. Un **jour férié** est une date chômée de toute l'organisation ; il n'a pas de récurrence : chaque
date observée est un enregistrement.

Ces trois objets n'ont ni clé d'affaires, ni code, ni capacité, et ne sont pas rapprochés : le service ne
contrôle ni les chevauchements, ni les congés ou les jours fériés d'un travailleur planifié. Les horaires et
les jours fériés s'exportent ; les congés s'exportent avec le travailleur (WRK/BL/BO01/CEP02), comme ses
horaires.

Quatre indicateurs portent sur la planification (privilège `SCHEDULE_READ`) : `workers_on_vacation_today`
(travailleurs en congé aujourd'hui), `scheduled_hours_today` (heures prévues aujourd'hui), `scheduled_hours_7d`
(heures prévues aujourd'hui et les six jours suivants) et `overtime_hours_7d` (heures supplémentaires prévues
les six jours précédents et aujourd'hui).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| PLN/BL/VD01 | `ShiftType` | Type de poste |

### PLN/BL/VD01 — Type de poste

| Code | Description |
|---|---|
| REGULAR | Poste normal. Valeur par défaut. |
| OVERTIME | Heures supplémentaires. |
| ON_CALL | Astreinte. |
| HOLIDAY | Poste effectué un jour férié. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| PLN/BL/BO01 | `Schedule` | Horaire | Aucune | — |
| PLN/BL/BO02 | `Vacation` | Congé | Aucune | — |
| PLN/BL/BO03 | `Holiday` | Jour férié | Aucune | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### PLN/BL/BO01 — Horaire

L'horaire appartient à un travailleur, fixé à la création : déplacer un poste vers un autre travailleur se fait
en supprimant l'horaire et en en créant un autre. Son type est une valeur de PLN/BL/VD01. Aucun autre service
ne le référence.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| WRK/BL/BO01 | Travailleur | `Worker` | Travailleur qui effectue le poste. | DOC, STA, IMP, CLS |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### PLN/BL/BO02 — Congé

Le congé appartient à un travailleur, fixé à la création. Il est sans lien avec le statut ON_LEAVE du
travailleur, qui se change séparément.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| WRK/BL/BO01 | Travailleur | `Worker` | Travailleur absent. | DOC, STA, IMP, CLS |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### PLN/BL/BO03 — Jour férié

Le jour férié vaut pour toute l'organisation ; ni son nom ni sa date ne sont uniques.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| — | — | — | Aucune relation. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; celles des autres capacités (documents, notes, classification, génération du
code) sont décrites dans le service de base. Les spécificités portent les règles propres à ces
fonctionnalités.

### PLN/BL/BO01 — Horaire

#### Vue d'ensemble

| Ref | Description |
|---|---|
| PLN/BL/BO01/CEP02 | Exporter la liste des horaires. |
| PLN/BL/BO01/SEP01 | Créer un horaire pour un travailleur. |
| PLN/BL/BO01/SEP02 | Modifier un horaire. |
| PLN/BL/BO01/SEP03 | Supprimer un horaire. |
| PLN/BL/BO01/SEP04 | Consulter un horaire. |
| PLN/BL/BO01/SEP05 | Rechercher des horaires ; lister les horaires d'un travailleur, page par page ou sur une période. |
| PLN/BL/BO01/XEP01 | Créer le même horaire pour tous les membres actifs d'une équipe. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| PLN/BL/BO01/SEP01 | PLN/BL/BO01/SEP01/VR02 | Le travailleur doit exister. |
| PLN/BL/BO01/SEP01, SEP02, XEP01 | PLN/BL/BO01/SEP01/NR01 | Sans type indiqué, le poste est REGULAR ; un type inconnu est refusé. |
| PLN/BL/BO01/SEP02 | PLN/BL/BO01/SEP02/NR01 | Le travailleur de l'horaire n'est pas modifiable : la valeur reçue est ignorée. Les autres données prennent les valeurs de la demande. |
| PLN/BL/BO01/SEP04, SEP05, SEP01, SEP02, XEP01 | WRK/BL/BO01/SEP05/ED01 | Règle de résolution des noms des travailleurs auprès du service Plateforme, appliquée aux horaires. |
| PLN/BL/BO01/SEP05 | PLN/BL/BO01/SEP05/NR01 | La liste d'un travailleur sur une période exige la date de début et la date de fin, toutes deux comprises dans la période. Un travailleur inconnu donne une liste vide. |
| PLN/BL/BO01/XEP01 | PLN/BL/BO01/XEP01/VR01 | L'équipe doit exister et avoir au moins un membre au statut ACTIVE ; sinon la demande est refusée. |
| PLN/BL/BO01/XEP01 | PLN/BL/BO01/XEP01/MSG01 | `error.workforce.teamHasNoActiveWorkers` : « Cette équipe n'a aucun employé actif à planifier ». |
| PLN/BL/BO01/XEP01 | PLN/BL/BO01/XEP01/NR01 | Un horaire est créé pour chaque membre ACTIVE de l'équipe ; les autres membres sont ignorés. L'équipe n'est pas conservée sur l'horaire : un travailleur qui quitte ensuite l'équipe garde ses horaires. |

:::warning[À valider]

- Aucune règle ne contrôle le chevauchement des horaires, la cohérence entre les heures de début et de fin et
  le nombre d'heures prévues, ni un horaire posé pendant un congé, un jour férié ou pour un travailleur qui
  n'est pas actif ; la suppression d'un horaire inexistant ne renvoie pas d'erreur. Faut-il des contrôles ?

:::

### PLN/BL/BO02 — Congé

#### Vue d'ensemble

| Ref | Description |
|---|---|
| PLN/BL/BO02/SEP01 | Créer un congé pour un travailleur. |
| PLN/BL/BO02/SEP02 | Modifier les dates d'un congé. |
| PLN/BL/BO02/SEP03 | Supprimer un congé. |
| PLN/BL/BO02/SEP05 | Lister les congés d'un travailleur. |

Le congé n'a ni consultation isolée, ni recherche générale, ni export propre.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| PLN/BL/BO02/SEP01, SEP02 | PLN/BL/BO02/SEP01/VR01 | La fin du congé doit être postérieure à son début. À la création, le travailleur doit exister. |
| PLN/BL/BO02/SEP01, SEP02 | PLN/BL/BO02/SEP01/MSG01 | `error.workforce.vacationEndBeforeStart` : « La date de fin du congé doit être postérieure à la date de début ». |
| PLN/BL/BO02/SEP02 | PLN/BL/BO02/SEP02/NR01 | Le travailleur du congé n'est pas modifiable : la valeur reçue est ignorée. |
| PLN/BL/BO02/SEP05 | PLN/BL/BO02/SEP05/NR01 | Les congés sont rendus du plus récent au plus ancien, par date de début. Un travailleur inconnu donne une liste vide. |

:::warning[À valider]

- Aucune règle ne contrôle le chevauchement de deux congés d'un même travailleur ; la suppression d'un congé
  inexistant ne renvoie pas d'erreur. Faut-il des contrôles ?

:::

### PLN/BL/BO03 — Jour férié

#### Vue d'ensemble

| Ref | Description |
|---|---|
| PLN/BL/BO03/CEP02 | Exporter la liste des jours fériés. |
| PLN/BL/BO03/SEP01 | Créer un jour férié. |
| PLN/BL/BO03/SEP02 | Modifier un jour férié. |
| PLN/BL/BO03/SEP03 | Supprimer un jour férié. |
| PLN/BL/BO03/SEP04 | Consulter un jour férié. |
| PLN/BL/BO03/SEP05 | Rechercher des jours fériés. |

#### Spécificités

Aucune spécificité n'est décrite pour l'instant pour les fonctionnalités de cet objet.

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
