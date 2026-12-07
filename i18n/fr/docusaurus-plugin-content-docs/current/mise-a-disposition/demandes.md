---
sidebar_position: 2
title: "Demandes de mise à disposition"
description: "Demander du matériel pour une intervention, le réserver, l'approuver et suivre la demande jusqu'à sa fin."
---

# Demandes de mise à disposition

Le bloc opératoire prépare une chirurgie. L'infirmière-chef sait quels kits, quels outils et quels
consommables il lui faudra, dans quelle salle et à quelle heure. Elle ouvre une **demande de mise à
disposition** : c'est le point de départ de tout le parcours décrit dans l'[aperçu](./apercu.md). Le
répartiteur de l'URDM la reçoit, réserve le matériel au magasin et l'approuve ; l'approbation génère
l'ordre qui déplace le matériel.

Les demandes se trouvent dans <span class="ui">Mise à disposition</span> ›
<span class="ui">Demandes</span>. Cette page vaut pour **les deux modes d'installation**.

## Avant de commencer

- La **salle d'intervention** (le magasin vers lequel le matériel est acheminé) doit exister comme
  magasin du site. Voir [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md).
- Les **kits, outils et consommables** demandés doivent exister au catalogue. Voir
  [Articles](../instruments-et-stock/articles.md).

:::note[Droits nécessaires]
- Créer et modifier une demande : Demandeur de mise à disposition ou Répartiteur
  (`DISPATCH_REQUEST_WRITE`).
- Soumettre : `DISPATCH_REQUEST_STATUS_SUBMITTED`. Annuler : `DISPATCH_REQUEST_STATUS_CANCELLED`.
- Approuver (Répartiteur) : `DISPATCH_REQUEST_STATUS_APPROVED`. Renvoyer en révision (Répartiteur) :
  `DISPATCH_REQUEST_STATUS_IN_REVISION`.
- Réserver et libérer (Répartiteur) : lecture et écriture du stock (`ITEM_STOCK_WRITE`,
  `TOOL_STOCK_WRITE`).
:::

## Créer une demande

1. Ouvrez <span class="ui">Mise à disposition</span> › <span class="ui">Demandes</span>, puis
   <span class="ui">Créer une demande de mise à disposition</span>.
2. Le formulaire s'ouvre **déjà rempli** à partir de votre session :
   - le <span class="ui">Site</span> est votre site par défaut ;
   - <span class="ui">Demandé par</span> et <span class="ui">Demandé pour</span> sont vous-même ;
   - **à l'hôpital**, le <span class="ui">Magasin d'entreposage</span> et le
     <span class="ui">Magasin d'intervention</span> sont tous deux l'unique magasin **fixe** de
     l'hôpital.

   Changez ce qui ne convient pas. Les valeurs préremplies ne comptent pas comme une modification :
   la plateforme ne vous demande donc pas de confirmer si vous quittez la page sans rien toucher.
3. Choisissez le <span class="ui">Site</span> en premier (il est obligatoire, et fixé pour toujours
   une fois la demande créée). Les magasins proposés sont ceux de ce site.
4. Dans <span class="ui">Demande</span>, saisissez un numéro ou cliquez sur l'icône de génération : le
   numéro vient de la séquence du site. Une demande est numérotée **par site**.
5. Si le matériel est demandé pour quelqu'un d'autre que vous, changez
   <span class="ui">Demandé pour</span> (champ facultatif).
6. Dans le bloc <span class="ui">Intervention</span>, décrivez l'<span class="ui">Intervention</span>,
   choisissez la <span class="ui">Priorité</span> (voir plus bas), indiquez le
   <span class="ui">Début de la période</span> et la <span class="ui">Fin de la période</span>, puis le
   <span class="ui">Magasin d'intervention</span>.
7. Dans le bloc <span class="ui">Préparation</span>, vous pouvez déjà indiquer le
   <span class="ui">Magasin d'entreposage</span> (d'où le matériel part) et le
   <span class="ui">Départ prévu</span>. Le répartiteur peut les compléter plus tard.
