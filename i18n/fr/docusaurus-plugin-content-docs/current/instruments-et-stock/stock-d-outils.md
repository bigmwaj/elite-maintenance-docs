---
sidebar_position: 6
title: "Stock d'outils (instruments et kits)"
description: "Savoir quels instruments et quels kits sont dans quel magasin, lesquels sont sortis, lesquels sont réservés pour une période."
---

# Stock d'outils (instruments et kits)

À 6 h, le bloc 4 doit avoir ses trois plateaux de chirurgie orthopédique. Combien en reste-t-il à l'arsenal ?
Lesquels sont déjà promis à une autre salle cet après-midi ? Le **stock d'outils** répond. C'est le miroir du
[stock d'articles](stock-d-articles.md) pour les articles de type <span class="ui">Outil</span> et
<span class="ui">Kit</span> : mêmes colonnes, même arithmétique, avec les règles propres aux instruments.

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Stock d'outils</span>.

:::note[Droits nécessaires]
Rôle Magasinier (`STD-STORE_KEEPER`) : `TOOL_STOCK_READ` pour consulter, `TOOL_STOCK_WRITE` pour enregistrer
des mouvements et fixer les coûts.
:::

## Stock d'articles et stock d'outils : deux stocks distincts

| | Stock d'articles | Stock d'outils |
|---|---|---|
| Ce qu'il contient | Les consommables (<span class="ui">Matériel standard</span>) | Les instruments et les kits |
| Ce qu'on compte | Une quantité | Des **exemplaires précis**, chacun avec son numéro |
| Stock négatif | **Permis** | **Interdit** |
| Réception | Automatique (réception acceptée) | Par la [demande d'entrée d'outils](entree-d-outils.md) |

Chaque écran refuse l'article de l'autre en le disant : un outil ne se déplace pas dans le stock d'articles, et
un matériel ne se déplace pas dans le stock d'outils.

## Le solde d'un outil

La fiche d'un solde (**site · magasin · article**) affiche le <span class="ui">Site</span>, le
<span class="ui">Magasin</span>, l'<span class="ui">Article</span> et son nom, puis :

- <span class="ui">En stock</span> : le nombre d'exemplaires enregistrés dans ce magasin ;
- <span class="ui">Disponible maintenant</span> : ce qui est libre **à cet instant** ;
- <span class="ui">Dernier mouvement</span>.

Il n'y a **pas de champ « Réservé »**, parce qu'un outil se réserve pour une **période** : « combien est
réservé ? » n'a pas de réponse sans préciser à quel moment. La fiche donne donc ce qui est libre maintenant ; les
réservations en cours sont dans l'onglet <span class="ui">Réservations</span>.
Il n'y a pas non plus de point de commande : on n'achète pas un instrument parce qu'un solde baisse.

Les onglets : <span class="ui">Outil</span> (le solde), <span class="ui">Casiers et emplacements</span>,
<span class="ui">Réservations</span> (avec la période de chaque réservation),
<span class="ui">Mouvements</span> et, pour un kit, <span class="ui">Composition</span> (sa définition, en lecture
seule). Les boutons de l'en-tête : <span class="ui">Coûts</span>, <span class="ui">Enregistrer un mouvement</span>
et <span class="ui">Actions de réservation</span>.

Le solde est tenu **par article**, et le nombre « en stock » est le nombre d'outils réellement enregistrés dans
le magasin. La quantité d'un solde d'outils ne s'ajuste donc pas : on enregistre ou on retire un outil.

## Les mouvements

Cliquez sur <span class="ui">Enregistrer un mouvement</span>. Quatre types seulement sont offerts :

| Type | Ce qu'il fait | Particularités |
|---|---|---|
| <span class="ui">Sortie</span> | L'outil quitte le magasin (parti en salle d'opération, en service). | Choisissez les outils dans le tableau, indiquez le **Lieu de destination** et la référence. Les outils sont alors enregistrés dans le magasin « Sorti du magasin » du site. |
| <span class="ui">Retour</span> | L'outil revient dans un magasin. | Choisissez la **sortie** qu'il retourne : la référence s'y reprend, et seuls les outils sortis sous cette référence sont acceptés. |
| <span class="ui">Transfert</span> | L'outil change de magasin ou de casier. | Pas de référence. |
| <span class="ui">Réservation</span> | On met des outils de côté pour une période. | Voir ci-dessous. |

Il n'y a **pas de « Réception »** ici : un outil naît à sa réception, par la demande d'entrée d'outils, ou
par la création d'un kit. Il n'y a pas non plus d'ajustement.

