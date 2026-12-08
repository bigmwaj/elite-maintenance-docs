---
title: "WRK — Travailleurs"
sidebar_label: "WRK — Travailleurs"
sidebar_position: 3
description: "Couche métier de la fonction WRK du service Main-d'œuvre : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# WRK — Travailleurs

Fonction du [service Main-d'œuvre (WFC)](./index.md).

## Vue d'ensemble

Un **travailleur** est l'emploi d'une personne par l'organisation, comme employé ou comme sous-traitant. La
personne est un contact du service Plateforme : créer un travailleur, c'est choisir ce contact, dont le code
identifie le travailleur et qui porte son nom et ses coordonnées. Une personne a au plus un travailleur : une
réembauche ramène le même travailleur au statut actif, avec un historique continu.

Le travailleur détient des **qualifications** et des **certifications** du catalogue (SKL), peut appartenir à
une équipe (TEA) et suit un cycle de statut. Il n'a pas de suppression. Il se classe, porte des documents,
s'importe, s'exporte et s'imprime ; la vue de ses états est celle de la liste des travailleurs
(`workforce.workers`).

Quatre indicateurs portent sur les travailleurs (privilège `WORKER_READ`) : `active_workers` (travailleurs
actifs), `workers_on_leave` (travailleurs en congé), `active_contractors` (sous-traitants actifs) et
`workers_without_team` (travailleurs actifs sans équipe). Comme tous les indicateurs du service, ils valent
pour toute l'organisation.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| WRK/BL/VD01 | `WorkerStatus` | Statut d'un travailleur |
| WRK/BL/VD02 | `WorkerType` | Type de travailleur |

### WRK/BL/VD01 — Statut d'un travailleur

| Code | Description |
|---|---|
| ACTIVE | Actif : le travailleur est en poste. |
| ON_LEAVE | En congé : maladie, congé parental ou congé sans solde. |
| INACTIVE | Inactif : le travailleur n'est pas engagé en ce moment, par exemple un sous-traitant entre deux missions. |
| TERMINATED | Sorti : le travailleur est parti de l'organisation. Ce statut n'est pas final. |

Chaque statut est un groupe du domaine de plateforme système WorkerStatus, tenu par le service Plateforme ;
les valeurs qu'une installation y ajoute précisent le statut de leur groupe, par exemple le motif d'un congé
(WRK/BL/BO01/SEP10/NR01).

### WRK/BL/VD02 — Type de travailleur

| Code | Description |
|---|---|
| EMPLOYEE | Employé de l'organisation. |
| CONTRACTOR | Sous-traitant ; il est généralement rattaché à une entreprise. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| WRK/BL/BO01 | `Worker` | Travailleur | contactCode | DOC, STA, IMP, CLS |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### WRK/BL/BO01 — Travailleur

Le code de contact et le type (WRK/BL/VD02) sont fixés à la création : le premier parce que les autres
services désignent le travailleur par ce code, le second parce qu'un taux n'a pas le même sens pour un employé
et pour un sous-traitant. Le travailleur porte aussi son poste, son taux, l'entreprise d'un sous-traitant (un
contact de type entreprise) et son superviseur.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| WRK/BL/BO01/R01 | Certification détenue | `WorkerCertification` | Certification du catalogue (SKL/BL/BO02) détenue par le travailleur, avec ses pièces : autorité qui l'a délivrée, date de délivrance, date d'expiration et numéro du certificat. Unique par couple travailleur-certification. | — |
| WRK/BL/BO01/R02 | Qualification détenue | — | Qualification du catalogue (SKL/BL/BO01) détenue par le travailleur. Simple lien, sans donnée propre. | — |
| WRK/BL/BO01 | Superviseur | `Worker` | Travailleur qui supervise le travailleur, facultatif. | DOC, STA, IMP, CLS |
| TEA/BL/BO01 | Équipe | `Team` | Équipe du travailleur, s'il en a une. | DOC, SEQ, IMP, CLS |
| PLN/BL/BO01, PLN/BL/BO02 | Horaire, congé | `Schedule`, `Vacation` | Horaires et congés du travailleur. | — |
| Service Plateforme | Contact | — | Personne employée et, le cas échéant, entreprise du sous-traitant, par leur code. | — |
| Service Maintenance | Ordre de travail | — | Planificateur, superviseur et travailleurs d'un ordre de travail, par le code de contact du travailleur. | — |
| Capacité CLS | Classement | `ClassificationRef` | Classements du travailleur et valeurs d'attributs (service de base, CLS). | — |
| Capacité STA | Historique des statuts | — | Changements de statut du travailleur, avec la valeur de statut choisie (service de base, STA). | — |
| Capacité DOC | Documents | — | Documents du travailleur, par exemple un contrat ou une pièce d'identité (service de base, DOC). | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine WRK/BL/VD01. Un travailleur est créé au statut ACTIVE. Le statut
change par la fonctionnalité de changement de statut (WRK/BL/BO01/SEP10), qui exige pour chaque statut cible
le privilège `WORKER_STATUS_<statut>` (par exemple `WORKER_STATUS_ON_LEAVE`), ou par la suppression par import
(WRK/BL/BO01/CEP01/NR02).

```mermaid
stateDiagram-v2
    [*] --> ACTIVE: création (SEP01)
    ACTIVE --> ON_LEAVE
    ACTIVE --> INACTIVE
    ON_LEAVE --> ACTIVE
    ON_LEAVE --> INACTIVE
    INACTIVE --> ACTIVE
    INACTIVE --> ON_LEAVE
    ACTIVE --> TERMINATED
    ON_LEAVE --> TERMINATED
    INACTIVE --> TERMINATED
    TERMINATED --> ACTIVE: réembauche
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| ACTIVE | ON_LEAVE ou INACTIVE | Privilège du statut cible. | Le travailleur part en congé ou cesse d'être engagé. |
| ON_LEAVE | ACTIVE ou INACTIVE | Privilège du statut cible. | Retour de congé, ou congé qui se transforme en mise à pied. |
| INACTIVE | ACTIVE ou ON_LEAVE | Privilège du statut cible. | Le travailleur reprend son engagement, ou part en congé. |
| ACTIVE, ON_LEAVE ou INACTIVE | TERMINATED | Privilège `WORKER_STATUS_TERMINATED`. | Le travailleur part de l'organisation. |
| TERMINATED | ACTIVE | Privilège `WORKER_STATUS_ACTIVE`. | Réembauche : le travailleur retrouve son enregistrement et son historique. Un passage à ON_LEAVE ou INACTIVE est un second changement. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; celles des autres capacités (documents, notes, classification, génération du
code) sont décrites dans le service de base. Les spécificités portent les règles propres à ces
fonctionnalités.

### WRK/BL/BO01 — Travailleur

#### Vue d'ensemble

| Ref | Description |
|---|---|
| WRK/BL/BO01/CEP01 | Importer des travailleurs. |
| WRK/BL/BO01/CEP02 | Exporter la liste des travailleurs, avec au choix leurs qualifications, leurs certifications, leurs horaires et leurs congés. |
| WRK/BL/BO01/SEP01 | Créer un travailleur à partir d'un contact. |
| WRK/BL/BO01/SEP02 | Modifier un travailleur. |
| WRK/BL/BO01/SEP04 | Consulter un travailleur. |
| WRK/BL/BO01/SEP05 | Rechercher des travailleurs. |
| WRK/BL/BO01/SEP10 | Changer le statut d'un travailleur, avec une date et un motif. |
| WRK/BL/BO01/XEP01 | Affecter un travailleur à une équipe. |
| WRK/BL/BO01/XEP02 | Retirer un travailleur de son équipe. |
| WRK/BL/BO01/R01/SEP01 | Ajouter une certification à un travailleur, avec ses pièces. |
| WRK/BL/BO01/R01/SEP02 | Modifier les pièces d'une certification détenue, notamment à son renouvellement. |
| WRK/BL/BO01/R01/SEP03 | Retirer une certification à un travailleur. |
| WRK/BL/BO01/R01/SEP04 | Consulter les certifications d'un travailleur, avec leur état d'expiration. |
| WRK/BL/BO01/R02/SEP01 | Ajouter une qualification à un travailleur. |
| WRK/BL/BO01/R02/SEP03 | Retirer une qualification à un travailleur. |
| WRK/BL/BO01/R02/SEP04 | Consulter les qualifications d'un travailleur. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| WRK/BL/BO01/CEP01 | WRK/BL/BO01/CEP01/NR01 | Le code de contact identifie la ligne ; le type est obligatoire. Le superviseur est désigné par son code de contact et doit être un travailleur existant ou créé par une ligne précédente du même classeur. Une mise à jour garde les classements et les valeurs d'attributs du travailleur, qui ne sont pas des colonnes. |
| WRK/BL/BO01/CEP01 | WRK/BL/BO01/CEP01/MSG01 | `error.import.noMatch.worker` : « `{0}` « `{1}` » ne correspond à aucun employé ». |
| WRK/BL/BO01/CEP01 | WRK/BL/BO01/CEP01/NR02 | Une ligne de suppression fait passer le travailleur à INACTIVE, à la date du jour, avec le motif « Deactivated by spreadsheet import ». Elle exige le privilège `WORKER_STATUS_INACTIVE` et suit le cycle de vie : la ligne d'un travailleur TERMINATED est en erreur. |
| WRK/BL/BO01/SEP01 | WRK/BL/BO01/SEP01/NR01 | Le travailleur est créé au statut ACTIVE, sans date ni motif de changement. |
| WRK/BL/BO01/SEP01, SEP02 | WRK/BL/BO01/SEP01/VR02 | Le superviseur, s'il est indiqué, doit exister et ne peut pas être le travailleur lui-même. |
| WRK/BL/BO01/SEP01, SEP02 | WRK/BL/BO01/SEP01/MSG01 | `error.workforce.ownSupervisor` : « Un employé ne peut pas être son propre superviseur ». |
| WRK/BL/BO01/SEP02 | WRK/BL/BO01/SEP02/NR01 | Le code de contact et le type ne sont pas modifiables : une valeur reçue est ignorée. L'entreprise, le poste, le taux et le superviseur restent modifiables ; une valeur absente les efface. |
| WRK/BL/BO01/SEP01, SEP02, SEP04, SEP05 | WRK/BL/BO01/SEP05/ED01 | Les noms du travailleur, de son entreprise et de son superviseur sont demandés au service Plateforme à chaque lecture, en une fois pour toute une page. S'il est indisponible ou ne connaît pas le code, le nom est laissé vide et l'écran affiche le code du contact ; la lecture n'échoue pas. Cette règle s'applique aussi aux horaires (PLN). |
| WRK/BL/BO01/SEP05 | WRK/BL/BO01/SEP05/NR01 | Le nom de la personne n'est pas un critère de recherche : on cherche le contact par son nom dans le service Plateforme, puis le travailleur par son code de contact. |
| WRK/BL/BO01/SEP05 | WRK/BL/BO01/SEP05/NR02 | La valeur de statut est un critère de recherche textuel ; son libellé ne l'est pas. |
| WRK/BL/BO01/SEP05 | WRK/BL/BO01/SEP05/NR03 | La liste des travailleurs se filtre par classification et par valeur d'attribut de classification (service de base, CLS). |
| WRK/BL/BO01/SEP10 | WRK/BL/BO01/SEP10/NR01 | Le changement peut nommer une valeur de statut : une valeur active du groupe du statut cible dans le domaine de plateforme WorkerStatus (service de base, STA). Sans valeur, celle du statut précédent est effacée ; un changement fait par le système, comme la suppression par import (WRK/BL/BO01/CEP01/NR02), n'en porte jamais. La valeur ne décide de rien : les transitions, les privilèges et les événements ne lisent que le statut. |
| WRK/BL/BO01/SEP10 | WRK/BL/BO01/SEP10/MSG01 | `error.status.valueUnknown` : « `{0}` n'est pas une valeur active du statut `{1}` ». |
| WRK/BL/BO01/SEP10 | WRK/BL/BO01/SEP10/ED01 | Un changement qui nomme une valeur est refusé si le service Plateforme est indisponible ou refuse la demande ; un changement sans valeur ne dépend pas de lui. |
| WRK/BL/BO01/SEP10 | WRK/BL/BO01/SEP10/PC01 | Le changement est inscrit à l'historique des statuts par l'événement WRK/BL/BO01/SEP10/EV01 (service de base, STA). |
| WRK/BL/BO01/XEP01 | WRK/BL/BO01/XEP01/VR01 | L'équipe doit exister. Le statut du travailleur n'est pas contrôlé. |
| WRK/BL/BO01/XEP01 | WRK/BL/BO01/XEP01/NR01 | Un travailleur appartient au plus à une équipe : l'affecter à une équipe le retire de la précédente. |
| WRK/BL/BO01/R01/SEP01 | WRK/BL/BO01/R01/SEP01/VR01 | La certification doit exister, et un travailleur ne détient qu'une fois une même certification : un renouvellement modifie les pièces de la certification détenue (WRK/BL/BO01/R01/SEP02). |
| WRK/BL/BO01/R01/SEP01 | WRK/BL/BO01/R01/SEP01/MSG01 | `error.alreadyExists` : « `{0}` existe déjà : `{1}` », avec le nom de la certification. |
| WRK/BL/BO01/R01/SEP02 | WRK/BL/BO01/R01/SEP02/NR01 | Les quatre pièces prennent les valeurs de la demande : une pièce absente est effacée. La certification elle-même ne se change pas : on la retire, puis on en ajoute une autre. |
| WRK/BL/BO01/R01/SEP04 | WRK/BL/BO01/R01/SEP04/NR01 | Une certification est expirée à partir du lendemain de sa date d'expiration ; sans date d'expiration, elle n'expire pas. Les certifications sont rendues triées par nom. Un travailleur inconnu est refusé comme introuvable. |
| WRK/BL/BO01/R02/SEP01, R02/SEP03 | WRK/BL/BO01/R02/SEP01/NR01 | La qualification doit exister. Ajouter une qualification déjà détenue, ou retirer une qualification non détenue, ne change rien et n'est pas une erreur. |

:::warning[À valider]

- Ni l'existence du contact ni le type entreprise du contact de l'entreprise ne sont vérifiés auprès du service
  Plateforme, à la création comme à l'import ; une chaîne de supervision circulaire est acceptée ; un
  travailleur sorti peut être affecté à une équipe. Faut-il des contrôles ?
- Le domaine de plateforme WorkerStatus intitule le groupe TERMINATED « Licencié », alors que la spécification
  le nomme « Sorti » et y range tout départ de l'organisation. Quel intitulé retenir ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| WRK/BL/BO01/SEP10 | WRK/BL/BO01/SEP10/EV01 | `platform.status.changed` : publié à chaque changement de statut d'un travailleur, y compris la suppression par import (WRK/BL/BO01/CEP01/NR02). Le service Plateforme le consomme et l'inscrit à l'historique des statuts. |
