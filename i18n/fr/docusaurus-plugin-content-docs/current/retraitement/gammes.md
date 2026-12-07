---
sidebar_position: 6
title: "Les gammes de retraitement"
description: "Concevoir les gammes que suivent les groupes d'instruments (gammes de partition et gammes de traitement) et connaître les six gammes livrées."
---

# Les gammes de retraitement

À l'URDM, la façon de retraiter est écrite : tremper, laver, rincer, charger le laveur-désinfecteur, conditionner. Cette procédure, c'est une **gamme** : la suite d'opérations que suit un groupe d'instruments, ou la règle qui répartit un groupe en sous-groupes. La plateforme n'invente pas vos procédures ; elle les suit, étape par étape, et garde qui a fait quoi.

Le menu est <span class="ui">Retraitement</span> › <span class="ui">Gammes</span>. **Les gammes sont communes à tous les sites** : une gamme se conçoit une fois et sert partout.

## Avant de commencer

:::note[Droits nécessaires]
Consulter : `REPROCESSING_ROUTINE_READ`. Créer et modifier : `REPROCESSING_ROUTINE_WRITE`. Rôles livrés : **Opérateur de retraitement** et administrateur.
:::

## Les deux sortes de gammes

| | Gamme de **partition** | Gamme de **traitement** |
|---|---|---|
| Rôle | Trier un groupe en sous-groupes. Elle ne fait rien d'autre. | Dire quelles opérations faire, dans l'ordre. |
| Contient | Un **critère** de partition et **une gamme suivante par valeur** du critère. | Une liste **linéaire d'opérations** (au moins une). |
| Sert à | La gamme de collecte d'une prise en charge, et au partitionnement d'un groupe. | Ce que suit un groupe pendant l'exécution. |

La **sorte** se choisit à la création et ne change plus.

### Les critères d'une gamme de partition

| Critère | Valeurs, pour chacune desquelles il faut une gamme suivante | Particularité |
|---|---|---|
| <span class="ui">Lavage manuel recommandé</span> | <span class="ui">Lavage manuel</span> et <span class="ui">Lavage en machine</span> | Se lit sur l'article de chaque outil. Les **kits assemblés sont d'abord désassemblés** pour trier leurs outils un à un. |
| <span class="ui">Type d'instrument (kit / outil)</span> | <span class="ui">Kits</span> et <span class="ui">Outils</span> | Rien n'est désassemblé : les kits restent entiers. |

### Les trois types d'opérations d'une gamme de traitement

| Type | Quand on l'exécute |
|---|---|
| <span class="ui">Standard</span> | « Faite et horodatée, rien ne bouge » : trempage, lavage, séchage, inspection… |
| <span class="ui">Déplacement</span> | Déplace le groupe vers un magasin et un casier choisis **au moment de l'exécution**. |
| <span class="ui">Désassemblage</span> | Démonte tous les kits assemblés du groupe. |

## Les six gammes livrées

Elles portent le préfixe `STD-` : c'est ainsi qu'on les distingue de celles que vous ajoutez.

| Code | Libellé | Sorte | Contenu |
|---|---|---|---|
| `STD-SOAKING` | Trempage | Partition, critère <span class="ui">Type d'instrument (kit / outil)</span> | <span class="ui">Kits</span> → `STD-KIT-SOAKING` ; <span class="ui">Outils</span> → `STD-TOOL-SOAKING` |
| `STD-KIT-SOAKING` | Trempage des kits | Traitement | 1. Ouvrir le kit ; 2. Ajouter le produit de trempage |
| `STD-TOOL-SOAKING` | Trempage des outils | Traitement | 1. Placer les outils dans un bac de trempage ; 2. Asperger le contenu du bac avec du XYZ ; 3. Couvrir le bac |
| `STD-REPROCESSING` | Retraitement | Partition, critère <span class="ui">Lavage manuel recommandé</span> | <span class="ui">Lavage manuel</span> → `STD-MANUAL-CLEANING` ; <span class="ui">Lavage en machine</span> → `STD-MACHINE-CLEANING` |
| `STD-MANUAL-CLEANING` | Lavage manuel | Traitement | 1. Placer les instruments dans le bac de lavage manuel |
| `STD-MACHINE-CLEANING` | Lavage en machine | Traitement | 1. Charger les instruments dans le laveur-désinfecteur ; 2. Fermer la laveur-désinfecteur ; 3. Programmer le laveur-désinfecteur pour 2 heures ; 4. Démarrer la laveur-désinfecteur |

Toutes leurs opérations sont de type <span class="ui">Standard</span>. Ce sont des **points de départ** : « XYZ » est un produit à remplacer par le vôtre, et aucune n'inclut de déplacement ni de séchage. Vous pouvez les adapter à vos procédures, ou plutôt créer les vôtres à côté ; la plateforme ne retouche pas ce que vous avez modifié.

Un chemin typique : collecte avec `STD-REPROCESSING` → G1 se scinde en un groupe de lavage manuel et un groupe de lavage en machine. Autre chemin : collecte avec `STD-SOAKING` → un groupe de kits et un groupe d'outils, chacun à son trempage.

## Créer une gamme

