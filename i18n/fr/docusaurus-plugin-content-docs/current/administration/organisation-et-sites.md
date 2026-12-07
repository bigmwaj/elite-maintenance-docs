---
sidebar_position: 2
title: "Organisation et sites"
description: "Renseigner l'identité de l'hôpital, tenir l'annuaire des contacts et gérer les sites."
---

# Organisation et sites

Avant que le premier instrument soit retraité, la plateforme doit savoir **qui est l'organisation** (son nom, son logo, qui appeler en cas de problème), **qui sont les personnes et les entreprises** avec lesquelles elle travaille, et **où** elle travaille (ses sites). Ces trois informations se règlent sous <span class="ui">Organisation</span> et <span class="ui">Configuration</span>.

## Avant de commencer

:::note[Droits nécessaires]
Rôle **Administrateur de la plateforme**. Pour déléguer : `ACCOUNT_READ`/`ACCOUNT_WRITE` pour le compte, `CONTACT_READ`/`CONTACT_WRITE` pour les contacts, `SITE_READ`/`SITE_WRITE` pour les sites, avec les privilèges de menu correspondants.
:::

## Le compte de l'organisation

Ouvrez <span class="ui">Organisation</span> › <span class="ui">Compte</span>. La fiche regroupe :

| Champ | Ce qu'il fait |
|---|---|
| <span class="ui">Nom</span> | Le nom de l'organisation, affiché sur la page d'accueil et dans <span class="ui">À propos</span>. |
| <span class="ui">Slogan</span> | Affiché sous le message d'accueil de la page d'accueil. |
| <span class="ui">Logo</span> | Affiché sur la page d'accueil publique. Formats PNG, JPEG, GIF ou WebP ; un logo large rend le mieux. Utilisez <span class="ui">Téléverser un logo</span>, <span class="ui">Remplacer le logo</span> ou <span class="ui">Supprimer le logo</span>. |
| <span class="ui">Courriel d’assistance</span> | Affiché à chaque utilisateur, dans le pied de page et dans <span class="ui">À propos</span>. |
| <span class="ui">Téléphone du support</span> | Même affichage. Chiffres, espaces, points, tirets et parenthèses seulement, avec un `+` facultatif au début. |
| <span class="ui">Lien d’assistance</span> | Une adresse qui commence par `https://`. |

Les coordonnées d'assistance sont lisibles **sans connexion** : mettez-y la ligne du service d'assistance de l'hôpital, pas un numéro personnel.

Le <span class="ui">Mode</span> d'installation (hôpital ou centre de retraitement) s'affiche sur la fiche, mais il est **fixé à l'installation** : on ne le change pas ici. Voir [Modes d'installation](../decouvrir/modes-d-installation.md).

:::tip[Le logo]
Un logo au format WebP s'affiche à l'écran mais **n'apparaît pas sur les rapports imprimés**. Préférez le PNG ou le JPEG.
:::

## Les contacts

<span class="ui">Organisation</span> › <span class="ui">Contacts</span> est l'annuaire de la plateforme : les **personnes** et les **entreprises** avec lesquelles l'hôpital fait affaire. Il alimente :

- les **comptes d'utilisateurs** (un compte = un contact) ;
- les **employés** de la main-d'œuvre ;
- les **fournisseurs**, les propriétaires d'outils et les demandeurs d'achat.

Chaque contact a un <span class="ui">Type</span> (<span class="ui">Personne</span> ou <span class="ui">Entreprise</span>), un **code**, un nom, des moyens de communication (courriel, téléphones) et des adresses. Les contacts peuvent aussi être classés (onglet <span class="ui">Classification</span>, voir [Classification](./classification.md)).

### Créer un contact

1. Choisissez <span class="ui">Ajouter un contact</span>.
2. Remplissez le code (ou générez-le avec le bouton à droite du champ) et les sections <span class="ui">Nom</span>, <span class="ui">Communication</span> et <span class="ui">Adresses</span>.
3. Choisissez <span class="ui">Créer le contact</span>.

Une adresse courriel valide est requise. Pour une personne qui aura un compte, elle doit être **exactement** celle du service de connexion (voir [Utilisateurs et accès](./utilisateurs-et-acces.md)).

:::warning[Le code et le type ne changent plus]
Le code d'un contact est son identité : d'autres enregistrements s'y réfèrent (employés, fournisseurs, outils, demandeurs). Il est **figé** après la création, comme le type. Pour corriger une erreur de code, créez un autre contact.
:::

## Les sites

<span class="ui">Configuration</span> › <span class="ui">Sites</span> liste les **sites** de l'organisation : les installations où l'on travaille. Presque tout est rattaché à un site : magasins, stocks, bons de travail, bons de commande, ordres de transfert. Un site porte un <span class="ui">Code</span>, un <span class="ui">Nom</span>, un <span class="ui">Type</span>, une <span class="ui">Adresse</span> et une <span class="ui">Description</span>.

### Créer un site

1. Choisissez <span class="ui">Ajouter un site</span>.
2. Saisissez le code ou générez-le avec le bouton <span class="ui">Générer le code du site</span>, puis le nom et le type.
3. Choisissez <span class="ui">Créer le site</span>.

À la création, la plateforme ouvre pour le site **deux magasins techniques** : un magasin de type `VIRTUAL` de code `OUT` (la sortie de stock) et un magasin de type `ADDED_TO_KIT` de code `KIT` (ce qui est physiquement dans les kits). Vous n'avez rien à faire ; ils servent aux sorties de stock et à la préparation des kits (voir [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md)). Le nouveau site est aussi ajouté automatiquement au rôle Administrateur de la plateforme.

### Règles à connaître

- **Le code d'un site est figé.** Il est écrit dans des milliers d'enregistrements. Pour corriger un code erroné, désactivez le site et créez-en un autre.
- Un site n'est jamais supprimé : <span class="ui">Désactiver</span> le garde sur chaque enregistrement qui le mentionne déjà, mais il ne peut plus être choisi pour un nouveau.
- Aucun site n'est livré préinstallé : chaque installation crée le sien.
- Les numéros générés (bons de travail, bons de commande, etc.) sont comptés **par site** : voir [Numérotation](./numerotation.md).

:::info[Hôpital (intra-hospitalier)]
Il n'y a **qu'un seul site actif**. La plateforme refuse d'en créer un second tant qu'un site actif existe, et l'écran n'offre plus <span class="ui">Ajouter un site</span> ni la copie. Désactivez d'abord le site existant si l'hôpital change de site.
:::

:::info[Centre de retraitement]
Un centre sert plusieurs établissements : créez un site par établissement ou par installation du centre.
:::

### Après la création : qui voit ce site

Un rôle ne couvre **que** les sites cochés dans son onglet <span class="ui">Sites</span>. Cochez le nouveau site pour chaque rôle qui doit y travailler, puis proposez-le comme <span class="ui">Site par défaut</span> aux personnes concernées. Voir [Utilisateurs et accès](./utilisateurs-et-acces.md).

## Pour aller plus loin

- [Mise en service : organisation et accès](../mise-en-service/organisation-et-acces.md)
- [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md)
- [Fournisseurs](../approvisionnement/fournisseurs.md)
