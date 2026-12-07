---
sidebar_position: 2
title: "Demandes d'achat"
description: "Exprimer un besoin d'achat, l'approuver, et laisser la plateforme en tirer un bon de commande."
---

# Demandes d'achat

Le stock de filtres du laveur-désinfecteur est bas, et l'unité de retraitement a besoin d'un nouveau
lot de conteneurs. Le chef d'unité ne passe pas commande lui-même : il rédige une **demande d'achat**.
Une fois **approuvée**, elle devient un bon de commande.

:::info[Par extension]
Les achats viennent **par extension** du retraitement : ils garnissent l'unité de retraitement en
consommables, en instruments et en pièces de rechange.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Acheteur (`STD-BUYER`) ou Responsable des achats (`STD-PROCUREMENT_MANAGER`) :
`PURCHASE_REQUEST_READ` / `PURCHASE_REQUEST_WRITE`. Chaque changement de statut demande son privilège
(`PURCHASE_REQUEST_STATUS_<STATUT>`). Voir aussi les droits de lecture des services consultés à
l'approbation (articles, magasins, contacts, sites).
:::

Il faut un site, un [fournisseur](fournisseurs.md) pour pouvoir approuver, et les articles du
[catalogue](../instruments-et-stock/articles.md).

## Rédiger une demande

1. Ouvrez <span class="ui">Approvisionnement</span> › <span class="ui">Demandes d'achat</span>, puis cliquez
   sur <span class="ui">Créer une demande d'achat</span>.
2. Dans **Identification**, choisissez le **site** en premier, puis le numéro
   (<span class="ui">Générer le numéro de demande d'achat</span> ou saisie libre) et la personne qui
   fait la demande (<span class="ui">Demandé par</span>, un contact).
3. Dans **Demande**, renseignez la date de la demande, le <span class="ui">Fournisseur</span>, la date
   <span class="ui">Requis pour</span>, la priorité et la description.
4. Dans **Destination**, choisissez le <span class="ui">Magasin</span> où la marchandise doit arriver (facultatif :
   c'est une valeur par défaut qui suivra le bon de commande, puis la réception).
5. Cliquez sur <span class="ui">Créer la demande d'achat</span>.

Le fournisseur peut rester vide pendant la rédaction, mais il est **obligatoire pour approuver** : c'est
l'approbation qui crée le bon de commande, et un bon ne peut pas exister sans fournisseur.

## Ajouter des lignes

Dans l'onglet <span class="ui">Lignes</span> :

- <span class="ui">Ajouter une ligne</span> : une ligne à la fois. Choisissez le type de ligne
  (<span class="statut">Matériel standard</span>, <span class="statut">Outil</span>,
  <span class="statut">Service standard</span>, <span class="statut">Matériel</span> ou
  <span class="statut">Service</span>), l'article, la quantité, le prix unitaire et l'unité.
- <span class="ui">Ajouter plusieurs articles (un kit ajoute ses composants)</span> : choisissez plusieurs
  articles du catalogue d'un coup.

### L'ajout par lot depuis le catalogue

Chaque article choisi devient **une ligne de quantité 1**, du type qui correspond à l'article, au prix
unitaire du catalogue (0 s'il n'en a pas) et dans son unité. Trois règles :

- **Un kit n'est jamais une ligne** : il se remplace par ses **composants** (outils et matériaux, y compris
  son contenant), chacun à la quantité qu'un kit en contient. Voir [Kits](../instruments-et-stock/kits.md).
- **Les doublons s'additionnent** : deux fois le même article dans la sélection, ou un article déjà présent sur la demande,
  augmente la quantité de la ligne existante.
- **Tout ou rien** : si un article est introuvable ou inactif, si un kit n'a aucun composant ou si un
  article ne peut pas faire l'objet d'une ligne, **toute la sélection est refusée** et rien n'est ajouté.

Une ligne déjà **commandée** (reprise dans un bon de commande) ne peut plus être modifiée.

Saisir une ligne **ne demande rien aux autres services** : ce que vous tapez est enregistré tel quel,
même si le catalogue est momentanément inaccessible. Seules les règles propres à la ligne sont
appliquées : une ligne de catalogue doit nommer un article et une unité, une ligne « libre » (matériel ou
service décrit dans vos propres termes) n'en nomme pas.

## Statuts

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Brouillon</span> | En rédaction. | — (état de départ) |
| <span class="statut">Soumise</span> | Envoyée pour approbation. | L'utilisateur qui détient le privilège du statut. |
| <span class="statut">Rejetée</span> | Renvoyée au demandeur pour correction ; elle peut être soumise de nouveau. | Idem. |
| <span class="statut">Approuvée</span> | Acceptée ; le bon de commande a été créé. | Idem. |
| <span class="statut">En cours</span> | Le bon de commande qui en est issu a été approuvé. | **La plateforme.** |
| <span class="statut">Terminée</span> | Le bon de commande a été clôturé. | **La plateforme.** |
| <span class="statut">Annulée</span> | Abandonnée avant l'approbation, ou son bon de commande a été annulé. | L'utilisateur, ou la plateforme. |

```mermaid
stateDiagram-v2
    [*] --> Brouillon
    Brouillon --> Soumise
    Soumise --> Approuvée
    Soumise --> Rejetée
    Rejetée --> Soumise
    Brouillon --> Annulée
    Soumise --> Annulée
    Rejetée --> Annulée
    Approuvée --> En_cours
    En_cours --> Terminée
```

Changez le statut depuis l'onglet <span class="ui">Statut</span> ou avec <span class="ui">Changer le statut</span>
dans la liste.

## Ce que fait l'approbation

Approuver une demande ne se limite pas à changer son statut :

1. La plateforme **vérifie les références** de la demande, ce qui n'avait pas été fait à la rédaction :
   le **site** existe, le **demandeur** est un contact connu, le **magasin** de destination existe sur ce
   site, et **chaque ligne de catalogue** correspond à un article existant. Pour une ligne, l'**article**,
   son **type** et son **unité** sont relus dans le catalogue ; les informations enregistrées sur la ligne sont **mises à
   jour** avec la réponse du catalogue, et la plateforme note dans le mémo combien de lignes ont été corrigées.
2. Si une référence est invalide, **l'approbation est refusée** et rien n'est créé. Le message nomme la
   valeur fautive.
3. Sinon, un **bon de commande** est créé **au statut Brouillon**, avec une ligne par ligne de la demande
   (voir [Bons de commande](bons-de-commande.md)).

Pourquoi vérifier à l'approbation et non à la saisie ? Pour qu'un acheteur puisse rédiger sa demande
même si le catalogue est momentanément indisponible. Le prix à payer : une erreur (article retiré,
magasin mal saisi) n'apparaît qu'au moment d'approuver.

## Règles à connaître

- **Seule une demande soumise s'approuve.**
- **Un fournisseur** et **un site** sont exigés pour approuver.
- **Le site est fixé à la création.**
- **Une demande ne se modifie que tant qu'elle est** <span class="statut">Brouillon</span>,
  <span class="statut">Soumise</span> ou <span class="statut">Rejetée</span>. Une fois approuvée, son suivi
  se lit sur son bon de commande : l'annuler passe par l'annulation du bon.
- Le bouton <span class="ui">Copier</span> (liste) duplique une demande, lignes comprises, sous un nouveau numéro, au
  statut <span class="statut">Brouillon</span>.

## Pour aller plus loin

- [Bons de commande](bons-de-commande.md)
- [Fournisseurs](fournisseurs.md)
- Exemple : [Réapprovisionner les consommables](../scenarios/reapprovisionner-les-consommables.md)
