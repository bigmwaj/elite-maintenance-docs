---
title: "NOT — Notes"
sidebar_label: "NOT — Notes"
sidebar_position: 3
description: "Couche métier de la fonction NOT du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# NOT — Notes

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Une **note** est un texte libre écrit sur un enregistrement : une remarque sur un actif, un commentaire sur
une commande, une précision sur une livraison. Elle est rattachée à son porteur comme un document (DOC) : le
service qui détient le porteur autorise, puis relaie au service Plateforme, qui conserve les notes de tous les
services (Plateforme, ATT).

Une note porte un titre facultatif et un contenu, et ne change jamais de porteur.

## Domaines de valeur

Aucun domaine de valeur propre à cette fonction.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| NOT/BL/BO01 | `Note` | Note | Aucune : désignée par son identifiant | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### NOT/BL/BO01 — Note

La note a un contenu obligatoire et un titre facultatif de 200 caractères au maximum. Elle garde son auteur et
sa date d'écriture, ainsi que l'auteur et la date de sa dernière modification : tant qu'elle n'a jamais été
modifiée, son dernier modificateur est vide, ce qui permet d'afficher « écrite par » plutôt que « modifiée par
».

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Services de domaine | Enregistrement porteur | `NoteCarrier` | Enregistrement sur lequel la note est écrite, désigné par le service qui le détient, son type et son identifiant. Chaque service déclare les types d'enregistrements qui portent des notes. | NOT |
| Service de base | Fenêtre de consultation | `ItemWindow` | Note affichée, avec la précédente, la suivante, sa position et le nombre de notes du porteur. Commune aux notes et aux documents (DOC/BL/BO01/XEP09). | — |
| Service de base | Relais des notes | `CarrierNotes` | Composant commun à tous les services : il vérifie le porteur à l'écriture, puis transmet la demande au service Plateforme. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Ces fonctionnalités sont offertes sous chaque enregistrement porteur, dans tout service qui branche la
capacité ; les spécifications des services de domaine n'en répètent pas les règles.

### NOT/BL/BO01 — Note

#### Vue d'ensemble

| Ref | Description |
|---|---|
| NOT/BL/BO01/XEP01 | Écrire une note sur un enregistrement. |
| NOT/BL/BO01/XEP02 | Lister les notes d'un enregistrement. |
| NOT/BL/BO01/XEP03 | Consulter une note d'un enregistrement. |
| NOT/BL/BO01/XEP06 | Consulter une note d'un enregistrement à une position donnée, avec sa précédente et sa suivante (fenêtre de consultation). |
| NOT/BL/BO01/XEP04 | Modifier le titre et le contenu d'une note. |
| NOT/BL/BO01/XEP05 | Supprimer une note. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| NOT/BL/BO01/XEP01 | NOT/BL/BO01/XEP01/VR01 | Le type de porteur doit être déclaré dans le service, et le porteur doit exister ; ce contrôle est fait par le service qui détient le porteur, avant l'appel au service Plateforme. |
| NOT/BL/BO01/XEP02 | NOT/BL/BO01/XEP02/NR01 | Les notes sont présentées par date d'écriture décroissante. Un porteur inexistant donne une liste vide. |
| NOT/BL/BO01/XEP06 | NOT/BL/BO01/XEP06/NR01 | Les notes sont rangées dans l'ordre de la liste, l'identifiant départageant deux notes de même date ; la position part de 0, la note la plus récente, et vaut 0 par défaut. Une position au-delà de la dernière note rend la dernière, une position négative la première. Un porteur sans note, ou inexistant, rend une fenêtre vide : aucune note, position 0, total 0. |
| NOT/BL/BO01/XEP06 | NOT/BL/BO01/XEP06/BR01 | La fenêtre donne la note à la position retenue, la précédente (aucune pour la première) et la suivante (aucune pour la dernière), la position retenue et le nombre total de notes du porteur. |
| NOT/BL/BO01/XEP03, XEP04, XEP05 | NOT/BL/BO01/XEP03/VR01 | La note doit appartenir au porteur de la demande (même service, même type, même identifiant) ; sinon elle est introuvable. Le service Plateforme fait cette comparaison. |
| NOT/BL/BO01/XEP04 | NOT/BL/BO01/XEP04/NR01 | Seuls le titre et le contenu changent. L'utilisateur connecté est enregistré comme dernier modificateur. |
| Toutes les fonctionnalités | NOT/BL/ED01 | La réponse du service Plateforme est relayée comme pour les documents (DOC/BL/ED01). |
| Suppression d'un porteur (services de domaine) | NOT/BL/PC01 | La suppression d'un enregistrement porteur entraîne celle de toutes ses notes (DOC/BL/PC01, événement DOC/BL/EV01) ; une désactivation conserve les notes. |

:::warning[À valider]

- Tout utilisateur qui peut modifier le porteur peut modifier ou supprimer la note d'un autre auteur. Faut-il
  réserver ces actions à l'auteur ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement propre ; la suppression d'un porteur est annoncée par l'événement DOC/BL/EV01. |
