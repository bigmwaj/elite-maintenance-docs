---
title: "SHR — Requêtes et exports des services"
sidebar_label: "SHR — Requêtes et exports des services"
sidebar_position: 11
description: "Couche métier de la fonction SHR du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# SHR — Requêtes et exports des services

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Requêtes et exports des services conserve, pour les écrans de liste de tous les services, les
**requêtes enregistrées** (QRY/BL/BO01), les **modèles d'export** (EXP/BL/BO01) et les **exports
personnalisés** (EXP/BL/BO02). Leurs règles sont celles des fonctions QRY et EXP du service de base
(SHR/BL/NR02).

**Conserver ici, exécuter là.** Un objet est rangé sous la clé de vue de son écran, par exemple
`asset.assets`, dont le préfixe désigne le service qui détient l'écran. Le service Plateforme ne connaît pas
les champs des écrans des autres services : c'est le service qui détient l'écran qui contrôle les champs et
exécute, sur ses propres lignes. Une requête ou un modèle qui nomme un champ que l'écran ne déclare pas est
donc enregistré, puis refusé à l'exécution. Une liste sans requête enregistrée et un export sans export
personnalisé n'appellent pas le service Plateforme. Les widgets conservent leurs critères, jamais
l'identifiant d'une requête (fonction TDB).

La fonction est protégée par les familles de privilèges SAVED_QUERY, SAVED_QUERY_ADMIN (administration des
requêtes de tous les utilisateurs) et EXPORT ; le rôle STD-CORE_USER donne à tout compte `SAVED_QUERY_READ`,
`SAVED_QUERY_WRITE`, `EXPORT_READ` et `EXPORT_WRITE`.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

La visibilité d'une requête, d'un modèle ou d'un export (privée ou publique) est le domaine de la fonction QRY
du service de base.

Spécification des domaines de valeur : sans objet.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| SHR/BL/BO01 | `SavedQuery` | Requête enregistrée d'un service | (vue, auteur, nom) | — |
| SHR/BL/BO02 | `ExportModel` | Modèle d'export d'un service | (vue, auteur, nom) | — |
| SHR/BL/BO03 | `CustomExport` | Export personnalisé d'un service | (vue, auteur, nom) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### SHR/BL/BO01 — Requête enregistrée d'un service

La requête enregistrée est l'objet QRY/BL/BO01 du service de base, conservé pour les écrans de tous les
services : les groupes de critères et le tri d'un écran, sous un nom. Elle peut être, pour son auteur, la
requête par défaut de l'écran.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| QRY/BL/BO01 | Requête enregistrée | `SavedQuery` | Objet du service de base que la ligne représente ; ses règles de visibilité, de publication et de copie s'appliquent. | — |
| QRY/BL/BO02 | Vue de liste | `SavedQueryView` | Écran désigné par la clé de vue. Pour un écran d'un autre service, le service Plateforme n'en connaît que le nom ; ses champs sont déclarés par le service qui détient l'écran. | — |
| SHR/BL/BO03 | Export personnalisé | `CustomExport` | Exports qui utilisent la requête. | — |

#### Cycle de vie

Sans objet : la requête enregistrée ne porte pas de statut ; elle est privée ou publique.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SHR/BL/BO02 — Modèle d'export d'un service

Le modèle d'export est l'objet EXP/BL/BO01 du service de base, conservé pour les écrans de tous les services :
les objets exportés d'un écran (onglets du classeur) et leurs champs (colonnes), sous un nom.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| EXP/BL/BO01 | Modèle d'export | `ExportModel` | Objet du service de base que la ligne représente, avec ses objets exportés (EXP/BL/BO01/R01) et ses champs (EXP/BL/BO01/R02). | — |
| QRY/BL/BO02 | Vue de liste | `ExportView` | Écran dont le modèle exporte les lignes ; ce qu'il peut exporter est décrit par le service qui le détient (EXP/BL/BO01/XEP01). | — |
| SHR/BL/BO03 | Export personnalisé | `CustomExport` | Exports qui utilisent le modèle. | — |

#### Cycle de vie

Sans objet : le modèle d'export ne porte pas de statut ; il est privé ou public.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SHR/BL/BO03 — Export personnalisé d'un service

