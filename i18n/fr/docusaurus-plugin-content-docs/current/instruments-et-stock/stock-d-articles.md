---
sidebar_position: 5
title: "Stock d'articles (consommables)"
description: "Suivre les consommables de l'URDM et du bloc : soldes par magasin et casier, mouvements, stock négatif, seuils et coûts."
---

# Stock d'articles (consommables)

Les champs stériles, les compresses, les sachets de stérilisation, les indicateurs de cycle : l'URDM n'en
manque jamais, jusqu'au jour où un chariot part sans eux. Le **stock d'articles** répond à « combien en
reste-t-il, où, et qu'est-ce qui a bougé ? » pour les articles de type
<span class="ui">Matériel standard</span>. Les instruments, eux, se suivent dans le
[stock d'outils](stock-d-outils.md).

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Stock d'articles</span>.

:::note[Droits nécessaires]
Rôle Magasinier (`STD-STORE_KEEPER`) : `ITEM_STOCK_READ` pour consulter, `ITEM_STOCK_WRITE` pour enregistrer
des mouvements et fixer les coûts. Gestionnaire d'inventaire (`STD-INVENTORY_MANAGER`) : consultation.
:::

## Le solde : un article, dans un magasin

Un **solde** est la quantité d'un article dans un magasin d'un site. Sa clé se lit dans l'en-tête de la fiche :
<span class="ui">Site</span> · <span class="ui">Magasin</span> · <span class="ui">Numéro d'article</span>.

La fiche d'un solde affiche :

| Champ | Sens |
|---|---|
| <span class="ui">En stock</span> | La quantité physiquement enregistrée. |
| <span class="ui">Réservé</span> | La quantité mise de côté pour une intervention. |
| <span class="ui">Disponible</span> | En stock moins réservé : ce que l'on peut encore promettre. |
| <span class="ui">Seuil de réappro</span> | Le point de commande. |
| <span class="ui">Quantité à commander</span> | La quantité de réapprovisionnement habituelle. |
| <span class="ui">Dernier mouvement</span> | La date du dernier mouvement. |

Un indicateur d'état résume la situation :

| État | Sens |
|---|---|
| <span class="statut">En stock</span> | Tout va bien. |
| <span class="statut">Sous le point de commande</span> | Le stock est au seuil ou en dessous : il est temps de réapprovisionner. |
| <span class="statut">Stock négatif</span> | Le stock enregistré est **sous zéro** : voir plus bas. |

La liste se filtre par ces états et par le niveau négatif.

Les onglets de la fiche : <span class="ui">Article</span> (le solde), <span class="ui">Casiers et emplacements</span>
(la répartition par casier), <span class="ui">Réservations</span> et <span class="ui">Mouvements</span>.

## Enregistrer un mouvement

Cliquez sur <span class="ui">Enregistrer un mouvement</span> dans la liste, ou sur l'icône de mouvement de la
fiche d'un solde (le type est alors préchoisi). Choisissez d'abord le <span class="ui">Site</span> : les
magasins proposés dépendent de lui.

| Type de mouvement | Ce qu'il fait | Ce qu'il demande |
|---|---|---|
| <span class="ui">Réception</span> | Ajoute du stock. | Magasin de destination, référence. |
| <span class="ui">Sortie</span> | Retire du stock (parti en salle, utilisé). | Magasin d'origine, **Lieu de destination** (où va le matériel), référence. |
| <span class="ui">Transfert</span> | Déplace du stock entre deux magasins ou casiers. | Origine **et** destination. Pas de référence. |
| <span class="ui">Ajustement</span> | Corrige la quantité après un inventaire. | Destination, **Notes** obligatoires : pourquoi la quantité est corrigée. |
| <span class="ui">Retour</span> | Remet en stock ce qui était sorti. | Une sortie récente à retourner. |
| <span class="ui">Réservation</span> | Met de côté une quantité, sans la retirer. | Magasin, référence. Aucun casier. |

Les champs communs : <span class="ui">Article</span>, <span class="ui">Numéro de référence</span>,
<span class="ui">Quantité</span> et <span class="ui">Unité de mesure</span> (les unités de la famille de
l'article ; la quantité est convertie en l'unité du stock et le mouvement garde la trace de ce qui a été
saisi : « Saisi comme… »).

Dans un magasin **qui a des casiers**, la fenêtre demande aussi le <span class="ui">Casier / Emplacement
d'origine</span> et/ou <span class="ui">de destination</span>. Dans un magasin sans casier (un chariot), ils
n'apparaissent pas.

**La référence** est ce qui relie le mouvement à une raison : un bon de travail, une demande de mise à
disposition, une commande. Elle est obligatoire partout sauf pour un ajustement et un transfert.

### Sortir sur une réservation

Si l'article est réservé dans le magasin choisi, la fenêtre propose une
<span class="ui">Réservation disponible</span>. La choisir remplit la référence et **libère la réservation** à
mesure de la sortie. Laisser « Sortir sur le stock libre » sort ce qui n'est pas réservé.

### Retourner

Un retour ne peut nommer que ce qu'une sortie a **encore dehors** : choisissez la
<span class="ui">Sortie retournée</span> parmi les sorties récentes du site ; la référence se reprend de ce
choix et la quantité est plafonnée à ce qui est encore sorti (la fenêtre l'indique).

### Un transfert doit changer quelque chose

Un transfert doit changer **le magasin ou le casier** : l'origine et la destination identiques sont refusées
(« un transfert doit changer de magasin ou de casier / emplacement »). Changer de casier dans le même magasin
est permis : c'est ainsi qu'on enregistre un reclassement. Un transfert **ne traverse pas deux sites** : entre
deux sites, on sort le matériel, puis on le reçoit.

Les magasins <span class="ui">Sorti du magasin</span> et <span class="ui">Ajouté au kit</span> ne sont jamais
offerts : voir [Magasins et casiers](magasins-et-casiers.md).

### Les réceptions créditent le stock toutes seules

Quand une [réception](../approvisionnement/receptions.md) est acceptée, ses lignes de **matériel** sont
créditées automatiquement dans le magasin et le casier indiqués (ou le casier par défaut). Les lignes d'outils,
elles, ouvrent une [demande d'entrée d'outils](entree-d-outils.md). Cette opération est idempotente : une
même livraison n'est jamais créditée deux fois.

### Annuler ou clôturer une réservation

Le menu <span class="ui">Actions de réservation</span> de la fiche offre :

| Action | Quand | Effet |
|---|---|---|
| <span class="ui">Annuler une réservation</span> | Une réservation sans **aucune** sortie. | Toute la quantité redevient disponible. |
| <span class="ui">Clôturer une réservation</span> | Une réservation déjà en partie sortie. | Le reste redevient disponible ; ce qui est sorti reste enregistré. |

L'onglet <span class="ui">Réservations</span> liste les réservations du solde, chacun avec ses actions, dont
<span class="ui">Sortir sur cette réservation</span>. L'écran des réservations (bouton
<span class="ui">Réservations</span> de la liste) les affiche pour tous les articles. Ces réservations
sont le plus souvent faites par la mise à disposition (voir [Demandes](../mise-a-disposition/demandes.md)).

## Le stock négatif : permis pour les consommables

À l'hôpital, on prend ce qui est sur la tablette. Si le système croit qu'il en reste zéro alors qu'il y en a,
refuser la sortie bloquerait le travail pour une erreur de saisie. La plateforme **ne refuse donc aucune
réservation, sortie ou transfert de matériel faute de stock enregistré** : le solde peut descendre sous
zéro et la disponibilité devenir négative.

Pour que cela ne passe pas inaperçu, c'est signalé trois fois :

- l'état <span class="statut">Stock négatif</span> sur la liste et la fiche (filtre <span class="ui">Stock
  négatif</span> / <span class="ui">Négatif</span> / <span class="ui">Non négatif</span>) ;
