---
sidebar_position: 3
title: "Ordres intra-hospitaliers"
description: "Préparer et livrer l'ordre généré par l'approbation d'une demande, en hôpital — choisir les outils et les casiers, puis déplacer le matériel."
---

# Ordres intra-hospitaliers

La demande du bloc est approuvée. Le préposé de l'URDM doit maintenant **sortir le matériel** : quel
plateau, quels outils exactement, dans quel casier ils sont rangés, et dans quel casier de la salle
d'intervention on les dépose. C'est le travail de l'**ordre de mise à disposition**, appelé ici
simplement **ordre** (code `DOR`).

:::info[Hôpital (intra-hospitalier)]
Cette page ne concerne que les installations **intra-hospitalières**. En centre de retraitement, on
parle d'[ordres de transfert](./ordres-de-transfert.md).
:::

Les ordres se trouvent dans <span class="ui">Mise à disposition</span> › <span class="ui">Ordres</span>.

## Avant de commencer

- Une demande doit avoir été **approuvée** : c'est elle qui génère l'ordre. **On ne crée jamais un
  ordre à la main.** Il n'y a ni bouton d'ajout ni bouton d'enregistrement sur cette page.
- Le stock doit contenir les kits et outils demandés, **opérationnels**, libres et rangés dans le
  magasin d'entreposage.

:::note[Droits nécessaires]
- Consulter les ordres : Répartiteur ou Demandeur (`DISPATCH_ORDER_READ`).
- Nommer les outils et les casiers : Répartiteur (`DISPATCH_ORDER_WRITE`).
- Préparer, revenir à planifié, livrer : Répartiteur (`DISPATCH_ORDER_STATUS_PREPARED`,
  `DISPATCH_ORDER_STATUS_PLANNED`, `DISPATCH_ORDER_STATUS_DELIVERED`).
- Livrer déplace du stock : le Répartiteur doit aussi pouvoir écrire dans les stocks
  (`ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`).
:::

## Ce que contient l'ordre

L'ordre est généré **à l'approbation** de la demande, avec un numéro de la séquence du site. Il recopie
de la demande :

- la **priorité** et, si elle est urgente, son motif ;
- le **magasin d'entreposage** (d'où le matériel part) et le **magasin d'intervention** (où il arrive),
  avec leurs noms ;
- le **départ prévu** et la **période** de l'intervention ;
- les **lignes**. Un consommable reste **une ligne**. Un kit ou un outil demandé en *n* exemplaires
  devient **n lignes d'une pièce** (unité `EA`), parce que chaque pièce porte son propre numéro
  d'outil.

La fiche de l'ordre se lit en trois blocs, **tous en lecture seule** :

| Bloc | Contenu |
|---|---|
| <span class="ui">Identification</span> | <span class="ui">Site</span>, <span class="ui">Ordre</span>, <span class="ui">Demande</span>, <span class="ui">Priorité</span>, <span class="ui">Magasin d'entreposage</span>, <span class="ui">Magasin d'intervention</span>. |
| <span class="ui">Planification</span> | Ce que la demande a demandé : <span class="ui">Départ prévu</span>, <span class="ui">Début de la période</span>, <span class="ui">Fin de la période</span>. |
| <span class="ui">Exécution</span> | Ce qui a été fait, rempli par les changements de statut : <span class="ui">Préparé</span> et <span class="ui">Préparé par</span>, <span class="ui">Livré</span> et <span class="ui">Livré par</span>. |

Les onglets sont <span class="ui">Ordre de mise à disposition</span>, <span class="ui">Lignes</span>,
<span class="ui">Documents</span>, <span class="ui">Notes</span> et <span class="ui">Statut</span>.

## Remplir les lignes

**Rien n'est prérempli** : c'est l'opérateur qui dit, ligne par ligne, quel outil part et d'où. Ouvrez l'onglet
<span class="ui">Lignes</span>. Pour chaque ligne :

1. Cliquez sur <span class="ui">Modifier la ligne</span> (le crayon).
2. Dans <span class="ui">Casier / Emplacement d'origine</span>, cliquez sur le bouton
   <span class="ui">Choisir dans le stock</span>. Une fenêtre liste :
   - pour une ligne de **kit ou d'outil**, les outils de l'article présents dans le magasin
     d'entreposage, avec leur numéro et le casier où ils se trouvent ;
   - pour un **consommable**, les casiers du magasin qui contiennent l'article.

   Choisissez une ligne : pour un outil, le **numéro d'outil et le casier d'origine se remplissent
   ensemble**. On ne saisit jamais ces deux valeurs à la main ; le bouton de suppression de la valeur
   (la croix) permet de recommencer.
3. Dans <span class="ui">Casier / Emplacement de destination</span>, choisissez un casier du **magasin
   d'intervention**. Deux icônes repèrent les casiers particuliers : le casier de **réception des
   transferts** et le casier d'**investigation**.
4. Enregistrez la ligne.

Si un magasin n'a pas de casiers, le champ correspondant indique « Ce magasin n'a pas de casiers » :
rien à choisir.

