---
sidebar_position: 7
title: "Tâches"
description: "Suivre les à-faire d'un ordre de mise à disposition — tâches standard et d'investigation — et en faire naître un avis de retraitement."
---

# Tâches

Le matériel est livré à la salle d'intervention, mais le travail du répartiteur n'est pas fini : il faut
vérifier un kit arrivé incomplet, rappeler une unité, contrôler un instrument reçu dans un casier à
part. Ces à-faire ne se perdent plus dans les courriels : ils deviennent des **tâches**, rattachées à
l'**ordre** concerné.

Les tâches se trouvent dans <span class="ui">Mise à disposition</span> › <span class="ui">Tâches</span>.
L'écran liste **les tâches de tous les ordres** ; il vaut pour **les deux modes** (les ordres sont ceux
de l'hôpital ou ceux du centre).

## Avant de commencer

- Un **ordre** doit exister. Voir [Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md) ou
  [Ordres de transfert](./ordres-de-transfert.md).

:::note[Droits nécessaires]
- Consulter : Répartiteur (`DISPATCH_TASK_READ`). En centre de retraitement, le Demandeur peut aussi
  consulter.
- Ajouter, modifier, faire avancer, supprimer : Répartiteur (`DISPATCH_TASK_WRITE`).
- Émettre un avis de retraitement à partir d'une tâche : un rôle qui écrit les avis de retraitement
  (`REPROCESSING_NOTICE_WRITE`, par exemple le Répartiteur).
:::

## Ajouter une tâche

1. Dans l'écran <span class="ui">Tâches</span>, cliquez sur <span class="ui">Ajouter une tâche</span>.
2. Dans <span class="ui">Ordre</span>, cherchez l'ordre par son numéro ou par celui de sa demande, puis
   **choisissez-le dans la liste** : un texte tapé sans choix ne désigne aucun ordre.
3. Saisissez le <span class="ui">Titre</span> (200 caractères au plus).
4. Choisissez le <span class="ui">Type</span> : <span class="ui">Standard</span> ou
   <span class="ui">Investigation</span>.
5. Facultatif : le <span class="ui">Responsable</span> (un contact), l'<span class="ui">Échéance</span> et
   la <span class="ui">Description</span>.
6. Cliquez sur <span class="ui">Ajouter</span>.

La tâche reçoit un **numéro d'ordre dans son ordre** (1, 2, 3…) et naît toujours
<span class="statut">À faire</span>. La plateforme vérifie que l'ordre existe quand la tâche est créée ;
si le service qui le détient ne répond pas, la création est refusée.

### Standard ou investigation ?

| Type | Pour |
|---|---|
| <span class="statut">Standard</span> | Tout à-faire ordinaire. |
| <span class="statut">Investigation</span> | Ce qu'il faut vérifier sur un équipement reçu dans un **casier d'investigation** (perte, non-conformité…). |

:::info[Centre de retraitement]
En centre de retraitement, **réceptionner une ligne dans un casier d'investigation exige qu'une tâche
d'investigation non annulée existe sur l'ordre**. Sans elle, la réception est refusée : créez la tâche
d'abord. Voir [Ordres de transfert](./ordres-de-transfert.md).
:::

## Une tâche vit indépendamment du statut de l'ordre

**On crée et on modifie une tâche quel que soit le statut de son ordre** : ordre planifié, en transit,
livré ou reçu. Un suivi après la livraison reste une tâche de cet ordre. Seule une tâche **terminée**
ou **annulée** est figée.

## Faire avancer une tâche

```mermaid
stateDiagram-v2
  [*] --> À_faire
  À_faire --> En_cours
  À_faire --> Terminée
  À_faire --> Annulée
  En_cours --> Terminée
  En_cours --> Annulée
```

| Statut | Signification |
|---|---|
| <span class="statut">À faire</span> | La tâche est créée. |
| <span class="statut">En cours</span> | Quelqu'un s'en occupe. |
| <span class="statut">Terminée</span> | Faite. La date de fin est enregistrée. La tâche ne change plus. |
| <span class="statut">Annulée</span> | Abandonnée. La tâche ne change plus. |

Dans la liste, le menu <span class="ui">Plus d'actions</span> d'une ligne offre les étapes en un clic :
<span class="ui">Démarrer</span>, <span class="ui">Marquer comme terminée</span> et
<span class="ui">Annuler la tâche</span>. On ne revient jamais à « À faire ». Le crayon
(<span class="ui">Modifier</span>) ouvre la tâche dans une fenêtre où l'on peut aussi changer le
<span class="ui">Statut</span>, le titre, le type, le responsable, l'échéance et la description.

Une tâche **en retard** (échéance dépassée et pas terminée) affiche une horloge et la mention
<span class="ui">En retard</span>.

Quand une demande **approuvée** est annulée, les **tâches ouvertes** de son ordre sont annulées avec
lui. Voir [Demandes](./demandes.md).

## Lire la liste

Chaque ligne indique le <span class="ui">Site</span>, l'<span class="ui">Ordre</span> (avec une action
<span class="ui">Ouvrir l'ordre</span> pour y aller), le numéro de la tâche, le titre, le type, le
responsable, l'échéance et le statut. Les filtres, la recherche avancée, les requêtes enregistrées et
l'export fonctionnent comme sur les autres listes. Voir [Listes et recherche](../prendre-en-main/listes-et-recherche.md).

## Émettre un avis de retraitement depuis une tâche

Une tâche peut révéler qu'il faut **retraiter** du matériel : un instrument revient souillé, un kit est
à reprendre. Plutôt que de tout ressaisir, le répartiteur ouvre le menu
<span class="ui">Plus d'actions</span> de la tâche et choisit
<span class="ui">Émettre un avis de retraitement</span>.

La plateforme :

1. lit l'ordre de la tâche ;
2. crée un **avis de retraitement** pour le **site** de l'ordre et son **magasin de destination** (en
   hôpital, le magasin d'intervention), d'origine « Tâche de mise à disposition », avec comme référence
   le numéro de l'ordre et celui de la tâche ;
3. vous affiche le nouvel avis, que vous pouvez compléter.

L'action n'apparaît que si votre rôle écrit les avis de retraitement. La suite est décrite dans
[Avis de retraitement](../retraitement/avis.md).

## Imprimer

Si votre administrateur l'a importé, le rapport **Tâches ouvertes** liste les tâches des ordres de
transfert à faire ou en cours, investigations comprises, avec les retards signalés. Voir
[Export, impression et import](../prendre-en-main/export-impression-import.md).

## Règles à connaître

- **Une tâche terminée ou annulée ne se modifie plus.**
- **Une tâche appartient à un ordre** : on la rattache en la créant, et on ne la déplace pas.
- **Une tâche d'investigation non annulée est nécessaire** pour recevoir une ligne dans un casier
  d'investigation (centre de retraitement).

## Pour aller plus loin

- [Aperçu de la mise à disposition](./apercu.md)
- [Ordres de transfert](./ordres-de-transfert.md)
- [Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md)
- [Avis de retraitement](../retraitement/avis.md)