L'export personnalisé est l'objet EXP/BL/BO02 du service de base, conservé pour les écrans de tous les
services : il applique un modèle d'export à une requête enregistrée du même écran, sous un nom. Il est exécuté
par le service qui détient l'écran.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| EXP/BL/BO02 | Export personnalisé | `CustomExport` | Objet du service de base que la ligne représente. | — |
| SHR/BL/BO02 | Modèle d'export | `ExportModel` | Colonnes et onglets de l'export, du même écran. | — |
| SHR/BL/BO01 | Requête enregistrée | `SavedQuery` | Critères et tri qui sélectionnent les lignes, du même écran. | — |
| Services de domaine | Exécution | `CustomExportRunner` | Production du classeur sur les lignes de l'écran, par le service qui le détient (EXP/BL/BO02/XEP03 du service de base). | — |

#### Cycle de vie

Sans objet : l'export personnalisé ne porte pas de statut ; il est privé ou public.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### Règles communes de la fonction

Ces règles s'appliquent à toutes les fonctionnalités de la fonction ; elles ne sont pas répétées dans les
spécificités de chaque objet.

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes les fonctionnalités qui désignent un écran | SHR/BL/VR01 | La clé de vue doit être celle d'un écran du service Plateforme, ou commencer par le préfixe d'un service de la liste AGG/BL/VD01 (son nom sans « -service » ; common-dispatch pour la Mise à disposition commune) suivi d'un point et d'un nom d'écran ; sinon elle est refusée en citant les vues du service Plateforme. |
| Création et modification d'une requête : SHR/BL/BO01/SEP01, SEP02 | SHR/BL/VR02 | Le contrôle de forme (SHR/BL/NR01) comprend celui des deux champs de la recherche par classification, dont la forme est la même dans tous les services (fonction CLS du service de base) : un critère classification n'admet que les opérateurs under, eq et nunder et une valeur `système:chemin` (`error.filter.classificationValue`) ; un critère attribute s'écrit `système:chemin:code:type:valeur`, avec un opérateur admis par le type et une valeur de ce type (`error.filter.attributeValue`, `error.filter.attributeOperator`, `error.filter.attributeTypedValue`). Que l'écran accepte ces champs reste contrôlé à l'exécution par le service qui le détient. |
| Création et modification : SHR/BL/BO01/SEP01, SEP02 ; SHR/BL/BO02/SEP01, SEP02 | SHR/BL/NR01 | Pour un écran d'un autre service, les critères et le tri ne sont contrôlés que sur leur forme et sur les limites de la fonction QRY, et les objets et champs d'un modèle ne le sont pas : le service qui détient l'écran les contrôle à chaque exécution. Pour un écran du service Plateforme, ils sont contrôlés contre ses champs filtrables et sa définition d'export, et résolus sur place. |
| Toutes les fonctionnalités | SHR/BL/NR02 | Les règles de visibilité (privée ou publique), de publication définitive, de copie pour changer un objet public, de requête par défaut, d'administration et de limites de groupes et de critères sont celles des fonctions QRY et EXP du service de base, appliquées aux objets de tous les services. |

:::warning[À valider]

- Le service Plateforme accepte toute clé de vue qui commence par le préfixe d'un service métier, même pour un
  écran qui n'existe pas, et ne contrôle pas les champs des critères, des modèles ni des colonnes : l'erreur
  n'apparaît qu'à l'exécution. Le renommage d'un champ par un service n'est pas reporté sur les objets
  conservés : il exige une mise à jour dans le service Plateforme. Faut-il un contrôle auprès du service qui
  détient l'écran ?

:::

### SHR/BL/BO01 — Requête enregistrée d'un service

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SHR/BL/BO01/SEP01 | Enregistrer les critères et le tri d'un écran de n'importe quel service sous un nom. Objet : QRY/BL/BO01/SEP01. |
| SHR/BL/BO01/SEP02 | Modifier une de ses requêtes privées. Objet : QRY/BL/BO01/SEP02. |
| SHR/BL/BO01/SEP03 | Supprimer une de ses requêtes privées. Objet : QRY/BL/BO01/SEP03. |
| SHR/BL/BO01/SEP04 | Consulter une requête visible. Objet : QRY/BL/BO01/SEP04. |
| SHR/BL/BO01/SEP05 | Lister ses requêtes et les requêtes publiques d'un écran. Objet : QRY/BL/BO01/SEP05. |
| SHR/BL/BO01/XEP01 | Rendre publique, faire ou défaire requête par défaut, copier une requête. Objet : QRY/BL/BO01/XEP01 à XEP04. |
| SHR/BL/BO01/XEP02 | Administration : rechercher, modifier et supprimer les requêtes de tous les utilisateurs. Objet : QRY/BL/BO01/XEP05 à XEP07. |
| SHR/BL/BO01/XEP03 | Résoudre une requête enregistrée pour le service qui exécute la liste. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SHR/BL/BO01/SEP03 | SHR/BL/BO01/SEP03/VR01 | La suppression d'une requête qu'un export personnalisé utilise est refusée (« Suppression impossible de `{0}` : au moins un enregistrement de type `{1}` y fait encore référence », `error.inUse`). |
| SHR/BL/BO01/XEP03 | SHR/BL/BO01/XEP03/NR01 | Sans requête désignée, ou avec la valeur default, la réponse est la requête par défaut de l'utilisateur pour l'écran, ou aucune s'il n'en a pas. Sinon, la requête désignée doit être de cet écran et visible de l'utilisateur (la sienne ou une requête publique) ; sinon elle est introuvable. La réponse donne les groupes de critères et le tri. |
| SHR/BL/BO01/XEP03 | SHR/BL/BO01/XEP03/ED01 | Le service qui exécute la liste résout la requête avec le jeton de l'utilisateur, puis contrôle les groupes et le tri contre les champs filtrables de l'écran et les applique ; un refus ou une panne du service Plateforme met la liste en erreur, sans jamais la rendre non filtrée. |

