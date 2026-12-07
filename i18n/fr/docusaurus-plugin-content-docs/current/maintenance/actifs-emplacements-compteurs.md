---
sidebar_position: 2
title: "Actifs, emplacements et compteurs"
description: "Décrire les équipements de l'hôpital, où ils se trouvent, leurs compteurs, leurs pièces de rechange et leurs déplacements."
---

# Actifs, emplacements et compteurs

Le service biomédical doit pouvoir répondre à trois questions sur un laveur-désinfecteur : **où est-il**,
**dans quel état** et **combien de cycles a-t-il fait** depuis le dernier entretien. C'est le rôle des
actifs, des emplacements et des compteurs.

:::info[Par extension]
Ces écrans servent la maintenance, qui vient **par extension** du retraitement. Ils décrivent les
équipements qui entourent l'unité de retraitement : laveurs-désinfecteurs, stérilisateurs et
autoclaves, soudeuses, équipements biomédicaux, installations techniques.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Gestionnaire des actifs (`STD-ASSET_MANAGER`) pour tenir le registre. Les privilèges sont
`ASSET_READ` / `ASSET_WRITE`, `LOCATION_READ` / `LOCATION_WRITE` et `METER_READ` / `METER_WRITE`. Sans
le droit d'écriture, les fiches s'ouvrent en lecture seule.
:::

Il faut au moins un site ([Organisation et sites](../administration/organisation-et-sites.md)) et, pour
les actifs, au moins un emplacement.

## Les emplacements

Un **emplacement** est un lieu physique ou logique : la salle de lavage, la zone de stérilisation, le
local technique. Un actif se trouve toujours à un emplacement du même site que lui.

1. Ouvrez <span class="ui">Actifs</span> › <span class="ui">Emplacements</span>, puis cliquez sur
   <span class="ui">Ajouter un emplacement</span>.
2. Choisissez le **site**, puis saisissez le code ou générez-le.
3. Donnez-lui un nom, un type (<span class="statut">Physique</span>, <span class="statut">Virtuel</span>,
   <span class="statut">Entreposage</span>, <span class="statut">Production</span> ou
   <span class="statut">Utilitaire</span>) et, au besoin, un emplacement parent.
4. Cliquez sur <span class="ui">Créer l'emplacement</span>.

Un emplacement peut aussi porter des compteurs (onglet <span class="ui">Compteurs</span>).

## Créer un actif

1. Ouvrez <span class="ui">Actifs</span> › <span class="ui">Actifs</span>, puis cliquez sur
   <span class="ui">Ajouter un actif</span>.
2. Dans **Identification**, choisissez le site, puis le numéro d'actif (saisi ou généré) et le nom.
3. Dans **Nature et criticité**, précisez le type : <span class="statut">Équipement</span>,
   <span class="statut">Véhicule</span>, <span class="statut">Bâtiment</span> ou
   <span class="statut">Outil</span>, et sa criticité.
4. Dans **Rattachement**, choisissez l'<span class="ui">Emplacement</span> et, s'il y a lieu, l'<span class="ui">Actif parent</span>
   (le laveur-désinfecteur dont cet actif est un composant, par exemple).
5. Dans **Matériel** et **Valeur et amortissement**, renseignez le fabricant, le numéro de série, le
   numéro de modèle, les dates d'installation et de fin de garantie, le coût d'achat, la valeur
   résiduelle et la durée de vie utile.
6. Cliquez sur <span class="ui">Créer l'actif</span>.

Les autres onglets de la fiche :

| Onglet | Contenu |
|---|---|
| <span class="ui">Classification</span> | Le rangement de l'actif selon vos [systèmes de classification](../administration/classification.md). |
| <span class="ui">Pièces de rechange</span> | Les articles du catalogue qui servent à cet actif, avec la quantité habituelle (<span class="ui">Ajouter une pièce de rechange</span>). |
| <span class="ui">Compteurs</span> | Les compteurs rattachés à l'actif (voir plus bas). |
| <span class="ui">Historique des déplacements</span> | Chaque déplacement de l'actif : date, emplacement et parent d'origine et nouveaux. |
| <span class="ui">Historique des travaux</span> | Les bons de travail enregistrés pour cet actif. |
| <span class="ui">Documents</span>, <span class="ui">Notes</span>, <span class="ui">Statut</span> | Pièces jointes, notes, changement de statut. |

