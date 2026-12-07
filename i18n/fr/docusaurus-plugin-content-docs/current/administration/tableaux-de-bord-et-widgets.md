---
sidebar_position: 6
title: "Tableaux de bord et widgets"
description: "Concevoir les tableaux de bord que chaque rôle voit à l'ouverture, à partir d'une bibliothèque de widgets."
---

# Tableaux de bord et widgets

Le chef de l'URDM veut voir en arrivant combien de prises en charge sont en cours et combien de tâches de suivi sont en retard. Le magasinier veut voir les articles sous le seuil de réapprovisionnement. L'administrateur compose ces vues : les **tableaux de bord** montrés à chaque rôle, bâtis avec des **widgets**.

## Avant de commencer

:::note[Droits nécessaires]
Rôle **Administrateur de la plateforme**, ou `DASHBOARD_READ` et `DASHBOARD_WRITE` avec les privilèges de menu des écrans <span class="ui">Tableaux de bord</span> et <span class="ui">Widgets</span>. Le tableau de bord que chaque personne **consulte** ne demande pas ces droits : il suffit qu'un de ses rôles l'affiche.
:::

Écrans : <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Tableaux de bord</span> et <span class="ui">Widgets</span>.

## Comment ça marche

- Un **widget** est une pièce de la **bibliothèque** : un chiffre, une liste ou un indicateur. Il n'appartient à aucun tableau de bord.
- Un **tableau de bord** est une disposition de **sections**, dans lesquelles on **place** des widgets.
- Un même widget peut être placé sur autant de tableaux de bord que voulu.
- Un tableau de bord est **attribué à des rôles** : chaque personne voit un onglet par tableau de bord, tous ses rôles confondus.

:::warning[Modifier un widget le modifie partout]
Un widget est partagé. Le modifier change **tous** les tableaux de bord qui le placent, et un widget encore placé quelque part ne peut pas être supprimé. Pour une variante, créez un nouveau widget.
:::

## Les trois types de widgets

| Type | Ce qu'il montre | Source |
|---|---|---|
| <span class="ui">Métrique</span> | Un chiffre préparé d'avance par un service (articles sous le seuil, bons de travail ouverts…), avec son icône. | Une **métrique** que vous choisissez, et une portée : <span class="ui">Tous les sites</span>, <span class="ui">Mes sites</span> ou <span class="ui">Mon site par défaut</span>. |
| <span class="ui">Liste</span> | Les premières lignes d'un écran de liste (jusqu'à 50), avec les colonnes choisies. | Un <span class="ui">Écran de liste</span> et des critères. |
| <span class="ui">Indicateur clé</span> | Un chiffre calculé sur les lignes d'un écran, comparé à une cible. | Un écran, une <span class="ui">Mesure</span> (<span class="ui">Nombre</span>, <span class="ui">Somme</span>, <span class="ui">Moyenne</span>, <span class="ui">Minimum</span>, <span class="ui">Maximum</span> ou <span class="ui">Proportion (%)</span>), un champ mesuré, une <span class="ui">Cible</span>, un <span class="ui">Seuil d’alerte</span> et un <span class="ui">Seuil critique</span>. Il s'affiche <span class="statut">Conforme</span>, <span class="statut">À surveiller</span> ou <span class="statut">Critique</span>. |

### Créer un widget

1. Ouvrez <span class="ui">Widgets</span> et choisissez <span class="ui">Ajouter un widget</span>, ou, depuis la disposition d'un tableau de bord, <span class="ui">Nouveau widget…</span>.
2. Dans l'identification, saisissez le code (ou générez-le), le **nom** (pour les concepteurs) et, au besoin, une documentation qui n'est **jamais** montrée aux utilisateurs.
3. Choisissez le type, puis la source dans la section <span class="ui">Données</span>.
4. Dans la section d'affichage, saisissez le **titre** et la **description** en anglais et en français. La description s'affiche aux utilisateurs derrière une petite icône d'information : écrivez-la pour la personne qui lit le tableau de bord (ce qui est compté, pourquoi c'est important).
5. Enregistrez. L'onglet <span class="ui">Aperçu</span> montre le widget avec **vos** données.

### Les critères d'un widget de liste ou d'indicateur

<span class="ui">Critères…</span> ouvre la recherche avancée. Ce sont les mêmes critères que ceux des listes : ce que le widget compte est exactement ce que l'écran listerait avec ces filtres. Les jetons sont utilisables : `{today}`, `{today-7}` pour les dates, `{me}` pour une personne, `{mySite}` pour le site par défaut de **chaque lecteur**. Un jeton sans valeur (par exemple `{mySite}` pour quelqu'un sans site par défaut) ne correspond à **rien** plutôt que d'élargir le résultat. Pour un widget de liste, <span class="ui">Colonnes</span> choisit les colonnes (aucune : toutes), et <span class="ui">Lignes par page</span> limite le nombre de lignes.

### Chacun voit ses données

Un widget lit **les données de la personne qui le regarde** : s'il montre une liste qu'elle n'a pas le droit d'ouvrir, elle voit un cadenas (<span class="ui">Vous ne pouvez pas voir ces données</span>) au lieu des chiffres. Le sélecteur de métriques du concepteur n'offre que celles que **vous** pouvez lire : une métrique absente est une métrique pour laquelle vous manquez de droits.

