---
title: "IMP — Import de données"
sidebar_label: "IMP — Import de données"
sidebar_position: 7
description: "Couche métier de la fonction IMP du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# IMP — Import de données

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

L'import crée, modifie ou supprime en masse des enregistrements d'un type à partir d'un classeur Excel. Le
service qui porte le type déclare une **définition d'import** : ses feuilles (une par type d'objet, par
exemple Magasins puis Emplacements), leurs colonnes et ce que fait chaque ligne. Tout le reste est commun et
décrit ici.

L'utilisateur télécharge le **modèle** de classeur, le remplit et le dépose en choisissant une **opération**
pour tout le fichier ; une colonne Operation permet d'en choisir une autre pour une ligne. L'import s'exécute
en arrière-plan et l'utilisateur suit son avancement dans la liste des exécutions. Le **rapport** est le
classeur déposé, complété du résultat de chaque ligne : l'utilisateur peut y corriger les lignes en échec et
le redéposer en Synchroniser.

Le service de base fournit aussi aux services un **classeur pré-rempli**, construit à partir d'un
enregistrement : ses lignes existent déjà et certaines colonnes de référence sont grisées. Il sert aux imports
propres d'un service (par exemple les outils d'une demande d'entrée d'outils), spécifiés par ce service, et se
relit avec les mêmes règles de lecture.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| IMP/BL/VD01 | `ImportOperation` | Opération d'import |
| IMP/BL/VD02 | `ImportStatus` | État d'une exécution d'import |

### IMP/BL/VD01 — Opération d'import

| Code | Description |
|---|---|
| SYNC | Synchroniser : modifier l'enregistrement s'il existe, le créer sinon. Opération par défaut, qui permet de redéposer un fichier corrigé sans erreur. |
| ADD | Ajouter : créer l'enregistrement. |
| UPDATE | Modifier : modifier l'enregistrement. |
| DELETE | Supprimer : supprimer ou désactiver l'enregistrement, selon la définition. |

### IMP/BL/VD02 — État d'une exécution d'import

| Code | Description |
|---|---|
| RUNNING | Acceptée, en attente ou en cours ; aucun rapport n'existe encore. |
| SUCCEEDED | Aucune ligne en échec (y compris un fichier sans ligne). |
| COMPLETED_WITH_ERRORS | Au moins une ligne appliquée et au moins une en échec ; le rapport dit lesquelles. |
| FAILED | Rien n'a été appliqué : fichier rejeté en entier, ou toutes les lignes en échec. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| IMP/BL/BO01 | `ImportReport` | Exécution d'import | Aucune : désignée par son identifiant | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### IMP/BL/BO01 — Exécution d'import

L'exécution résume un dépôt : le type importé, le fichier, l'opération choisie, l'état, les nombres de lignes
et, pour un fichier rejeté en entier, le motif. Elle n'est pas une table : son résumé, le classeur déposé et
le rapport sont rangés dans le **magasin de documents** du service ; un service qui déclare un import sans
magasin configuré ne démarre pas.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| IMP/BL/BO01/R01 | Résultat d'une feuille | `ImportSheetResult` | Nombres de lignes lues, appliquées et en échec d'une feuille ; les totaux de l'exécution en sont la somme. | — |
| Services de domaine | Définition d'import | `DataImportDefinition` | Déclarée par le service pour un type d'enregistrement : feuilles, colonnes (obligatoires, clés, valeurs admises, exemple), opérations admises (toutes par défaut) et application d'une ligne (retrouver, créer, modifier, supprimer). | IMP |
| Magasin de documents | Fichiers de l'exécution | `ImportReportStore` | Résumé, classeur déposé et rapport, dans le magasin de documents du service. | — |

#### Cycle de vie

L'état prend ses valeurs dans le domaine IMP/BL/VD02. Il est fixé par le traitement d'import, jamais par un
utilisateur.

