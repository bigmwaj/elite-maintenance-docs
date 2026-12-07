---
sidebar_position: 1
title: "Fournisseurs"
description: "Les entreprises auprès desquelles l'hôpital achète, et comment les déclarer comme fournisseurs."
---

# Fournisseurs

Pour acheter des consommables de nettoyage, des filtres de laveur-désinfecteur, des conteneurs
rigides ou des instruments de remplacement, l'acheteur doit dire **à qui** il achète. Le fournisseur est
l'entreprise à laquelle on adresse les demandes d'achat et les bons de commande.

:::info[Par extension]
L'approvisionnement vient **par extension** du retraitement : il sert à garnir l'unité de retraitement
en consommables, en instruments et en pièces de rechange. La plateforme tient les achats autour du
cœur de métier, elle ne les remplace pas.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Acheteur (`STD-BUYER`) ou Responsable des achats (`STD-PROCUREMENT_MANAGER`) :
`VENDOR_READ` / `VENDOR_WRITE`. Il faut aussi pouvoir lire les contacts (`CONTACT_READ`) pour choisir
l'entreprise.
:::

Un fournisseur n'est pas une fiche indépendante : c'est une **entreprise du répertoire des contacts**
(<span class="ui">Plateforme</span> › <span class="ui">Organisation</span> › <span class="ui">Contacts</span>),
de type <span class="statut">Entreprise</span>. Créez d'abord l'entreprise (voir
[Organisation et sites](../administration/organisation-et-sites.md)), puis déclarez-la fournisseur.

## Déclarer un fournisseur

1. Ouvrez <span class="ui">Approvisionnement</span> › <span class="ui">Fournisseurs</span>, puis cliquez sur
   <span class="ui">Ajouter un fournisseur</span>.
2. Dans le champ <span class="ui">Entreprise</span>, tapez le code ou le nom, ou parcourez la liste
   avec le bouton à icône de liste. Seules les entreprises sont proposées.
3. Laissez <span class="ui">Actif</span> activé.
4. Cliquez sur <span class="ui">Créer le fournisseur</span>.

Une fois créé, le fournisseur affiche, en lecture seule, le **courriel**, le **téléphone** et l'**adresse**
de l'entreprise. Pour les corriger, modifiez le contact.

## Désactiver un fournisseur

Dans la liste, désactivez le fournisseur qui n'est plus utilisé. Il disparaît des choix pour les
nouveaux achats, mais **les anciens bons de commande restent intacts**, et le contact n'est pas touché :
une même entreprise peut rester fournisseur actif dans un autre cadre.

## Règles à connaître

- **L'entreprise d'un fournisseur ne change plus une fois créé** : changer d'entreprise réattribuerait
  tous les bons de commande déjà émis, y compris ceux déjà livrés et payés. Pour changer, désactivez le
  fournisseur et créez-en un autre.
- Un fournisseur est une **entreprise**, pas une personne.
- Un fournisseur désactivé ne se supprime pas : il se désactive.

## Pour aller plus loin

- [Demandes d'achat](demandes-d-achat.md) : le fournisseur est exigé avant l'approbation.
- [Bons de commande](bons-de-commande.md)
- [Factures](factures.md) : la facture reprend le fournisseur du bon de commande.
