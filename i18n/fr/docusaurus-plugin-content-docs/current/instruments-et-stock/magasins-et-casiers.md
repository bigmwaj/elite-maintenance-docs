---
sidebar_position: 2
title: "Magasins et casiers"
description: "Décrire les lieux où l'hôpital range ses instruments, ses kits et ses consommables, et les casiers qu'ils contiennent."
---

# Magasins et casiers

Une pince n'est « disponible » que si l'on sait où elle se trouve. À l'hôpital, les instruments propres
dorment dans l'arsenal de l'URDM, les consommables dans la réserve du bloc, les chariots de case cart dans
leur local. La plateforme reproduit cette géographie par des **magasins** (les pièces) et des **casiers**
(les rayons, tablettes ou tiroirs à l'intérieur).

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Magasins</span>.

:::note[Droits nécessaires]
Rôle Gestionnaire d'inventaire (`STD-INVENTORY_MANAGER`) ou Magasinier (`STD-STORE_KEEPER`) :
`STORE_ROOM_READ` pour consulter, `STORE_ROOM_WRITE` pour créer et modifier.
:::

## Les types de magasin

| Type | Sens |
|---|---|
| <span class="ui">Fixe</span> | Une pièce de l'hôpital : arsenal de stérilisation, réserve, pharmacie, local de rangement. |
| <span class="ui">Mobile</span> | Un chariot ou un véhicule qui transporte du matériel (chariot de transport, camion de livraison). |
| <span class="ui">Sorti du magasin</span> | Le lieu « virtuel » où sont enregistrés les outils qui sont **sortis** d'un magasin, par exemple partis en chirurgie. |
| <span class="ui">Ajouté au kit</span> | Le lieu « virtuel » où est enregistré **le contenu des kits** : ce qui est dans un plateau n'est plus dans l'arsenal. |

Le type est choisi à la création et **ne change plus**.

Les deux derniers types appartiennent à la plateforme. Ils ne sont **jamais offerts** dans les fenêtres de
mouvement : seules les opérations de la plateforme (sortir un outil, retourner un outil, composer un kit)
y écrivent. Un mouvement qui nommerait l'un d'eux est refusé.

:::info[Hôpital (intra-hospitalier)]
Dans un hôpital, il n'y a **qu'un seul magasin fixe actif**. Tant qu'il existe, le type
<span class="ui">Fixe</span> n'est plus proposé sur le formulaire de création et la plateforme refuse d'en créer
un second. Ce magasin fixe sert à la fois d'entrepôt et de lieu d'intervention : voir
[Modes d'installation](../decouvrir/modes-d-installation.md).
:::

:::info[Centre de retraitement]
Un centre de retraitement peut avoir plusieurs magasins fixes, et utilise des magasins
<span class="ui">Mobile</span> pour ses chariots et véhicules.
:::

## Les magasins que la plateforme ouvre toute seule

Quand un **site** est créé (voir [Organisation et sites](../administration/organisation-et-sites.md)), la
plateforme ouvre automatiquement, si le site n'en a pas déjà :

- un magasin <span class="ui">Sorti du magasin</span>, de code `OUT` ;
- un magasin <span class="ui">Ajouté au kit</span>, de code `KIT`.

Ils ne peuvent ni être désactivés ni être doublés : **un site n'en a qu'un de chaque**. Sans eux, les outils
du site ne pourraient être ni sortis ni retournés, et aucun kit ne pourrait y être préparé. Si un site créé
avant ces règles n'en a pas, vous pouvez en créer un à la main avec le type correspondant.

## Créer un magasin

1. Cliquez sur <span class="ui">Ajouter un magasin</span>.
2. Dans le bloc <span class="ui">Identification</span>, choisissez le <span class="ui">Site</span>.
   **Le site vient en premier** : il fait partie de la clé du magasin.
3. Saisissez le code dans le champ <span class="ui">Magasin</span>, ou cliquez sur le bouton de génération
   (désactivé tant que le site n'est pas choisi). Le code est numéroté **par site** : `ARS01` peut exister
   au site A et au site B.
4. Saisissez le <span class="ui">Nom</span> et, si utile, la <span class="ui">Description</span>.
5. Dans le bloc <span class="ui">Rangement</span>, choisissez le <span class="ui">Type</span>.
6. Cliquez sur <span class="ui">Créer le magasin</span>.

Le code, le site et le type sont **figés** après la création : un magasin appartient définitivement à son
site. Pour corriger une erreur, désactivez le magasin (action de suppression de la liste) et créez-en un autre.

### Les magasins sur d'autres écrans

Presque tout, dans la plateforme, désigne un magasin par le couple **site + code** : une commande, un mouvement
de stock, une demande de mise à disposition. Un transfert de stock ne traverse jamais deux sites ; entre
deux sites, on sort le matériel puis on le reçoit.

## Les casiers (Casier / Emplacement)

Un magasin peut se diviser en **casiers**, libellés <span class="ui">Casier / Emplacement</span> à l'écran :
une tablette, un tiroir, un rayon. Ouvrez le magasin, onglet <span class="ui">Casiers et emplacements</span>
(le magasin doit d'abord être enregistré).

1. Cliquez sur <span class="ui">Ajouter un casier / emplacement</span>.
2. Saisissez le <span class="ui">Code</span> (unique à l'intérieur du magasin, figé ensuite), le
   <span class="ui">Nom</span> et la <span class="ui">Description</span>.
3. Au besoin, cochez l'un ou l'autre des deux indicateurs ci-dessous.
4. Enregistrez (icône de disquette).

Désactiver un casier (corbeille) ne le supprime pas.

### Les deux indicateurs d'un casier

Ils sont **indépendants** : un casier peut avoir l'un, l'autre ou les deux.

| Indicateur | Sens à l'hôpital |
|---|---|
| <span class="ui">Casier d'investigation</span> | Ce casier reçoit le matériel arrivé avec un problème (perte, non-conformité, instrument manquant). Recevoir une ligne d'ordre de transfert dans un tel casier exige une tâche d'investigation. |
| <span class="ui">Casier de réception des transferts</span> | Ce casier est l'endroit habituel où l'on dépose ce que livre un ordre de transfert. Le choix du casier de destination d'une ligne le propose en premier, avec un marqueur. |

Rien n'est prérempli : l'opérateur choisit toujours. Voir
[Ordres de transfert](../mise-a-disposition/ordres-de-transfert.md).

### Le casier par défaut

Dès qu'un magasin a des casiers, un champ <span class="ui">Casier / Emplacement par défaut</span> apparaît
sur sa fiche : c'est là que se range une réception qui n'indique aucun casier. Le premier casier créé devient
le défaut. Un casier par défaut **ne peut pas être désactivé** : choisissez d'abord un autre défaut. Un
casier inactif ne peut pas être le défaut.

### Si le magasin a des casiers, il faut en nommer un

C'est la règle qui explique bien des refus :

- dans un magasin **qui a des casiers actifs**, un mouvement de stock doit **nommer le casier** ;
- dans un magasin **sans casier** (un chariot, un véhicule), le mouvement ne nomme aucun casier.

## Importer des magasins et des casiers

Le bouton d'import de la liste <span class="ui">Magasins</span> charge un classeur de deux onglets
(`StoreRoom`, puis `Bin`). Les colonnes casier sont : site, magasin, code, nom, description,
investigation, réception de transferts. Voir [Exporter, imprimer, importer](../prendre-en-main/export-impression-import.md).

## Règles à connaître

| Ce que la plateforme refuse | Pourquoi |
|---|---|
| Un deuxième magasin fixe actif dans un hôpital. | Un hôpital a un seul entrepôt fixe. |
| Un code de magasin déjà utilisé sur le même site. | Le code est unique par site. |
| Déplacer un magasin vers un autre site. | Le site fait partie de son identité. |
| Désactiver le magasin « Sorti du magasin » ou « Ajouté au kit ». | La plateforme en dépend pour sortir les outils et composer les kits. |
| Désactiver le casier par défaut. | Une réception sans casier doit toujours savoir où se ranger. |

## Pour aller plus loin

- [Stock d'articles](stock-d-articles.md) et [Stock d'outils](stock-d-outils.md) : ce que contiennent les magasins.
- [Entrée d'outils](entree-d-outils.md) : où se rangent les outils reçus.
- [Mise en service : catalogue et magasins](../mise-en-service/catalogue-et-magasins.md).