1. Cliquez sur <span class="ui">Nouvelle gamme</span>.
2. Saisissez le <span class="ui">Code</span> (ou cliquez sur <span class="ui">Générer le code</span>, ou laissez la plateforme le générer), le <span class="ui">Libellé</span> (obligatoire) et la <span class="ui">Description</span>. Choisissez la <span class="ui">Sorte</span>. Le code et la sorte ne changent plus après la création.
3. Cochez ou non **Actif**.
4. **Gamme de traitement** : onglet <span class="ui">Opérations</span>.
   1. Cliquez sur <span class="ui">Ajouter une opération</span>.
   2. Renseignez le <span class="ui">Libellé</span>, le <span class="ui">Type</span>, les <span class="ui">Minutes prévues</span> et les <span class="ui">Instructions</span> (lues par l'opérateur derrière le (i)).
   3. Cliquez sur <span class="ui">Appliquer à la liste</span>.
   4. Réordonnez avec les flèches <span class="ui">Monter</span> / <span class="ui">Descendre</span> : **l'ordre de la liste est l'ordre d'exécution**, strictement linéaire.
5. **Gamme de partition** : onglet <span class="ui">Partition</span>. Choisissez le <span class="ui">Critère de partition</span>, puis, pour chaque valeur, la <span class="ui">Gamme suivante pour : …</span>. Changer le critère efface les gammes déjà choisies.
6. Cliquez sur <span class="ui">Créer la gamme</span>.

La plateforme vérifie avant l'enregistrement : une gamme de traitement a au moins une opération, chaque opération un libellé, chaque valeur du critère une gamme suivante. Appliquez ou annulez l'opération en cours de modification avant d'enregistrer.

### Les gammes suivantes d'une partition

La gamme suivante d'une valeur doit être **active**, ne peut pas être la gamme elle-même, et aucune chaîne de gammes de partition ne doit ramener à la gamme qu'on enregistre. Une gamme de partition peut désigner une autre gamme de partition (on re-trie le sous-groupe) ou une gamme de traitement.

## Traductions : ce que l'opérateur lit

Chaque gamme a un titre et une description **par langue** (onglet **Affichage**), et chaque opération son titre et ses instructions. Sans traduction dans la langue de l'utilisateur, il lit le libellé et les instructions saisis plus haut. Un opérateur francophone lit donc « Lavage en machine » même si le libellé est écrit en anglais.

## Désactiver ou supprimer

- Pour retirer une gamme du choix, décochez **Actif** : elle n'est plus proposée.
- On ne **supprime** pas une gamme qu'un groupe suit ou qu'une partition désigne : la plateforme refuse. Désactivez-la.
- **Un groupe qui suit une gamme désactivée** empêche de démarrer sa prise en charge (la plateforme nomme le groupe et la gamme) ; choisissez-lui une autre gamme en préparation.
- Modifier une gamme ne change pas les groupes **déjà démarrés** : leurs opérations sont une copie faite au démarrage.

## Concevoir une gamme pour un laveur-désinfecteur ou un autoclave

La plateforme **ne modélise pas les machines**. Il n'y a pas d'objet « laveur » dans la gamme, pas de cycle programmé ni de lecture de la machine. Écrivez ce qui est **fait** par l'opérateur et laissez la preuve dans les pièces jointes.

1. **Une opération par geste** : « Charger les instruments dans le laveur-désinfecteur », « Choisir le programme », « Démarrer le cycle », « Décharger et inspecter ». Elles sont toutes de type <span class="ui">Standard</span> : on les coche l'une après l'autre.
2. **Le temps** : mettez les <span class="ui">Minutes prévues</span> de l'opération (par exemple 120 pour le cycle), pour que l'équipe voie l'ordre de grandeur.
3. **Les consignes** : mettez dans les <span class="ui">Instructions</span> le programme à choisir, la charge maximale, la température à vérifier.
4. **Les déplacements** : si après le cycle le groupe change de salle (de la zone sale à la zone propre, vers l'emballage), ajoutez une opération <span class="ui">Déplacement</span> : l'opérateur choisira le magasin et le casier d'arrivée au moment de la faire.
5. **Les preuves** : le ticket de cycle, la photo de l'écran et le numéro de charge se joignent à la prise en charge (onglet <span class="ui">Documents</span>) ; une remarque sur la charge se note sur le groupe (<span class="ui">Notes</span>). Un cycle non conforme devient une [tâche de suivi](./taches-de-suivi.md).

L'entretien de la machine elle-même est un autre sujet : la machine est un actif de la maintenance, sans lien automatique avec la gamme. Voir [Maintenance d'un laveur-désinfecteur](../scenarios/maintenance-d-un-laveur-desinfecteur.md).

## Règles à connaître

- Une gamme de traitement n'a pas de critère ni de gammes suivantes ; une gamme de partition n'a pas d'opérations.
- Un déplacement **ne désigne aucun magasin dans la gamme** : il se choisit à l'exécution.
- Une gamme est commune à tous les sites : aucune restriction par site.
- La gamme de collecte d'une prise en charge doit être une gamme de partition active.

## Pour aller plus loin

- [Les prises en charge](./prises-en-charge.md)
- [Groupes et exécution des gammes](./groupes-et-execution.md)
- [Mise en service du retraitement](../mise-en-service/retraitement-et-mise-a-disposition.md)
