---
sidebar_position: 3
title: "Catalogue et magasins"
description: "Déclarer les unités, les magasins et leurs casiers, les articles (instruments, kits, consommables), les outils, le stock de départ et la classification."
---

# Catalogue et magasins

Une prise en charge porte sur des **instruments** : des outils et des kits qui ont un numéro et qui se trouvent à un endroit précis, dans un magasin, parfois dans un casier. Pour que la plateforme puisse les suivre, il faut décrire ce que ce sont (le catalogue) et où ils sont (les magasins). Cette page suit l'ordre à respecter.

## Avant de commencer

:::note[Droits nécessaires]
Magasinier (`STD-STORE_KEEPER`) ou gestionnaire de l'inventaire (`STD-INVENTORY_MANAGER`) : `ITEM_WRITE`, `STORE_ROOM_WRITE`, `TOOL_WRITE`, `ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`. Le site doit déjà exister (voir [Organisation et accès](./organisation-et-acces.md)).
:::

## 1. Les unités de mesure

Ouvrez <span class="ui">Inventaire</span> › <span class="ui">Unités de mesure</span>. Vérifiez que le catalogue contient les unités dont vous avez besoin (unité, boîte, paire, litre…). Un code d'unité ne se renomme pas. Voir [Unités de mesure](../instruments-et-stock/unites-de-mesure.md).

## 2. Les magasins

Ouvrez <span class="ui">Inventaire</span> › <span class="ui">Magasins</span>. Un magasin est un lieu où se trouvent des instruments : la stérilisation centrale, un magasin d'instruments, une salle d'intervention, un chariot.

:::info[Hôpital (intra-hospitalier)]
L'hôpital n'a **qu'un seul magasin fixe actif**. Il sert à la fois de magasin de stockage et de magasin d'intervention : les instruments circulent entre ses casiers. La plateforme refuse un second magasin fixe actif, et le formulaire ne propose plus le type <span class="ui">Fixe</span> une fois celui-ci pris.
:::

:::info[Centre de retraitement]
Le centre déclare ses magasins fixes (un par lieu de stockage) et ses **magasins mobiles** : chariots, véhicules de livraison. Un magasin mobile sert d'étape entre le départ et l'arrivée d'un ordre de transfert ; il n'a pas de casiers. Créez-en un par véhicule ou chariot réel.
:::

1. Cliquez sur <span class="ui">Ajouter</span>, choisissez le site, saisissez le code (générez-le avec le bouton à droite du champ, ou tapez le vôtre) et le nom.
2. Choisissez le type : <span class="ui">Fixe</span> ou <span class="ui">Mobile</span>. Les types <span class="ui">Sorti du magasin</span> et <span class="ui">Ajouté au kit</span> existent déjà ; vous ne les créez pas.
3. Enregistrez.

Le site et le code d'un magasin ne changent plus après la création. Deux sites peuvent chacun avoir un magasin du même code.

## 3. Les casiers et les emplacements

Sur la fiche du magasin, l'onglet des casiers (<span class="ui">Casier / Emplacement</span>) permet d'<span class="ui">Ajouter un casier / emplacement</span>. Enregistrez d'abord le magasin.

Un casier peut porter deux marques indépendantes :

- <span class="ui">Casier d'investigation</span> : il recueille l'équipement reçu avec un problème (perte, non-conformité). Recevoir une ligne d'ordre de transfert dans un tel casier exige une tâche d'investigation. Voir [Kit incomplet ou instrument perdu](../scenarios/kit-incomplet-ou-instrument-perdu.md).
- <span class="ui">Casier de réception des transferts</span> : il est proposé en premier quand on choisit le casier de destination d'une ligne de transfert.

Un seul casier est le **casier par défaut** du magasin : c'est là que se range une réception qui n'en indique aucun. Il ne peut pas être supprimé tant qu'il est le défaut.

:::tip[Magasin avec ou sans casiers]
Si le magasin a des casiers actifs, les avis de retraitement, les prises en charge et les mouvements doivent nommer un casier. S'il n'en a aucun, ils n'en nomment pas. Décidez-le dès le départ.
:::

Voir [Magasins et casiers](../instruments-et-stock/magasins-et-casiers.md).

## 4. Les articles

Ouvrez <span class="ui">Inventaire</span> › <span class="ui">Articles</span>. Un article est une **sorte** d'objet ; il y en a quatre types : <span class="ui">Outil</span>, <span class="ui">Kit</span>, <span class="ui">Matériel standard</span> (le consommable) et <span class="ui">Service standard</span>.