Les champs : <span class="ui">Site</span> (choisi d'abord), <span class="ui">Type de mouvement</span>,
l'<span class="ui">Article</span>, le magasin d'origine, la destination (avec le casier si le magasin en a),
la <span class="ui">Référence</span>, des <span class="ui">Notes</span>. Les **outils** à déplacer se cochent
dans un tableau : le nombre d'outils cochés **est** la quantité ; il n'y a donc pas de champ de quantité
(sauf pour une réservation par quantité).

Les mêmes lieux interdits que pour le stock d'articles s'appliquent : les magasins « Sorti du magasin » et
« Ajouté au kit » ne se choisissent pas à la main (voir [Magasins et casiers](magasins-et-casiers.md)). Un
retour ne se fait pas dans un magasin d'un autre site que l'outil.

### Ce que la plateforme exige d'un outil qui bouge

- **Il doit exister** et être nommé : un outil inexistant ou nommé deux fois est refusé.
- Les outils d'un même mouvement doivent être **du même article** et **du même magasin**.
- Il doit **être disponible** : pas déjà sorti, pas réformé, pas hors service s'il s'agit d'une sortie
  (voir [Outils](outils.md)).
- Un outil **retenu** par une prise en charge de retraitement ne bouge que sous la référence de cette
  prise en charge (voir [Outils](outils.md)).
- Un outil **dans un kit** ne bouge que par le plan de ce kit (voir [Kits](kits.md)).
- Un kit qui n'est pas en service ne peut pas être sorti ; un kit démantelé ne bouge plus.

Contrairement aux consommables, **le stock d'outils ne devient jamais négatif** : on ne sort pas ce qui n'existe
pas.

## Les réservations d'outils

Un instrument se réserve **pour une période** : le plateau de la salle 3, de 7 h à 15 h jeudi. Une
réservation s'enregistre avec le type <span class="ui">Réservation</span>.

1. Choisissez le site, le type <span class="ui">Réservation</span>, l'article, le magasin.
2. Indiquez la **période** : <span class="ui">Du</span>, <span class="ui">Du (heure)</span>,
   <span class="ui">Au</span>, <span class="ui">Au (heure)</span>. Elle est obligatoire et ne peut pas se
   terminer avant son début.
3. Saisissez la **référence** (la chirurgie, la demande de mise à disposition).
4. Choisissez entre deux formes :
   - une **quantité** : trois pinces sont mises de côté ; le magasin décide lesquelles sortiront ;
   - ou cochez <span class="ui">Réserver des outils précis</span> et cochez les outils : le nombre d'outils
     est la quantité, et **seuls ces outils** pourront servir à cette réservation.
5. Cliquez sur <span class="ui">Enregistrer</span>.

Un outil réservé nommément ne peut pas l'être deux fois pour une même période. Une réservation ne peut pas
nommer à la fois une quantité et des outils.

### Sortir sur une réservation

Dans une sortie, le champ <span class="ui">Réservation disponible</span> (facultatif) propose les réservations
ouvertes du magasin : la choisir reprend la référence **et la période**, et la sortie n'est acceptée que pour
des outils de cette réservation. Laisser « Sortir sur le stock libre » sort ce qui est libre maintenant.

### Annuler, clôturer, nettoyer

- <span class="ui">Annuler la réservation</span> : seule une réservation où **rien** n'est sorti peut être
  annulée. Toute la quantité redevient disponible.
- <span class="ui">Clôturer la réservation</span> : le reste redevient disponible, ce qui est déjà sorti
  reste enregistré.
- <span class="ui">Voir les outils réservés</span> (par ligne) : montre les outils nommés. Une réservation par
  quantité le dit : « le magasin décide lesquels sortent ».
- Le bouton <span class="ui">Nettoyer les réservations expirées</span> de la liste annule toute réservation dont
  la période est écoulée **et sur laquelle rien n'est sorti**. Celles dont des outils sont encore dehors restent
  ouvertes : à vous de les clôturer.

Une réservation par quantité qui ne trouve pas assez d'outils disponibles est refusée (« seul X est
disponible »).

## Les coûts

Même fenêtre que pour le stock d'articles (<span class="ui">Coûts du stock</span> : <span class="ui">Méthode de
coût</span> — <span class="ui">Dernier coût</span>, <span class="ui">Coût standard</span>,
<span class="ui">Coût moyen</span> —, <span class="ui">Coût unitaire standard</span>, et en lecture seule le
dernier coût, sa date et le coût moyen). Le dernier coût d'un outil se fixe à la comptabilisation de sa ligne
d'entrée, à partir de son prix unitaire. **Un kit n'a pas de coût propre** : la section n'est pas offerte. Le
coût moyen n'est pas encore calculé. Voir la section « Les coûts » de [Stock d'articles](stock-d-articles.md).

## Le registre

L'onglet <span class="ui">Mouvements</span> garde chaque mouvement : date, type, magasins d'origine et de
destination, les **outils** concernés, la référence, la quantité avant et la quantité. Il est définitif.

## Créer un kit

Le bouton <span class="ui">Créer un kit</span> de la liste ouvre la même fenêtre que sur la liste des outils.
Voir [Kits](kits.md).

## Pour aller plus loin

- [Outils](outils.md) : la fiche d'un exemplaire.
- [Entrée d'outils](entree-d-outils.md) : comment les outils reçus entrent en stock.
- [Ordres de transfert](../mise-a-disposition/ordres-de-transfert.md) : les mouvements de la mise à disposition.