8. Cliquez sur <span class="ui">Créer la demande de mise à disposition</span>. Les onglets
   <span class="ui">Lignes</span>, <span class="ui">Réservations</span>, <span class="ui">Ordres</span>,
   <span class="ui">Documents</span>, <span class="ui">Notes</span> et <span class="ui">Statut</span>
   apparaissent.

### La priorité

| Priorité | Usage |
|---|---|
| <span class="statut">Basse</span> | Besoin sans urgence. |
| <span class="statut">Normale</span> | Valeur par défaut. |
| <span class="statut">Haute</span> | À traiter avant les autres. |
| <span class="statut">Urgente</span> | Besoin immédiat. Le <span class="ui">Motif de l'urgence</span> devient **obligatoire**. |

Le demandeur fixe la priorité tant que la demande est en brouillon ou en révision. Le répartiteur peut
la requalifier une fois la demande soumise. Une fois la demande approuvée, la priorité est copiée sur
l'ordre et ne change plus. Les listes peuvent se trier par priorité, les urgentes d'abord.

## Ajouter les lignes

Une demande doit avoir **au moins une ligne** pour être soumise.

1. Ouvrez l'onglet <span class="ui">Lignes</span> et cliquez sur le bouton d'ajout.
2. Choisissez le <span class="ui">Type de ligne</span> : <span class="ui">Kit</span>,
   <span class="ui">Outil</span> ou <span class="ui">Consommable</span>. Il n'y a **pas de ligne de
   service** : un service standard se fait avec un groupage, jamais sur une demande.
3. Choisissez l'<span class="ui">Article</span> : la liste est limitée aux articles du type choisi (un
   kit pour une ligne de kit, un outil pour une ligne d'outil…).
4. Saisissez la <span class="ui">Qté</span>. Les kits et les outils se comptent **en pièces entières**.
5. Enregistrez.

Ce que la plateforme retient de la ligne : la description et l'unité de l'article **au moment où vous
l'ajoutez**. Une ligne est numérotée dans l'ordre. Ensuite, seule la quantité se modifie : pour changer
d'article, supprimez la ligne et ajoutez-en une autre.

Une demande ne peut pas porter **deux fois le même article**. Augmentez plutôt la quantité.

Les boutons de la ligne permettent aussi de consulter les photos et la fiche de l'article, si votre
rôle lit le catalogue.

:::warning[Une ligne réservée est verrouillée]
Tant qu'une réservation ouverte couvre une ligne, elle ne se modifie ni ne se supprime. Un cadenas
l'indique. Le répartiteur doit d'abord **libérer la réservation**. Voir plus bas.
:::

## Ce qui se modifie selon le statut

Les champs d'une demande ne sont pas tous ouverts à chaque étape. La plateforme grise ceux qui sont
fermés.

