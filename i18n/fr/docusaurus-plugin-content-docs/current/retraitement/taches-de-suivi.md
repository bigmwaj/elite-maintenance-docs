---
sidebar_position: 5
title: "Les tâches de suivi"
description: "Consigner et suivre ce qui reste à régler sur une prise en charge, comme un instrument perdu ou abîmé, avec photos et notes, avant de la clôturer."
---

# Les tâches de suivi

Pendant le retraitement, il arrive qu'un instrument manque au comptage, qu'une pince arrive tordue, qu'un cycle de laveur ait été interrompu. La prise en charge peut continuer, mais **quelqu'un doit en répondre**. Une **tâche de suivi** consigne cette situation sur la prise en charge, avec sa description, ses photos et ses notes, et dit si elle est réglée.

Une tâche de suivi se rattache **à la prise en charge**, jamais à un outil en particulier. Elle explique une situation ; elle **ne déplace rien** dans l'inventaire. Pour la suite à donner à un instrument perdu, voir [Kit incomplet ou instrument perdu](../scenarios/kit-incomplet-ou-instrument-perdu.md).

## Avant de commencer

:::note[Droits nécessaires]
Les tâches de suivi suivent les droits des prises en charge : `REPROCESSING_ORDER_READ` pour les voir, `REPROCESSING_ORDER_WRITE` pour les ajouter et les changer. Rôle livré : **Opérateur de retraitement**.
:::

## Ajouter une tâche à une prise en charge

1. Ouvrez la prise en charge, onglet <span class="ui">Tâches de suivi</span>.
2. Cliquez sur <span class="ui">Ajouter une tâche de suivi</span>.
3. Saisissez un <span class="ui">Titre</span> (obligatoire, 200 caractères) et, au besoin, une <span class="ui">Description</span>.
4. Cliquez sur <span class="ui">Ajouter</span>.

La tâche est numérotée dans l'ordre de création sur cette prise en charge (1, 2, 3…) et naît <span class="statut">À faire</span>. Un numéro n'est jamais réutilisé.

On peut ajouter et changer des tâches tant que la prise en charge est <span class="statut">En collecte</span>, <span class="statut">En préparation</span>, <span class="statut">Démarrée</span> ou <span class="statut">Terminée</span>. Une prise en charge <span class="statut">Clôturée</span> ou <span class="statut">Annulée</span> n'en accepte plus.

## Photos et notes

Sur chaque ligne, le bouton <span class="ui">Photos et notes</span> (trombone) ouvre une fenêtre avec les onglets <span class="ui">Documents</span> et <span class="ui">Notes</span> de la tâche : photographiez l'instrument abîmé, joignez le rapport d'incident, notez qui a été prévenu.

## Régler une tâche

Sur la ligne d'une tâche à faire :
- <span class="ui">Marquer faite</span> (coche) : la tâche passe <span class="statut">Faite</span> et la date est enregistrée ;
- <span class="ui">Annuler la tâche</span> : la tâche passe <span class="statut">Annulée</span> (elle ne s'applique pas ou a été saisie par erreur) ;
- le crayon (<span class="ui">Modifier</span>) change le titre, la description et le statut.

Une tâche <span class="statut">Faite</span> ou <span class="statut">Annulée</span> **ne change plus**.

```mermaid
stateDiagram-v2
  state "À faire" as AFaire
  state "Faite" as Faite
  state "Annulée" as Annulee
  [*] --> AFaire
  AFaire --> Faite
  AFaire --> Annulee
```

## L'écran Tâches : toutes les prises en charge à la fois

<span class="ui">Retraitement</span> › <span class="ui">Tâches</span> (titre « Tâches de suivi du retraitement ») liste les tâches de **toutes** les prises en charge, avec le numéro de la prise en charge (cliquable, il ouvre sa fiche), le site, le numéro, le titre, le statut de la tâche et celui de la prise en charge, et la date de création. C'est l'écran du chef d'unité qui veut voir ce qui traîne.

- Filtrez par colonne, recherchez avec la recherche avancée, exportez : comme les autres listes ([Listes et recherche](../prendre-en-main/listes-et-recherche.md)).
- Chaque ligne offre <span class="ui">Photos et notes</span>, <span class="ui">Marquer faite</span> et <span class="ui">Annuler la tâche</span> en un clic, et un menu avec <span class="ui">Modifier</span> et <span class="ui">Supprimer</span>.
- **On n'ajoute pas** de tâche depuis cet écran : on le fait dans la prise en charge concernée.

## Règles à connaître

- **Elles bloquent la clôture, et rien d'autre.** On peut terminer une prise en charge avec des tâches à faire ; on ne peut la clôturer qu'une fois qu'aucune n'est <span class="statut">À faire</span>. La plateforme dit combien il en reste.
- Une tâche est liée à sa prise en charge ; elle n'existe pas seule.
- Une tâche faite ou annulée est figée ; pour revenir sur le sujet, ajoutez une nouvelle tâche.

## Statuts

| Statut | Signification |
|---|---|
| <span class="statut">À faire</span> | La situation reste à régler. Bloque la clôture. |
| <span class="statut">Faite</span> | Réglée. |
| <span class="statut">Annulée</span> | Sans objet. |

## Pour aller plus loin

- [Les prises en charge](./prises-en-charge.md)
- [Rapports, tableaux de bord et notifications](./rapports-et-indicateurs.md) : le tableau de bord de l'opérateur affiche les tâches à faire.
- [Kit incomplet ou instrument perdu](../scenarios/kit-incomplet-ou-instrument-perdu.md)
