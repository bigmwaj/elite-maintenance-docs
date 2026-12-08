---
title: "VND — Fournisseurs"
sidebar_label: "VND — Fournisseurs"
sidebar_position: 2
description: "Couche métier de la fonction VND du service Achats : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# VND — Fournisseurs

Fonction du [service Achats (PRC)](./index.md).

## Vue d'ensemble

Un **fournisseur** est une entreprise auprès de laquelle l'organisation achète. C'est un contact de type
COMPANY du service Plateforme, qui en tient les coordonnées ; la fiche fournisseur ne porte que son
rattachement au contact et son état actif.

Un fournisseur est choisi sur les demandes d'achat (PRQ) et les bons de commande (POR). Il ne se supprime
pas : il est désactivé.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

Sans objet.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| VND/BL/BO01 | `Vendor` | Fournisseur | contactCode | DOC, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### VND/BL/BO01 — Fournisseur

Le fournisseur est identifié par le code du contact qu'il représente : il existe au plus un fournisseur par
contact. Le nom, le courriel, le téléphone et l'adresse sont relus sur le contact à chaque lecture ; la fiche
conserve une copie du nom de l'entreprise, qui ne sert que si le contact ne peut pas être lu. Les demandes
d'achat et les bons de commande le référencent par son identifiant ; les événements le désignent par son code
de contact.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Service Plateforme | Contact | — | Contact de type COMPANY que le fournisseur représente, choisi à la création et non modifiable. | — |
| PRQ/BL/BO01 | Demande d'achat | `PurchaseRequest` | Demandes qui ont choisi ce fournisseur. | DOC, NOT, CLS, STA, SEQ |
| POR/BL/BO01 | Bon de commande | `PurchaseOrder` | Bons de commande passés à ce fournisseur. | DOC, NOT, STA, SEQ |

#### Cycle de vie

Sans objet : le fournisseur ne porte pas de statut ; il est seulement actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) sont décrites par le service de base. Les spécificités portent les règles.

### VND/BL/BO01 — Fournisseur

#### Vue d'ensemble

| Ref | Description |
|---|---|
| VND/BL/BO01/CEP01 | Importer des fournisseurs, une ligne par code de contact. |
| VND/BL/BO01/CEP02 | Exporter des fournisseurs. |
| VND/BL/BO01/SEP01 | Créer un fournisseur à partir d'un contact de type entreprise. |
| VND/BL/BO01/SEP02 | Modifier un fournisseur : son indicateur actif. |
| VND/BL/BO01/SEP03 | Activer ou désactiver un fournisseur. |
| VND/BL/BO01/SEP04 | Consulter un fournisseur, avec les coordonnées de son contact. |
| VND/BL/BO01/SEP05 | Rechercher des fournisseurs. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| VND/BL/BO01/CEP01 | VND/BL/BO01/CEP01/VR01 | Le code de contact est la seule colonne et la clé du classeur ; une ligne dont le contact n'existe pas ou n'est pas une entreprise est en échec, comme en VND/BL/BO01/SEP01. |
| VND/BL/BO01/CEP01 | VND/BL/BO01/CEP01/NR01 | Une ligne dont le contact est déjà un fournisseur ne modifie rien ; une ligne à créer suit VND/BL/BO01/SEP01, une ligne à supprimer désactive le fournisseur (VND/BL/BO01/SEP03). |
| VND/BL/BO01/SEP01 | VND/BL/BO01/SEP01/VR01 | Le contact doit exister dans le service Plateforme et être de type COMPANY. |
| VND/BL/BO01/SEP01 | VND/BL/BO01/SEP01/VR02 | Un contact ne peut être le fournisseur que d'une seule fiche. |
| VND/BL/BO01/SEP01 | VND/BL/BO01/SEP01/NR01 | Le nom de l'entreprise du contact est recopié sur la fiche, ou son code s'il n'a pas de nom d'entreprise. Le fournisseur est créé actif sauf indication contraire. |
| VND/BL/BO01/SEP01 | VND/BL/BO01/SEP01/ED01 | Le contact est lu dans le service Plateforme avec les droits de l'utilisateur, qui doit détenir `CONTACT_READ`. Si ce service ne répond pas, la création et l'import sont refusés. |
| VND/BL/BO01/SEP02 | VND/BL/BO01/SEP02/NR01 | Le code du contact n'est pas modifiable. La copie du nom de l'entreprise est relue sur le contact ; si le contact ne peut pas être lu, son code est recopié à la place du nom. |
| VND/BL/BO01/SEP03 | VND/BL/BO01/SEP03/PC01 | Les demandes d'achat et les bons de commande qui référencent un fournisseur désactivé restent inchangés. |

:::warning[À valider]

- Un fournisseur désactivé peut encore être choisi sur une demande d'achat ou un bon de commande, et une
  demande peut être approuvée avec lui. Faut-il l'interdire ?
- La modification (VND/BL/BO01/SEP02) écrit le code du contact à la place du nom conservé quand le service
  Plateforme ne répond pas, ce qui dégrade l'affichage de secours.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
