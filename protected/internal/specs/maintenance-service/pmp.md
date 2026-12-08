---
title: "PMP — Maintenance préventive"
sidebar_label: "PMP — Maintenance préventive"
sidebar_position: 3
description: "Couche métier de la fonction PMP du service Maintenance : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# PMP — Maintenance préventive

Fonction du [service Maintenance (MNT)](./index.md).

## Vue d'ensemble

Un **plan de maintenance préventive** fixe pour un actif une intervention à répéter. Sa **périodicité** est
donnée par un type de fréquence et un multiplicateur : MONTHLY avec la valeur 2 signifie tous les deux mois ;
un plan à l'usage désigne un compteur de l'actif et l'intervalle de relevés qui déclenche l'intervention.

La **génération** crée, pour un plan, un bon de travail préventif dans la fonction WOR, en garde la trace et
fait avancer la prochaine échéance du plan d'une période. Elle a lieu **à l'horaire de la tâche de fond**
`maintenance.pm-generation`, chaque jour à 6 h UTC par défaut, pour tous les plans actifs échus, et **à la
demande** pour un plan donné. Un **délai d'anticipation** permet de créer les bons quelques jours avant
l'échéance, pour les planifier à l'avance. Le bon créé suit ensuite le cycle de vie ordinaire.

**Indicateurs** (par site) : `active_plans` (plans actifs), `plans_due_7d` (plans actifs dus dans les sept
jours, retards compris), `plans_overdue` (plans actifs dont l'échéance est dépassée) et
`pm_work_orders_generated_30d` (générations des 30 derniers jours).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| PMP/BL/VD01 | `FrequencyType` | Type de fréquence |

### PMP/BL/VD01 — Type de fréquence

| Code | Description |
|---|---|
| DAILY | Tous les n jours. |
| WEEKLY | Toutes les n semaines. |
| MONTHLY | Tous les n mois. |
| QUARTERLY | Tous les n trimestres (3 × n mois). |
| SEMI_ANNUAL | Tous les n semestres (6 × n mois). |
| ANNUAL | Tous les n ans. |
| METER_BASED | À l'usage, selon un compteur de l'actif et un intervalle de relevés. Aucune échéance n'est calculée. |

Le multiplicateur n est la valeur de fréquence du plan ; il vaut 1 lorsqu'elle est absente.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| PMP/BL/BO01 | `MaintenancePlan` | Plan de maintenance préventive | Code du plan, dans son site | DOC, CLS, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### PMP/BL/BO01 — Plan de maintenance préventive

Le plan appartient à un site, choisi à la création, et vise obligatoirement un actif, éventuellement à un
emplacement précis. Son code est saisi par l'utilisateur ou généré à partir de la séquence PM (préfixe PM,
cinq chiffres), numérotée par site. Il porte la prochaine date d'échéance, que la génération fait avancer, et
la date de la dernière génération.

Un plan n'a ni notes ni statut : il est actif ou inactif, et n'est jamais supprimé. Ses documents sont, par
exemple, une procédure ou une liste de contrôle. Il s'imprime par des états de liste et des états
d'enregistrement.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| PMP/BL/BO01/R01 | Génération | `PMWorkOrderGeneration` | Trace d'une génération : elle désigne le bon de travail préventif créé, dont le numéro est tiré de la séquence PMWO (préfixe PMWO, six chiffres, numérotée par site), la date planifiée, l'instant et l'auteur (SCHEDULER pour la génération planifiée). Immuable ; conservée lorsque le plan est désactivé. | SEQ |
| WOR/BL/BO01 | Bon de travail | `WorkOrder` | Bon préventif créé par une génération (R01). Le bon ne référence pas son plan. | DOC, NOT, CLS, SEQ, STA |
| Service Plateforme | Site | — | Site du plan, référencé par son code. Obligatoire, fixé à la création ; il numérote le plan, ses générations et ses bons préventifs. | — |
| Service Actifs | Actif, emplacement, compteur | — | Actif visé (obligatoire), emplacement de l'intervention (facultatif) et, pour un plan à l'usage, compteur, référencés par leur code. | — |

#### Cycle de vie

Sans objet : le plan ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### PMP/BL/BO01 — Plan de maintenance préventive

#### Vue d'ensemble