- un indicateur sur le tableau de bord des magasins (le nombre de soldes négatifs) ;
- une **notification** « Stock négatif : article dans magasin », envoyée **une seule fois** quand un
  mouvement fait passer un solde de zéro (ou plus) à moins que zéro. Elle invite à **inventorier et corriger
  le solde** : du matériel est sorti sans que le système sache qu'il était là.

La correction se fait par un **ajustement** avec sa raison. (Ce n'est vrai que pour le matériel : un
[outil](stock-d-outils.md), lui, doit exister pour être déplacé.)

## Le seuil de réapprovisionnement

Quand un mouvement fait passer le solde **sous son point de commande**, la notification « Stock bas : article
dans magasin » est envoyée, avec le stock, le seuil et la quantité de réapprovisionnement, pour inviter à
émettre une [demande d'achat](../approvisionnement/demandes-d-achat.md). Les deux notifications vont aux membres
du groupe `STD-NOTIF_STOCK_ALERTS` (et aux administrateurs). Voir [Notifications](../prendre-en-main/notifications.md).

Un solde **sans point de commande** n'est jamais signalé « sous le seuil ».

:::warning
Les champs <span class="ui">Seuil de réappro</span> et <span class="ui">Quantité à commander</span> sont
**affichés** sur la fiche mais **aucun écran ne permet de les saisir** à ce jour. Ils proviennent des données
de mise en service. Voir [Mise en service : catalogue et magasins](../mise-en-service/catalogue-et-magasins.md).
:::

## Les coûts

L'icône <span class="ui">Coûts</span> (billets) de la fiche ouvre la fenêtre <span class="ui">Coûts du
stock</span> :

| Champ | Qui le fixe | Sens |
|---|---|---|
| <span class="ui">Méthode de coût</span> | L'opérateur | <span class="ui">Dernier coût</span>, <span class="ui">Coût standard</span> ou <span class="ui">Coût moyen</span>. Toute méthode peut être choisie à tout moment. |
| <span class="ui">Coût unitaire standard</span> | L'opérateur | Un coût de référence, jamais négatif. |
| <span class="ui">Dernier coût unitaire</span> et sa date | Le système | Fixé à chaque réception de matériel, converti **en unité du stock** (le prix d'une commande est par unité commandée). |
| <span class="ui">Coût unitaire moyen</span> | Le système | **Pas encore calculé** : la case reste vide pour l'instant. |

Tous les coûts sont exprimés **par unité de stock de l'article**. Une réception dans une autre unité que celle
du stock est convertie ; si les unités ne sont pas de la même famille, le dernier coût n'est pas modifié.

## Le registre : l'onglet Mouvements

Chaque mouvement laisse une ligne définitive : <span class="ui">Enregistré le</span>, type, magasins d'origine
et de destination, référence, quantité **avant** et quantité. Les colonnes se filtrent. Ce registre se lit,
il ne se corrige pas : une erreur se corrige par un mouvement inverse ou un ajustement.

## Règles à connaître

| Ce que la plateforme refuse | Pourquoi |
|---|---|
| Un article de type Service ou Outil dans le stock d'articles. | Un service n'a pas de stock ; un outil se suit individuellement. |
| Un ajustement sans raison. | Il écrase un chiffre compté : la raison doit rester écrite. |
| Un ajustement sous ce que contiennent déjà les casiers. | Le total ne peut être inférieur à la somme des casiers. |
| Un mouvement sans casier dans un magasin qui en a. | Le matériel est sur un casier. |
| Une réservation d'un casier précis. | Une réservation porte sur le magasin entier. |
| Un retour au-delà de ce qui est sorti. | On ne retourne que ce qui est dehors. |
| Un coût propre à un kit. | Son coût est celui de ses composants. |

## Pour aller plus loin

- [Magasins et casiers](magasins-et-casiers.md), [Unités de mesure](unites-de-mesure.md).
- [Stock d'outils](stock-d-outils.md) : le miroir pour les instruments.
- [Réapprovisionner les consommables](../scenarios/reapprovisionner-les-consommables.md).
