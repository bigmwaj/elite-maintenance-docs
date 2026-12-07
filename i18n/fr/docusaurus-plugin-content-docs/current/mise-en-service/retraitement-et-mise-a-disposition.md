---
sidebar_position: 4
title: "Retraitement et mise à disposition"
description: "Vérifier et adapter les gammes, attribuer les rôles du retraitement et de la mise à disposition, préparer les routes d'un centre et faire une répétition à blanc."
---

# Retraitement et mise à disposition

Les magasins et les instruments sont en place. Il reste à dire à la plateforme **comment votre URDM traite ses instruments** (les gammes) et **qui fait quoi** dans le retraitement et dans la mise à disposition. Terminez par une répétition à blanc.

## Avant de commencer

:::note[Droits nécessaires]
Pour les gammes : `REPROCESSING_ROUTINE_READ` et `REPROCESSING_ROUTINE_WRITE` (administrateur, ou un rôle de votre cru). Pour attribuer les rôles : voir [Organisation et accès](./organisation-et-acces.md).
:::

## 1. Les gammes

Ouvrez <span class="ui">Retraitement</span> › <span class="ui">Gammes</span>. Une gamme est de deux sortes (<span class="ui">Sorte</span>) :

- **Traitement** : une suite d'opérations que suit un groupe d'instruments, dans l'ordre strict.
- **Partition** : la règle qui scinde un groupe selon un critère et désigne, pour chaque valeur, la gamme suivante.

La plateforme livre six gammes (la gamme est commune à tous les sites) :

| Gamme | Sorte | Rôle |
|---|---|---|
| `STD-SOAKING` Trempage | Partition | Scinde par type d'instrument : les kits vont au trempage des kits, les outils au trempage des outils. |
| `STD-KIT-SOAKING` Trempage des kits | Traitement | Ouvrir le kit, ajouter le produit de trempage. |
| `STD-TOOL-SOAKING` Trempage des outils | Traitement | Placer les outils dans un bac, asperger, couvrir le bac. |
| `STD-REPROCESSING` Retraitement | Partition | Scinde selon le lavage manuel recommandé : lavage manuel ou lavage en machine. |
| `STD-MANUAL-CLEANING` Lavage manuel | Traitement | Placer les instruments dans le bac de lavage manuel. |
| `STD-MACHINE-CLEANING` Lavage en machine | Traitement | Charger le laveur-désinfecteur, fermer, programmer pour 2 heures, démarrer. |

Les gammes de partition servent de **gamme de collecte** d'une prise en charge : la plus courante est le trempage ou le retraitement. Voir [Gammes](../retraitement/gammes.md).

### Adapter une gamme à votre établissement

Le texte livré est un point de départ. Vos laveurs, vos autoclaves, vos produits et vos durées sont les vôtres.

1. Ouvrez la gamme et son onglet <span class="ui">Opérations</span>.
2. Cliquez sur <span class="ui">Ajouter une opération</span>. Choisissez le type :
   - <span class="ui">Standard</span> : l'opérateur la marque faite, rien ne bouge ;
   - <span class="ui">Déplacement</span> : déplace tout le groupe vers un autre magasin (et casier), choisi au moment de l'exécution ;
   - <span class="ui">Désassemblage</span> : démonte les kits assemblés du groupe.
3. Donnez un libellé et des instructions ; utilisez <span class="ui">Monter</span> et <span class="ui">Descendre</span> pour l'ordre ; cliquez sur <span class="ui">Appliquer à la liste</span>.
4. Renseignez les traductions (anglais et français), puis cliquez sur <span class="ui">Enregistrer la gamme</span>.

Exemples d'opérations à ajouter pour vos équipements : « Programmer l'autoclave à 134 °C », « Charger le laveur 2 », « Déplacer vers la salle d'emballage » (un déplacement).

:::tip[Une gamme livrée, ou la vôtre ?]
Pour un besoin différent, créez une gamme à votre code avec <span class="ui">Nouvelle gamme</span> plutôt que de réécrire une gamme `STD-` : vos modifications y seront plus sûres. Une gamme de traitement exige au moins une opération ; une gamme de partition exige une gamme suivante pour chaque valeur de son critère.
:::