| Ref | Description |
|---|---|
| PMP/BL/BO01/CEP02 | Exporter les plans de la liste, avec l'historique de leurs générations. |
| PMP/BL/BO01/SEP01 | Créer un plan de maintenance préventive. |
| PMP/BL/BO01/SEP02 | Modifier un plan de maintenance préventive. |
| PMP/BL/BO01/SEP03 | Désactiver un plan de maintenance préventive. |
| PMP/BL/BO01/SEP04 | Consulter un plan. |
| PMP/BL/BO01/SEP05 | Rechercher des plans. |
| PMP/BL/BO01/XEP01 | Générer immédiatement le bon de travail préventif d'un plan. |
| PMP/BL/BO01/BT01 | Générer les bons de travail préventifs des plans actifs échus (tâche de fond `maintenance.pm-generation`). |
| PMP/BL/BO01/R01/SEP04 | Consulter l'historique des générations d'un plan. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| PMP/BL/BO01/CEP02 | PMP/BL/BO01/CEP02/VR01 | L'export exige le privilège `MAINTENANCE_PLAN_READ`. |
| PMP/BL/BO01/CEP02 | PMP/BL/BO01/CEP02/NR01 | Les lignes principales sont les plans que la recherche renvoie pour la même requête ; pour chacun, toutes ses générations sont exportées. |
| PMP/BL/BO01/SEP01 | PMP/BL/BO01/SEP01/NR01 | Le plan est créé actif, sans date de dernière génération. La prochaine date d'échéance est celle saisie ; sans elle, le plan n'est pas pris par la génération planifiée. Les espaces entourant le code du site sont ôtés ; le code du plan est contrôlé dans ce site. |
| PMP/BL/BO01/SEP01 | PMP/BL/BO01/SEP01/ED01 | Le site, l'actif, l'emplacement et le compteur sont enregistrés tels que transmis, sans vérification auprès des services Plateforme et Actifs. |
| PMP/BL/BO01/SEP02 | PMP/BL/BO01/SEP02/VR01 | Une demande qui nomme un autre site que celui du plan est refusée (« Le site d'un plan de maintenance est fixé à sa création et ne peut pas être modifié ») ; renvoyer le même site est accepté. |
| PMP/BL/BO01/SEP02 | PMP/BL/BO01/SEP02/NR01 | Le nom, l'actif, l'emplacement, la description, le type et la valeur de fréquence, l'intervalle de relevés, la prochaine date d'échéance et les heures estimées sont enregistrés tels qu'ils sont envoyés : une valeur absente efface la valeur enregistrée. Le code, le compteur, la date de dernière génération et l'indicateur d'activité ne sont pas modifiés. |
| PMP/BL/BO01/SEP03 | PMP/BL/BO01/SEP03/PC01 | Le plan est désactivé : la génération planifiée (PMP/BL/BO01/BT01) l'ignore ; ses générations et les bons qu'elles ont créés sont conservés. |
| PMP/BL/BO01/SEP05 | PMP/BL/BO01/SEP05/NR01 | La recherche accepte les critères par classification et par attribut de classification (service de base, CLS). |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/NR01 | La génération à la demande exige le privilège `MAINTENANCE_PLAN_WRITE`. Elle a lieu quels que soient l'activité du plan et sa prochaine date d'échéance, au nom de l'utilisateur qui la demande, dans une transaction qui lui est propre et qui comprend la création du bon. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/BR01 | Prochaine échéance : à la prochaine date d'échéance du plan (ou à la date du jour en UTC si elle est vide) s'ajoutent n jours (DAILY), n semaines (WEEKLY), n mois (MONTHLY), 3 × n mois (QUARTERLY), 6 × n mois (SEMI_ANNUAL) ou n ans (ANNUAL). Pour un plan METER_BASED, la prochaine échéance est vidée. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/PC01 | Un bon de travail (WOR/BL/BO01) est créé : numéro tiré de la séquence PMWO du site du plan, type PREVENTIVE, nature WORK_ORDER, statut DRAFT, priorité MEDIUM ; titre égal au nom du plan ; description égale à celle du plan, ou à son nom si elle est vide, coupée à 500 caractères ; site, actif, emplacement et heures estimées du plan ; échéance égale à la date planifiée. Le numéro doit être libre dans le site, comme pour une saisie. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/PC02 | Le classement et les valeurs d'attributs du plan sont recopiés tels quels sur le bon, sans contrôle auprès du service Plateforme. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/PC03 | Une génération (PMP/BL/BO01/R01) est enregistrée ; sa date planifiée est la prochaine date d'échéance du plan, ou la date du jour si elle est vide. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/PC04 | Sur le plan, la date de dernière génération prend la date du jour et la prochaine échéance est recalculée (PMP/BL/BO01/XEP01/BR01). |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/PC05 | L'événement PMP/BL/BO01/XEP01/EV01 est publié, et la notification de la génération est demandée (EV02), ou celle de son échec (EV03). |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/NR01 | La tâche de fond `maintenance.pm-generation` est lancée par le service Système (BGT), à son horaire ou à la demande d'un administrateur, et s'exécute au nom de l'acteur système SCHEDULER. Elle prend les plans actifs dont la prochaine date d'échéance est antérieure ou égale à l'horizon, c'est-à-dire la date du jour en UTC augmentée du délai d'anticipation (NR02) ; un plan sans prochaine échéance n'est jamais pris. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/NR02 | Le délai d'anticipation est le paramètre `leadDays` de la tâche (entier de 0 à 365, 0 par défaut ; une valeur négative vaut 0). À 0, seuls les plans dus aujourd'hui ou avant sont pris ; à 7, un plan dû dans les sept jours est généré dès aujourd'hui. Le bon créé par anticipation garde pour échéance la date à laquelle le plan est dû. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/BR01 | Chaque plan pris donne lieu à une seule génération par exécution, avec les effets de la génération à la demande (PMP/BL/BO01/XEP01, PC01 à PC05). Un plan en retard de plusieurs périodes rattrape une période par exécution. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/BR02 | Chaque plan est traité dans sa propre transaction. Si sa génération échoue, rien n'est enregistré pour lui (ni bon, ni génération, ni événement), l'échec est journalisé (PC01) et notifié (PMP/BL/BO01/BT01/EV03), le plan reste dû et la tâche passe au plan suivant ; il est repris à l'exécution suivante. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/BR03 | Une seule exécution a lieu à la fois, et une exécution redemandée sous le même identifiant n'est pas rejouée (service Système, BGT). Lorsqu'une exécution n'a pas lieu, les plans restent dus et sont pris par la suivante. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/PC01 | La tâche journalise son début, avec l'horizon de la génération, puis sa réussite, avec le nombre de plans générés et le nombre de plans en échec, ou son échec. Chaque plan pris est journalisé de la même façon, désigné par son site, son code et son échéance : son début, puis le numéro du bon créé, ou l'échec. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/PC02 | À la fin de l'exécution, le service signale son résultat au service Système, qui l'affiche dans l'historique des exécutions : le nombre de plans générés et le nombre de plans en échec (« n plan(s) generated, m failed »), ou l'erreur si la tâche elle-même a échoué. |
| PMP/BL/BO01/R01/SEP04 | PMP/BL/BO01/R01/SEP04/NR01 | Les générations du plan sont présentées par pages. |

:::warning[À valider]

- Un plan METER_BASED ne tient aucun compte des relevés de compteur ; après sa première génération, sa
  prochaine échéance est vide et la génération planifiée l'ignore.
- Le compteur d'un plan n'est pas modifiable (SEP02 l'ignore) ; aucune cohérence n'est contrôlée entre le
  type de fréquence, la valeur de fréquence, le compteur et l'intervalle de relevés.
- Un plan désactivé ne peut pas être réactivé, mais la génération à la demande (XEP01) reste possible sur
  lui.
- La génération à la demande crée un bon de travail avec le seul privilège `MAINTENANCE_PLAN_WRITE`, sans
  exiger `WORK_ORDER_WRITE`.
- Un numéro de la forme PMWO peut aussi être saisi à la main sur un bon. La séquence PMWO ne saute que les
  numéros pris par des générations, pas par des bons : si le prochain numéro est celui d'un bon du site,
  toutes les générations du site échouent à chaque exécution tant que ce bon garde ce numéro.
- Si le service Plateforme, qui fournit le numéro PMWO, est indisponible, toutes les générations de
  l'exécution échouent et sont notifiées en erreur ; les plans restent dus. Un numéro obtenu est consommé
  même si la génération est ensuite annulée.
- La suppression d'un bon préventif laisse sa génération désigner un bon absent (aucune contrainte entre les
  deux). L'événement `maintenance.maintenance-plan.pm-generated` n'est consommé par aucun service.
- Une exécution de la tâche de fond est signalée réussie dès qu'elle va à son terme, même si la génération de
  tous les plans a échoué. Faut-il la signaler en échec lorsqu'au moins un plan échoue ?
- La route interne qui lance la génération est acceptée sans jeton par le service ; seule la passerelle
  d'API la refuse. Un appel fait directement au service depuis le réseau interne lance donc une génération.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/EV01 | `maintenance.maintenance-plan.pm-generated`, à chaque génération à la demande qui aboutit ; il désigne le plan (identifiant, site, code), le bon préventif créé, l'actif et la date planifiée. Aucun consommateur. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/EV02 | Demande de notification MNT-PM-GENERATE, à chaque génération à la demande qui aboutit, avec pour auteur l'utilisateur qui la demande. Clés transmises au modèle : `planId`, `planCode`, `planName`, `workOrderId`, `workOrderNumber`, `siteCode`, `assetNumber` et `dueDate` (date planifiée). Consommée par le service Plateforme. |
| PMP/BL/BO01/XEP01 | PMP/BL/BO01/XEP01/EV03 | Demande de notification MNT-PM-GENERATE-ERROR, lorsqu'une génération à la demande échoue (numéro PMWO déjà pris dans le site, par exemple) : elle est publiée après l'annulation de la génération, puis l'erreur est renvoyée à l'appelant. Un plan introuvable n'est pas notifié. Clés transmises au modèle : `planId`, `planCode`, `planName`, `siteCode`, `assetNumber` et `error` (message de l'erreur en anglais, limité à 1 000 caractères). Consommée par le service Plateforme. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/EV01 | Même événement que PMP/BL/BO01/XEP01/EV01, pour chaque plan dont la génération planifiée aboutit. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/EV02 | Même demande que PMP/BL/BO01/XEP01/EV02, pour chaque plan dont la génération planifiée aboutit, avec pour auteur l'acteur système SCHEDULER. |
| PMP/BL/BO01/BT01 | PMP/BL/BO01/BT01/EV03 | Même demande que PMP/BL/BO01/XEP01/EV03, pour chaque plan dont la génération planifiée échoue, avec pour auteur l'acteur système SCHEDULER. Un plan qui échoue à chaque exécution est notifié à chaque exécution. |
