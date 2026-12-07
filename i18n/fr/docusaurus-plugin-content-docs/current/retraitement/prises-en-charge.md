---
sidebar_position: 3
title: "Les prises en charge"
description: "Ouvrir une prise en charge, y collecter les instruments, la préparer, la démarrer, la terminer et la clôturer, avec les règles de chaque changement de statut."
---

# Les prises en charge

Les plateaux sales sont arrivés à l'URDM. Une **prise en charge** est le dossier de travail qui assure les instruments d'un magasin, **de leur collecte à la fin de leur traitement**. Elle réunit les instruments, les trie en groupes, suit les opérations faites et garde l'historique.

Le menu est <span class="ui">Retraitement</span> › <span class="ui">Prises en charge</span>.

## Avant de commencer

:::note[Droits nécessaires]
- Consulter : `REPROCESSING_ORDER_READ`. Créer et modifier : `REPROCESSING_ORDER_WRITE`.
- Chaque changement de statut exige le droit du statut visé : `REPROCESSING_ORDER_STATUS_IN_PREPARATION`, `_STARTED`, `_COMPLETED`, `_CLOSED`, `_CANCELLED`.
- Rôle livré : **Opérateur de retraitement**. Il détient aussi les droits d'inventaire que ses actions appellent (modifier des outils, déplacer du stock d'outils, passer un kit hors service, le désassembler).
:::

Il faut aussi qu'au moins une **gamme de partition** active existe : c'est la gamme de collecte. Voir [Les gammes de retraitement](./gammes.md).

## Ouvrir une prise en charge

Deux chemins mènent au même résultat.

**Depuis un avis.** Sur un avis <span class="statut">Ouvert</span>, cliquez sur <span class="ui">Créer une prise en charge</span>. Le site, le magasin et le casier de l'avis sont repris, et l'avis est rattaché (voir [Les avis](./avis.md)).

**Directement.**
1. Cliquez sur <span class="ui">Nouvelle prise en charge</span>.
2. Choisissez le <span class="ui">Site</span> et le <span class="ui">Magasin</span>.
3. Si le magasin a des casiers, choisissez le <span class="ui">Casier / Emplacement</span> (obligatoire) : c'est l'**emplacement de la prise en charge**, celui d'où viendront les instruments.
4. Choisissez la <span class="ui">Gamme de collecte</span> : une gamme de partition active. Elle peut aussi se choisir plus tard, tant qu'on est en collecte.
5. Ajoutez au besoin une <span class="ui">Description</span> (1 000 caractères) puis cliquez sur <span class="ui">Créer la prise en charge</span>.

La prise en charge naît <span class="statut">En collecte</span>, avec son premier groupe **G1** (« Tous les instruments »), qui rassemble tout ce qu'on collecte.

Directement créée, elle ne rattache aucun avis : faites-le depuis l'onglet <span class="ui">Avis</span>.

:::warning[Une seule prise en charge en collecte par magasin]
Si le magasin en a déjà une en collecte, la création est refusée et le message nomme celle qui existe. Terminez la collecte de celle-là (passez-la <span class="statut">En préparation</span>) ou travaillez dedans.
:::

Le site et le magasin se **fixent à la création**. Un magasin système (virtuel, ou celui des kits) est refusé.

## La fiche et ses onglets

| Onglet | Contenu |
|---|---|
| <span class="ui">Prise en charge</span> | L'en-tête : site, magasin, casier, gamme de collecte, description, statut, et les dates de démarrage, de fin et de clôture. |
| <span class="ui">Groupes et instruments</span> | L'arbre des groupes, les instruments, les opérations. C'est l'écran de travail ([Groupes et exécution](./groupes-et-execution.md)). |
| <span class="ui">Avis</span> | Les avis rattachés (numéro, origine, statut, date). Bouton <span class="ui">Rattacher des avis</span> en collecte. |
| <span class="ui">Tâches de suivi</span> | Voir [Les tâches de suivi](./taches-de-suivi.md). |
| <span class="ui">Documents</span> et <span class="ui">Notes</span> | Pièces jointes et commentaires de la prise en charge : bon de cycle de laveur, photos, instructions du chef d'unité. |
| <span class="ui">Statut</span> | Le statut actuel et son historique ; c'est aussi par là qu'on le change. |

