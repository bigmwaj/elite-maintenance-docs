---
sidebar_position: 3
title: "Bons de commande"
description: "Commander auprès d'un fournisseur, suivre les livraisons et clôturer la commande."
---

# Bons de commande

L'unité de retraitement a besoin de 200 filtres pour ses laveurs-désinfecteurs. Le **bon de commande**
est le document envoyé au fournisseur : ce qu'on commande, en quelle quantité, à quel prix, pour livraison
dans quel magasin. C'est aussi la référence sur laquelle le quai contrôle ensuite chaque livraison.

:::info[Par extension]
Les achats viennent **par extension** du retraitement : consommables, instruments et pièces de rechange
pour l'unité de retraitement et les équipements qui l'entourent.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Acheteur (`STD-BUYER`) ou Responsable des achats (`STD-PROCUREMENT_MANAGER`) :
`PURCHASE_ORDER_READ` / `PURCHASE_ORDER_WRITE`, et les privilèges `PURCHASE_ORDER_STATUS_<STATUT>` pour
chaque changement de statut. Approuver un bon demande aussi de pouvoir lire les articles, les unités de
mesure, les magasins, les outils, les sites et les contacts : sans l'un d'eux, l'approbation s'arrête sur
un refus.
:::

## D'où vient un bon de commande

- **D'une demande d'achat approuvée** : la plateforme le crée en <span class="statut">Brouillon</span>.
  La fiche indique « Créé à partir de la demande d'achat » avec le lien.
- **À la main** : <span class="ui">Approvisionnement</span> › <span class="ui">Bons de commande</span>, puis
  <span class="ui">Créer un bon de commande</span>.

## Créer un bon à la main

1. Dans **Identification**, choisissez le **site**, puis le numéro (saisi ou généré avec
   <span class="ui">Générer le numéro de bon de commande</span>), le fournisseur et la description.
2. Dans **Échéancier**, indiquez la date de commande, la date de livraison prévue et la priorité.
3. Dans **Destination**, choisissez le magasin de livraison.
4. Cliquez sur <span class="ui">Créer le bon de commande</span>, puis ajoutez les lignes.

Dans la liste, <span class="ui">Copier</span> duplique un bon (lignes comprises) sous un nouveau numéro. La
copie est un brouillon et ne répond à **aucune demande d'achat**.

## Les lignes

Dans l'onglet <span class="ui">Lignes</span>, <span class="ui">Ajouter une ligne</span> ajoute un article, et
<span class="ui">Ajouter plusieurs articles (un kit ajoute ses composants)</span> en ajoute plusieurs d'un
coup, sur les mêmes règles que pour une
[demande d'achat](demandes-d-achat.md) (un kit est remplacé par ses composants, les doublons s'additionnent,
tout ou rien).

**À la différence d'une demande d'achat, écrire une ligne de bon de commande consulte le catalogue
sur-le-champ.** La plateforme relit l'article, vérifie son type et fixe l'unité ; elle calcule aussi la
quantité dans l'**unité de base** de la famille de l'unité commandée (par exemple 5 douzaines → 60 unités).
Cette quantité de base est la mesure de toutes les réceptions.

Pourquoi ? Parce qu'un bon est plus proche du fournisseur qu'une demande : ce qu'il contient sera livré,
compté et facturé. Les conséquences à connaître :

- **Une ligne de bon ne peut pas être ajoutée pendant une panne du catalogue**, alors qu'une ligne de
  demande le peut.
- Une ligne qui nomme un article **inconnu ou d'un autre type** est refusée à la saisie, avec le nom de
  la valeur fautive.
- Une ligne dont une quantité a déjà été **reçue** ne peut plus changer d'article, de type ni d'unité, ni
  être supprimée.
- Une ligne d'**outil** se reçoit en unités entières : son unité doit être une unité de comptage.

## Statuts

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Brouillon</span> | En préparation. | — (état de départ) |
| <span class="statut">Soumise</span> | Envoyée pour approbation. | L'utilisateur qui détient le privilège du statut. |
| <span class="statut">Rejetée</span> | Renvoyée pour correction ; peut être soumise de nouveau. | Idem. |
| <span class="statut">Approuvée</span> | Acceptée, prête à être passée au fournisseur. | Idem. |
| <span class="statut">Commandée</span> | Passée au fournisseur ; en attente de livraison. | Idem. |
| <span class="statut">Partiellement reçue</span> | Une partie de la marchandise est arrivée. | **La plateforme**, à chaque réception acceptée. |
| <span class="statut">Reçue</span> | Tout est arrivé. | **La plateforme.** |
| <span class="statut">Clôturée</span> | La commande est terminée. Définitif. | L'utilisateur. |
| <span class="statut">Annulée</span> | La commande n'aurait pas dû avoir lieu. Définitif. | L'utilisateur. |

```mermaid
stateDiagram-v2
    [*] --> Brouillon
    Brouillon --> Soumise
    Soumise --> Approuvée
    Soumise --> Rejetée
    Rejetée --> Soumise
    Approuvée --> Commandée
    Commandée --> Partiellement_reçue
    Partiellement_reçue --> Reçue
    Partiellement_reçue --> Clôturée
    Reçue --> Clôturée
    Commandée --> Annulée
```

Il est aussi possible d'annuler depuis <span class="statut">Brouillon</span>, <span class="statut">Soumise</span>,
<span class="statut">Rejetée</span> et <span class="statut">Approuvée</span>.

Annuler et clôturer sont deux décisions différentes : **annuler** dit que la commande n'aurait pas dû
avoir lieu ; **clôturer** dit qu'elle a eu lieu et qu'elle est terminée. Clôturer un bon dont on
n'attend plus le reste (<span class="statut">Partiellement reçue</span>) est permis : c'est la « clôture
courte ». Clôturer le bon **termine** aussi la demande d'achat qui lui a donné naissance.

## Ce que vérifie l'approbation

Au moment d'approuver, la plateforme contrôle que le bon est prêt à partir chez le fournisseur :

1. le **site** existe et est renseigné ;
2. le **magasin** de destination existe sur ce site ;
3. **chaque ligne de catalogue** est relue : article, type et unité sont confrontés au catalogue, et
   les informations enregistrées sur la ligne sont mises à jour avec sa réponse.

Si une vérification échoue, **l'approbation est refusée**, le bon reste soumis, et le message nomme la
valeur fautive : corrigez-la, puis soumettez de nouveau.

## Règles à connaître

- **Un bon ne se modifie que tant qu'il est** <span class="statut">Brouillon</span>,
  <span class="statut">Soumise</span> ou <span class="statut">Rejetée</span>.
- **On ne peut pas annuler un bon dont une partie a déjà été reçue** : une marchandise reçue ne se
  « dé-reçoit » pas. Clôturez-le si le reste n'est plus attendu.
- **Ni annuler ni clôturer tant qu'une réception est encore un brouillon** pour ce bon : acceptez ou annulez
  d'abord la réception, qui est une décision sur de la marchandise que quelqu'un a en main.
- **Les statuts « reçu » ne se choisissent pas** : ils découlent des quantités réellement reçues.
- **Le site est fixé à la création**, et le numéro est unique par site.

## Pour aller plus loin

- [Demandes d'achat](demandes-d-achat.md)
- [Réceptions](receptions.md) : recevoir la marchandise.
- [Factures](factures.md) : facturer ce qui a été commandé et reçu.