## 2. Les rôles du retraitement

| Personne | Rôle livré | Ce qu'il permet |
|---|---|---|
| Préposé ou chef de l'URDM | `STD-REPROCESSING_OPERATOR` | Prises en charge, groupes, opérations, tâches de suivi, gammes ; les privilèges d'inventaire dont ses mouvements ont besoin ; son tableau de bord. |
| Bloc opératoire, unité de soins | `STD-REPROCESSING_REQUESTER` | Émettre des avis de retraitement, suivre les siens. |
| Répartiteur | `STD-DISPATCHER` | Lit et écrit aussi les avis de retraitement. |

Pensez au groupe de notification `STD-NOTIF_REPROCESSING` (voir [Organisation et accès](./organisation-et-acces.md)).

## 3. Les rôles de la mise à disposition

| Personne | Rôle livré | Ce qu'il permet |
|---|---|---|
| Demandeur (bloc, unité) | `STD-DISPATCH_REQUESTER` | Créer, soumettre ou annuler une demande de mise à disposition. |
| Répartiteur | `STD-DISPATCHER` | Réviser, approuver, annuler les demandes ; réserver le stock ; suivre les ordres et les tâches. |

:::note[Un rôle ne suffit pas toujours]
Un répartiteur qui prépare un ordre doit aussi pouvoir lire les magasins, les articles et les outils du site : les rôles livrés le prévoient déjà. Si vous créez votre propre rôle, comparez-le avec le rôle livré.
:::

:::info[Hôpital (intra-hospitalier)]
La mise à disposition se fait par des **ordres** : <span class="ui">Planifié</span>, <span class="ui">Préparé</span>, <span class="ui">Livré</span>. Il n'y a ni route ni tournée à préparer. Voir [Ordres intra-hospitaliers](../mise-a-disposition/ordres-intra-hospitaliers.md).
:::

:::info[Centre de retraitement]
La mise à disposition se fait par des **ordres de transfert**, des **avis de retour**, des **groupages** et des **tournées**. Préparez :

1. Les **magasins mobiles** (voir [Catalogue et magasins](./catalogue-et-magasins.md)) : un par véhicule ou chariot.
2. Les **routes** : <span class="ui">Mise à disposition</span> › <span class="ui">Routes</span> › <span class="ui">Nouvel itinéraire</span>. Une route est un modèle ; ses arrêts (onglet <span class="ui">Arrêts</span>) sont des magasins réels du site, chacun une seule fois. Le premier arrêt est le chargement, les autres sont des livraisons.

Voir [Groupages, routes et tournées](../mise-a-disposition/groupages-routes-tournees.md).
:::

## 4. La répétition à blanc

Avant le premier vrai instrument, déroulez un cycle complet avec un jeu d'essai et un petit kit. Gardez le scénario correspondant à votre mode ouvert :

- Hôpital : [Du bloc au retraitement](../scenarios/du-bloc-au-retraitement.md).
- Centre : [Le retour d'un établissement](../scenarios/centre-retour-d-un-etablissement.md).

Vérifiez en chemin :

- [ ] Chaque personne voit les menus de son travail.
- [ ] L'avis, la prise en charge, les groupes et les opérations se déroulent dans l'ordre prévu.
- [ ] Les notifications arrivent aux bonnes personnes.
- [ ] Le kit se reconstitue, redevient <span class="ui">Opérationnel</span> et peut être mis à disposition.
- [ ] Les rapports s'impriment avec le logo de l'établissement.

Désactivez ou mettez au rebut les objets d'essai ensuite : une prise en charge terminée se clôture, un outil d'essai se met au rebut.

## Pour aller plus loin

- [Aperçu du retraitement](../retraitement/apercu.md)
- [Aperçu de la mise à disposition](../mise-a-disposition/apercu.md)
- [La démarche](./demarche.md)
