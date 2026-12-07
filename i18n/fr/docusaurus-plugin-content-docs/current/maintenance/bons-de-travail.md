---
sidebar_position: 3
title: "Bons de travail"
description: "Créer, planifier, exécuter et clôturer une intervention de maintenance, du plan au réel."
---

# Bons de travail

Le laveur-désinfecteur de la salle de lavage affiche une erreur de pression. Le technicien biomédical
doit savoir **quoi faire**, **avec quoi** et **avec qui**, puis consigner ce qui s'est réellement passé.
Le **bon de travail** est la fiche qui porte tout cela, de la demande à la clôture.

:::info[Par extension]
Les bons de travail servent la maintenance, qui vient **par extension** du retraitement. Ils couvrent
l'entretien et la réparation des équipements autour de l'unité de retraitement : laveurs-désinfecteurs,
stérilisateurs, autoclaves, équipements biomédicaux, installations techniques.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Planificateur (`STD-MAINTENANCE_PLANNER`) pour créer et planifier, Technicien
(`STD-MAINTENANCE_TECHNICIAN`) pour exécuter, Superviseur (`STD-MAINTENANCE_SUPERVISOR`) pour suivre
(`WORK_ORDER_READ` / `WORK_ORDER_WRITE`). Chaque changement de statut demande son propre privilège,
de la forme `WORK_ORDER_STATUS_<STATUT>` : un rôle peut être autorisé à démarrer un bon sans pouvoir l'approuver.
:::