L'impression passe par le bouton d'impression de l'en-tête (voir [Rapports, tableaux de bord et notifications](./rapports-et-indicateurs.md)).

## Collecter les instruments

La collecte n'est possible que tant que la prise en charge est <span class="statut">En collecte</span>. Ouvrez l'onglet <span class="ui">Groupes et instruments</span>.

### Ajouter des instruments choisis

1. Cliquez sur <span class="ui">Ajouter un instrument</span>.
2. La fenêtre liste les **outils et les kits** de l'emplacement de la prise en charge (le magasin, et le casier s'il y en a un). Cherchez par numéro ou description, filtrez par <span class="ui">Type</span> (<span class="ui">Kits</span> ou <span class="ui">Outils isolés</span>) ou par casier.
3. Cochez les instruments (ou <span class="ui">Tout sélectionner (liste affichée)</span>) puis cliquez sur <span class="ui">Ajouter la sélection</span>.

Un instrument déjà retenu par une autre prise en charge ou un autre processus est listé avec <span class="ui">Retenu par</span> mais ne peut pas être choisi. Ceux déjà dans la prise en charge ne sont pas reproposés.

### Tout ajouter d'un coup

Cliquez sur <span class="ui">Ajouter tous les instruments de l'emplacement courant</span>. La plateforme ajoute tout ce qui peut l'être et indique « n instruments ajoutés, m ignorés ». Sont ignorés, sans arrêter les autres : les outils réformés ou mis au rebut, les kits sans contenant, les instruments retenus ailleurs.

### Ce que la plateforme vérifie

- L'outil ou le kit doit se trouver **dans le magasin de la prise en charge** et, si elle indique un casier, **dans ce casier**.
- **Un outil qui est dans un kit n'est pas ajouté seul** : il suit son kit.
- Un instrument ne peut être que dans **une** prise en charge non terminée.
- Seuls les outils et les kits se retraitent.
- Un **kit sans contenant est refusé** : le contenant est l'outil qui sert de boîte au kit. Remettez-le dans le kit par la préparation du kit ([Les kits](../instruments-et-stock/kits.md)).

### Ce qui arrive aux kits

Un kit entre **avec tous les outils qu'il contient**, le contenant marqué. Un kit qui est en service (assemblé ou opérationnel) passe <span class="statut">Hors service</span> avec un mémo qui nomme la prise en charge ; il le reste ensuite, même après le retraitement : rien ne le remet en service automatiquement. Un kit qui n'est pas en service (jamais assemblé, déjà désassemblé, déjà hors service) garde son statut. Un outil seul garde le sien.

Dans l'arbre, le chevron d'un kit en déplie le contenu. Les boutons de détail d'une ligne ouvrent la fiche de l'article et les photos de l'outil, si vous avez le droit de lire les articles et les outils.

### Retirer un instrument

Dans le menu de la ligne, <span class="ui">Retirer</span> (confirmer) enlève un instrument d'une prise en charge **en collecte ou en préparation**, depuis un groupe en attente. Un kit s'enlève avec ses outils ; on ne retire jamais un outil d'un kit assemblé seul. La retenue est levée.

## Passer la prise en charge en préparation

Quand tout est rassemblé, ouvrez le changement de statut (menu <span class="ui">Changer le statut</span> ou onglet <span class="ui">Statut</span>) et choisissez <span class="statut">En préparation</span>.

Conditions, vérifiées avant tout changement :
- **au moins un instrument** a été collecté ;
- la **gamme de collecte** est choisie et c'est une gamme de partition active.

Ce que fait la plateforme :
1. Si la gamme de collecte trie selon <span class="ui">Lavage manuel recommandé</span>, les **kits assemblés de G1 sont d'abord désassemblés** (chacun à part dans l'inventaire : en cas d'interruption, un nouvel essai ne refait que ce qui reste).
2. G1 suit alors la gamme de collecte et est **partitionné** : un groupe enfant par valeur rencontrée (par exemple <span class="ui">Lavage manuel</span> et <span class="ui">Lavage en machine</span>), chacun avec la gamme que la partition lui désigne. G1 devient <span class="statut">Partitionné</span>.

Les groupes, leurs gammes et les déplacements d'instruments se règlent ensuite ([Groupes et exécution](./groupes-et-execution.md)).

## Démarrer

Statut <span class="statut">Démarrée</span>, depuis <span class="statut">En préparation</span>.