| Statut | Ce qui se modifie |
|---|---|
| <span class="statut">Brouillon</span> | Tout ce que le demandeur écrit (intervention, priorité, période, magasin d'intervention, qui demande, pour qui) et le bloc Préparation. Les lignes sont ouvertes. |
| <span class="statut">Soumise</span> | Le bloc **Préparation** (magasin d'entreposage, départ prévu) et la **priorité** (requalification par le répartiteur). Les lignes sont fermées. |
| <span class="statut">En révision</span> | La **période**, la **priorité** et les **lignes**. |
| <span class="statut">Approuvée</span>, <span class="statut">Annulée</span>, <span class="statut">Terminée</span> | Plus rien : la demande est en lecture seule. |

Le magasin d'entreposage ne peut plus changer tant que des réservations sont ouvertes dans l'ancien
magasin : libérez-les d'abord.

## Faire avancer la demande

Le statut se change dans l'onglet <span class="ui">Statut</span> (ou par l'action
<span class="ui">Changer le statut</span> de la liste). La plateforme ne propose que les statuts que
votre rôle a le droit de choisir.

```mermaid
stateDiagram-v2
  [*] --> Brouillon
  Brouillon --> Soumise
  Brouillon --> Annulée
  Soumise --> En_révision
  Soumise --> Approuvée
  En_révision --> Soumise
  Approuvée --> Annulée
  Approuvée --> Terminée
  Terminée --> [*]
  Annulée --> [*]
```

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Brouillon</span> | La demande s'écrit. | Création. |
| <span class="statut">Soumise</span> | Envoyée au répartiteur. Exige au moins une ligne et une période valide. | Demandeur ou Répartiteur. |
| <span class="statut">En révision</span> | Renvoyée au demandeur pour correction. Un **motif** est obligatoire. | Répartiteur. |
| <span class="statut">Approuvée</span> | Le matériel est réservé et l'ordre est généré. | Répartiteur. |
| <span class="statut">Annulée</span> | Abandonnée. Un **motif** est obligatoire. | Demandeur ou Répartiteur. |
| <span class="statut">Terminée</span> | Le matériel est livré (hôpital) ou l'ordre d'envoi est reçu (centre). | **La plateforme**, automatiquement. |

Un demandeur qui doit corriger une demande **En révision** la corrige, puis la **soumet** de nouveau.

:::note[Un statut « Livrée » existe encore sur d'anciennes demandes]
Le statut <span class="statut">Livrée</span> n'est plus attribué. Il n'apparaît que sur des demandes
anciennes. Il se comporte comme <span class="statut">Terminée</span>.
:::

## Les réservations

Avant d'approuver, le répartiteur met le matériel de côté. L'onglet
<span class="ui">Réservations</span> sert à cela.

1. Vérifiez que le <span class="ui">Magasin d'entreposage</span> est indiqué dans le bloc
   <span class="ui">Préparation</span>. Les réservations viennent **toujours** de ce magasin. Sans lui,
   la plateforme l'indique : « Aucun magasin d'entreposage pour l'instant ».
2. La demande doit être <span class="statut">Soumise</span>. Cliquez sur
   <span class="ui">Réserver</span>.
3. La plateforme crée **une réservation par ligne non encore couverte**, au nom de la demande :
   les consommables dans le stock d'articles (colonne <span class="ui">Matériel</span>), les kits et les
   outils dans le stock d'outils (colonne <span class="ui">Outils</span>). Pour le stock d'outils, la
   réservation couvre la **période** de l'intervention.
4. Les outils précis qui partiront ne sont pas choisis ici : ils sont nommés sur l'ordre (voir
   [Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md) ou
   [Ordres de transfert](./ordres-de-transfert.md)).

Si le stock manque, la réservation d'un outil ou d'un kit est refusée ; la plateforme **libère alors
celles qu'elle venait de faire** : une réservation qui échoue ne laisse rien derrière elle. Pour un
consommable, le stock peut descendre sous zéro : la plateforme n'empêche pas de réserver, mais le
magasin signale le solde négatif.

### Les deux tableaux de l'onglet

- Le premier liste les réservations **de la demande** (magasin, article, stock, quantité, période,
  état : <span class="statut">Ouverte</span>, <span class="statut">Libérée</span> ou
  <span class="statut">Partie</span>) et, pour chaque réservation ouverte, si le magasin la tient
  bien (<span class="ui">Au magasin</span>).
- Le second, <span class="ui">Réservations du magasin d'entreposage</span>, liste ce que **l'inventaire
  tient réellement** dans ce magasin sous le numéro de la demande.

Les deux tableaux sont les deux faces des mêmes réservations. Un avertissement apparaît quand elles ne
concordent pas : <span class="ui">Absente du magasin</span> (la demande croit avoir réservé, le
magasin non) ou <span class="ui">Non tracée par la demande</span> (le magasin tient une réservation que
la demande ne connaît pas). Dans les deux cas, signalez-le à un responsable du stock.

### Libérer une réservation

Cliquez sur <span class="ui">Libérer la réservation</span> au bout de la ligne concernée, pendant que
la demande est <span class="statut">Soumise</span>. La ligne redevient modifiable. Une réservation déjà
libérée ne peut plus l'être. La plateforme refuse la libération si le magasin ne peut pas défaire la
réservation (matériel déjà consommé, par exemple).

## Approuver

L'approbation est refusée tant que :

- une ligne n'est pas **entièrement couverte** par des réservations ouvertes (la plateforme dit combien
  est réservé sur combien demandé) ;