```mermaid
stateDiagram-v2
    [*] --> RUNNING: dépôt du fichier
    RUNNING --> SUCCEEDED: aucune ligne en échec
    RUNNING --> COMPLETED_WITH_ERRORS: lignes appliquées et lignes en échec
    RUNNING --> FAILED: fichier rejeté ou toutes les lignes en échec
    SUCCEEDED --> [*]
    COMPLETED_WITH_ERRORS --> [*]
    FAILED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | RUNNING | Le fichier est déposé et l'opération est admise. | Le classeur est rangé et l'exécution confiée au traitement en arrière-plan. |
| RUNNING | SUCCEEDED | Aucune ligne lue n'est en échec. | Le rapport est écrit si au moins une ligne a été lue. |
| RUNNING | COMPLETED_WITH_ERRORS | Au moins une ligne appliquée et au moins une en échec. | Le rapport est écrit. |
| RUNNING | FAILED | Le fichier est rejeté en entier, ou toutes les lignes lues sont en échec. | Le motif est noté pour un fichier rejeté ; un rapport est écrit seulement si des lignes ont été lues. |

## Fonctionnalités

Ces fonctionnalités sont offertes pour chaque type d'enregistrement qui a une définition d'import ; les
spécifications des services de domaine n'en répètent pas les règles.

### IMP/BL/BO01 — Exécution d'import

#### Vue d'ensemble

| Ref | Description |
|---|---|
| IMP/BL/BO01/XEP01 | Décrire l'import d'un type : opérations admises, feuilles et colonnes. |
| IMP/BL/BO01/XEP02 | Télécharger le modèle de classeur vide. |
| IMP/BL/BO01/XEP03 | Déposer un classeur et lancer son import en arrière-plan. C'est la fonctionnalité CEP01 des services. |
| IMP/BL/BO01/XEP04 | Lister les exécutions d'import du type, par date de début décroissante. |
| IMP/BL/BO01/XEP05 | Télécharger le rapport d'une exécution. |
| IMP/BL/BO01/XEP06 | Supprimer une exécution et ses fichiers. |
| IMP/BL/BO01/BT01 | Exécuter l'import déposé, ligne par ligne, et écrire le rapport. |
| IMP/BL/BO01/BT02 | Purger les exécutions qui ont dépassé le délai de conservation. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| IMP/BL/BO01/XEP01, XEP02, XEP03, XEP04 | IMP/BL/BO01/XEP01/VR01 | Le type doit avoir une définition d'import ; sinon « Aucune importation n'est définie ». |
| IMP/BL/BO01/XEP01 | IMP/BL/BO01/XEP01/NR01 | Les opérations sont données dans l'ordre SYNC, ADD, UPDATE, DELETE, limitées à celles que la définition admet. Chaque feuille reçoit la colonne Operation en dernier. |
| IMP/BL/BO01/XEP02 | IMP/BL/BO01/XEP02/NR01 | Le modèle a un onglet par feuille, dans l'ordre de la définition (en-têtes en gras, une ligne d'exemple en gris, colonne Operation en dernier), et un onglet Instructions qui liste pour chaque colonne : obligatoire, clé, exemple, valeurs admises. L'exemple est importé comme toute autre ligne s'il n'est pas effacé. Le fichier se nomme `<type>-import-template.xlsx`. |
| IMP/BL/BO01/XEP03 | IMP/BL/BO01/XEP03/VR01 | L'opération choisie doit être admise par la définition ; sinon le dépôt est refusé. Un fichier illisible au dépôt est refusé. |
| IMP/BL/BO01/XEP03 | IMP/BL/BO01/XEP03/NR01 | Sans opération choisie, l'opération du fichier est SYNC. Le classeur est rangé et l'exécution, enregistrée à l'état RUNNING, est rendue aussitôt ; l'import s'exécute sous l'identité de l'utilisateur qui l'a déposé. |
| IMP/BL/BO01/XEP03 | IMP/BL/BO01/XEP03/NR02 | Deux imports au maximum s'exécutent à la fois par instance de service (valeur configurable) ; les suivants attendent leur tour, jusqu'à huit fois ce nombre. Au-delà, l'import s'exécute pendant la demande de dépôt, qui ne rend la main qu'à la fin. |
| IMP/BL/BO01/XEP04 | IMP/BL/BO01/XEP04/NR01 | La liste déclenche, une fois par heure au maximum, la purge des exécutions expirées (BT02). Un résumé illisible est ignoré. |
| IMP/BL/BO01/XEP05 | IMP/BL/BO01/XEP05/VR01 | Le rapport n'existe qu'une fois l'exécution terminée avec au moins une ligne lue ; sinon il est introuvable. Il est nommé `<fichier déposé>-report.xlsx`. |
| IMP/BL/BO01/XEP05, XEP06 | IMP/BL/BO01/XEP05/VR02 | L'identifiant d'exécution doit être un identifiant valide et désigner une exécution du type ; sinon il est refusé ou introuvable. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/VR01 | Le fichier entier est rejeté (FAILED, sans rapport) s'il n'est pas un classeur lisible, s'il ne contient aucune des feuilles attendues, ou si une feuille présente n'a pas de ligne d'en-tête ou n'a pas toutes ses colonnes obligatoires. Une feuille attendue mais absente est simplement ignorée. Pour un import à une seule feuille, un onglet nommé Data, ou à défaut le premier onglet qui n'est pas Instructions, est accepté. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/VR02 | Pour chaque ligne : l'opération de la colonne Operation, sinon celle du fichier, doit être admise ; chaque colonne obligatoire doit être remplie (seules les colonnes clés sont exigées pour une suppression) ; une colonne à valeurs admises doit contenir l'une d'elles, sans tenir compte de la casse. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/VR03 | ADD échoue si l'enregistrement désigné par les colonnes clés existe déjà ; UPDATE et DELETE, s'il n'existe pas. Le motif cite la feuille et la clé de la ligne. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/NR01 | Les en-têtes sont reconnus sans tenir compte de la casse ni des espaces ; les lignes vides sont ignorées. Une cellule numérique est lue sans décimale inutile (1001 et non 1001.0), une date au format ISO ; oui/non accepte true, yes, y, 1, oui et false, no, n, 0, non. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/NR02 | Les feuilles sont traitées dans l'ordre de la définition, de sorte qu'une ligne peut désigner un objet créé sur une feuille précédente du même fichier ; pour un fichier en suppression (DELETE), elles sont traitées en ordre inverse. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/PC01 | Chaque ligne est appliquée seule, par les mêmes traitements que la saisie à l'écran, avec les mêmes contrôles et privilèges : une ligne en échec est annulée seule et n'empêche pas les suivantes. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/PC02 | Le rapport est écrit : chaque feuille traitée reçoit une colonne Import Result avec, par ligne, CREATED, UPDATED, DELETED, ou FAILED suivi du motif. Les autres cellules ne changent pas. |
| IMP/BL/BO01/BT01 | IMP/BL/BO01/BT01/PC03 | L'exécution passe à SUCCEEDED, COMPLETED_WITH_ERRORS ou FAILED avec ses nombres de lignes par feuille, et le classeur déposé est effacé du magasin. |
| IMP/BL/BO01/BT02 | IMP/BL/BO01/BT02/PC01 | Les exécutions commencées avant le délai de conservation (7 jours par défaut, valeur configurable) sont effacées avec leurs fichiers, quel que soit le type importé. |

:::warning[À valider]

- Les motifs d'échec du rapport et l'onglet Instructions du modèle sont en anglais, quelle que soit la langue
  de l'utilisateur ; le nombre de lignes d'un fichier n'est pas limité ; un fichier sans aucune ligne termine
  en SUCCEEDED.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