Autres limites : un indicateur lit toutes les lignes mais est refusé au-delà de 5 000 lignes ; un widget de liste en montre 50 au plus.

## Concevoir un tableau de bord

1. Ouvrez <span class="ui">Tableaux de bord</span> et choisissez <span class="ui">Ajouter un tableau de bord</span>.
2. Saisissez le code, le nom et une <span class="ui">Position</span> (le plus petit vient en premier parmi les onglets), puis le titre en deux langues.
3. Enregistrez, puis ouvrez l'onglet <span class="ui">Disposition</span>.
4. Choisissez <span class="ui">Ajouter une section</span>. Une section a un titre facultatif, une **largeur** et un indicateur <span class="ui">Widgets compacts</span>.
5. Dans la section, choisissez <span class="ui">Placer un widget</span> et prenez-le dans la bibliothèque.
6. Ouvrez l'onglet <span class="ui">Rôles</span> du tableau de bord et cochez ceux qui doivent le voir (ou faites-le depuis l'onglet <span class="ui">Tableaux de bord</span> de chaque rôle).

### La largeur, en quarts

La page se divise en **quatre quarts**. Une section demande de **un à quatre quarts** de la largeur de la page (<span class="ui">Un quart</span>, <span class="ui">La moitié</span>, <span class="ui">Trois quarts</span>, <span class="ui">Toute la largeur</span>) ; elle occupe toute la largeur par défaut. Les sections plus étroites **partagent une rangée**. De même, un widget demande de un à quatre quarts **de sa section**, ce qui décide combien de widgets tiennent côte à côte. Chaque rangée est ensuite étirée sur toute la largeur : aucune colonne ne reste vide.

### Les sections compactes

Une section marquée <span class="ui">Widgets compacts</span> affiche ses widgets sur **une seule ligne** chacun (libellé et chiffre côte à côte). C'est le bon choix pour une bande de chiffres clés en haut de page ou une colonne latérale. Les widgets de type métrique des tableaux de bord livrés sont placés dans des sections compactes, avec l'icône de leur métrique.

Dans la disposition, chaque section se déplace (<span class="ui">Déplacer avant</span>, <span class="ui">Déplacer après</span>), se modifie ou se supprime ; chaque widget placé peut être modifié, ouvert dans la bibliothèque ou **retiré de la section** (il reste dans la bibliothèque). Une section vide n'occupe aucune place sur le tableau de bord.

### Copier un tableau de bord

La copie reprend les sections, l'emplacement des widgets et le nom, que vous pouvez changer ensuite. Les widgets sont **partagés, pas dupliqués**.

## Les traductions

Un widget, un tableau de bord et une section ont chacun un **nom** (pour les concepteurs) et des **traductions** de leur titre et de leur description, une par langue. Chaque utilisateur lit le texte de sa langue, sinon une autre, sinon le nom. Un widget indicateur peut en plus porter une unité traduite.

## Les tableaux de bord livrés

La plateforme livre des tableaux de bord pour chaque métier, sous des codes `STD-`. Parmi eux : <span class="ui">Retraitement</span> et <span class="ui">Mes signalements de retraitement</span>, <span class="ui">Mise à disposition</span> et <span class="ui">Mes demandes de mise à disposition</span>, <span class="ui">Instruments</span>, <span class="ui">Magasins</span>, <span class="ui">Outillage</span>, <span class="ui">Achats</span>, <span class="ui">Réception</span>, <span class="ui">Opérations de maintenance</span>, <span class="ui">Mon travail</span>, <span class="ui">Santé des actifs</span>, <span class="ui">Administration de la plateforme</span> et <span class="ui">Revue des comptes</span>. Chacun est attribué au rôle livré dont le métier le justifie ; l'Administrateur de la plateforme voit en plus tous les tableaux de bord de gestionnaires.

:::danger[Ne modifiez pas un tableau de bord ou un widget livré]
Les tableaux de bord et les widgets livrés sont **réécrits à chaque réapplication du script de mise en place** : toute modification que vous leur apportez est alors perdue, et un widget ou un tableau de bord que le script ne déclare plus est supprimé. Pour une variante, **créez vos propres éléments, sous vos propres codes**, sans le préfixe `STD-`. Seules les attributions de rôles sont uniquement ajoutées : retirer un rôle d'un tableau de bord livré dans le script ne le retire pas d'une base qui l'avait déjà.
:::

Un rôle voit les chiffres d'un tableau de bord si ses privilèges de lecture couvrent ce que les widgets lisent. Quand vous composez un tableau de bord pour un rôle, vérifiez que le rôle détient la lecture de chaque écran et de chaque métrique placés (voir [Utilisateurs et accès](./utilisateurs-et-acces.md)).

## Du côté du lecteur

Les utilisateurs retrouvent leurs tableaux de bord sous <span class="ui">Tableaux de bord</span>. Un onglet se charge à son ouverture seulement ; le bouton d'actualisation le relit.

## Pour aller plus loin

- [Tableau de bord (côté utilisateur)](../prendre-en-main/tableau-de-bord.md)
- [Utilisateurs et accès](./utilisateurs-et-acces.md)
- [Indicateurs de retraitement](../retraitement/rapports-et-indicateurs.md)
