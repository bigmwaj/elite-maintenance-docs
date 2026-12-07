---
sidebar_position: 5
title: "Factures"
description: "Saisir une facture fournisseur contre un bon de commande et la faire approuver après rapprochement avec les réceptions."
---

# Factures

Le fournisseur de filtres envoie sa facture. Avant de la payer, il faut s'assurer qu'on ne paie ni plus que ce
qui a été **reçu**, ni plus cher que ce qui a été **commandé**. La **facture fournisseur** est saisie
contre un bon de commande, puis **rapprochée** automatiquement de ce qui a été commandé et reçu.

:::info[Par extension]
Les achats viennent **par extension** du retraitement. La facture est la dernière étape de la chaîne :
demande d'achat, bon de commande, réception, facture.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Acheteur (`STD-BUYER`) ou Responsable des achats (`STD-PROCUREMENT_MANAGER`) : `INVOICE_READ` / `INVOICE_WRITE`, et
`INVOICE_STATUS_<STATUT>` pour chaque changement de statut (soumettre, approuver, rejeter, payer, annuler).
:::

Une facture se rattache à un **bon de commande**, qui doit avoir été passé au fournisseur : il doit être
<span class="statut">Commandée</span>, <span class="statut">Partiellement reçue</span>,
<span class="statut">Reçue</span> ou <span class="statut">Clôturée</span>. Le site et le fournisseur de la
facture sont ceux du bon : on ne les choisit pas. Un bon de commande sans site doit d'abord en recevoir un.

## Saisir une facture

1. Ouvrez <span class="ui">Approvisionnement</span> › <span class="ui">Factures</span>, puis cliquez sur
   <span class="ui">Saisir une facture</span>.
2. Dans **Identification**, choisissez le **bon de commande** (recherche par numéro de bon ou fournisseur).
   Le site et le fournisseur s'affichent.
3. Saisissez ou générez le **numéro de facture** (le vôtre, numéroté par site) et le **N° facture fournisseur**
   (celui qui est imprimé sur la facture du fournisseur).
4. Dans **Dates et montants**, renseignez la **date de facture**, l'**échéance** (facultative) et le
   **montant des taxes** tel qu'imprimé. Le **sous-total** et le **total** sont calculés à partir des lignes.
5. Cliquez sur <span class="ui">Créer la facture</span>.

Le numéro du fournisseur est **unique par fournisseur** : la même facture papier ne peut pas être saisie
deux fois. L'échéance ne peut pas précéder la date de facture.

## Les lignes de la facture

Dans l'onglet <span class="ui">Lignes</span>, chaque ligne de facture correspond à **une ligne du bon de commande**
(une même ligne du bon ne peut figurer qu'une fois sur la facture). Vous voyez, par ligne du bon, ce qui est
**Commandé** et ce qui est **Reçu / facturé**.

- <span class="ui">Ajouter la ligne</span> : choisissez la ligne du bon (<span class="ui">Ligne du bon de commande</span>),
  puis la quantité et le prix unitaire facturés.
- <span class="ui">Pré-remplir depuis les réceptions</span> : ajoute une ligne par ligne du bon **reçue et pas encore
  facturée**, à la quantité restant à facturer et au **prix commandé**. C'est une aide : corrigez ensuite
  les lignes d'après la facture du fournisseur. Si tout ce qui a été reçu est déjà facturé, l'écran vous
  le dit.

## Statuts

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Brouillon</span> | Facture en saisie. | — (état de départ) |
| <span class="statut">Soumise</span> | Envoyée pour approbation. Demande au moins une ligne. | L'utilisateur qui détient le privilège du statut. |
| <span class="statut">Rejetée</span> | Refusée ; elle revient à son auteur pour correction. Un **motif** est exigé. | Idem. |
| <span class="statut">Approuvée</span> | Rapprochée et acceptée. | Idem. |
| <span class="statut">Payée</span> | La facture a été payée. Définitif. | Idem. |
| <span class="statut">Annulée</span> | Abandonnée, depuis <span class="statut">Brouillon</span> ou <span class="statut">Rejetée</span>. | Idem. |

```mermaid
stateDiagram-v2
    [*] --> Brouillon
    Brouillon --> Soumise
    Soumise --> Approuvée
    Soumise --> Rejetée
    Rejetée --> Soumise
    Brouillon --> Annulée
    Rejetée --> Annulée
    Approuvée --> Payée
```

## Le rapprochement à l'approbation

Approuver une facture déclenche un **rapprochement à trois** : la facture, le bon de commande et les
réceptions. Pour chaque ligne :

- **La quantité facturée ne peut pas dépasser** ce qui a été **reçu et pas encore facturé** par une
  facture approuvée. On ne paie pas ce qui n'est pas arrivé.
- **Le prix unitaire facturé ne peut pas dépasser** le prix du bon de commande.

Si une ligne ne respecte pas une règle, **l'approbation est refusée** avec un message qui nomme la
ligne, la quantité ou le prix en cause, et la facture reste soumise. Quand tout concorde, les quantités
facturées sont reportées sur les lignes du bon de commande, de sorte que la prochaine facture ne
puisse pas facturer deux fois la même marchandise. Deux factures du même bon approuvées en même temps ne
peuvent pas se partager la même quantité.

Une facture approuvée est aussi annoncée au reste de la plateforme, pour la suite (la finance).

## Règles à connaître

- **Une facture ne se modifie, ni ne se supprime, que tant qu'elle est** <span class="statut">Brouillon</span> ou
  <span class="statut">Rejetée</span>. Supprimer une facture supprime ses lignes.
- **Le site, le bon de commande et le fournisseur** d'une facture sont fixés à la création.
- Le numéro de facture est unique par site, et le numéro fournisseur par fournisseur.
- Le rejet **exige un motif**.

:::note[Ce que la plateforme ne fait pas]
La facture porte le statut <span class="statut">Payée</span>, mais la plateforme **n'enregistre pas le
paiement** lui-même (date, mode, montant payé) : elle suit l'état de la facture.
:::

## Pour aller plus loin

- [Bons de commande](bons-de-commande.md)
- [Réceptions](receptions.md) : ce qui est reçu fixe ce qui peut être facturé.
- [Fournisseurs](fournisseurs.md)