### Enregistrer un outil comme actif

Un outil maintenable de l'inventaire (un outil à entretenir régulièrement) peut aussi être suivi comme
actif. Cliquez sur <span class="ui">Enregistrer un outil comme actif</span> dans la liste, choisissez le
site, l'outil, puis l'emplacement : l'actif reprend le site et le numéro de l'outil, et vous complétez
le reste ensuite. Voir [Outils](../instruments-et-stock/outils.md).

## Statuts d'un actif

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Actif</span> | En service. | L'utilisateur, depuis l'onglet <span class="ui">Statut</span> ou <span class="ui">Changer le statut</span>. |
| <span class="statut">Inactif</span> | Au repos, remis en service au besoin. | L'utilisateur. |
| <span class="statut">En réparation</span> | Immobilisé pour réparation ; l'aller-retour normal de la maintenance. | L'utilisateur. |
| <span class="statut">Déclassé</span> | Sorti du service pour de bon. Possible depuis n'importe quel état de fonctionnement. | L'utilisateur. |
| <span class="statut">Mis au rebut</span> | Physiquement disparu. **Définitif**, et seulement après <span class="statut">Déclassé</span>. | L'utilisateur. |
| <span class="statut">Déplacé</span> | L'actif a quitté son site pour un autre (voir plus bas). | **La plateforme seule** : personne ne peut le choisir ni le quitter à la main. |

```mermaid
stateDiagram-v2
    [*] --> Actif
    Actif --> Inactif
    Inactif --> Actif
    Actif --> En_réparation
    En_réparation --> Actif
    Inactif --> En_réparation
    En_réparation --> Inactif
    Actif --> Déclassé
    Inactif --> Déclassé
    En_réparation --> Déclassé
    Déclassé --> Mis_au_rebut
```

Pourquoi passer par <span class="statut">Déclassé</span> ? Pour qu'un équipement ne disparaisse jamais
sans qu'on ait consigné la décision de le retirer. Le remplaçant d'un équipement mis au rebut est un
**nouvel actif**, avec son numéro et son historique.

## Déplacer un actif

L'emplacement et l'actif parent d'un actif **ne se modifient pas dans la fiche** : on les change en
**déplaçant** l'actif, ce qui laisse une trace dans l'historique. Il en va de même du site.

1. Dans la liste des actifs, cliquez sur <span class="ui">Déplacer</span> pour l'actif (ou ouvrez-le).
2. Suivez les étapes de l'assistant : <span class="ui">Site</span>, <span class="ui">Emplacement</span>,
   <span class="ui">Actif parent</span>, puis <span class="ui">Récapitulatif</span>.
3. Indiquez la date réelle du déplacement (pas forcément aujourd'hui) et, au besoin, un mémo.
4. Cliquez sur <span class="ui">Déplacer l'actif</span>.

### Dans le même site

Choisissez un autre emplacement ou un autre actif parent. Les **sous-actifs** se déplacent avec l'actif :
l'assistant vous en prévient. Seuls les emplacements du site sont proposés, et seuls les actifs déjà
présents dans l'emplacement choisi peuvent servir de parent. Laissez le parent vide pour placer l'actif
au niveau supérieur.

### Vers un autre site : deux actifs

Un actif **ne change jamais de site**. Déplacer un autoclave du site A au site B produit donc **deux
actifs** :

- L'actif d'origine **reste sur le site A** et passe au statut <span class="statut">Déplacé</span>.
- Un actif du site B le **poursuit** : il devient <span class="statut">Inactif</span> et garde l'origine
  du déplacement (sa fiche affiche « Déplacé depuis : site … · actif … »).

Choisissez dans l'assistant :

- <span class="ui">Créer un nouvel actif</span> : un nouveau numéro est ouvert sur le site cible (saisi ou
  généré avec la numérotation du site cible). La copie reprend l'en-tête, la classification et les
  pièces de rechange, **mais pas** les compteurs, les documents, les notes ni l'historique.
- <span class="ui">Utiliser un actif existant</span> : seuls les actifs du site cible au statut
  <span class="statut">Déplacé</span> sont proposés. C'est le cas d'un équipement qui revient sur un site
  qu'il avait déjà quitté.

La plateforme refuse le déplacement vers un autre site dans deux cas :

- l'actif a encore des **sous-actifs** : déplacez-les ou détachez-les d'abord ;
- l'actif est l'enregistrement d'un **outil** : un outil ne peut pas suivre l'actif d'un site à l'autre.

Les statistiques d'actifs ne comptent pas les actifs <span class="statut">Déplacé</span>.

## Les compteurs

Un **compteur** mesure quelque chose d'un actif ou d'un emplacement : les cycles d'un stérilisateur, les
heures de marche d'un laveur, la température d'une chambre, l'état d'un filtre. Il est rattaché à un
actif, à un emplacement, ou aux deux ; il doit en rester au moins un.

### Ajouter un compteur

1. Ouvrez la fiche de l'actif (ou de l'emplacement), onglet <span class="ui">Compteurs</span>.
2. Cliquez sur <span class="ui">Ajouter un compteur</span> et renseignez le code, le nom, la
   description et le type de relevé :

