---
title: "RTN — Gammes"
sidebar_label: "RTN — Gammes"
sidebar_position: 4
description: "Couche métier de la fonction RTN du service Retraitement : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# RTN — Gammes

Fonction du [service Retraitement (RPR)](./index.md).

## Vue d'ensemble

Une **gamme** dit ce que subit un groupe d'instruments d'une prise en charge (fonction ORD). Elle est commune
à tous les sites. Une **gamme de partition** répartit un groupe selon un critère et désigne, pour chaque
valeur du critère, la gamme suivante que suit la partie correspondante. Une **gamme de traitement** est une
suite d'opérations faites dans l'ordre, sans parallélisme : le parallélisme se fait par les groupes.

Les gammes s'enchaînent sur l'arbre des groupes : la gamme de collecte d'une prise en charge est une gamme de
partition, dont chaque valeur mène à une gamme de traitement ou à une autre gamme de partition. La gamme reste
abstraite : les machines (laveur, autoclave) ne sont pas modélisées, et elle ne connaît ni magasin ni
emplacement.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| RTN/BL/VD01 | `RoutineKind` | Sorte d'une gamme |
| RTN/BL/VD02 | `PartitionCriterion` | Critère de partition |
| RTN/BL/VD03 | `PartitionValues` | Valeur de partition |
| RTN/BL/VD04 | `OperationType` | Type d'une opération |

Les domaines RTN/BL/VD03 et RTN/BL/VD04 sont aussi utilisés par les groupes et leurs opérations (ORD/BL/BO02).

### RTN/BL/VD01 — Sorte d'une gamme

| Code | Description |
|---|---|
| PARTITION | Partition : un critère et une gamme suivante par valeur du critère. |
| TREATMENT | Traitement : une suite d'opérations. |

### RTN/BL/VD02 — Critère de partition

| Code | Description |
|---|---|
| MANUAL_CLEANING | Lavage manuel recommandé : valeurs TRUE et FALSE, d'après l'article de chaque outil ; les kits assemblés du groupe sont désassemblés d'abord, si bien que seuls des outils libres sont répartis. |
| INSTRUMENT_KIND | Type d'instrument : valeurs KIT et TOOL ; rien n'est désassemblé. |

### RTN/BL/VD03 — Valeur de partition

| Code | Description |
|---|---|
| TRUE | Lavage manuel : l'article de l'outil recommande le lavage manuel (critère MANUAL_CLEANING). |
| FALSE | Lavage en machine : l'article ne le recommande pas, ou la recommandation est inconnue (critère MANUAL_CLEANING). |
| KIT | Kits : un kit assemblé (critère INSTRUMENT_KIND). |
| TOOL | Outils : un outil libre (critère INSTRUMENT_KIND). |

### RTN/BL/VD04 — Type d'une opération

| Code | Description |
|---|---|
| STANDARD | Standard : aucun effet sur les instruments ; l'opération est faite, horodatée et son auteur noté. |
| MOVE | Déplacement : tout le groupe va vers un magasin du site de la prise en charge et, s'il a des emplacements, vers l'un d'eux. L'opération ne nomme aucune cible : le magasin et l'emplacement sont choisis à l'exécution (fonction ORD). |
| DISASSEMBLY | Désassemblage : tous les kits assemblés du groupe sont démontés. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| RTN/BL/BO01 | `ReprocessingRoutine` | Gamme | (code) | SEQ, TRA |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes, **TRA** traductions. Un tiret signifie qu'aucune capacité n'est
portée.

### RTN/BL/BO01 — Gamme

La gamme est identifiée par son code, unique sur toute la plateforme : elle n'appartient à aucun site. Sa
sorte (RTN/BL/VD01) est fixée à la création ; elle détermine ce que la gamme contient : un critère
(RTN/BL/VD02) et des gammes suivantes, ou des opérations. Le libellé et la description servent au concepteur à
la retrouver ; le titre et la description que lisent les utilisateurs, comme le titre et les instructions de
chaque opération, sont traduits, et sans traduction dans sa langue l'utilisateur lit le libellé saisi. Une
gamme peut être désactivée.

Six gammes sont livrées avec le service. Leur code, saisi sans consommer la séquence RRT, commence par STD-,
comme celui de tout ce que livre la plateforme. Leur livraison n'ajoute que ce qui manque (gamme, opération,
gamme suivante, traduction) et ne touche à rien de ce qu'un administrateur a modifié. Toutes leurs opérations
sont standard :

- STD-SOAKING, Trempage : partition selon INSTRUMENT_KIND ; Kits vers STD-KIT-SOAKING, Outils vers
  STD-TOOL-SOAKING ;
- STD-KIT-SOAKING, Trempage des kits : traitement, opérations « Ouvrir le kit » et « Ajouter le produit de
  trempage » ;
- STD-TOOL-SOAKING, Trempage des outils : traitement, opérations « Placer les outils dans un bac de
  trempage », « Asperger le contenu du bac avec du XYZ » et « Couvrir le bac » ;
- STD-REPROCESSING, Retraitement : partition selon MANUAL_CLEANING ; Lavage manuel vers STD-MANUAL-CLEANING,
  Lavage en machine vers STD-MACHINE-CLEANING ;
- STD-MANUAL-CLEANING, Lavage manuel : traitement, opération « Placer les instruments dans le bac de lavage
  manuel » ;
- STD-MACHINE-CLEANING, Lavage en machine : traitement, opérations « Charger les instruments dans le
  laveur-désinfecteur », « Fermer la laveur-désinfecteur », « Programmer le laveur-désinfecteur pour 2
  heures » et « Démarrer la laveur-désinfecteur ».

