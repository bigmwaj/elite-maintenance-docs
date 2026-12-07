---
sidebar_position: 4
title: "Ordres de transfert"
description: "Les ordres d'envoi et de retour d'un centre de retraitement — plan et exécution, lignes, départ, arrivée, réception et leurs effets sur le stock."
---

# Ordres de transfert

Le centre de retraitement prépare le matériel d'une chirurgie d'un établissement : le chariot part
avec deux plateaux et des consommables. Quelques jours plus tard, l'établissement signale que des
instruments utilisés peuvent être récupérés : le centre envoie un véhicule les chercher. Dans les deux
cas, l'**ordre de transfert** est le document qui décrit le trajet, la marchandise et ce qui s'est
réellement passé.

:::info[Centre de retraitement]
Cette page ne concerne que les installations **en centre de retraitement**. À l'hôpital, voir
[Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md).
:::

Les ordres se trouvent dans <span class="ui">Mise à disposition</span> ›
<span class="ui">Ordres de transfert</span>.

## Avant de commencer

- Pour un **ordre d'envoi**, il faut une demande **approuvée** (voir [Demandes](./demandes.md)).
- Pour un **ordre de retour**, il faut un magasin d'origine (là où les instruments sont récupérés) et
  un magasin de destination, tous deux du même site. Les [avis de retour](./avis-de-retour.md)
  facilitent la saisie.
- Le **véhicule** est un **magasin mobile** du site (camionnette, chariot), **sans casiers**. Il doit
  exister avant le départ. Voir [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md).

:::note[Droits nécessaires]
- Consulter : Répartiteur (`TRANSFER_ORDER_READ`). Le Demandeur peut aussi consulter.
- Créer un ordre de retour, modifier le plan, nommer les outils et les casiers : Répartiteur
  (`TRANSFER_ORDER_WRITE`).
- Changer le statut : `TRANSFER_ORDER_STATUS_IN_TRANSIT`, `TRANSFER_ORDER_STATUS_ARRIVED` et
  `TRANSFER_ORDER_STATUS_RECEIVED`. Le Demandeur détient la réception.
- Le stock se déplace : le Répartiteur doit aussi pouvoir écrire dans les stocks.
:::

## Envoi et retour

| | Ordre d'envoi | Ordre de retour |
|---|---|---|
| Comment il naît | **Généré** à l'approbation d'une demande. On ne le crée jamais à la main. | **Créé** par le répartiteur. |
| Trajet | Magasin d'entreposage → magasin d'intervention de la demande. | Magasin d'origine (où l'on récupère) → magasin de destination choisi. |
| Demande | Toujours rattaché à sa demande (<span class="ui">Demande de dispatch</span>). Un seul par demande. | **Aucune demande** : un ordre de retour n'appartient à aucune demande. |
| Lignes | Celles de la demande (un kit ou outil par ligne, un consommable par ligne). | Ajoutées et retirées **à la main**, des outils ou des kits uniquement. |
| À la réception | La demande passe à <span class="statut">Terminée</span>. | Aucune demande touchée ; un avis de retraitement est ouvert (voir plus bas). |

Le champ <span class="ui">Type d'ordre</span> indique <span class="ui">Envoi</span> ou
<span class="ui">Retour</span>.

## Créer un ordre de retour

1. Dans la liste, cliquez sur <span class="ui">Nouvel ordre de retour</span> (ou, depuis un avis de
   retour ouvert, sur <span class="ui">Créer un ordre de retour</span>).
2. Choisissez le <span class="ui">Site</span> et le <span class="ui">Magasin</span> d'origine (« l'endroit
   où les instruments sont récupérés »), puis le <span class="ui">Magasin de destination</span>. Le
   magasin de destination ne peut pas être le magasin d'origine.
3. Facultatif : indiquez le <span class="ui">Départ prévu</span> et l'<span class="ui">Arrivée prévue</span>.
   Le départ doit précéder l'arrivée.
4. Facultatif : cochez les **avis de retour ouverts** de ce magasin à rattacher à l'ordre. La liste
   indique « Aucun avis ouvert pour ce magasin » s'il n'y en a pas. Un ordre peut porter plusieurs
   avis, ou aucun.
5. Cliquez sur <span class="ui">Créer l'ordre</span>. L'ordre s'ouvre, <span class="statut">Planifié</span>.

Le site et les deux magasins sont **fixés à la création**.

### Ajouter des lignes à un ordre de retour

Une ligne de retour est **un outil ou un kit**, jamais un consommable. Dans l'onglet
<span class="ui">Lignes</span> d'un ordre de retour <span class="statut">Planifié</span> :