- le **magasin d'entreposage** n'est pas indiqué ;
- le **départ prévu** n'est pas indiqué ;
- l'un des deux magasins n'existe plus ou est inactif.

Quand tout est en règle, passez le statut à <span class="statut">Approuvée</span>. La plateforme :

1. génère l'**ordre** de la demande, dans la même opération ;
2. recopie sur l'ordre la priorité, le motif d'urgence, les magasins, le départ prévu, la période et
   les lignes ;
3. envoie les notifications prévues pour une approbation (voir
   [Notifications](../prendre-en-main/notifications.md)).

Si la génération de l'ordre est refusée, **l'approbation est refusée aussi** : les deux réussissent ou
échouent ensemble.

L'onglet <span class="ui">Ordres</span> de la demande liste l'ordre généré et permet de l'ouvrir
(<span class="ui">Ouvrir l'ordre</span>).

:::info[Hôpital (intra-hospitalier)]
À l'hôpital, il n'y a qu'un seul magasin **fixe** : il est à la fois le magasin d'entreposage et le
magasin d'intervention, et le matériel se déplace **entre ses casiers**. La plateforme accepte donc que
les deux magasins soient le même. Chaque ligne de kit ou d'outil demandée en *n* exemplaires devient
*n* lignes d'une pièce sur l'ordre.
:::

:::info[Centre de retraitement]
En centre de retraitement, le magasin d'entreposage ne peut **jamais** être le magasin d'intervention :
la liste des magasins d'entreposage exclut le magasin d'intervention choisi.
:::

## Annuler une demande approuvée

L'annulation d'une demande **Approuvée** défait ce que l'approbation a fait :

1. l'**ordre** est annulé, ainsi que ses **tâches ouvertes** ;
2. les **réservations** sont libérées ;
3. un **motif** est obligatoire.

Elle est **refusée** une fois que le matériel a commencé à bouger : à l'hôpital, quand l'ordre est déjà
<span class="statut">Livré</span> ou qu'une ligne a bougé ; en centre, quand l'ordre d'envoi est parti.
Une demande <span class="statut">Terminée</span> ne s'annule plus. Dans ces cas, il faut un retour
organisé par le répartiteur.

## Imprimer

Deux documents de la section Rapports concernent les demandes, si votre administrateur les a importés :
la fiche **Demande de mise à disposition** (la demande, ses lignes et leur couverture, ses
réservations et ses ordres) depuis la demande, et la liste **Demandes de mise à disposition** depuis la
liste. Voir [Export, impression et import](../prendre-en-main/export-impression-import.md).

## Règles à connaître

- **Le site et le numéro** d'une demande sont fixés à la création.
- **Une période doit se terminer après son début**, sinon la demande ne se soumet pas.
- **Un motif d'urgence** est obligatoire pour une demande urgente.
- **Un motif est obligatoire** pour renvoyer en révision et pour annuler.
- **Un magasin système** (magasins virtuels, ou « ajouté à un kit ») ne peut pas être magasin
  d'entreposage ni d'intervention : seuls les processus de la plateforme les utilisent.
- **Un article inactif ou d'un autre type** que celui de la ligne est refusé à la saisie.

## Pour aller plus loin

- [Aperçu de la mise à disposition](./apercu.md)
- [Ordres intra-hospitaliers](./ordres-intra-hospitaliers.md) (hôpital)
- [Ordres de transfert](./ordres-de-transfert.md) (centre de retraitement)
- [Tâches](./taches.md)
- [Fiches](../prendre-en-main/fiches.md) pour les onglets Documents, Notes et Statut