### SHR/BL/BO02 — Modèle d'export d'un service

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SHR/BL/BO02/SEP01 | Créer un modèle d'export pour un écran de n'importe quel service. Objet : EXP/BL/BO01/SEP01. |
| SHR/BL/BO02/SEP02 | Modifier un de ses modèles privés. Objet : EXP/BL/BO01/SEP02. |
| SHR/BL/BO02/SEP03 | Supprimer un de ses modèles privés. Objet : EXP/BL/BO01/SEP03. |
| SHR/BL/BO02/SEP04 | Consulter un modèle visible. Objet : EXP/BL/BO01/SEP04. |
| SHR/BL/BO02/SEP05 | Lister ses modèles et les modèles publics d'un écran. Objet : EXP/BL/BO01/SEP05. |
| SHR/BL/BO02/XEP01 | Rendre public ou copier un modèle. Objet : EXP/BL/BO01/XEP02, XEP03. |

Ce qu'un écran peut exporter (EXP/BL/BO01/XEP01) est décrit par le service qui détient l'écran.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SHR/BL/BO02/SEP03 | SHR/BL/BO02/SEP03/VR01 | La suppression d'un modèle qu'un export personnalisé utilise est refusée (`error.inUse`). |

### SHR/BL/BO03 — Export personnalisé d'un service

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SHR/BL/BO03/SEP01 | Créer un export personnalisé : un modèle appliqué à une requête enregistrée du même écran. Objet : EXP/BL/BO02/SEP01. |
| SHR/BL/BO03/SEP02 | Modifier un de ses exports privés. Objet : EXP/BL/BO02/SEP02. |
| SHR/BL/BO03/SEP03 | Supprimer un de ses exports privés. Objet : EXP/BL/BO02/SEP03. |
| SHR/BL/BO03/SEP04 | Consulter un export visible. Objet : EXP/BL/BO02/SEP04. |
| SHR/BL/BO03/SEP05 | Lister ses exports et les exports publics d'un écran. Objet : EXP/BL/BO02/SEP05. |
| SHR/BL/BO03/XEP01 | Rendre public ou copier un export. Objet : EXP/BL/BO02/XEP01, XEP02. |
| SHR/BL/BO03/XEP02 | Lire la définition d'exécution d'un export personnalisé pour le service qui l'exécute. |

L'exécution d'un export et le téléchargement du classeur (EXP/BL/BO02/XEP03) sont faits par le service qui
détient l'écran.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SHR/BL/BO03/SEP01, SEP02 | SHR/BL/BO03/SEP01/VR01 | Le modèle et la requête doivent exister, être du même écran que l'export et être visibles de son auteur (les siens ou publics) ; sinon ils sont introuvables. |
| SHR/BL/BO03/XEP02 | SHR/BL/BO03/XEP02/NR01 | La définition donne l'export, les onglets et les colonnes de son modèle, les groupes de critères et le tri de sa requête. L'export, le modèle et la requête sont relus pour l'utilisateur : un modèle ou une requête qui n'est ni le sien ni public est introuvable. |
| SHR/BL/BO03/XEP02 | SHR/BL/BO03/XEP02/ED01 | Le service qui exécute l'export lit la définition avec le jeton de l'utilisateur, vérifie lui-même le privilège de lecture de l'écran (`EXPORT_READ` ne dit rien des données) et produit le classeur sur ses propres lignes. |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