1. Cliquez sur <span class="ui">Ajouter un outil ou un kit</span>. La fenêtre liste **tous les outils et
   kits du magasin d'origine**, en s'ouvrant sur le casier des avis de retour de l'ordre ; vous pouvez
   passer à <span class="ui">Tous les casiers</span> ou chercher par numéro d'outil ou d'article.
2. Choisissez-en un, **un à la fois**. Quand la recherche ne donne qu'un résultat, la touche Entrée le
   choisit.
3. L'article, le type (kit ou outil), la quantité (un) et l'unité (`EA`) découlent de l'outil. Le casier
   d'origine est celui où vous l'avez pris.

L'outil doit se trouver dans le magasin d'origine (et dans ce casier), ne pas être dans un kit et ne
figurer sur aucune autre ligne de l'ordre, **quel que soit son statut**. Une ligne qui n'a pas encore
bougé se supprime avec <span class="ui">Supprimer la ligne</span>.

## Le plan et l'exécution

Chaque ordre distingue **ce qui était prévu** de **ce qui s'est passé**. Cette distinction se retrouve
sur les groupages et les tournées.

| Bloc | Champs |
|---|---|
| <span class="ui">Planification</span> | <span class="ui">Départ prévu</span>, <span class="ui">Arrivée prévue</span>, <span class="ui">Magasin mobile (véhicule)</span>, <span class="ui">Agent</span> |
| <span class="ui">Exécution</span> | <span class="ui">Départ réel</span>, <span class="ui">Arrivée réelle</span>, <span class="ui">Livraison réelle</span>, <span class="ui">Magasin mobile effectif (véhicule)</span>, <span class="ui">Agent effectif</span>, <span class="ui">Reçu par</span> |

- Le **plan** se modifie tant que l'ordre est <span class="statut">Planifié</span>, sauf si son groupage
  est <span class="statut">Ordonnancé</span> (voir [Groupages](./groupages-routes-tournees.md)). Le
  bouton <span class="ui">Mettre à jour l'ordre de transfert</span> n'existe que dans ce cas.
- Les **dates réelles** sont **remplies par la plateforme** quand le statut change : le départ réel
  au passage en transit, l'arrivée réelle à l'arrivée, la livraison et le réceptionnaire à la réception.
- Le **magasin mobile effectif** se modifie jusqu'au départ de la première ligne ; l'**agent effectif**,
  jusqu'à la réception.
- Au départ, si les ressources réelles sont vides, la plateforme prend **celles du plan, sinon celles
  de son groupage**, sans jamais écraser un plan.
- Quand le groupage est sur une **tournée**, le véhicule de la tournée s'impose : voir la page des
  tournées.

Un ordre d'envoi est généré avec les dates de sa demande. L'arrivée prévue doit rester postérieure au
départ prévu.

## Les lignes : outil, casier d'origine, casier de destination

**Rien n'est prérempli.** L'opérateur indique, pour chaque ligne :

- l'**outil** (ou le kit) qu'elle porte ;
- le **casier d'origine**, dans le magasin d'origine ;
- le **casier de destination**, dans le magasin de destination.

1. Cliquez sur <span class="ui">Modifier la ligne</span>.
2. Ouvrez <span class="ui">Choisir dans le stock</span> pour l'origine : la fenêtre liste les outils de
   l'article présents dans le magasin d'origine (numéro, casier), ou les casiers qui contiennent le
   consommable. Un outil choisi remplit **à la fois son numéro et son casier**. On ne tape jamais ces
   valeurs.