Au-dessus du tableau, la plateforme rappelle ce qu'il manque : « n lignes n'indiquent pas encore leur
outil ou leur casier d'origine avant que l'ordre puisse être préparé », puis « … leur casier de
destination avant que l'ordre puisse être livré ». Un triangle d'avertissement sur une ligne dit ce
qui lui manque.

### Règles sur l'outil choisi

La plateforme vérifie l'outil dès l'enregistrement :

- il est de **l'article de la ligne** ;
- il est **opérationnel** ;
- il est **dans le magasin d'entreposage** (et dans le casier choisi) ;
- il n'est **dans aucun kit** — sortez-le d'abord du kit ;
- il n'est porté par **aucune autre ligne** du même ordre.

Seule une ligne de kit ou d'outil porte un numéro d'outil. Pour un consommable, on indique seulement le
casier où il est prélevé, et ce casier doit contenir l'article.

### Quand une ligne peut-elle changer ?

| Valeur | Se modifie tant que… |
|---|---|
| Outil et casier d'origine | l'ordre est <span class="statut">Planifié</span> **et** la ligne n'a pas encore bougé. |
| Casier de destination | l'ordre n'est pas livré. |

Une ligne qui a bougé affiche la coche <span class="ui">Déplacée</span> (avec la date et l'heure au
survol). Un ordre <span class="statut">Livré</span> ou <span class="statut">Annulé</span> ne change plus.

## Faire avancer l'ordre

```mermaid
stateDiagram-v2
  [*] --> Planifié
  Planifié --> Préparé
  Préparé --> Planifié
  Préparé --> Livré
  Planifié --> Annulé
  Préparé --> Annulé
  Livré --> [*]
  Annulé --> [*]
```

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Planifié</span> | L'ordre est généré, les lignes sont à compléter. | La plateforme, à l'approbation. |
| <span class="statut">Préparé</span> | Le matériel est prélevé et prêt à être livré. | Répartiteur. |
| <span class="statut">Livré</span> | Le matériel est à la salle d'intervention. | Répartiteur. |
| <span class="statut">Annulé</span> | La demande a été annulée. | **La plateforme**, avec la demande. |

Le changement se fait dans l'onglet <span class="ui">Statut</span> ou par
<span class="ui">Changer le statut</span> dans la liste.

### Préparer

Passer à <span class="statut">Préparé</span> exige que :

- chaque ligne de kit ou d'outil **indique son outil** ;
- dans un magasin d'entreposage qui a des casiers, chaque ligne **indique son casier d'origine**.

**Rien ne bouge encore** dans le stock. L'opération enregistre qui a préparé l'ordre et quand. On peut
revenir à <span class="statut">Planifié</span> pour corriger, **tant qu'aucune ligne n'a bougé**.

### Livrer

Passer à <span class="statut">Livré</span> est le moment où le matériel **change vraiment de magasin**.
La plateforme procède ainsi :

1. Elle vérifie **toutes les lignes à déplacer avant de toucher au stock** : outil nommé, casiers
   indiqués (origine et, si le magasin d'intervention a des casiers, destination), chaque outil
   toujours opérationnel, dans le bon casier et hors kit, chaque consommable toujours présent dans son
   casier. Un outil déplacé, abîmé ou mis dans un kit depuis qu'il a été nommé **arrête** la livraison.
2. Elle **libère les réservations** de la demande sur ces lignes : le stock refuserait de bouger du
   matériel qu'une réservation retient.
3. Elle fait **un transfert par ligne**, du casier d'origine du magasin d'entreposage au casier de
   destination du magasin d'intervention, au numéro de la demande.
4. Elle enregistre qui a livré et quand, passe la **demande à Terminée** et notifie la livraison.

Chaque ligne acceptée par le stock est marquée <span class="ui">Déplacée</span> **tout de suite**. Si
une ligne est refusée en cours de route, rien n'est perdu : corrigez la cause, puis relancez la
livraison. **Seules les lignes restantes bougent.**

### Annuler

On n'annule pas un ordre directement. Il est annulé avec sa **demande**, tant qu'il n'est pas livré et
qu'aucune ligne n'a bougé. Voir [Demandes](./demandes.md).

## Imprimer

La **Fiche d'ordre de dispatch** accompagne l'ordre : trajet, plan et exécution, lignes et signatures
de remise. Elle se lance depuis le bouton d'impression de la fiche, si votre administrateur a importé ce
rapport. Voir [Export, impression et import](../prendre-en-main/export-impression-import.md).

## Règles à connaître

- **Un outil, une ligne** : le même outil ne figure pas deux fois sur un ordre.
- **Rien ne bouge avant la livraison.** Préparer ne déplace pas de stock.
- **Un outil non opérationnel ne part pas.** Choisissez-en un autre dans le stock.
- **Les tâches** (investigation, suivi) se tiennent dans l'écran [Tâches](./taches.md) et restent
  possibles après la livraison.

## Pour aller plus loin

- [Demandes de mise à disposition](./demandes.md)
- [Tâches](./taches.md)
- [Stock d'outils](../instruments-et-stock/stock-d-outils.md) et [Kits](../instruments-et-stock/kits.md)
- [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md)