Conditions : au moins un instrument ; **chaque groupe qui contient des instruments suit une gamme active** (sinon la plateforme nomme le groupe fautif).

Effets : la date de démarrage est enregistrée ; les groupes laissés vides sont supprimés ; chaque groupe sur une gamme de traitement reçoit **une copie des opérations** de sa gamme (modifier la gamme plus tard ne change pas ce groupe) ; le groupe de notification est prévenu (<span class="ui">Prise en charge de retraitement démarrée</span>).

## Terminer

Statut <span class="statut">Terminée</span>, depuis <span class="statut">Démarrée</span>.

Condition : **tous les groupes ont fini** (<span class="statut">Terminé</span> ou <span class="statut">Partitionné</span>). Sinon la plateforme nomme le premier groupe qui n'a pas fini sa gamme.

Effets : la date de fin est enregistrée ; **les retenues sont levées** et les instruments sont libres pour une autre prise en charge ; le groupe de notification est prévenu.

## Clôturer

Statut <span class="statut">Clôturée</span>, depuis <span class="statut">Terminée</span>.

Condition : **aucune tâche de suivi n'est encore à faire** (« la prise en charge ne peut pas être clôturée : n tâche(s) de suivi sont encore ouvertes »). Les tâches faites ou annulées ne bloquent pas. Effet : la date de clôture est enregistrée. Une prise en charge clôturée ne change plus.

## Annuler

Statut <span class="statut">Annulée</span>, depuis <span class="statut">En collecte</span> ou <span class="statut">En préparation</span> **seulement**. Le **motif est obligatoire**. Les retenues sont levées ; un kit passé <span class="statut">Hors service</span> le reste.

## Modifier une prise en charge

- La **description** se modifie jusqu'à la clôture ou l'annulation.
- Le **casier** et la **gamme de collecte** se modifient seulement en collecte.
- Le **site** et le **magasin** ne changent jamais.

Pour un changement de la gamme de collecte, G1 suit la nouvelle gamme.

## Statuts

| Statut | Signification | Ce qu'on y fait |
|---|---|---|
| <span class="statut">En collecte</span> | On rassemble les instruments dans G1. | Ajouter et retirer des instruments, rattacher des avis, choisir casier et gamme de collecte. |
| <span class="statut">En préparation</span> | G1 est trié en groupes. | Créer, renommer, supprimer des groupes, choisir leurs gammes, déplacer des instruments. |
| <span class="statut">Démarrée</span> | Les gammes s'exécutent. | Exécuter les opérations, partitionner les groupes qui suivent une gamme de partition. |
| <span class="statut">Terminée</span> | Tous les groupes ont fini ; instruments libérés. | Traiter les tâches de suivi. |
| <span class="statut">Clôturée</span> | Dossier fermé. | Consulter. |
| <span class="statut">Annulée</span> | Abandonnée avant démarrage. | Consulter. |

```mermaid
stateDiagram-v2
  state "En collecte" as Collecte
  state "En préparation" as Preparation
  state "Démarrée" as Demarree
  state "Terminée" as Terminee
  state "Clôturée" as Cloturee
  state "Annulée" as Annulee
  [*] --> Collecte
  Collecte --> Preparation
  Collecte --> Annulee
  Preparation --> Demarree
  Preparation --> Annulee
  Demarree --> Terminee
  Terminee --> Cloturee
```

## Règles à connaître

- **Les retenues** : voir [Le cycle de retraitement](./apercu.md). Elles se placent à l'ajout et se lèvent au retrait, à la fin ou à l'annulation.
- **Tout ou rien à l'ajout** : si les retenues ne peuvent pas toutes être posées, rien n'est ajouté.
- **Un changement refusé à moitié se reprend** : les opérations d'inventaire (désassemblage, déplacement) sont enregistrées une par une ; relancer ne refait que ce qui reste.
- Une prise en charge peut s'imprimer, s'exporter et se filtrer comme les autres listes ; la liste propose l'action **Démarrer, terminer, clôturer ou annuler** sur chaque ligne.

## Pour aller plus loin

- [Groupes et exécution des gammes](./groupes-et-execution.md)
- [Les tâches de suivi](./taches-de-suivi.md)
- [Les gammes de retraitement](./gammes.md)
- [Les kits](../instruments-et-stock/kits.md)
- [Les outils](../instruments-et-stock/outils.md)