3. Choisissez le <span class="ui">Casier / Emplacement de destination</span> dans la liste des casiers
   du magasin de destination (avec les icônes de casier de réception des transferts et de casier
   d'investigation).
4. Enregistrez.

| Valeur | Se modifie tant que… |
|---|---|
| Outil et casier d'origine | l'ordre est <span class="statut">Planifié</span> et la ligne n'est pas partie. |
| Casier de destination | la ligne n'est pas arrivée. |

Si un magasin n'a pas de casiers, on n'en indique pas. Les coches <span class="ui">Parti</span> et
<span class="ui">Arrivé</span> marquent les lignes que le stock a acceptées.

## Les statuts

```mermaid
stateDiagram-v2
  [*] --> Planifié
  Planifié --> En_transit
  En_transit --> Arrivé
  Arrivé --> Reçu
  Reçu --> [*]
```

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Planifié</span> | Ordre généré ou créé, à préparer. | Création. |
| <span class="statut">En transit</span> | Le matériel a quitté le magasin d'origine. | Répartiteur. |
| <span class="statut">Arrivé</span> | Le véhicule est arrivé. Rien ne bouge. | Répartiteur. |
| <span class="statut">Reçu</span> | Le matériel est rangé au magasin de destination. | Répartiteur ou Demandeur. |
| <span class="statut">Annulé</span> | Annulé avec sa demande (ordre d'envoi). | **La plateforme**. |

### Le départ (<span class="statut">En transit</span>)

Avant tout mouvement, la plateforme **vérifie tout** :

- le **magasin mobile effectif** et l'**agent effectif** sont indiqués (le plan est repris s'ils sont
  vides) ;
- chaque ligne de kit ou d'outil a son **outil** ;
- si le magasin d'origine a des casiers, chaque ligne a son **casier d'origine** ;
- chaque outil est toujours dans ce magasin et ce casier, hors kit, et — sur un ordre d'envoi —
  **opérationnel**.

Puis elle **annule les réservations** de la demande (une fois), et fait **un transfert par ligne** :
du casier d'origine **vers le magasin mobile**. À partir de là, le stock dit que le matériel est « dans
le véhicule ».

### L'arrivée (<span class="statut">Arrivé</span>)

Elle enregistre l'arrivée réelle et **ne déplace rien**.

### La réception (<span class="statut">Reçu</span>)

La réception exige que l'ordre soit déjà <span class="statut">Arrivé</span>. Avant de bouger quoi que ce
soit, la plateforme vérifie que :

- chaque ligne a son **casier de destination** si le magasin de destination a des casiers ;
- une ligne rangée dans un **casier d'investigation** a derrière elle une **tâche d'investigation non
  annulée** sur l'ordre. Ajoutez-la d'abord dans l'écran [Tâches](./taches.md) ; la plateforme le dit
  ainsi : « ajoutez-lui d'abord une tâche d'investigation ».

Elle fait ensuite **un transfert par ligne**, du magasin mobile au casier de destination, enregistre le
réceptionnaire et la date, et notifie la réception.

- **Ordre d'envoi reçu** : la demande passe à <span class="statut">Terminée</span>.
- **Ordre de retour reçu** : aucune demande n'est touchée, mais la plateforme **ouvre un avis de
  retraitement** pour les instruments arrivés (origine « Ordre de transfert retour »). Voir
  [Avis de retraitement](../retraitement/avis.md).

Comme à l'hôpital, **chaque ligne acceptée est marquée tout de suite** : si le départ ou la réception
est refusé en cours de route, corrigez, relancez, et **seules les lignes restantes bougent**.

## Un ordre groupé suit son groupage

Quand un ordre est dans un **groupage**, c'est le groupage qui le fait partir, arriver et être reçu. On
ne peut donc **ni le faire partir, ni le recevoir seul** : la plateforme ne l'offre pas, et le dit :
« L'ordre de transfert part et est réceptionné avec son groupage ». La fiche de l'ordre affiche le
groupage (<span class="ui">Expédition</span>) avec un lien pour l'ouvrir, et la tournée éventuelle.

Annuler un groupage **dégroupe** ses ordres. Voir
[Groupages, routes et tournées](./groupages-routes-tournees.md).

## Onglets de la fiche

<span class="ui">Ordre de transfert</span> (le plan et l'exécution), <span class="ui">Lignes</span>,
<span class="ui">Avis de retour</span> (**ordre de retour seulement** : avis rattachés, avec
<span class="ui">Rattacher des avis</span> et <span class="ui">Détacher l'avis</span> tant que l'ordre
est planifié), <span class="ui">Documents</span>, <span class="ui">Notes</span> et
<span class="ui">Statut</span>.

## Imprimer

Si votre administrateur les a importés : le **Bon de transfert** (trajet, plan et exécution, lignes,
signatures de remise), le **Bon de préparation** (ce qu'il faut prélever, trié par casier d'origine),
le **Planning des départs et retours** (jour par jour, retards signalés) depuis la liste, et
**Matériel mis à disposition** (kits et outils sortis et pas encore revenus). Voir
[Export, impression et import](../prendre-en-main/export-impression-import.md).

## Règles à connaître

- **Le véhicule est un magasin mobile, sans casiers.** Un magasin ordinaire est refusé.
- **Un ordre de retour part toujours d'un magasin** : indiquez-le, ou choisissez des avis de retour.
- **Seul un ordre planifié se modifie** (plan, outils, casiers d'origine).
- **Un outil non opérationnel ne part pas sur un ordre d'envoi.**
- **Une réception en casier d'investigation exige une tâche d'investigation.**

## Pour aller plus loin

- [Avis de retour](./avis-de-retour.md)
- [Groupages, routes et tournées](./groupages-routes-tournees.md)
- [Tâches](./taches.md)
- [Aperçu du retraitement](../retraitement/apercu.md)
