---
sidebar_position: 1
title: "Du bloc au retraitement"
description: "Parcours complet dans un hôpital, d'une chirurgie terminée au retour des kits au bloc."
---

# Du bloc au retraitement

Au bloc opératoire, une chirurgie vient de se terminer. Les instruments utilisés, rassemblés en kits et en outils isolés, sont sales : ils doivent rejoindre l'URDM, être retraités, puis revenir au bloc pour la prochaine intervention. Ce parcours suit le cycle complet dans un hôpital.

:::info[Hôpital (intra-hospitalier)]
Ce scénario suppose un seul site et un seul magasin fixe actif. Pour un centre de retraitement, voir [Le retour d'un établissement](./centre-retour-d-un-etablissement.md).
:::

## Les acteurs

- **L'infirmière-chef du bloc** (`STD-REPROCESSING_REQUESTER`) émet l'avis.
- **Le préposé de l'URDM** (`STD-REPROCESSING_OPERATOR`) mène la prise en charge.
- **Le répartiteur** (`STD-DISPATCHER`) approuve la demande de mise à disposition ; **le demandeur** (`STD-DISPATCH_REQUESTER`) la crée.

```mermaid
flowchart LR
  A[Avis émis] --> B[Prise en charge]
  B --> C[Collecte]
  C --> D[Préparation]
  D --> E[Démarrée]
  E --> F[Terminée]
  F --> G[Kits reconstitués]
  G --> H[Demande et ordre]
  H --> I[Livré au bloc]
```

## 1. Le bloc émet un avis

1. Ouvrez <span class="ui">Retraitement</span> › <span class="ui">Avis</span> et cliquez sur <span class="ui">Émettre un avis</span>.
2. Choisissez le site et le **magasin** où se trouvent les instruments sales. Si ce magasin a des casiers, indiquez le casier.
3. Cliquez sur <span class="ui">Émettre l'avis</span>. L'avis est <span class="statut">Ouvert</span>.

Les personnes du groupe `STD-NOTIF_REPROCESSING` reçoivent une notification. Voir [Avis de retraitement](../retraitement/avis.md).

## 2. L'opérateur crée la prise en charge

1. Ouvrez l'avis, cliquez sur <span class="ui">Créer une prise en charge</span> et confirmez. La prise en charge est créée <span class="statut">En collecte</span> et l'avis y est rattaché (statut <span class="statut">Rattaché</span>).
2. Autre voie : <span class="ui">Retraitement</span> › <span class="ui">Prises en charge</span> › <span class="ui">Nouvelle prise en charge</span>.

Il ne peut y avoir **qu'une prise en charge en collecte par magasin** : les avis suivants du même magasin s'y rattachent (<span class="ui">Rattacher des avis</span>, onglet <span class="ui">Avis</span>).

## 3. La collecte

La prise en charge a son premier groupe, G1, qui rassemble ce qui est collecté.

1. Choisissez la <span class="ui">Gamme de collecte</span> : une gamme de partition, par exemple le retraitement.
2. Dans l'onglet <span class="ui">Groupes et instruments</span>, cliquez sur <span class="ui">Ajouter un instrument</span>, ou sur <span class="ui">Ajouter tous les instruments de l'emplacement courant</span>.
3. Cochez les kits et les outils isolés, puis cliquez sur <span class="ui">Ajouter la sélection</span>.

:::warning[Ce que la plateforme refuse]
- Un instrument est dans **une seule prise en charge non terminée** à la fois.
- Un kit sans son contenant est refusé.
- Un kit en service (assemblé et opérationnel) qui entre en retraitement devient <span class="statut">Hors service</span> et le reste.
:::

Dès qu'un instrument est ajouté, il est **retenu** : tout mouvement de cet outil qui ne vient pas de la prise en charge est refusé, jusqu'à la fin ou au retrait.

## 4. La préparation

1. Quand tout est collecté, faites passer la prise en charge à <span class="statut">En préparation</span> (bouton de changement de statut de la liste ou de la fiche). Il faut au moins un instrument et la gamme de collecte.
2. Si la gamme de collecte scinde sur le lavage manuel, les kits assemblés du groupe sont **désassemblés** : leurs outils (sauf le contenant) vont dans le casier du kit, les consommables retournent en stock, le kit devient <span class="statut">Désassemblé</span>.
3. G1 est **partitionné** : des sous-groupes se créent selon les valeurs de la gamme (par exemple lavage manuel ou lavage en machine), chacun avec sa gamme.

Tant qu'ils sont en attente, vous pouvez déplacer un instrument d'un groupe à un autre en le glissant sur le groupe voulu (aide : <span class="ui">Glissez un instrument sur un autre groupe en attente pour le déplacer.</span>).

## 5. Le démarrage

Faites passer la prise en charge à <span class="statut">Démarrée</span>. La notification `RPR-ORDER-START` part au groupe de notification.

## 6. Les gammes : trempage, lavage

Chaque groupe suit sa gamme, opération par opération, strictement dans l'ordre. Sur chaque groupe, la liste des <span class="ui">Opérations</span> est un pas-à-pas : <span class="ui">Faite</span>, <span class="ui">En cours</span>, <span class="ui">À venir</span>.

- Pour une opération standard, cliquez sur <span class="ui">Marquer faite</span> : la plateforme note qui et quand.
- Pour un <span class="ui">Déplacement</span>, cliquez sur <span class="ui">Déplacer le groupe</span>, choisissez le magasin (et le casier) de destination : un transfert est enregistré pour chaque instrument.
- Pour un <span class="ui">Désassemblage</span>, cliquez sur <span class="ui">Désassembler les kits</span>.

Quand la dernière opération est faite, le groupe passe à <span class="statut">Terminé</span>. Voir [Groupes et exécution](../retraitement/groupes-et-execution.md).

:::tip[Un incident ?]
Un instrument manque, une pince est abîmée : ouvrez une tâche de suivi sur la prise en charge. Voir [Kit incomplet ou instrument perdu](./kit-incomplet-ou-instrument-perdu.md).
:::

## 7. La fin

1. Quand tous les groupes sont terminés, faites passer la prise en charge à <span class="statut">Terminée</span> (notification `RPR-ORDER-COMPLETE`) : les retenues sont levées.
2. Réglez les tâches de suivi : elles empêchent la **clôture** tant qu'elles ne sont pas faites ou annulées.
3. Faites passer la prise en charge à <span class="statut">Clôturée</span>.

## 8. Reconstituer les kits

Les kits désassemblés ne sont pas prêts. Suivez [Préparer un kit](./preparer-un-kit.md) pour chacun : plan, validation, sortie, mise en service. Le kit redevient <span class="statut">Opérationnel</span>.

## 9. Remettre au bloc

1. Le demandeur ouvre <span class="ui">Mise à disposition</span> › <span class="ui">Demandes</span> et crée une demande. Le site, le demandeur et le magasin fixe sont pré-remplis. Ajoutez les lignes (kits, outils, consommables) et soumettez-la.
2. Le répartiteur, depuis l'onglet <span class="ui">Réservations</span>, réserve le stock, puis **approuve** la demande. À l'approbation, la plateforme génère l'ordre.
3. L'ordre (<span class="ui">Mise à disposition</span> › <span class="ui">Ordres</span>) est <span class="statut">Planifié</span>. Sur chaque ligne, choisissez l'outil réel (avec le bouton de liste) et le casier d'origine ; avant la livraison, le casier de destination.
4. Faites passer l'ordre à <span class="statut">Préparé</span>, puis à <span class="statut">Livré</span> : les instruments sont dans leur casier de destination, la demande est <span class="statut">Terminée</span>.

Voir [Demandes](../mise-a-disposition/demandes.md) et [Ordres intra-hospitaliers](../mise-a-disposition/ordres-intra-hospitaliers.md).

## Pour aller plus loin

- [Aperçu du retraitement](../retraitement/apercu.md)
- [Gammes](../retraitement/gammes.md)
- [Rapports et indicateurs](../retraitement/rapports-et-indicateurs.md)
