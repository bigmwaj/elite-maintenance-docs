---
title: "BGT — Tâches de fond"
sidebar_label: "BGT — Tâches de fond"
sidebar_position: 3
description: "Couche métier de la fonction BGT du service Système : catalogue des tâches de fond, domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# BGT — Tâches de fond

Fonction du [service Système (SYS)](./index.md).

## Vue d'ensemble

Une **tâche de fond** est un traitement planifié de la plateforme, sans utilisateur. Le service Système lance
toutes les tâches de fond ; le travail est fait par le **service propriétaire** de la tâche, celui qui
détient les données, qui le spécifie.

Les tâches sont déclarées dans le **catalogue** du service Système, sur lequel il aligne son **registre** à
chaque démarrage. Le **répartiteur** parcourt le registre, enregistre une **exécution** pour chaque tâche due
(occurrence de l'horaire ou demande de l'administrateur), la demande au service propriétaire et en reçoit le
compte rendu de fin. La **console** montre les tâches de tous les services et leur historique, et permet de
régler une tâche ou de la lancer sur-le-champ.

Le catalogue contient trois tâches :

| Clé | Service propriétaire, horaire par défaut (UTC) | Travail et paramètre |
|---|---|---|
| `maintenance.pm-generation` | Service Maintenance ; chaque jour à 06:00 (`0 0 6 * * *`) | Génération des bons de travail préventifs, spécifiée par le service Maintenance. Paramètre `leadDays`, « Anticipation (jours) » : entier de 0 à 365, 0 par défaut (0 génère les plans échus aujourd'hui ou avant). |
| `platform.notification-purge` | Service Plateforme ; chaque jour à 03:00 (`0 0 3 * * *`) | Purge des notifications, spécifiée par le service Plateforme. Paramètre `retentionDays`, « Conservation (jours) » : entier de 1 à 3 650, 30 par défaut. |
| `system.task-run-purge` | Service Système ; chaque jour à 03:30 (`0 30 3 * * *`) | Purge des exécutions de tâches de fond (BGT/BL/BO02/BT02). Paramètre `retentionDays`, « Conservation (jours) » : entier de 1 à 3 650, 90 par défaut. |

Les paramètres du répartiteur sont ceux de la configuration du service Système :

| Paramètre | Valeur par défaut | Rôle |
|---|---|---|
| `elite.background-tasks.enabled` | true | Démarrage du répartiteur avec le service. |
| `elite.background-tasks.poll-interval` | 5 s | Pause entre la fin d'un tour du répartiteur et le début du suivant. |
| `elite.background-tasks.run-timeout` | 2 h | Délai après lequel une exécution dont la fin n'a pas été signalée est abandonnée en échec. |
| `elite.background-tasks.local-service-urls.<service>` | Adresses locales des services Plateforme et Maintenance | Adresse d'un service propriétaire en développement local ; sans adresse, la demande d'exécution échoue. Ailleurs, le service est joint par l'annuaire de services. |

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| BGT/BL/VD01 | `TaskParameter.Type` | Type d'un paramètre de tâche |
| BGT/BL/VD02 | `BackgroundTaskRunTrigger` | Déclencheur d'une exécution |
| BGT/BL/VD03 | `BackgroundTaskRunStatus` | Statut d'une exécution |

### BGT/BL/VD01 — Type d'un paramètre de tâche

| Code | Description |
|---|---|
| INTEGER | Nombre entier, compris entre la borne minimale et la borne maximale du paramètre (incluses) lorsqu'elles sont déclarées ; stocké sans zéros de tête. |
| BOOLEAN | true ou false, sans tenir compte de la casse ; stocké en minuscules. |
| CHOICE | L'une des valeurs permises du paramètre, sans tenir compte de la casse ; stockée en majuscules. |
| TEXT | Texte libre de 500 caractères au plus. |

Les trois tâches du catalogue n'ont aujourd'hui que des paramètres INTEGER.

### BGT/BL/VD02 — Déclencheur d'une exécution

| Code | Description |
|---|---|
| SCHEDULED | Planifiée : lancée pour une occurrence de l'horaire de la tâche. |
| MANUAL | Lancée à la main : demandée dans la console (BGT/BL/BO01/XEP02) ; l'exécution garde le nom de l'utilisateur qui l'a demandée. |

### BGT/BL/VD03 — Statut d'une exécution

| Code | Description |
|---|---|
| RUNNING | En cours : enregistrée par le répartiteur, fin pas encore signalée. |
| SUCCEEDED | Réussie : le service propriétaire a signalé la fin avec son résultat. |
| FAILED | Échouée : le service propriétaire a signalé une erreur, n'a pas pu prendre l'exécution, ou n'a signalé aucune fin dans le délai. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| BGT/BL/BO01 | `BackgroundTask` (table `background_task`) | Tâche de fond | (key), clé unique sur la plateforme | — |
| BGT/BL/BO02 | `BackgroundTaskRun` (table `background_task_run`) | Exécution d'une tâche de fond | Aucune : désignée par son identifiant (numéro croissant) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes, **TRA** traductions. Un tiret signifie qu'aucune capacité n'est
portée. Les textes des tâches ne passent pas par la capacité traductions : ils viennent des fichiers de
messages du service Système.

### BGT/BL/BO01 — Tâche de fond

La tâche de fond est identifiée par sa clé, unique sur toute la plateforme et écrite
`<préfixe du service>.<tâche>` en minuscules avec des tirets ; la clé est celle du catalogue, et l'exécutant
du service propriétaire déclare la même. La tâche distingue son horaire par défaut, celui du catalogue, de son
horaire en vigueur, que l'administrateur peut changer. Elle est activée ou désactivée, peut porter une
demande d'exécution en attente, et garde la dernière occurrence de son horaire que le répartiteur a lancée ou
sautée.

Elle a, dans chaque langue de la plateforme (anglais et français), un titre et une description que la
console affiche dans la langue de l'utilisateur. La console la rend avec sa prochaine exécution, sa dernière
exécution (la plus récente par date de début) et ses paramètres, dans l'ordre du catalogue.

Une tâche n'est ni créée ni effacée par un utilisateur : elle entre dans le registre et en sort par le
catalogue, au démarrage du service (BGT/BL/BO01/XEP01).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| BGT/BL/BO01/R01 | Paramètre de tâche | — | Réglage qu'une tâche déclare modifiable par l'administrateur (`0..*`), identifié par sa clé au sein de la tâche, en casse chameau. Il a un type (BGT/BL/VD01), une valeur par défaut, des bornes pour un entier, des valeurs permises pour un choix, et un libellé et une aide par langue. La valeur de l'administrateur est vide quand la valeur par défaut est en vigueur. Il disparaît avec sa tâche. | — |
| BGT/BL/BO02 | Exécutions | — | Historique des exécutions de la tâche (`0..*`), qui disparaît avec elle. | — |
| BGT/BL/VD01 | Type | `TaskParameter.Type` | Type d'un paramètre. | — |

#### Cycle de vie

La tâche de fond n'a pas de statut : elle est activée ou désactivée, et l'administrateur passe de l'un à
l'autre sans condition (BGT/BL/BO01/SEP02). Une tâche désactivée n'est pas lancée à son horaire mais peut
toujours être lancée à la main.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | L'objet n'a pas de statut. | — |

### BGT/BL/BO02 — Exécution d'une tâche de fond

Une exécution est enregistrée par le répartiteur au moment où il lance la tâche, puis terminée par le
résultat ou l'erreur que signale le service propriétaire, ou abandonnée en échec après le délai. Sa date de
début est prise à l'horloge du service Système ; sa date de fin et sa durée sont mesurées par le service
propriétaire. Son résultat tient en quelques mots de l'exécutant (par exemple « 3 work order(s) raised »).
Une exécution lancée à la main garde l'utilisateur qui l'a demandée.

Les valeurs de paramètres envoyées avec la demande ne sont pas conservées sur l'exécution.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| BGT/BL/BO01 | Tâche | — | Tâche exécutée (1), par sa clé. | — |
| BGT/BL/VD02 | Déclencheur | — | Déclencheur de l'exécution. | — |
| BGT/BL/VD03 | Statut | — | Statut de l'exécution. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine BGT/BL/VD03. Il est fixé par le répartiteur et par le compte
rendu du service propriétaire, jamais par un utilisateur.

```mermaid
stateDiagram-v2
    [*] --> RUNNING: lancement par le répartiteur (BGT/BL/BO01/BT01)
    RUNNING --> SUCCEEDED: fin signalée sans erreur (XEP02)
    RUNNING --> FAILED: erreur signalée, prise impossible ou délai dépassé (XEP02, XEP01/BR02, BT01)
    FAILED --> SUCCEEDED: compte rendu après l'abandon (XEP02/BR01)
    FAILED --> FAILED: compte rendu après l'abandon (XEP02/BR01)
    RUNNING --> [*]: effacement (BT02, BGT/BL/BO01/XEP01/BR01)
    SUCCEEDED --> [*]: effacement (BT02, BGT/BL/BO01/XEP01/BR01)
    FAILED --> [*]: effacement (BT02, BGT/BL/BO01/XEP01/BR01)
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | RUNNING | Le répartiteur lance la tâche (BGT/BL/BO01/BT01). | Exécution enregistrée avec son déclencheur, sa date de début et, à la main, son demandeur ; demande envoyée au service propriétaire. |
| RUNNING | SUCCEEDED | Le service propriétaire signale la fin sans erreur (BGT/BL/BO02/XEP02). | Date de fin, durée et résultat enregistrés. |
| RUNNING | FAILED | Le service propriétaire signale une erreur (BGT/BL/BO02/XEP02). | Date de fin, durée et erreur enregistrées. |
| RUNNING | FAILED | Le service propriétaire n'a pas pu prendre l'exécution (BGT/BL/BO02/XEP01/BR02). | Date de fin, durée nulle et cause enregistrées. |
| RUNNING | FAILED | Aucune fin n'a été signalée dans le délai (BGT/BL/BO02/BT01). | Date de fin, durée écoulée depuis le début et cause enregistrées. |
| FAILED | SUCCEEDED ou FAILED | Le compte rendu du service arrive après l'abandon (BGT/BL/BO02/XEP02/BR01). | Le compte rendu prévaut sur l'abandon. |
| Tous | — | L'exécution est antérieure à la date limite de la purge (BGT/BL/BO02/BT02), ou sa tâche sort du registre (BGT/BL/BO01/XEP01/BR01). | L'exécution est effacée. |

## Fonctionnalités

Pour chaque objet, la vue d'ensemble liste ses fonctionnalités ; les spécificités en portent les règles.

### BGT/BL/BO01 — Tâche de fond

#### Vue d'ensemble

| Ref | Description |
|---|---|
| BGT/BL/BO01/SEP02 | Modifier l'horaire d'une tâche, son activation et les valeurs de ses paramètres. |
| BGT/BL/BO01/SEP04 | Consulter une tâche, avec sa dernière exécution et ses paramètres. |
| BGT/BL/BO01/SEP05 | Lister les tâches de tous les services, ou d'un service nommé. |
| BGT/BL/BO01/XEP01 | Aligner le registre sur le catalogue au démarrage du service. |
| BGT/BL/BO01/XEP02 | Exécuter une tâche maintenant. |
| BGT/BL/BO01/BT01 | Lancer les exécutions dues, à chaque tour du répartiteur. |

SEP04 et SEP05 exigent `BACKGROUND_TASK_READ` ; SEP02 et XEP02 exigent `BACKGROUND_TASK_WRITE`. Dans
l'application web, la fiche d'une tâche propose des horaires courants et le retour à l'horaire et aux valeurs
par défaut.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes | BGT/BL/NR01 | Temps universel. Les horaires sont des expressions cron à six champs (seconde, minute, heure, jour, mois, jour de la semaine), évaluées en temps universel (UTC), comme l'horloge du répartiteur, du registre et des exécutions. |
| BGT/BL/BO01/SEP04, SEP02, XEP02 ; BGT/BL/BO02/SEP05 | BGT/BL/VR01 | Une clé de tâche inconnue est introuvable (message commun du service de base, entité « Tâche de fond »). |
| BGT/BL/BO01/XEP01 | BGT/BL/BO01/XEP01/VR01 | Contrôle du catalogue. Le service refuse de démarrer si deux tâches déclarent la même clé, si un horaire par défaut n'est pas une expression cron valide ou si une tâche déclare deux fois le même paramètre. Un paramètre est refusé si sa clé n'est pas en casse chameau, s'il n'a pas de type, si un choix ne déclare aucune valeur ou si sa valeur par défaut ne respecte pas sa propre règle. |
| BGT/BL/BO01/XEP01 | BGT/BL/BO01/XEP01/VR02 | Textes obligatoires. Chaque tâche doit avoir, en anglais et en français, un titre et une description, et chaque paramètre un libellé ; l'aide d'un paramètre est facultative. Un texte obligatoire manquant dans une langue empêche le service de démarrer : la console n'affiche jamais une clé de message. |
| BGT/BL/BO01/XEP01 | BGT/BL/BO01/XEP01/BR01 | Alignement des tâches. Une tâche du catalogue absente du registre y est inscrite avec son horaire par défaut comme horaire en vigueur, activée ; elle est due à la première occurrence de son horaire qui suit son inscription. Une tâche déjà inscrite garde son horaire en vigueur, son activation et sa demande d'exécution en attente ; son service, ses textes et son horaire par défaut suivent le catalogue. Une tâche du registre absente du catalogue est effacée, avec ses paramètres et tout son historique d'exécutions, et l'effacement est journalisé. |
| BGT/BL/BO01/XEP01 | BGT/BL/BO01/XEP01/BR02 | Alignement des paramètres. La déclaration d'un paramètre (rang, type, valeur par défaut, bornes, valeurs permises, textes) suit le catalogue à chaque démarrage. La valeur de l'administrateur est conservée tant que la déclaration du catalogue l'accepte et qu'elle diffère de la valeur par défaut ; sinon la valeur par défaut revient en vigueur. Un paramètre absent de la déclaration de la tâche est effacé avec sa valeur. |
| BGT/BL/BO01/XEP01 | BGT/BL/BO01/XEP01/BR03 | Un échec de l'écriture du registre au démarrage (base indisponible) est journalisé et n'empêche pas le service de démarrer : le registre garde ce qu'il avait. |
| BGT/BL/BO01/SEP05 | BGT/BL/BO01/SEP05/NR01 | Les tâches sont rendues triées par service puis par clé ; le critère facultatif retient les tâches dont le service propriétaire est égal au nom donné. |
| BGT/BL/BO01/SEP04, SEP05 | BGT/BL/BO01/SEP04/NR01 | La prochaine exécution est la première occurrence de l'horaire en vigueur après l'instant de la lecture ; elle est vide pour une tâche désactivée. La valeur en vigueur d'un paramètre est la valeur de l'administrateur, sinon la valeur par défaut. |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/VR01 | L'horaire et l'activation sont obligatoires. L'horaire, une fois ses espaces réduits, doit être une expression cron valide de six champs, sinon la modification est refusée (BGT/BL/BO01/SEP02/MSG01). |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/VR02 | Les valeurs de paramètres, facultatives, sont données par clé. Une clé que la tâche ne déclare pas est refusée (BGT/BL/BO01/SEP02/MSG02). Une valeur que le type du paramètre n'accepte pas (BGT/BL/VD01) est refusée (BGT/BL/BO01/SEP02/MSG03). Un refus ne change rien. |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/NR01 | Un paramètre non nommé reste tel quel. Une valeur vide, ou égale à la valeur par défaut, remet la valeur par défaut en vigueur : elle est stockée comme absente, si bien que la valeur par défaut du catalogue est toujours suivie. Une valeur acceptée est stockée sous sa forme normalisée (BGT/BL/VD01). |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/PC01 | La date et l'auteur de la modification sont notés sur la tâche, et sur chaque paramètre dont la valeur change. Le répartiteur suit l'horaire, l'activation et les valeurs modifiés dès son tour suivant (5 secondes au plus). |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/MSG01 | « `'{0}'` n'est pas un horaire valide : donnez un cron de six champs (seconde minute heure jour mois jour-de-semaine), par exemple `0 0 3 * * *` » (`error.system.backgroundTask.invalidCron`). |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/MSG02 | « La tâche de fond `{1}` n'a pas de paramètre `{0}` » (`error.system.backgroundTask.unknownParameter`). |
| BGT/BL/BO01/SEP02 | BGT/BL/BO01/SEP02/MSG03 | « `'{0}'` n'est pas une valeur valide pour le paramètre `{1}` : donnez `{2}` » (`error.system.backgroundTask.invalidParameter`), `{2}` étant ce que le paramètre accepte : les bornes d'un entier, « true, false », les valeurs permises d'un choix, ou la longueur maximale d'un texte. |
| BGT/BL/BO01/XEP02 | BGT/BL/BO01/XEP02/BR01 | La demande est notée sur la tâche avec sa date et son auteur. L'exécution n'est pas lancée par l'appel : le répartiteur la lance à son tour suivant, dès qu'aucune exécution de la tâche n'est en cours. Une tâche désactivée peut être lancée ainsi. Une demande répétée avant le lancement prend la place de la précédente : une seule exécution en résulte. |
| BGT/BL/BO01/BT01 | BGT/BL/BO01/BT01/NR01 | Le répartiteur démarre avec le service et fait un tour du registre à intervalle fixe (5 secondes) après la fin du tour précédent. Une erreur sur une tâche est journalisée et n'empêche pas l'examen des autres. |
| BGT/BL/BO01/BT01 | BGT/BL/BO01/BT01/BR01 | Décision. Chaque tâche est examinée dans une transaction propre, en ignorant celle qu'une autre instance tient : de plusieurs instances du service Système, une seule décide. Une exécution est due si une exécution est demandée, ou si la tâche est activée et qu'une occurrence de son horaire en vigueur est passée depuis la dernière occurrence lancée ou sautée (à défaut, depuis l'inscription de la tâche). |
| BGT/BL/BO01/BT01 | BGT/BL/BO01/BT01/BR02 | Occurrences manquées. Si plusieurs occurrences de l'horaire sont passées depuis la dernière lancée (service Système arrêté), une seule exécution est lancée, et la plus récente des occurrences passées est notée comme dernière occurrence lancée. |
| BGT/BL/BO01/BT01 | BGT/BL/BO01/BT01/BR03 | Une exécution à la fois. Si une exécution de la tâche est au statut RUNNING, rien n'est lancé : l'occurrence due est sautée (elle est notée comme dernière occurrence lancée, et le saut est journalisé en avertissement), et une exécution demandée reste en attente pour un tour suivant. |
| BGT/BL/BO01/BT01 | BGT/BL/BO01/BT01/BR04 | Lancement. Sinon, une exécution est enregistrée au statut RUNNING, avec la date du tour comme date de début, le déclencheur MANUAL et le demandeur si une exécution était demandée, SCHEDULED sinon. La demande en attente est effacée : une demande à la main et une occurrence due au même tour ne font qu'une exécution, MANUAL. Une fois la transaction validée, l'exécution est demandée au service propriétaire avec les valeurs en vigueur des paramètres (BGT/BL/BO02/XEP01). |

:::warning[À valider]

- Une tâche désactivée ne met pas à jour sa dernière occurrence lancée : à sa réactivation, si une
  occurrence est passée entre-temps, elle est lancée au tour suivant du répartiteur. De même, un changement
  d'horaire peut lancer la tâche aussitôt (par exemple de 03:00 à 08:00, modifié à 10:00). Ce comportement
  est-il voulu ?
- Une tâche absente du catalogue est effacée au démarrage avec tout son historique d'exécutions, sans
  archivage. Les libellés de l'application web annoncent qu'une demande ou une modification est appliquée
  « sous 30 s » et qu'« un service enregistre ses tâches à son démarrage », alors que le répartiteur agit en
  5 secondes et que les tâches viennent du catalogue du service Système.
- `BACKGROUND_TASK_WRITE` permet de lancer, de désactiver ou de reparamétrer une tâche de n'importe quel
  service (par exemple une purge avec une conservation d'un jour), sans autre trace que la date et l'auteur
  de la dernière modification ; la valeur précédente n'est pas conservée. Faut-il un journal des
  modifications ?

:::

### BGT/BL/BO02 — Exécution d'une tâche de fond

#### Vue d'ensemble

| Ref | Description |
|---|---|
| BGT/BL/BO02/SEP05 | Lister les exécutions d'une tâche. |
| BGT/BL/BO02/XEP01 | Demander une exécution au service propriétaire, ou la faire sur place pour une tâche du service Système. |
| BGT/BL/BO02/XEP02 | Enregistrer la fin d'une exécution que signale le service propriétaire. |
| BGT/BL/BO02/BT01 | Abandonner en échec les exécutions dont la fin n'a pas été signalée dans le délai. |
| BGT/BL/BO02/BT02 | Purger les exécutions antérieures à la durée de conservation. |

SEP05 exige `BACKGROUND_TASK_READ`. Un utilisateur ne peut ni arrêter, ni modifier, ni effacer une exécution.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| BGT/BL/BO02/XEP01, XEP02 | BGT/BL/VR02 | Routes internes. Le service Système et les services propriétaires s'appellent directement, sans jeton (le répartiteur n'en détient pas), en ne transmettant que l'identifiant de corrélation ; la passerelle d'API refuse ces routes à tous (Base, tab1). Chaque service propriétaire ouvre sa route interne dans ses propres règles d'accès. |
| BGT/BL/BO02/SEP05 | BGT/BL/BO02/SEP05/NR01 | Les exécutions sont rendues par date de début décroissante (puis par identifiant), avec le nombre total d'exécutions de la tâche. |
| BGT/BL/BO02/XEP01 | BGT/BL/BO02/XEP01/NR01 | La demande porte l'identifiant de l'exécution et les valeurs en vigueur des paramètres, par clé. Le délai de connexion est de 2 secondes et le délai de réponse de 10 secondes ; la demande n'est jamais reprise. |
| BGT/BL/BO02/XEP01 | BGT/BL/BO02/XEP01/BR01 | Prise par le service propriétaire. Le service répond aussitôt, sans attendre la fin du travail, et exécute la tâche sur ses propres fils d'exécution (deux, avec une file de 20 demandes), sous l'acteur système SCHEDULER et avec l'identifiant de corrélation de la demande. La prise est idempotente sur l'identifiant de l'exécution : une exécution déjà prise par l'instance n'est pas lancée une seconde fois (les 1 000 derniers identifiants sont retenus). Une clé sans exécutant et une file pleine refusent la demande. |
| BGT/BL/BO02/XEP01 | BGT/BL/BO02/XEP01/BR02 | Service injoignable. Si le service propriétaire ne peut pas prendre l'exécution (arrêté, délai dépassé, refus, clé inconnue, file pleine), l'exécution passe aussitôt au statut FAILED, avec une durée nulle et la cause « `Cannot start the run on <service>: <cause>` » ; l'échec est journalisé en erreur. La tâche n'est pas relancée : elle attend son occurrence suivante ou une autre demande. |
| BGT/BL/BO02/XEP01 | BGT/BL/BO02/XEP01/BR03 | Sur place. Une tâche dont le service propriétaire est le service Système est remise directement à son exécuteur, sans appel entre services ; sans exécutant pour la clé, l'exécution est en échec comme en BR02. |
| BGT/BL/BO02/XEP01 | BGT/BL/BO02/XEP01/BR04 | Travail. L'exécutant reçoit les valeurs envoyées et rend en quelques mots ce qu'il a fait ; une exception est un échec, dont le texte est l'erreur de l'exécution. Une clé de paramètre que l'exécutant lit et que la demande ne porte pas (catalogue et code en désaccord) fait échouer l'exécution. Le début, la réussite et l'échec sont journalisés. |
| BGT/BL/BO02/XEP02 | BGT/BL/BO02/XEP02/BR01 | La fin porte le statut (SUCCEEDED ou FAILED), la date de fin (à défaut, l'instant de la réception), la durée, le résultat (tronqué à 2 000 caractères) et l'erreur (tronquée à 4 000 caractères). Elle est enregistrée sur l'exécution quel que soit son statut : un compte rendu arrivé après l'abandon (BGT/BL/BO02/BT01) prévaut sur lui. Un identifiant d'exécution inconnu est introuvable. |
| BGT/BL/BO02/XEP02 | BGT/BL/BO02/XEP02/ED01 | Compte rendu par le service propriétaire. Le service signale la fin en cinq tentatives au plus, espacées de 1, 2, 4 et 8 secondes, avec un délai de connexion de 2 secondes et de réponse de 5 secondes ; un refus du service Système n'est pas repris. Si toutes les tentatives échouent, l'échec est journalisé en erreur et l'exécution reste au statut RUNNING jusqu'à son abandon. Le service Système enregistre la fin de ses propres exécutions sur place. |
| BGT/BL/BO02/BT01 | BGT/BL/BO02/BT01/BR01 | À la fin de chaque tour du répartiteur, les exécutions au statut RUNNING dont le début remonte à plus de 2 heures passent au statut FAILED, avec l'instant présent comme date de fin, la durée écoulée depuis le début et la cause « `No end reported within <délai>: the service stopped during the run, or its report was lost` ». Leur nombre est journalisé en avertissement. Une exécution n'est jamais déclarée en échec pour ce motif avant ce délai. |
| BGT/BL/BO02/BT02 | BGT/BL/BO02/BT02/BR01 | La tâche `system.task-run-purge` efface les exécutions, de toutes les tâches et de tout statut, dont le début est antérieur à l'instant présent moins sa durée de conservation. Son résultat est « `<n> run(s) deleted` ». Elle est elle-même une tâche du catalogue : elle se règle dans la console, et ses exécutions figurent dans l'historique. |

:::warning[À valider]

- L'instance qui a fait le travail, que la console affiche (« Instance »), n'est jamais renseignée sur une
  exécution. Faut-il que le service propriétaire l'inscrive, ou ôter cette information ?
- Une tâche dont le travail dure plus de 2 heures est déclarée en échec alors qu'elle tourne ; elle peut
  alors être lancée une seconde fois pendant que la première exécution se poursuit, ce qui contredit la règle
  d'une exécution à la fois. Le délai est le même pour toutes les tâches.
- La route interne de fin d'exécution accepte tout statut pour toute exécution, même terminée : tout
  programme qui atteint le service Système à l'intérieur de la grappe peut réécrire le résultat d'une
  exécution, et un statut hors du domaine est rejeté par la base seule, comme une erreur interne. Une
  exécution demandée à la main alors que le service propriétaire est arrêté est en échec et la demande est
  consommée : l'administrateur doit la refaire.
- Pendant l'arrêt du service Système, aucune tâche ne démarre, et après un arrêt de plusieurs jours une
  tâche quotidienne n'est lancée qu'une fois. Pour la génération des bons de travail préventifs, cela
  suffit-il, ou faut-il une alerte quand une tâche n'a pas tourné depuis trop longtemps ?

:::

## Événements

La fonction ne publie aucun événement et ne demande aucune notification. Les événements et les notifications
que produit le travail d'une tâche sont ceux du service propriétaire, qui les spécifie.