Chaque gamme livrée a son titre et sa description en anglais (Soaking, Soaking the kits, Tools soaking,
Reprocessing, Hand wash, Machine wash) et en français. Seules la première opération de chaque gamme de
traitement et la deuxième de STD-KIT-SOAKING ont un titre traduit, en français.

:::warning[À valider]

- Certains textes livrés semblent provisoires ou fautifs : « Asperger le contenu du bac avec du XYZ » nomme un
  produit fictif, « Fermer la laveur-désinfecteur » et « Démarrer la laveur-désinfecteur » font de
  laveur-désinfecteur un féminin, la description anglaise de STD-TOOL-SOAKING dit « Tools of tools prior to
  their reprocessing. », celle de STD-REPROCESSING renvoie à « the relevant section » au lieu de l'article, et
  cinq opérations livrées sont sans traduction. Faut-il corriger ces données ?

:::

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| RTN/BL/BO01/R01 | Opération de gamme | `ReprocessingRoutineOperation` | Opération d'une gamme de traitement, identifiée par son rang dans la gamme. Elle a un type (RTN/BL/VD04), un libellé et des instructions du concepteur, et des minutes prévues, qui signalent un retard à l'écran. | TRA |
| RTN/BL/BO01/R02 | Gamme suivante | `ReprocessingPartitionTarget` | Gamme suivante d'une valeur (RTN/BL/VD03) du critère d'une gamme de partition ; une seule par valeur. | — |
| RTN/BL/BO01 | Gamme suivante | `ReprocessingRoutine` | Gamme que suit le groupe formé par une valeur, référencée par son code ; elle peut être une autre gamme de partition. | SEQ, TRA |
| ORD/BL/BO02 | Groupe | `ReprocessingGroup` | Groupes qui suivent la gamme ; à l'exécution, ils en suivent la copie (ORD/BL/BO02/R01). | NOT |
| ORD/BL/BO01 | Prise en charge | `ReprocessingOrder` | Prises en charge dont la gamme est la gamme de collecte. | DOC, NOT, STA, SEQ |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code, traductions) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### RTN/BL/BO01 — Gamme

#### Vue d'ensemble

| Ref | Description |
|---|---|
| RTN/BL/BO01/CEP02 | Exporter des gammes avec leurs opérations. |
| RTN/BL/BO01/SEP01 | Créer une gamme, avec ses opérations ou ses gammes suivantes et ses traductions. |
| RTN/BL/BO01/SEP02 | Modifier une gamme, dont son activité. |
| RTN/BL/BO01/SEP03 | Supprimer une gamme. |
| RTN/BL/BO01/SEP04 | Consulter une gamme, avec ses opérations ou ses gammes suivantes et ses traductions. |
| RTN/BL/BO01/SEP05 | Rechercher des gammes. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| RTN/BL/BO01/SEP01 | RTN/BL/BO01/SEP01/NR01 | Le code est saisi ou généré par la séquence RRT, commune à tous les sites (préfixe RRT, quatre chiffres) ; il est unique sur toute la plateforme. La sorte et le libellé sont obligatoires ; la gamme est créée active, sauf indication contraire. |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/VR01 | Gamme de traitement : au moins une opération, aucun critère et aucune gamme suivante. |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/VR02 | Opérations : chacune a un libellé et un type ; les minutes prévues sont zéro ou plus. |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/NR02 | Les opérations et les traductions enregistrées sont exactement celles de la demande ; le rang d'une opération est sa place dans la liste, de 1 à n. |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/VR03 | Gamme de partition : un critère et aucune opération. |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/VR04 | Gammes suivantes : chaque valeur du critère a sa gamme suivante, et une seule ; aucune autre valeur n'est admise. La gamme suivante existe, est active, n'est pas la gamme elle-même, et aucune chaîne de gammes de partition ne ramène d'elle à la gamme enregistrée. |
| RTN/BL/BO01/SEP02 | RTN/BL/BO01/SEP02/VR01 | La sorte et le code sont immuables. |
| RTN/BL/BO01/SEP02 | RTN/BL/BO01/SEP02/NR01 | La gamme est contrôlée comme à la création. Après un changement de critère, seules restent les gammes suivantes des valeurs de ce critère. La modification d'une gamme ne change pas ce qu'exécutent les groupes qui en ont déjà la copie. |
| RTN/BL/BO01/SEP03 | RTN/BL/BO01/SEP03/VR01 | Une gamme qu'un groupe suit, ou que désigne une gamme de partition, ne peut pas faire l'objet d'une suppression ; elle peut être désactivée. |

:::warning[À valider]

- Rien n'empêche de désactiver une gamme que suivent des groupes en attente, que désigne une gamme de
  partition active ou qui est la gamme de collecte d'une prise en charge, ni de supprimer une gamme de
  collecte : le démarrage, la partition ou le passage en préparation sont alors refusés. Faut-il refuser ces
  désactivations et cette suppression ?
- Les gammes étant communes à tous les sites, le rôle STD-REPROCESSING_OPERATOR, qui détient
  `REPROCESSING_ROUTINE_WRITE`, modifie une gamme pour toute la plateforme. Faut-il réserver l'écriture des
  gammes à un rôle d'administration ?
- Rien ne réserve le préfixe STD- aux gammes livrées : un préposé peut créer une gamme dont le code commence
  par STD-, et modifier, désactiver ou supprimer une gamme livrée comme toute autre. Faut-il refuser ce
  préfixe à la création et protéger les gammes livrées ?

:::

## Événements

La fonction ne publie aucun événement et ne demande aucune notification.