| Type de relevé | Usage |
|---|---|
| <span class="statut">Continu</span> | Un cumul qui ne fait qu'augmenter : heures de marche, nombre de cycles. On peut préciser la <span class="ui">Valeur de remise à zéro</span> (laissez vide si le compteur ne revient jamais à zéro). |
| <span class="statut">Jauge</span> | Une valeur qui monte et descend : température, pression. |
| <span class="statut">Caractéristique</span> | Un état choisi dans une liste : « propre », « à remplacer ». Voir ci-dessous. |

3. Choisissez l'<span class="ui">Unité de mesure</span> (continu et jauge) ou le
   <span class="ui">Domaine plateforme</span> (caractéristique).

La liste de tous les compteurs est dans <span class="ui">Actifs</span> › <span class="ui">Compteurs</span> ;
la fiche d'un compteur permet de le <span class="ui">Rattacher / Détacher</span>.

### Enregistrer un relevé

Dans le compteur, cliquez sur <span class="ui">Enregistrer un relevé</span>, saisissez le relevé et sa
**date** (le jour où il a été fait, pas aujourd'hui) et, au besoin, une note. Le **relevé actuel** et
la liste des relevés récents s'affichent.

### Compteur de caractéristique et domaine plateforme

Un compteur de type <span class="statut">Caractéristique</span> ne reçoit pas un nombre : son relevé se
choisit parmi les **valeurs actives d'un domaine plateforme** (par exemple un domaine « État du
filtre » qui liste Propre, Encrassé, À remplacer). Pourquoi ? Pour que tout le monde note l'état de la
même façon et que les relevés restent comparables.

- La plateforme **vérifie chaque relevé** : la valeur doit être une valeur active du domaine.
- Si un administrateur désactive une valeur, elle n'est plus acceptée pour de nouveaux relevés.
- Un domaine sans valeur active ne permet aucun relevé.

Les domaines se définissent dans [Domaines plateforme](../administration/domaines-plateforme.md).

:::warning[Plateforme indisponible]
Les relevés des compteurs de caractéristique demandent la liste des valeurs au moment du relevé. Si la
liste ne peut être lue, le relevé est refusé plutôt que d'être enregistré sans vérification.
:::

## Règles à connaître

- Un actif doit avoir un **site** et un **emplacement** du même site.
- Un actif ne peut pas être son propre parent, et son parent doit être du même site.
- Le **site, l'emplacement et le parent** d'un actif se changent en le **déplaçant**, pas en modifiant la fiche.
- Le numéro d'un actif est unique **par site** : deux sites peuvent avoir chacun leur `AST00001`.
- Un compteur doit rester rattaché à un actif ou à un emplacement.

## Pour aller plus loin

- [Bons de travail](bons-de-travail.md) : l'historique des travaux d'un actif y trouve sa source.
- [Maintenance préventive](maintenance-preventive.md) : un plan s'applique à un actif.
- [Outils](../instruments-et-stock/outils.md) et [Kits](../instruments-et-stock/kits.md) : l'inventaire des instruments.
