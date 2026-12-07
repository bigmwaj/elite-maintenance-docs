---
sidebar_position: 6
title: "Réapprovisionner les consommables"
description: "Du stock bas à la réception qui crédite le stock : demande d'achat, bon de commande et réception."
---

# Réapprovisionner les consommables

Le magasinier de l'URDM voit que le produit de trempage et les emballages de stérilisation s'épuisent. Il faut en commander avant que le prochain cycle de trempage s'arrête. Ce parcours va de l'alerte de stock bas à la réception qui remet du stock.

## Avant de commencer

:::note[Droits nécessaires]
Magasinier (`STD-STORE_KEEPER`) pour le stock et la réception, acheteur (`STD-BUYER`) ou gestionnaire des achats (`STD-PROCUREMENT_MANAGER`) pour les demandes d'achat et les bons de commande. L'approbation d'un bon de commande demande aussi de lire les articles, unités, magasins, outils, sites et contacts : les rôles livrés le prévoient.
:::

```mermaid
flowchart LR
  A[Stock bas] --> B[Demande d achat]
  B --> C[Bon de commande]
  C --> D[Commandée]
  D --> E[Réception]
  E --> F[Stock crédité]
```

## 1. L'alerte de stock bas

Quand un consommable passe sous son seuil de réapprovisionnement, la plateforme envoie la notification `INV-STOCK-LOW` aux membres du groupe `STD-NOTIF_STOCK_ALERTS`. Le niveau de stock s'affiche aussi dans <span class="ui">Inventaire</span> › <span class="ui">Stock d'articles</span> ; filtrez la liste pour ne voir que les stocks bas.

Si un consommable a été sorti sans stock enregistré, il passe sous zéro (<span class="ui">Stock négatif</span>) : la plateforme ne refuse pas la sortie, mais elle notifie (`INV-STOCK-NEGATIVE`) pour que le stock soit corrigé.

## 2. La demande d'achat

1. Ouvrez <span class="ui">Approvisionnement</span> › <span class="ui">Demandes d'achat</span> et créez une demande. Le site se choisit en premier ; le demandeur et le magasin de destination sont des champs libres, **vérifiés seulement à l'approbation**.
2. Ajoutez les lignes : article, quantité, unité, prix estimé. Pour ajouter plusieurs articles d'un coup, utilisez l'ajout par lot : chaque article devient une ligne de quantité 1 au coût de l'article, et les doublons s'additionnent.
3. Soumettez la demande, puis faites-la approuver.

**À l'approbation**, la plateforme vérifie chaque ligne contre le catalogue (l'article existe, son type, l'unité), ainsi que le site, le demandeur et le magasin de destination. Une référence inconnue arrête l'approbation, avec le nom de la valeur fautive. Les lignes se corrigent, puis on réessaie. Voir [Demandes d'achat](../approvisionnement/demandes-d-achat.md).

## 3. Le bon de commande

L'approbation de la demande génère le **bon de commande**. L'acheteur l'ouvre dans <span class="ui">Approvisionnement</span> › <span class="ui">Bons de commande</span>, choisit le fournisseur et vérifie les lignes, puis le fait approuver puis passer à <span class="statut">Commandée</span>.

Contrairement à la demande, **l'ajout d'une ligne à un bon de commande consulte le catalogue** : il faut que l'article et l'unité soient valides, et que le catalogue réponde. Voir [Bons de commande](../approvisionnement/bons-de-commande.md).

## 4. La réception

Le livreur arrive avec les boîtes. Ouvrez <span class="ui">Approvisionnement</span> › <span class="ui">Réceptions</span>.

1. Créez une réception sur le bon de commande. Seul un bon <span class="statut">Commandée</span> ou <span class="statut">Partiellement reçue</span> peut être reçu. Le site de la réception est celui du bon.
2. Dans les onglets des quantités (matériaux, services, outils), indiquez la quantité reçue de chaque ligne, le magasin et au besoin le casier. Un magasin et son casier sont vérifiés à la saisie : la réception ne s'enregistre pas si le magasin n'existe pas. Vous pouvez saisir dans une autre unité de la même famille que la ligne (la plateforme convertit).
3. Faites passer la réception à <span class="statut">Reçue</span>. Un envoi à l'inventaire crédite alors le stock du magasin : le stock se met à jour quelques instants plus tard, il se peut donc que la liste ne l'affiche pas à la seconde.

:::warning[Ce que la plateforme refuse]
- Une réception sur un bon qui n'attend pas de marchandises (pas encore commandé, déjà reçu, clôturé ou annulé).
- Une quantité qui dépasse ce qui reste à recevoir sur la ligne.
- Une livraison répartie sur plusieurs sites : cela fait deux réceptions.
:::

:::tip[Des outils dans la livraison ?]
Les lignes d'**outil** ne créent pas d'outils tout de suite : elles ouvrent une demande d'entrée d'outils où le magasinier nomme chaque outil reçu avant de le comptabiliser. Voir [Entrée d'outils](../instruments-et-stock/entree-d-outils.md).
:::

Le dernier prix de la réception devient le dernier coût du stock. Voir [Réceptions](../approvisionnement/receptions.md) et [Stock d'articles](../instruments-et-stock/stock-d-articles.md).

## Pour aller plus loin

- [Fournisseurs](../approvisionnement/fournisseurs.md)
- [Factures](../approvisionnement/factures.md)
- [Stock d'articles](../instruments-et-stock/stock-d-articles.md)
