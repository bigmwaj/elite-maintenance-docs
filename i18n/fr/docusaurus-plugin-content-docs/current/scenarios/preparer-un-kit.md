---
sidebar_position: 3
title: "Préparer un kit"
description: "Reconstituer un kit après son retraitement, du plan de sortie à la mise en service."
---

# Préparer un kit

Le plateau de laparoscopie a été retraité : ses outils sont lavés, rangés en vrac dans le magasin. Pour le prochain bloc, il faut le **reconstituer** : remettre chaque composant dans son contenant, selon la composition prévue. La plateforme appelle cela « préparer le kit ».

## Avant de commencer

:::note[Droits nécessaires]
Magasinier ou opérateur (`STD-STORE_KEEPER`, `STD-REPROCESSING_OPERATOR`) : lecture et écriture des outils (`TOOL_READ`, `TOOL_WRITE`) et du stock d'outils (`TOOL_STOCK_WRITE`), ainsi que du stock d'articles pour les consommables.
:::

Ayez sous la main :

- Le kit physique, au statut <span class="statut">Non assemblé</span> ou <span class="statut">Désassemblé</span> (c'est le cas après un retraitement), ou <span class="statut">Hors service</span> parce qu'il manquait quelque chose.
- Les instruments du kit **dans le magasin du kit**. Le plan ne puise que dans le magasin où se trouve le kit : un outil d'un autre magasin est refusé.

## Reconstituer le kit

1. Ouvrez <span class="ui">Inventaire</span> › <span class="ui">Stock d'outils</span>, choisissez le kit et ouvrez sa page <span class="ui">Préparer le kit</span>.
2. Lisez l'onglet <span class="ui">Composition</span> : pour chaque composant, <span class="ui">Qté req.</span> (requise), <span class="ui">Qté acc.</span> (acceptée) et <span class="ui">Qté incl.</span> (incluse). L'état est <span class="ui">Complet</span>, <span class="ui">Utilisable</span> ou <span class="ui">Sous le seuil accepté</span>.
3. Cliquez sur <span class="ui">Proposer un plan</span>. La plateforme ajoute des lignes à votre plan : les outils libres et opérationnels par numéro, les consommables dans la limite du stock disponible, les étagères les mieux fournies d'abord. **Rien n'est enregistré à ce stade.**
4. Vérifiez les lignes, dans les onglets <span class="ui">Outils</span> et <span class="ui">Matériaux</span>. Corrigez-les : choisissez un autre outil, changez une quantité.
5. Lisez la section <span class="ui">Indisponible dans le magasin du kit</span> : elle liste ce que le magasin ne peut pas couvrir. Trouvez le reste ailleurs et transférez-le dans le magasin du kit, ou décidez de valider le kit à ses quantités acceptées.
6. Cliquez sur <span class="ui">Valider</span>. Valider **enregistre** le plan. Une ligne qui ne pourra jamais s'exécuter est refusée et rien n'est enregistré ; une ligne qui peut devenir périmée est enregistrée et signalée dans la section <span class="ui">Problèmes</span>.
7. Cliquez sur <span class="ui">Sortir</span> et confirmez : la plateforme exécute le plan enregistré, effectue toutes les sorties et le kit devient <span class="statut">Assemblé</span>.

:::tip[Un plan ne fait qu'ajouter]
Pour retirer un outil ou une matière d'un kit, utilisez <span class="ui">Retourner dans un magasin</span>, <span class="ui">Remplacer par un autre outil</span> ou <span class="ui">Mettre au rebut</span> dans l'onglet <span class="ui">Composition</span> du kit. Voir [Kit incomplet ou instrument perdu](./kit-incomplet-ou-instrument-perdu.md).
:::

## La mise en service

Après la sortie, un opérateur met le kit en service : changement de statut vers <span class="statut">Opérationnel</span>. Elle est acceptée seulement si **chaque composant atteint sa quantité acceptée**, contenant compris. Seul un kit qui était déjà <span class="statut">Opérationnel</span> avant la sortie (un complément) le reste ; tout autre kit sort <span class="statut">Assemblé</span> et attend ce changement de statut.

Voir le cycle de vie complet dans [Kits](../instruments-et-stock/kits.md).

## Règles à connaître

- La sortie est refusée tant qu'un composant resterait sous sa quantité acceptée.
- Un kit <span class="statut">Opérationnel</span> encore incomplet (sous la quantité complète d'un composant) peut aussi être complété ; il reste opérationnel.
- Un kit <span class="statut">Non assemblé</span>, <span class="statut">Assemblé</span> ou <span class="statut">Désassemblé</span> peut être transféré, mais pas mis à disposition tant qu'il n'est pas en service.
- Un outil retenu par une prise en charge de retraitement ne peut pas entrer dans un kit : terminez ou retirez-le d'abord de la prise en charge.

## Pour aller plus loin

- [Kits](../instruments-et-stock/kits.md)
- [Stock d'outils](../instruments-et-stock/stock-d-outils.md)
- [Du bloc au retraitement](./du-bloc-au-retraitement.md)
