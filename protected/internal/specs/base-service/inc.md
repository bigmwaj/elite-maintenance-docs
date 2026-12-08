---
title: "INC — Inclusion des dépendances"
sidebar_label: "INC — Inclusion des dépendances"
sidebar_position: 13
description: "Couche métier de la fonction INC du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# INC — Inclusion des dépendances

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

La consultation d'un enregistrement peut rendre, à la demande, ses **dépendances** à côté de ses propres
champs : une demande d'achat avec ses lignes, avec ses lignes et son fournisseur, ou avec, dans chaque ligne,
la ligne de commande qui en est issue. Un écran obtient ainsi en un seul appel tout ce qu'il affiche.

Le service déclare, pour chaque type de réponse qui l'offre, un **catalogue d'inclusions** fermé : on ne peut
demander que ce qu'il déclare. La demande d'achat, le bon de commande et la réception du service Achats, et
l'outil du service Inventaire (son article), offrent des inclusions ; chaque service précise les siennes.

**Une inclusion rend un objet du même service.** Pour une dépendance tenue par un autre service,
l'enregistrement conserve ce qu'il doit en montrer : sa clé d'affaires et au besoin une copie lisible, comme
le libellé de chaque classement (CLS/BL/BO01/R02).

## Domaines de valeur

Aucun domaine de valeur propre à cette fonction.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| INC/BL/BO01 | `Inclusions` | Catalogue d'inclusions | Type de réponse | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### INC/BL/BO01 — Catalogue d'inclusions

Le catalogue est déclaré dans le code du service, un par type de réponse. Il liste ses inclusions dans un
ordre fixe. Une clé est un identifiant en camelCase, unique dans le catalogue et distinct des noms de champs
de la réponse ; une déclaration fautive empêche le service de démarrer.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| INC/BL/BO01/R01 | Inclusion | `Inclusion` | Une clé du catalogue : ce qu'elle rend (un élément ou une liste), sa description, son chargement, le privilège de lecture qu'elle exige lorsque la dépendance n'est pas servie sous le porteur, et, au besoin, le catalogue des inclusions de chacun de ses éléments (clé.sous-clé). | — |
| Services de domaine | Réponse d'un enregistrement | `Included` | Réponse de la consultation : l'enregistrement, complété des dépendances demandées. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Ces fonctionnalités complètent la consultation des enregistrements dont le type de réponse a un catalogue ;
les spécifications des services de domaine n'en répètent pas les règles.

### INC/BL/BO01 — Catalogue d'inclusions

#### Vue d'ensemble

| Ref | Description |
|---|---|
| INC/BL/BO01/XEP01 | Consulter un enregistrement avec les dépendances demandées. |
| INC/BL/BO01/XEP02 | Documenter les inclusions de la consultation dans la documentation OpenAPI du service, à partir du catalogue. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| INC/BL/BO01/XEP01 | INC/BL/BO01/XEP01/VR01 | Chaque chemin demandé doit exister dans le catalogue, à toute profondeur ; sinon la demande est refusée avant tout chargement, avec la liste de tous les chemins possibles. |
| INC/BL/BO01/XEP01 | INC/BL/BO01/XEP01/VR02 | Une inclusion qui exige un privilège de lecture est refusée avant tout chargement si l'utilisateur ne le détient pas ; une inclusion servie sous le porteur (lignes, notes, documents, historique) n'exige que le privilège de la consultation. |
| INC/BL/BO01/XEP01 | INC/BL/BO01/XEP01/NR01 | Les chemins demandés sont séparés par des virgules ou donnés en plusieurs fois ; les espaces et les chemins vides sont ignorés. Un chemin a.b implique a : la sous-dépendance arrive dans chaque élément de son parent. |
| INC/BL/BO01/XEP01 | INC/BL/BO01/XEP01/NR02 | La réponse est à plat : les champs de l'enregistrement, puis une propriété par clé demandée, dans l'ordre du catalogue quel que soit l'ordre de la demande. Une dépendance absente, ou une liste sans élément, est rendue vide. Sans demande, la réponse est exactement celle de l'enregistrement, octet pour octet. |
| INC/BL/BO01/XEP02 | INC/BL/BO01/XEP02/NR01 | La documentation donne, pour chaque chemin, ce qu'il rend, s'il s'agit d'une liste, sa description et le privilège qu'il exige. |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
