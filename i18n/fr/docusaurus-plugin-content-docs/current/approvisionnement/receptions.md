---
sidebar_position: 4
title: "Réceptions"
description: "Enregistrer une livraison contre un bon de commande, en créditer le stock et ouvrir l'entrée d'outils."
---

# Réceptions

Le camion du fournisseur est au quai : des boîtes de filtres, des conteneurs, deux nouveaux outils. Le
magasinier doit dire **ce qui est arrivé**, **en quelle quantité**, et **où ça va**. La **réception**
est la fiche qui enregistre la livraison contre le bon de commande, puis met le stock à jour.

:::info[Par extension]
Les achats viennent **par extension** du retraitement. La réception est le point où ce qu'on a acheté
pour l'unité de retraitement entre dans le [stock](../instruments-et-stock/stock-d-articles.md).
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Magasinier (`STD-STORE_KEEPER`) : `RECEPTION_READ` / `RECEPTION_WRITE` et
`RECEPTION_STATUS_<STATUT>` pour accepter ou annuler. La réception consulte l'inventaire (magasins,
casiers, unités) : il faut en avoir la lecture.
:::

**Seul un bon de commande en attente de marchandise accepte une réception** : il doit être
<span class="statut">Commandée</span> ou <span class="statut">Partiellement reçue</span>. Avant
<span class="statut">Commandée</span>, rien n'a été passé au fournisseur ; après <span class="statut">Reçue</span>,
<span class="statut">Clôturée</span> ou <span class="statut">Annulée</span>, la commande est terminée : une livraison
tardive est un nouveau bon. La liste des bons proposés ne contient que les deux premiers statuts ; si elle
est vide, l'écran vous dit qu'un bon doit d'abord être marqué <span class="statut">Commandée</span>.

## Enregistrer une livraison

1. Ouvrez <span class="ui">Approvisionnement</span> › <span class="ui">Réceptions</span>, puis cliquez sur
   <span class="ui">Enregistrer une réception</span>.
2. Dans **Identification**, choisissez le **bon de commande** : le site et le fournisseur en découlent.
   Saisissez ou générez le numéro de réception.
3. Dans **Réception**, renseignez **Reçu par** (un contact ou un nom), **Date de réception**,
   **N° de bon de livraison** et **Livré par**.
4. Cliquez sur <span class="ui">Enregistrer la réception</span> : elle est enregistrée au statut
   <span class="statut">Brouillon</span>.
5. Ouvrez l'onglet <span class="ui">Lignes reçues</span>. Les lignes du bon sont réparties en
   sous-onglets **Matériaux**, **Services** et **Outils**. Pour chaque ligne qui arrive, saisissez la
   quantité dans <span class="ui">Recevoir maintenant</span>, puis, pour les lignes stockées, le
   <span class="ui">Magasin</span> et, s'il y a lieu, le <span class="ui">Casier / Emplacement</span>.
6. Enregistrez les lignes : elles sont conservées dans le brouillon.
7. Quand la livraison est vérifiée, passez la réception à <span class="statut">Reçue</span> depuis l'onglet
   <span class="ui">Statut</span> : c'est cette étape qui **accepte** la livraison.

Un brouillon ne change **rien** au bon de commande ni au stock : seule l'acceptation le fait.

## Unités et quantité de base

Pour chaque ligne, l'écran montre la quantité **commandée**, la quantité **restante**, et la colonne
<span class="ui">Unité de réception</span>. On peut recevoir dans une **autre unité de la même famille** que
celle de la ligne (la commande était en douzaines, la boîte arrive à l'unité).

- La plateforme **convertit** vers l'**unité de base** de la ligne : c'est dans cette unité que tout est mesuré,
  y compris le plafond de réception. L'écran affiche l'équivalence (par exemple « 5 DZ ≈ 60 EA »).
- Ce que vous avez tapé est **conservé tel quel** sur la réception, avec son unité.
- Une unité d'une autre famille est refusée, pas convertie.
- Un **service** se compte toujours dans l'unité de comptage : il n'y a pas de choix.
- Un **outil** se reçoit en **unités entières**.

## Destination vérifiée

Pour chaque ligne stockée, la plateforme **vérifie le magasin** (et le casier quand il est indiqué)
**au moment de l'enregistrement de la ligne**, auprès de l'inventaire : un magasin ou un casier inexistant est
refusé tout de suite, et non à l'acceptation, quand il serait trop tard pour que l'opérateur le corrige.

- Le magasin doit être celui du **site** de la réception.
- Un **matériel libre** (décrit dans vos propres termes, sans article) n'est stocké nulle part : il n'a ni
  magasin ni casier.
- Dans un magasin qui a des casiers actifs, le casier est exigé à l'enregistrement du stock.

:::warning[Inventaire indisponible]
Comme la destination est vérifiée, **une livraison ne peut pas être saisie pendant une panne de
l'inventaire**. Si cela se produit, patientez ou notez la livraison sur papier.
:::

## Ce que fait l'acceptation

Quand la réception passe à <span class="statut">Reçue</span> :

1. Les **quantités reçues** s'ajoutent à chaque ligne du bon de commande, qui passe à
   <span class="statut">Partiellement reçue</span> ou <span class="statut">Reçue</span>.
2. Le **stock de matériel est crédité** automatiquement dans le magasin (et le casier) de chaque ligne,
   avec le dernier coût d'achat. Cette mise à jour se fait par la plateforme, quelques instants après
   l'acceptation.
3. Pour les lignes d'**outils**, **aucun outil n'est créé** : une **demande d'entrée d'outils** est ouverte, avec une ligne par ligne d'outil.
   Un magasinier nomme ensuite chaque outil (numéro, série, casier) et le comptabilise. Voir
   [Entrée d'outils](../instruments-et-stock/entree-d-outils.md).
4. Les services ne créditent aucun stock.

## Statuts

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Brouillon</span> | La livraison se saisit ; rien n'est encore compté. | — (état de départ) |
| <span class="statut">Reçue</span> | Livraison acceptée ; le bon et le stock sont mis à jour. Définitif. | L'utilisateur qui détient le privilège. |
| <span class="statut">Annulée</span> | Réception abandonnée. Définitif. | Idem. |

## Règles à connaître

- **Pas de réception au-delà du restant** : une quantité qui dépasse ce qu'il reste à recevoir est refusée.
- **Une ligne ne se modifie que tant que la réception est un brouillon**, de même que la **date de réception**.
- **Le site d'une réception est celui de son bon de commande**, et celui de chaque ligne est celui de la réception :
  une livraison ne se partage pas entre deux sites. Il faut deux réceptions.
- Si des lignes ne sont pas prêtes à être reçues (un magasin manquant, par exemple), l'écran les
  liste pour que vous les complétiez.

## Pour aller plus loin

- [Bons de commande](bons-de-commande.md)
- [Entrée d'outils](../instruments-et-stock/entree-d-outils.md) : nommer et comptabiliser les outils reçus.
- [Stock d'articles](../instruments-et-stock/stock-d-articles.md)
- [Factures](factures.md)
