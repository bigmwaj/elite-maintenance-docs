---
sidebar_position: 3
title: "Les notions clés"
description: "Site, magasin, casier, article, outil, kit, contenant, stock, réservation, blocage, statut et code — les mots de la plateforme."
---

# Les notions clés

Une dizaine de notions reviennent sur tous les écrans. Les comprendre une fois rend le reste de la
documentation — et de l'application — beaucoup plus simple. Le [Glossaire](../glossaire.md) les
reprend toutes par ordre alphabétique.

## Où sont les choses

### Le site

Un **site** est un établissement : un hôpital, ou un lieu d'un centre de retraitement. Presque tout
appartient à un site — un magasin, un outil, une prise en charge, une demande — et ce site ne change
plus une fois l'enregistrement créé. Chaque utilisateur a un **site par défaut**, que les formulaires
proposent d'office. En [mode hôpital](modes-d-installation.md), il n'y a qu'un site actif.

### Le magasin

Un **magasin** est un lieu où l'on range du matériel. Il en existe quatre types :

| Type | À quoi il sert |
|---|---|
| <span class="statut">Fixe</span> | Un lieu de rangement : le magasin central, l'unité de retraitement, un bloc. |
| <span class="statut">Mobile</span> | Un chariot ou un véhicule : le matériel y transite pendant un transport (centre de retraitement). |
| <span class="statut">Sorti du magasin</span> | Là où va ce qui est sorti du stock (consommé, remis). Ouvert automatiquement par la plateforme pour chaque site. |
| <span class="statut">Ajouté au kit</span> | Là où se trouve, comptablement, ce qui est à l'intérieur d'un kit. Ouvert automatiquement pour chaque site. |

Les deux derniers appartiennent à la plateforme : ils ne sont jamais proposés dans les mouvements que
vous faites à la main.

### Le casier (emplacement)

Un **casier** — l'écran dit « Casier / Emplacement » — est un emplacement précis dans un magasin :
une étagère, une salle, une zone de l'unité de retraitement, un bac. Un magasin peut avoir des casiers
ou non. Quand il en a, chaque mouvement de stock dit de quel casier part le matériel et dans quel
casier il arrive. Voir [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md).

## Ce qu'on range

### L'article

Un **article** est une entrée du catalogue : ce qu'est une chose, pas la chose elle-même. Il a un
**type** :

- <span class="statut">Matériel standard</span> — un consommable : compresses, sachets, produit de
  trempage. On le compte en quantité.
- <span class="statut">Outil</span> — un modèle d'instrument : « Pince de Kocher 14 cm ». Chaque
  exemplaire physique est un **outil**.
- <span class="statut">Kit</span> — un modèle de kit : sa **composition** (quels outils, quels
  consommables, en quelle quantité) et son **contenant**.
- <span class="statut">Service standard</span> — une prestation qu'on achète ; il n'est jamais en
  stock.

Voir [Les articles](../instruments-et-stock/articles.md).

### L'outil

Un **outil** est un instrument physique, identifié par son **numéro d'outil**, unique dans son site.
Il est d'un article de type Outil, se trouve dans un magasin (et un casier), et a un statut :
<span class="statut">Opérationnel</span>, <span class="statut">Hors service</span>… Voir
[Les outils](../instruments-et-stock/outils.md).

### Le kit et son contenant

Un **kit** physique est lui aussi un outil, d'un article de type Kit : il a son propre numéro. Il
**contient** des outils et des consommables, et il est rangé dans un **contenant** — la boîte ou le
plateau, lui-même un outil. Le contenant est ce qui identifie un kit, même désassemblé : **un kit sans
son contenant est une anomalie** que le retraitement refuse. Un kit a ses propres statuts —
<span class="statut">Non assemblé</span>, <span class="statut">Assemblé</span>,
<span class="statut">Opérationnel</span>, <span class="statut">Hors service</span>,
<span class="statut">Désassemblé</span>, <span class="statut">Démantelé</span>. Voir
[Les kits](../instruments-et-stock/kits.md).

## Le stock

### Deux stocks

La plateforme tient **deux stocks** qui fonctionnent de la même façon :

- le **stock d'articles**, pour les consommables, compté en quantité — il peut devenir négatif, car on
  déplace ce qui est réellement sur l'étagère, et la plateforme le signale ;
- le **stock d'outils**, pour les outils et les kits, où chaque exemplaire est nommé — il ne peut
  jamais être négatif.

Chaque **mouvement** (réception, sortie, transfert, ajustement, retour…) est inscrit dans l'historique
du stock, avec son auteur, sa date et sa **référence** — le code de la demande, de l'ordre ou de la
prise en charge qui l'a provoqué. Aucun module ne « détient » de stock à part : le retraitement et la
mise à disposition déplacent le stock de l'inventaire.

### La réservation

Une **réservation** met de côté du stock pour un usage futur — par exemple les kits qu'une demande du
bloc va emporter. Le stock réservé n'est plus disponible pour une autre demande.

### Le blocage

Un **blocage** est posé sur un outil ou un kit par une prise en charge de retraitement. Tant qu'il
dure, **aucun mouvement de cet instrument n'est accepté**, sauf ceux de la prise en charge elle-même.
C'est ce qui garantit qu'un instrument en cours de retraitement ne part pas au bloc par erreur. Le
blocage est levé quand la prise en charge est terminée ou annulée.

## La vie des enregistrements

### Le statut

La plupart des enregistrements ont un **statut** qui avance selon un enchaînement défini : une prise
en charge passe de <span class="statut">En collecte</span> à <span class="statut">En
préparation</span>, puis <span class="statut">Démarrée</span>, etc. L'onglet
<span class="ui">Statut</span> d'une fiche ne propose que les statuts suivants permis **et** que vos
rôles vous autorisent. Chaque changement est conservé dans l'historique, avec son auteur, sa date et
son mémo. Certains statuts sont posés par la plateforme elle-même (par exemple une demande
<span class="statut">Terminée</span> quand son matériel est livré).

### Le code

Chaque enregistrement important a un **code** lisible — `RPO000123` pour une prise en charge,
`DSR000045` pour une demande. Un bouton génère le prochain numéro, mais vous pouvez aussi taper le
vôtre. Les codes sont **numérotés par site** : deux sites peuvent avoir chacun leur `RPO000001`.

### Qui a fait quoi

Chaque enregistrement retient qui l'a créé et qui l'a modifié en dernier, et quand. Ce qui est fait
par la plateforme elle-même porte un acteur système.

## Pour aller plus loin

- [Rôles et profils](roles-et-profils.md)
- [Prendre en main](../prendre-en-main/se-reperer.md)