Il faut au moins un site et, pour que le bon désigne un équipement, un [actif](actifs-emplacements-compteurs.md).
Les intervenants se choisissent parmi les employés de la [main-d'œuvre](../main-doeuvre.md), les matériaux
et outils parmi le [catalogue](../instruments-et-stock/articles.md).

## Créer un bon de travail

1. Ouvrez <span class="ui">Maintenance</span> › <span class="ui">Bons de travail</span>, puis cliquez sur
   <span class="ui">Créer un bon de travail</span>.
2. Dans **Identification**, choisissez le **site** en premier, puis le numéro
   (<span class="ui">Générer le numéro de bon de travail</span> ou saisie libre), le titre et la description.
3. Dans **Nature et priorité**, choisissez le <span class="ui">Type</span> (`CORRECTIVE`, `EMERGENCY`,
   `INSPECTION` ou `PREVENTIVE`) et la <span class="ui">Priorité</span> (<span class="statut">Basse</span>,
   <span class="statut">Moyenne</span>, <span class="statut">Haute</span> ou
   <span class="statut">Critique</span>).
4. Dans **Lieu et actif**, choisissez l'<span class="ui">Actif</span> et l'<span class="ui">Emplacement</span>
   concernés. Les deux sont facultatifs et restent modifiables.
5. Dans **Planification**, renseignez la date d'échéance, les heures estimées, la date et l'heure
   **prévues** et, plus tard, la date et l'heure **réelles**.
6. Dans **Responsabilité**, choisissez le <span class="ui">Planificateur</span> et le
   <span class="ui">Superviseur</span> (des employés).
7. Cliquez sur <span class="ui">Créer le bon de travail</span>.

Le bon naît au statut <span class="statut">Brouillon</span>. Les bons de maintenance préventive sont
créés **par la plateforme** : voir [Maintenance préventive](maintenance-preventive.md).

## Prévu et réel

Un bon de travail se lit en deux phases, chacune avec ses onglets :

- <span class="ui">Plan</span> (phase <span class="statut">Prévu</span>) : ce qu'on compte faire ;
- <span class="ui">Réel</span> (phase <span class="statut">Réel</span>) : ce qui s'est réellement passé.

Chaque onglet contient les **tâches** (les étapes), puis trois sous-onglets : **Intervenants**,
**Matériaux** et **Outils**. Ces onglets n'existent qu'une fois le bon créé.

**À l'approbation du bon, le plan est copié dans le réel.** Les étapes, les intervenants, les matériaux
et les outils prévus deviennent le point de départ de l'onglet <span class="ui">Réel</span>, que vous
corrigez ensuite avec ce qui a été fait (heures réellement travaillées, pièces réellement utilisées). Le plan
reste intact : l'écart entre les deux se lit toujours.

### Les tâches

Une **tâche** est une étape du bon (par exemple « Remplacer la pompe de circulation », puis « Valider
un cycle d'essai »).

1. Dans l'onglet, cliquez sur <span class="ui">Ajouter une tâche</span>.
2. Saisissez ou générez son numéro, un titre, un numéro de séquence (<span class="ui">N° séq.</span>), les
   heures estimées, la description et, au besoin, un actif propre à cette étape (un composant de
   l'équipement).
3. Enregistrez. Marquez la tâche **terminée** (ou rouvrez-la) depuis la liste ; supprimez-la depuis son menu.

Une tâche ne peut pas contenir d'autres tâches.

### Intervenants, matériaux et outils

- **Intervenants** : <span class="ui">Ajouter un intervenant</span>, choisissez l'employé et les heures.
  Le même employé ne peut pas figurer deux fois dans une phase : ajoutez plutôt des heures.
- **Matériaux** : <span class="ui">Ajouter un matériau</span>, choisissez l'article et la quantité.
- **Outils** : <span class="ui">Ajouter un outil</span>, de la même façon.

Un article ne peut figurer qu'une fois par phase ; augmentez la quantité au lieu de le répéter.

## Statuts

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Brouillon</span> | Le bon est en préparation. | — (état de départ) |
| <span class="statut">Soumis</span> | Proposé pour approbation. | L'utilisateur qui détient le privilège de ce statut. |
| <span class="statut">Approuvé</span> | Autorisé ; le plan est copié dans le réel. | Idem. |
| <span class="statut">En cours</span> | Le travail a commencé. | Idem. |
| <span class="statut">En attente</span> | Suspendu (pièce manquante, équipement indisponible). | Idem. |
| <span class="statut">Terminé</span> | Le travail est fait. Définitif. | Idem. |
| <span class="statut">Annulé</span> | Abandonné. Définitif. Possible depuis tout statut non final. | Idem. |

```mermaid
stateDiagram-v2
    [*] --> Brouillon
    Brouillon --> Soumis
    Soumis --> Approuvé
    Approuvé --> En_cours
    En_cours --> En_attente
    En_attente --> En_cours
    En_cours --> Terminé
    Brouillon --> Annulé
    Soumis --> Annulé
    Approuvé --> Annulé
    En_cours --> Annulé
    En_attente --> Annulé
```

Changez le statut depuis l'onglet <span class="ui">Statut</span> de la fiche ou, dans la liste, avec
<span class="ui">Changer le statut</span>. Un statut non disponible n'est simplement pas proposé.

## Règles à connaître

- **Le travail ne démarre qu'après approbation** : on ne passe pas de <span class="statut">Brouillon</span>
  ou <span class="statut">Soumis</span> à <span class="statut">En cours</span>.
- **Un bon n'est jamais terminé sans avoir été démarré** : <span class="statut">Terminé</span> ne s'atteint
  que depuis <span class="statut">En cours</span>. C'est ce qui rend fiables les durées d'intervention.
- Le début réel et la fin réelle sont **horodatés par la plateforme** au passage en
  <span class="statut">En cours</span> (la première fois seulement : une suspension puis une reprise ne
  relance pas l'horloge) et en <span class="statut">Terminé</span>.
- **Le site est fixé à la création.**
- **Le plan est copié dans le réel une seule fois**, à l'approbation.
- Un intervenant ou un article ne peut figurer qu'une fois dans une même phase.

## Imprimer la fiche du bon de travail

Le bon à emporter sur le chantier s'imprime en PDF.

1. Ouvrez le bon, puis cliquez sur l'icône d'impression ou sur <span class="ui">Imprimer</span> dans le menu des actions.
2. Choisissez le rapport <span class="ui">Bon de travail</span>.
3. Indiquez la phase à imprimer : <span class="statut">Prévu</span> ou <span class="statut">Réel</span>.
4. Le PDF s'ouvre dans un nouvel onglet : étapes, matériaux, outils, intervenants et bloc de signature.

Dans la liste, le rapport <span class="ui">Bons de travail</span> imprime les lignes de la liste, dans
les filtres en vigueur, limitées par date d'échéance et par statut. Voir
[Export, impression et import](../prendre-en-main/export-impression-import.md).

:::note[Rapports livrés]
Les rapports sont des données de la plateforme : un administrateur les importe et les attribue à des
rôles. Si vous ne voyez pas le rapport, demandez-lui. Voir [Rapports](../administration/rapports.md).
:::

## Pour aller plus loin

- [Maintenance préventive](maintenance-preventive.md) : des bons créés automatiquement.
- [Actifs, emplacements et compteurs](actifs-emplacements-compteurs.md)
- [Main-d'œuvre](../main-doeuvre.md)
- Exemple : [Maintenance d'un laveur-désinfecteur](../scenarios/maintenance-d-un-laveur-desinfecteur.md)
