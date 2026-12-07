---
sidebar_position: 2
title: "Hôpital ou centre de retraitement"
description: "Les deux modes d'installation d'Elite Maintenance et ce qui change de l'un à l'autre."
---

# Hôpital ou centre de retraitement

Elite Maintenance s'installe dans l'un de deux modes. Le mode est choisi **une fois pour toutes**, à
l'installation, par l'équipe Elite CSP : il décide de l'organisation des magasins et de la façon dont
le matériel circule. Il ne se change pas ensuite.

## Hôpital (intra-hospitalier)

C'est le mode par défaut. La plateforme sert **un seul établissement** : l'unité de retraitement, le
bloc opératoire et les unités de soins sont dans les mêmes murs.

- **Un seul site actif.** La plateforme refuse d'en créer un second tant que le premier est actif.
- **Un seul magasin fixe actif**, le magasin central de l'hôpital. Les salles d'intervention et les
  zones de l'unité de retraitement sont ses **casiers** (ses emplacements) ; le matériel circule de
  casier en casier.
- **La mise à disposition passe par des ordres** : à l'approbation d'une demande, un ordre est généré,
  puis <span class="statut">Planifié</span> → <span class="statut">Préparé</span> →
  <span class="statut">Livré</span>. Chaque ligne va d'un casier d'origine à un casier de destination
  (voir [Les ordres intra-hospitaliers](../mise-a-disposition/ordres-intra-hospitaliers.md)).
- Une nouvelle demande est préremplie : le site, vous comme demandeur, et le magasin de l'hôpital
  comme magasin de stockage et d'intervention.

## Centre de retraitement

La plateforme sert un **centre qui retraite pour plusieurs établissements** ou plusieurs sites. Le
matériel voyage : il quitte un magasin, roule dans un chariot ou un véhicule, arrive ailleurs.

- **Plusieurs sites et plusieurs magasins**, dont des magasins **mobiles** — un chariot, un véhicule
  de livraison — par lesquels transite le matériel en route.
- **La mise à disposition passe par des ordres de transfert** : un **envoi** généré à l'approbation
  d'une demande, et des **retours** que le répartiteur crée à partir des **avis de retour** des
  établissements (voir [Les ordres de transfert](../mise-a-disposition/ordres-de-transfert.md)).
- Les ordres se regroupent en **groupages**, qui voyagent sur des **tournées** suivant des **routes**
  (voir [Groupages, routes et tournées](../mise-a-disposition/groupages-routes-tournees.md)).
- **Un ordre de transfert retour reçu ouvre automatiquement un avis de retraitement** : le matériel qui
  revient a été utilisé.

## Ce qui ne change pas

Le **retraitement**, l'**inventaire**, la **maintenance**, l'**approvisionnement**, la
**main-d'œuvre** et l'**administration** fonctionnent de la même façon dans les deux modes.

| | Hôpital | Centre de retraitement |
|---|---|---|
| Sites actifs | un seul | plusieurs |
| Magasins fixes actifs | un seul | plusieurs |
| Magasins mobiles | — | oui (chariots, véhicules) |
| Après l'approbation d'une demande | un **ordre** | un **ordre de transfert** d'envoi |
| Retour du matériel | de casier en casier | ordres de transfert **retour**, avis de retour |
| Transport | — | groupages, routes, tournées |
| Menu <span class="ui">Mise à disposition</span> | Demandes, Ordres, Tâches | Demandes, Ordres de transfert, Avis de retour, Groupages, Routes, Tournées, Tâches |

:::note[Une page « Erreur de configuration » ?]
Si, après votre connexion, la plateforme affiche une page d'erreur de configuration, c'est que
l'application et le serveur de votre établissement ne sont pas installés dans le même mode. Ce n'est
pas un problème de droits : prévenez le soutien de votre établissement.
:::

## Pour aller plus loin

- [Les notions clés](concepts-cles.md)
- [La mise à disposition](../mise-a-disposition/apercu.md)
