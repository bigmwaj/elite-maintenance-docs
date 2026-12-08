---
title: "PRT — Impression des états"
sidebar_label: "PRT — Impression des états"
sidebar_position: 11
description: "Couche métier de la fonction PRT du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# PRT — Impression des états

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Un **état** est un document PDF mis en page par un modèle JasperReports. Le service Plateforme tient le
catalogue des états, leurs modèles et les rôles qui peuvent les imprimer (Plateforme, RPT) ; **le service qui
détient les données imprime**. Le service de base fournit cette impression à chaque service, qui n'y ajoute
que la désignation de ses objets imprimables.

Les données d'un état sont celles de l'écran de l'objet (état de liste, état d'enregistrement) ou celles d'une
**source de données** du service. Pour imprimer, l'application demande d'abord les paramètres de l'état
(dialogue d'impression), puis le PDF, qui reçoit l'en-tête de la plateforme et ses mots dans la langue
choisie.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| PRT/BL/VD01 | `ReportScope` | Portée d'un état |
| PRT/BL/VD02 | `ReportParameterType` | Type d'un paramètre d'état |
| PRT/BL/VD03 | `ReportFileKind` | Nature d'un fichier d'état |

### PRT/BL/VD01 — Portée d'un état

| Code | Description |
|---|---|
| RECORD | Fiche d'un enregistrement, imprimée depuis sa page. |
| LIST | Lignes d'un écran de liste, avec la recherche en vigueur. |

### PRT/BL/VD02 — Type d'un paramètre d'état

| Code | Description |
|---|---|
| STRING | Texte libre, éventuellement contrôlé par un motif (expression régulière). |
| DATE | Date ISO ; une date-heure est lue comme son jour en UTC. |
| NUMBER | Nombre décimal. |
| BOOLEAN | true ou false, sans tenir compte de la casse. |
| ENUM | Une valeur parmi les options du domaine plateforme que nomme le paramètre, résolues par le service Plateforme avec leurs libellés traduits (les valeurs actives d'un domaine personnalisé, un choix par groupe d'un domaine système), comparée sans les espaces autour ; le modèle reçoit aussi son libellé traduit. |

### PRT/BL/VD03 — Nature d'un fichier d'état

| Code | Description |
|---|---|
| TEMPLATE | Le modèle principal (.jrxml), nommé main ; un seul par état. |
| SUBREPORT | Un sous-état (.jrxml), nommé d'après le paramètre par lequel le modèle le reçoit. |
| BUNDLE | Un fichier de mots (.properties), nommé d'après sa langue, ou default pour le fichier sans langue. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| PRT/BL/BO01 | `ReportCarrier` | Objet imprimable | Nom de l'entité | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### PRT/BL/BO01 — Objet imprimable

L'objet imprimable est une entité du service marquée `@ReportCarrier`, qui nomme la vue de liste de son écran.
Il est désigné par le nom simple de son entité (WorkOrder), que les états conservent comme objet de
rattachement avec le nom du service, ou celui du module pour l'objet d'un module hébergé (onglet principal,
Module hébergé). Sa vue doit être exportable : sinon le service ne démarre pas. Il offre la portée LIST, et
RECORD lorsque sa vue sait charger un enregistrement.

Il peut avoir des **sources de données**, désignées par une clé de la forme `<préfixe>.<nom>`
(inventory.kit-preparation). C'est le modèle de l'état qui nomme la source qu'il lit (propriété
`elite.report.dataSource`) : le catalogue du service Plateforme n'en sait rien. Une source appartient à un
objet imprimable, fixe le privilège de lecture exigé et rend ses lignes à partir de l'enregistrement imprimé
et des paramètres de l'état ; une ligne peut porter des listes, qui alimentent des sous-états. Une source qui
nomme une entité qui n'est pas un objet imprimable du service, ou deux sources de même clé, empêchent le
service de démarrer.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| PRT/BL/BO01/R01 | Source de données | `ReportDataSource` | Données propres d'un état de l'objet, déclarées par le service. | — |
| QRY/BL/BO02 | Vue de liste | — | Écran dont l'objet imprime les lignes (état de liste) et dont le chargement d'un enregistrement fournit la fiche (état d'enregistrement). Fixe le privilège de lecture des données. | — |
| Service Plateforme | État | — | Définition d'un état que l'utilisateur peut imprimer, avec ses paramètres (PRT/BL/VD02) et ses fichiers (PRT/BL/VD03) ; spécifiée par le service Plateforme (Plateforme, RPT). | — |
| Service Plateforme | Compte de l'organisation | — | Nom et logo de l'organisation, imprimés dans l'en-tête. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### PRT/BL/BO01 — Objet imprimable

#### Vue d'ensemble

| Ref | Description |
|---|---|
| PRT/BL/BO01/SEP05 | Lister les objets imprimables du service, pour le concepteur d'états. |
| PRT/BL/BO01/XEP01 | Préparer l'impression d'un état : titre, description et paramètres traduits, valeurs par défaut résolues. |
| PRT/BL/BO01/XEP02 | Imprimer un état en PDF, avec les paramètres et la langue choisis. |

Le choix des états offerts sur une page, selon les rôles de l'utilisateur, est fait par le service
Plateforme ; ces fonctionnalités impriment les états qu'il désigne.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes les fonctionnalités de PRT | PRT/BL/VR01 | L'impression exige `PRINT_READ`, en lecture seule : elle ne modifie rien. |
| PRT/BL/BO01/XEP01, XEP02 | PRT/BL/ED01 | La définition de l'état et ses fichiers sont lus à chaque demande auprès du service Plateforme, avec le jeton de l'utilisateur : un état que ses rôles ne portent pas (ni PLATFORM_ADMIN) est introuvable, un refus d'accès reste un refus d'accès, toute autre réponse ou l'absence de réponse est une indisponibilité du service Plateforme. Il n'y a jamais d'impression dégradée. Le modèle compilé et les fichiers de mots sont gardés en mémoire par identifiant de document, un document n'étant jamais modifié en place. |
| PRT/BL/BO01/SEP05 | PRT/BL/BO01/SEP05/NR01 | Les objets sont listés par ordre de nom, chacun avec sa vue, ses portées et les clés de ses sources de données par ordre alphabétique. Un service qui héberge un module ne liste et n'imprime que ses propres objets et sources de données ; le module liste et imprime les siens sous son préfixe. |
| PRT/BL/BO01/XEP01, XEP02 | PRT/BL/BO01/XEP01/VR01 | L'état doit être un état de ce service et d'un de ses objets imprimables, et un état d'enregistrement exige un objet de portée RECORD ; sinon « Le rapport … imprime des enregistrements … de …, pas de ce service ». |
| PRT/BL/BO01/XEP01, XEP02 | PRT/BL/BO01/XEP01/VR02 | Un état d'enregistrement exige l'identifiant de l'enregistrement, qui doit exister. |
| PRT/BL/BO01/XEP01, XEP02 | PRT/BL/BO01/XEP01/BR01 | Valeur par défaut d'un paramètre : un texte fixe est pris tel quel ; une valeur dynamique (`{me}`, `{mySite}`, `{today}`, `{today±N}`) est résolue pour l'utilisateur, en UTC ; une expression `#{…}` est évaluée sur record (l'enregistrement imprimé), user (code, sites, site par défaut), today et now. Une expression ne peut que lire des valeurs : ni type, ni constructeur, ni appel de méthode, ni affectation. Une expression qui donne une date-heure pour un paramètre DATE en donne le jour en UTC. |
| PRT/BL/BO01/XEP01 | PRT/BL/BO01/XEP01/NR01 | Titre, description, libellé et aide de chaque paramètre sont rendus dans la langue de la requête (à défaut dans une autre langue, à défaut le libellé du concepteur, ou le mot `param.<nom>` d'un fichier de mots) ; une option prend son libellé traduit dans la langue de la requête, sinon le libellé que conserve son domaine, sinon sa valeur. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/VR01 | L'utilisateur doit détenir le privilège de lecture de l'écran de l'objet, ou celui de la source de données que le modèle nomme : porter l'état ne dispense pas du droit de lire les données. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/VR02 | Un paramètre que l'état ne déclare pas est refusé, avec la liste des paramètres attendus. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/VR03 | Chaque valeur doit se lire dans le type de son paramètre (PRT/BL/VD02) ; un texte doit respecter le motif de son paramètre ; un paramètre obligatoire doit avoir une valeur, reçue ou par défaut. Les mêmes règles de lecture valent pour les valeurs par défaut que le service Plateforme accepte à la conception. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/VR04 | La langue demandée doit être une langue de la plateforme (en, fr), reconnue sur la seule langue (fr-CA imprime en français) ; sinon refus. Sans langue demandée, l'état est imprimé dans la langue de la requête. Les refus restent rédigés dans la langue de la requête. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/VR05 | L'état doit avoir un modèle principal ; sinon « Le rapport … n'a pas encore de modèle ». Un modèle ou un sous-état qui utilise une expression interdite (accès au système, aux fichiers, au réseau, à la réflexion…) ou un scriptlet est refusé avant d'être compilé. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/VR06 | Le modèle et les sous-états sont compilés avant la lecture des données. Une source de données nommée par le modèle doit être déclarée par le service pour l'objet de l'état ; sinon « Le rapport … lit la source de données …, que ce service ne déclare pas pour … » (`error.report.unknownDataSource`). |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/NR01 | Un paramètre absent de la demande prend sa valeur par défaut ; un paramètre envoyé vide n'a pas de valeur. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/BR01 | Lignes d'un état de liste : celles de l'écran pour la requête enregistrée, la limite, les filtres et le tri demandés (QRY/BL/BO02/XEP03), restreintes en plus par chaque paramètre qui a un critère de filtre. Au-delà de 5 000 lignes, l'impression est refusée avec l'invitation à affiner la requête. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/BR02 | Lignes d'une source de données : celles que la source rend pour l'enregistrement imprimé (état d'enregistrement) et pour tous les paramètres déclarés, lus et complétés de leur valeur par défaut (un paramètre sans valeur vaut null). Ni la recherche de l'écran, ni les critères de filtre, ni la limite de 5 000 lignes ne s'appliquent. Les dates et les enums sont convertis comme pour un écran, un objet imbriqué est aplati en noms pointés et une liste imbriquée alimente un sous-état. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/NR02 | Mots de l'état : ceux du service de base, puis ceux du module hébergé s'il y en a un, puis ceux du service, puis le fichier default de l'état, puis celui de la langue d'impression, chacun l'emportant sur le précédent. Les valeurs d'enum et les champs énumérés de l'écran sont rendus traduits. |
| PRT/BL/BO01/XEP02 | PRT/BL/BO01/XEP02/NR03 | En-tête : le modèle reçoit, outre les paramètres de l'état, le titre, le résumé des paramètres, l'auteur (code du contact) et la date d'impression, le nom et le logo de l'organisation. Le PDF est servi pour affichage dans le navigateur, sous le nom `<titre>-<date>.pdf`. |
| PRT/BL/BO01/XEP02 | PRT/BL/ED02 | Le nom et le logo de l'organisation sont lus auprès du service Plateforme et gardés 5 minutes ; s'il ne répond pas, l'état est imprimé avec la dernière réponse obtenue, ou sans logo. Un logo dans un format illisible (WebP) est imprimé comme absent. |

:::warning[À valider]

- La préparation du dialogue (XEP01) charge l'enregistrement et résout les valeurs par défaut sans vérifier le
  privilège de lecture de l'écran, contrôlé seulement à l'impression. Une demande que le service Plateforme
  juge invalide à la lecture d'un état est rendue comme une indisponibilité de ce service.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
