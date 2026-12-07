---
sidebar_position: 1
title: "Le catalogue d'articles"
description: "Décrire les instruments, les kits chirurgicaux, leurs contenants et les consommables dans le catalogue de l'hôpital."
---

# Le catalogue d'articles

À l'URDM, tout part du catalogue. Avant de pouvoir préparer un plateau de laparoscopie, il faut que la
plateforme sache ce qu'est un « plateau de laparoscopie » : de quels instruments il se compose, dans quelle
boîte il se range, quels consommables l'accompagnent. Le catalogue **Articles** répond à ces questions.
Un article décrit un *genre* de chose (la pince de Kocher, le plateau, le champ stérile) ; les exemplaires
physiques, eux, vivent dans les pages [Outils](outils.md) et [Kits](kits.md).

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Articles</span>.

:::note[Droits nécessaires]
Consulter : rôle Magasinier (`STD-STORE_KEEPER`) ou Gestionnaire d'inventaire (`STD-INVENTORY_MANAGER`),
privilège `ITEM_READ`. Créer et modifier : `ITEM_WRITE`.
:::

## Les quatre types d'article

| Type | À quoi il sert à l'hôpital | Tenu dans |
|---|---|---|
| <span class="ui">Matériel standard</span> | Un consommable ou une fourniture : champs stériles, compresses, sachets de stérilisation, détergent. | [Stock d'articles](stock-d-articles.md) |
| <span class="ui">Service standard</span> | Un service que l'on commande ou facture (par exemple une calibration). Il n'a pas de stock. | Aucun stock |
| <span class="ui">Outil</span> | Un genre d'instrument ou de contenant : la pince, le ciseau, la boîte de stérilisation. Chaque exemplaire est suivi individuellement. | [Stock d'outils](stock-d-outils.md) |
| <span class="ui">Kit</span> | Un plateau ou une boîte chirurgicale : une définition qui énumère ses composants. | [Stock d'outils](stock-d-outils.md) (kits physiques) |

Le type est choisi à la création et **ne change plus**. Un article saisi avec le mauvais type se désactive,
puis se recrée sous un nouveau numéro : l'historique reste ainsi attaché à la bonne chose.

## Créer un article

1. Ouvrez <span class="ui">Inventaire</span> › <span class="ui">Articles</span> et cliquez sur
   <span class="ui">Ajouter un article</span>.
2. Dans le bloc <span class="ui">Identification</span>, saisissez le numéro dans le champ
   <span class="ui">Article</span>, ou cliquez sur le bouton de génération (icône d'étiquette) pour le tirer
   de la numérotation. Générer est une aide, jamais une obligation (voir [Numérotation](../administration/numerotation.md)).
3. Choisissez le <span class="ui">Type</span> et saisissez la <span class="ui">Description</span>.
4. Dans le bloc <span class="ui">Stockage</span>, choisissez l'<span class="ui">Unité de mesure</span> et,
   si vous la connaissez, le <span class="ui">Coût unitaire</span>.
5. Dans le bloc <span class="ui">Fabricant</span>, renseignez le <span class="ui">Fabricant</span> et la
   <span class="ui">Référence fabricant</span>.
6. Cliquez sur <span class="ui">Créer l'article</span>.

Une fois créé, l'article offre les onglets <span class="ui">Classification</span>,
<span class="ui">Exigences</span> (outil ou kit seulement), <span class="ui">Composition</span> (kit seulement)
et <span class="ui">Documents</span> (fiches techniques, instructions du fabricant, photos).

## Le numéro d'article et la désactivation

- Le **numéro d'article est figé** dès la création : d'autres écrans (commandes, kits, ordres) le citent, et
  le renommer ferait pointer toutes ces références ailleurs.
- Un article **n'est jamais supprimé**. L'action de suppression de la liste le **désactive** : il n'est plus
  proposé, mais son numéro reste pris, ce qui évite qu'un nouvel article hérite de l'historique d'un ancien.
- L'unité de mesure et les limites d'usage d'un outil sont figées avec lui : voir plus bas.

## L'unité de mesure d'un article

- Un matériel choisit son unité dans le catalogue des [unités de mesure](unites-de-mesure.md).
- Un **outil** se mesure en unités de comptage uniquement (unité, douzaine, paire) : un instrument se compte,
  il ne se pèse pas.
- Un **service** et un **kit** se comptent toujours en « EA — Chacun » : la plateforme impose cette unité et
  le champ s'affiche en lecture seule.

## Ce qui ne s'applique qu'à un outil

Pour un article de type <span class="ui">Outil</span>, le bloc <span class="ui">Utilisation de l'outil</span>
apparaît :

| Champ | Sens | Modifiable après création |
|---|---|---|
| <span class="ui">Maintenable</span> | L'outil mérite d'être réparé et suivi comme un actif. Un onglet <span class="ui">Actif</span> apparaît alors sur chaque outil de ce genre. | Non |
| <span class="ui">Nettoyage manuel recommandé</span> | Ce genre d'instrument se nettoie normalement à la main (lumières étroites, instruments fragiles, robotique). | Oui |
| <span class="ui">Heures d'utilisation max.</span> | Durée d'usage au-delà de laquelle l'outil arrive en fin de vie. Vide : aucune limite. | Non |
| <span class="ui">Nombre d'utilisations max.</span> | Nombre de cycles d'utilisation, de la même façon. | Non |

**Pourquoi le nettoyage manuel compte.** Le retraitement s'en sert : une gamme de retraitement peut séparer
les instruments à nettoyer à la main de ceux qui vont au laveur-désinfecteur. Pour que cette séparation soit
juste, le bon genre d'instrument doit porter la recommandation. Voir [Gammes de retraitement](../retraitement/gammes.md).

Les limites d'usage et le caractère maintenable sont figés parce que chaque outil de ce genre est mesuré
contre elles : les changer sous des outils déjà en service changerait le sens de leur usage enregistré.
Un genre d'outil qui exige d'autres limites est un nouvel article.

## Un kit : sa composition et son contenant

Un article de type <span class="ui">Kit</span> n'est qu'une **définition** : la liste de ce que doit contenir
le plateau. Les exemplaires physiques sont décrits dans [Kits](kits.md).

### L'onglet Composition

Ouvrez le kit, onglet <span class="ui">Composition</span>, puis <span class="ui">Ajouter un composant</span>.
Pour chaque composant :

- l'<span class="ui">Article</span> : un matériel ou un outil **actif**. Un service, un autre kit ou le kit
  lui-même sont refusés ;
- la <span class="ui">Quantité</span> : ce que contient un kit complet, dans l'unité du composant ;
- la <span class="ui">Quantité acceptée</span> : le **minimum avec lequel le kit reste utilisable** (jamais
  plus que la quantité).

Pour un composant de type outil, les deux quantités sont des **nombres entiers**. Un même article ne
figure qu'une fois dans la composition. L'article d'un composant ne se change pas : un autre article est un
autre composant.

La quantité acceptée sert à décider si un kit physique peut être mis en service : un kit passe en
<span class="statut">Opérationnel</span> seulement si chaque composant atteint au moins sa quantité acceptée
(voir [Kits](kits.md)).

### Le contenant

Un kit chirurgical se range dans une boîte. Cette boîte est un article de type <span class="ui">Outil</span> :
c'est le <span class="ui">Contenant</span> du kit. Il se renseigne dans le bloc
<span class="ui">Identification</span> de l'article kit.

Pourquoi c'est important : le contenant **identifie le kit une fois démonté**. Quand un kit est désassemblé
pour le retraitement, le contenant reste attaché au kit, ce qui permet de le retrouver et de le recomposer.

Règles du contenant :

- c'est obligatoirement un **outil actif** ;
- il figure automatiquement dans la composition, à la **quantité 1 et quantité acceptée 1**, et ne peut ni
  changer de quantité ni être retiré de la composition ;
- tant qu'**aucun kit physique** de cet article n'existe, vous pouvez le changer ; dès qu'un kit physique
  existe, il est **figé** (vous pouvez encore en nommer un premier s'il n'y en avait pas) ;
- un kit sans son contenant ne peut pas être désassemblé : le contenant doit se trouver dans le kit.

## Les exigences : qui peut manipuler cet instrument

L'onglet <span class="ui">Exigences</span> (outils et kits seulement, une fois l'article enregistré) liste
les <span class="ui">Compétences requises</span> : les qualifications et certifications que doit détenir
toute personne qui manipule l'article.

1. Ouvrez l'onglet <span class="ui">Exigences</span>.
2. Choisissez le <span class="ui">Nature</span> : <span class="ui">Qualification</span> ou
   <span class="ui">Certification</span>.
3. Choisissez le <span class="ui">Code</span> dans la liste, puis cliquez sur <span class="ui">Ajouter</span>.
4. Pour retirer une exigence, cliquez sur la corbeille de sa ligne.

Si vous n'avez pas le droit de lire le catalogue de la main-d'œuvre, le champ devient un champ de saisie : tapez
alors le code exact (voir [Main-d'œuvre](../main-doeuvre.md) pour les qualifications et certifications).

:::note
Pour l'instant, ces exigences **décrivent** le besoin ; la plateforme ne s'en sert pas encore pour refuser
une action. Un matériel ou un service ne peut pas avoir d'exigence.
:::

## Classification, documents et copie

- L'onglet <span class="ui">Classification</span> range l'article dans un ou plusieurs systèmes de
  classification (famille chirurgicale, spécialité, etc.). Voir [Classification](../administration/classification.md).
- L'onglet <span class="ui">Documents</span> garde les fichiers de l'article.
- La fiche permet aussi de **copier** un article, et d'**imprimer** les rapports prévus pour lui.

## Importer des articles et des compositions de kits

Le bouton d'import de la liste <span class="ui">Articles</span> charge un classeur Excel à **deux onglets** :

| Onglet du classeur | Contenu |
|---|---|
| `Item` | Un article par ligne : numéro, description, unité, type, coût, fabricant, maintenable, limites d'usage, nettoyage manuel recommandé. |
| `Kit Component` | Un composant par ligne : numéro du kit, numéro du composant, quantité, quantité acceptée (vide : toute la quantité). |

Les en-têtes de colonnes restent en anglais : ils servent à la plateforme de clé de lecture. L'onglet
`Item` se charge avant `Kit Component`, de sorte qu'un kit et ses composants peuvent arriver dans **un seul
fichier**. Chaque ligne passe par les mêmes règles qu'à l'écran (kit obligatoire pour le parent, composant
actif, quantité acceptée au plus égale à la quantité, entiers pour les outils). Le contenant d'un kit ne
s'importe pas : il se règle sur la fiche. Voir [Exporter, imprimer, importer](../prendre-en-main/export-impression-import.md).

## Règles à connaître

| Ce que la plateforme refuse | Pourquoi |
|---|---|
| Un outil mesuré hors de la famille « Nombre ». | Un instrument se compte. |
| Une exigence sur un matériel ou un service. | Seuls les outils et les kits sont manipulés par des personnes qualifiées. |
| Une quantité acceptée supérieure à la quantité. | Le minimum utilisable ne peut dépasser le contenu complet. |
| Un composant décimal pour un outil. | On ne peut pas avoir 1,5 pince. |
| Changer le contenant d'un kit qui a déjà des kits physiques. | Chaque kit déjà préparé est identifié par ce contenant. |

## Pour aller plus loin

- [Outils](outils.md) : les exemplaires physiques d'un genre d'outil.
- [Kits](kits.md) : préparer, mettre en service et désassembler un kit.
- [Unités de mesure](unites-de-mesure.md) : les unités et leurs familles.
- [Préparer un kit](../scenarios/preparer-un-kit.md) : le scénario complet.