### Les instruments (type Outil)

Créez un article par modèle d'instrument (pince, écarteur, ciseaux…). Cochez <span class="ui">Nettoyage manuel recommandé</span> pour ceux qui ne vont pas au laveur-désinfecteur : c'est ce qui les dirigera vers le lavage manuel au partitionnement de la prise en charge. Vous pouvez aussi indiquer des qualifications ou certifications exigées de qui les manipule (information seulement, la plateforme ne refuse rien à ce titre).

### Les kits (type Kit)

Un article de type Kit est la **définition** d'un plateau. Sur sa fiche :

1. Dans la composition, ajoutez chaque composant (un outil ou un matériel standard) avec sa **quantité** et sa **quantité acceptée** : le minimum avec lequel le kit reste utilisable.
2. Choisissez le **contenant** : l'outil dans lequel le kit est rangé (le plateau, la boîte). Il identifie le kit une fois désassemblé, entre dans la composition avec une quantité de 1, et ne peut plus changer dès qu'un kit physique de cet article existe.

La composition peut aussi s'importer : l'onglet <span class="ui">Kit Component</span> du classeur des articles. Voir [Kits](../instruments-et-stock/kits.md).

### Les consommables (type Matériel standard)

Compresses, produit de trempage, emballages… Précisez l'unité, et le seuil de réapprovisionnement si vous voulez être averti d'un stock bas. Voir [Articles](../instruments-et-stock/articles.md).

## 5. Les outils et les kits physiques

L'article dit ce qu'est l'objet ; l'**outil** est l'objet réel, avec son numéro (le numéro est unique par site).

- **Un outil.** Deux voies : <span class="ui">Inventaire</span> › <span class="ui">Outils</span> (création directe, avec un numéro que vous tapez ou générez), ou la réception d'un achat, qui passe par <span class="ui">Entrée d'outils</span> (un magasinier nomme chaque outil reçu, puis comptabilise la ligne).
- **Un kit physique.** Il se crée au statut <span class="ui">Non assemblé</span>. On le prépare ensuite (plan de sortie, validation, sortie) pour que ses composants s'y trouvent, puis un opérateur le met en service (<span class="ui">Opérationnel</span>). Le détail est dans le scénario [Préparer un kit](../scenarios/preparer-un-kit.md).

Voir [Outils](../instruments-et-stock/outils.md), [Kits](../instruments-et-stock/kits.md) et [Entrée d'outils](../instruments-et-stock/entree-d-outils.md).

## 6. Le stock de départ

- **Les outils et kits** sont créés dans le magasin voulu : leur stock existe dès la création.
- **Les consommables** : importez un classeur de stock, ou enregistrez des mouvements de type <span class="ui">Réception</span> ou <span class="ui">Ajustement</span> depuis <span class="ui">Inventaire</span> › <span class="ui">Stock d'articles</span>.
- Le stock d'un consommable peut descendre sous zéro : la plateforme ne refuse pas une sortie faute de stock enregistré (les opérateurs déplacent ce qui est physiquement sur l'étagère) ; elle le signale par le niveau de stock <span class="ui">Stock négatif</span> et une notification. Les outils, eux, doivent exister pour bouger.
- Un transfert doit changer le magasin ou le casier ; les magasins <span class="ui">Sorti du magasin</span> et <span class="ui">Ajouté au kit</span> ne sont jamais proposés dans les formulaires de mouvement.

Le coût suit aussi chaque stock (méthode, coût standard) : ouvrez la fiche du stock pour le régler. Voir [Stock d'articles](../instruments-et-stock/stock-d-articles.md) et [Stock d'outils](../instruments-et-stock/stock-d-outils.md).

## 7. La classification (facultatif)

Si l'établissement range ses articles, actifs ou employés selon des systèmes (famille d'instruments, spécialité chirurgicale), créez-les dans <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Systèmes de classification</span>. Un enregistrement se classe ensuite dans son onglet de classification, et plusieurs branches d'un même système sont possibles. Voir [Classification](../administration/classification.md).

## Règles à connaître

- Un numéro d'article ne se renomme pas, et un article ne se supprime pas : on le désactive.
- Un kit physique ne devient opérationnel que si chaque composant atteint sa quantité acceptée, contenant compris.
- Un outil ou un kit ne se déplace pas s'il est retenu par une prise en charge de retraitement.

## Pour aller plus loin

- [Retraitement et mise à disposition](./retraitement-et-mise-a-disposition.md)
- [La démarche](./demarche.md)
