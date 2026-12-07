---
sidebar_position: 6
title: "Groupages, routes et tournées"
description: "Regrouper les ordres de transfert qui voyagent ensemble, décrire les arrêts d'une route, puis conduire une tournée de véhicule du chargement à la dernière livraison."
---

# Groupages, routes et tournées

Le centre de retraitement dessert plusieurs établissements. Plutôt que d'envoyer un véhicule par ordre,
le répartiteur **regroupe** les ordres qui vont du même magasin au même magasin, puis fait passer
le véhicule par une suite d'arrêts connue : une **tournée**. Trois objets s'enchaînent :

- le **groupage** : les ordres de transfert qui voyagent ensemble ;
- la **route** : le modèle d'une suite d'arrêts (les magasins visités, dans l'ordre) ;
- la **tournée** : l'exécution d'une route un jour donné, avec un véhicule et un agent.

:::info[Centre de retraitement]
Cette page ne concerne que les installations **en centre de retraitement**.
:::

Les trois se trouvent dans le menu <span class="ui">Mise à disposition</span> :
<span class="ui">Groupages</span>, <span class="ui">Routes</span> et <span class="ui">Tournées</span>.

:::note[Quelques titres de page diffèrent du menu]
La plateforme appelle ces écrans « Expéditions » et « Itinéraires » dans leurs titres et leurs champs
(<span class="ui">Expédition</span>, <span class="ui">Itinéraire</span>), et « Groupages » et « Routes »
dans le menu. Il s'agit des mêmes objets.
:::

## Avant de commencer

- Des [ordres de transfert](./ordres-de-transfert.md) **planifiés** à regrouper.
- Un **magasin mobile** (le véhicule) du site, **sans casiers**, et un agent (un contact).
- Des magasins pour les arrêts de la route.

:::note[Droits nécessaires]
Groupages, routes et tournées se règlent par la même famille de droits : consulter
(`SHIPMENT_READ`) et modifier (`SHIPMENT_WRITE`), plus un droit par changement de statut :
`SHIPMENT_STATUS_PLANNED`, `SHIPMENT_STATUS_SCHEDULED`, `SHIPMENT_STATUS_IN_TRANSIT`,
`SHIPMENT_STATUS_ARRIVED`, `SHIPMENT_STATUS_DELIVERED`, `SHIPMENT_STATUS_CANCELLED` pour les groupages,
`RUN_STATUS_IN_PROGRESS`, `RUN_STATUS_COMPLETED`, `RUN_STATUS_CANCELLED` pour les tournées. Ils font
partie du rôle Répartiteur.
:::

## Les groupages

Un groupage est **un segment de route** : des ordres **du même type** (tous des envois, ou tous des
retours) **entre le même magasin d'origine et le même magasin de destination**.

### Créer un groupage

1. Ouvrez <span class="ui">Groupages</span> et cliquez sur <span class="ui">Ajouter une expédition</span>.
2. Dans <span class="ui">Identification</span>, choisissez le <span class="ui">Site</span>, saisissez le
   <span class="ui">Numéro d'expédition</span> (ou générez-le) et le
   <span class="ui">Type d'expédition</span> (<span class="ui">Envoi</span> ou
   <span class="ui">Retour</span>).
3. Dans <span class="ui">Trajet</span>, choisissez le <span class="ui">Magasin d'origine</span> et le
   <span class="ui">Magasin de destination</span>. Ce sont deux magasins **différents**.
4. Dans <span class="ui">Planification</span>, indiquez le <span class="ui">Départ prévu</span>,
   l'<span class="ui">Arrivée prévue</span> (après le départ), puis le **magasin mobile** et l'**agent** que
   suivront les ordres qui n'en planifient pas eux-mêmes.
5. Cliquez sur <span class="ui">Créer l'expédition</span>.

Le **type, le site et les deux magasins sont fixés à la création** : un groupage est un seul segment.

### Ajouter les ordres

Dans l'onglet <span class="ui">Ordres</span>, cliquez sur <span class="ui">Regrouper un ordre de transfert</span>.
La liste ne propose que les ordres qui peuvent rejoindre ce groupage : **planifiés**, du **même type**,
entre les **mêmes magasins**, et **dans aucun autre groupage**. Un ordre se retire du groupage de la
même façon. On ajoute et on retire des ordres tant que le groupage est
<span class="statut">En préparation</span> ou <span class="statut">Planifiée</span>.

### Ajouter des services standard

L'onglet <span class="ui">Services</span> sert à ajouter au groupage des **services standard** (articles
de type service) avec leur quantité. Un même service ne figure qu'une fois. Même règle de statut que pour les ordres.

### Les statuts du groupage

```mermaid
stateDiagram-v2
  [*] --> En_préparation
  En_préparation --> Planifiée
  En_préparation --> Annulée
  Planifiée --> Ordonnancé
  Planifiée --> Annulée
  Ordonnancé --> Planifiée
  Ordonnancé --> En_transit
  Ordonnancé --> Annulée
  En_transit --> Arrivée
  Arrivée --> Livrée
```

| Statut | Signification |
|---|---|
| <span class="statut">En préparation</span> | On réunit les ordres. |
| <span class="statut">Planifiée</span> | Le groupage est prêt. Exige **au moins un ordre** et une **arrivée prévue**. |
| <span class="statut">Ordonnancé</span> | Le départ est arrêté : le **plan** (dates, ressources planifiées) et les **ordres** sont **verrouillés**. Même exigences. Revenez à <span class="statut">Planifiée</span> pour modifier. |
| <span class="statut">En transit</span> | Le groupage est parti : tous ses ordres passent **En transit**. |
| <span class="statut">Arrivée</span> | Il est arrivé : tous ses ordres arrivent. Aucun stock ne bouge. |
| <span class="statut">Livrée</span> | Il est livré : **tous ses ordres sont reçus**. |
| <span class="statut">Annulée</span> | Ses ordres sont dégroupés ; il quitte sa tournée. |

Les ordres **suivent leur groupage** : on ne les fait partir ni les recevoir seuls. À la livraison, la
plateforme vérifie chaque ordre **avant de bouger quoi que ce soit** (casiers de destination, tâches
d'investigation) : si un seul ne peut pas être reçu, la livraison est arrêtée net. Le départ vérifie
aussi que chaque ordre a son magasin mobile et son agent.

Les règles de **plan et d'exécution** sont celles des ordres : le plan se modifie en
<span class="statut">En préparation</span> et <span class="statut">Planifiée</span> ; le magasin mobile
effectif jusqu'au départ, l'agent effectif jusqu'à la livraison. Les dates réelles (départ, arrivée,
livraison) sont remplies par les changements de statut.

:::warning[Un groupage sur une tournée n'avance pas seul]
S'il est sur une tournée, c'est la tournée qui le fait partir et arriver, arrêt par arrêt. La plateforme
refuse de changer son statut à la main : « Le groupage voyage sur la tournée : il part et est livré
quand la tournée sert ses arrêts ».
:::

## Les routes

Une **route** est un **modèle** : une suite ordonnée d'arrêts dans les magasins d'un site. Elle ne
décrit aucun jour précis.

1. Ouvrez <span class="ui">Routes</span> et cliquez sur <span class="ui">Ajouter un itinéraire</span>.
2. Remplissez le <span class="ui">Site</span>, le <span class="ui">Code</span>, le
   <span class="ui">Nom</span>, la <span class="ui">Description</span> et <span class="ui">Actif</span>,
   puis enregistrez.
3. Dans l'onglet <span class="ui">Arrêts</span>, cliquez sur <span class="ui">Ajouter un arrêt</span> :
   choisissez le <span class="ui">Magasin</span> et les <span class="ui">Minutes depuis l'arrêt
   précédent</span> (une durée indicative, qui ne peut pas être négative).
4. Réordonnez avec <span class="ui">Monter</span> et <span class="ui">Descendre</span> : la plateforme
   garde les positions de 1 à n.

Un magasin ne peut figurer qu'**une fois** sur une route. Le **premier arrêt** est l'arrêt de
**chargement** ; les suivants sont des arrêts de **livraison**. Le site d'une route ne change pas.

Une route déjà utilisée par une tournée **ne se supprime plus** : désactivez-la. Une route inactive ne
peut plus servir à planifier une tournée.

Si votre administrateur a importé le rapport, la **Fiche itinéraire** imprime la route et ses arrêts
avec les minutes indicatives.

## Les tournées

Une **tournée** exécute une route à une date : un **véhicule** (un magasin mobile) et son **agent**
suivent les arrêts, chargent les groupages au premier arrêt et les livrent aux autres.

### Planifier une tournée

1. Ouvrez <span class="ui">Tournées</span> et cliquez sur <span class="ui">Ajouter une tournée</span>.
2. Choisissez le <span class="ui">Site</span>, le <span class="ui">Numéro de tournée</span> et
   l'<span class="ui">Itinéraire</span> : une route **active**, avec des arrêts, du même site. La
   route est **fixée** à la création.
3. Indiquez le <span class="ui">Départ prévu</span> et l'<span class="ui">Arrivée prévue</span> (après le
   départ, obligatoire), puis le <span class="ui">Magasin mobile (véhicule)</span> et l'<span class="ui">Agent</span>
   prévus.
4. Cliquez sur <span class="ui">Créer la tournée</span>.

La tournée **copie les arrêts de la route**, chacun prévu à l'heure de départ plus les minutes cumulées
de la route. Changer le départ **déplace l'heure prévue de chaque arrêt** ; l'arrivée prévue se décale
aussi quand on la renvoie inchangée. Le bouton <span class="ui">Reporter</span> d'un arrêt change son
heure prévue.

### Rattacher des groupages

Dans l'onglet <span class="ui">Groupages</span>, cliquez sur <span class="ui">Rattacher un groupage</span>
tant que la tournée est <span class="statut">Planifiée</span>. La liste ne propose que les groupages :

- du même site, sans tournée, encore modifiables (**En préparation** ou **Planifiée**) ;
- qui **partent du premier arrêt** de la tournée (« une tournée ne charge qu'à son premier arrêt ») ;
- et qui vont vers **l'un des arrêts suivants**, dans l'ordre de la route.

**Ordonnancez ensuite chaque groupage** : la tournée ne démarre que si tous ses groupages sont
<span class="statut">Ordonnancé</span>. <span class="ui">Détacher</span> retire un groupage tant que la
tournée est planifiée. L'onglet <span class="ui">Ordres</span> liste tous les ordres de tous les
groupages, avec leur groupage.

### Conduire la tournée

L'onglet <span class="ui">Arrêts</span> montre **Déroulement de la tournée** : une étape par arrêt. La
colonne <span class="ui">Rôle</span> distingue le <span class="ui">Chargement</span> (premier arrêt) des
arrêts de <span class="ui">Livraison</span>.

1. **<span class="ui">Départ</span>** (premier arrêt) : démarre la tournée. La plateforme exige alors le
   **magasin mobile effectif** et l'**agent effectif** (repris du plan s'ils sont vides) et que tous les
   groupages soient ordonnancés et partent du premier arrêt. Elle **charge** tous les groupages : ils
   passent **En transit** et leur stock passe dans le véhicule.
2. À chaque arrêt de livraison, **<span class="ui">Arrivé</span>** enregistre l'arrivée : les groupages
   destinés à cet arrêt passent à <span class="statut">Arrivée</span>.
3. Puis **<span class="ui">Livré</span>** livre ces groupages : leurs ordres sont reçus, la demande des
   ordres d'envoi est terminée. On ne peut pas marquer un arrêt livré **avant** d'y être arrivé.
4. **<span class="ui">Terminer</span>** (dernier arrêt) clôt la tournée une fois **tous les arrêts**
   desservis.

Tout refus (stock, casier, tâche d'investigation manquante) **arrête** le départ ou le passage : rien
n'est à moitié fait, et une nouvelle tentative ne déplace que ce qui reste.

:::tip[Le véhicule de la tournée s'impose]
Une fois la tournée démarrée, son magasin mobile et son agent **remplacent** ceux de ses groupages et de
leurs ordres : toute la tournée voyage dans un seul véhicule. Ces champs deviennent en lecture seule sur
les groupages et les ordres, avec la mention « Imposé par la tournée ». Le véhicule d'une tournée
démarrée ne change plus.
:::

### Les statuts de la tournée

```mermaid
stateDiagram-v2
  [*] --> Planifiée
  Planifiée --> En_cours
  Planifiée --> Annulée
  En_cours --> Terminée
```

| Statut | Signification |
|---|---|
| <span class="statut">Planifiée</span> | La route, les heures, le véhicule et les groupages se modifient. |
| <span class="statut">En cours</span> | Démarrée : les arrêts s'enchaînent. Le véhicule est figé. |
| <span class="statut">Terminée</span> | Tous les arrêts sont desservis. L'arrivée réelle est enregistrée. |
| <span class="statut">Annulée</span> | Ses groupages sont détachés. |

Le bouton <span class="ui">Départ</span> et le bouton <span class="ui">Terminer</span> sont proposés
selon les statuts que votre rôle peut choisir.

## Plan et exécution, côte à côte

Sur les fiches du groupage, de la tournée et de l'ordre, deux blocs se répondent ligne pour ligne :

- **<span class="ui">Planification</span>** : ce qui est prévu (départ, arrivée, ressources
  planifiées) ;
- **<span class="ui">Exécution</span>** : ce qui s'est passé (départ réel, arrivée réelle, ressources
  effectives), rempli par les changements de statut.

Cette règle de vocabulaire vaut partout : **« prévu » pour le plan, « réel » ou « effectif » pour
l'exécution**.

## Imprimer

Si votre administrateur les a importés, les rapports de tournée sont :

- la **Feuille de route** : la tournée arrêt par arrêt, quoi charger et livrer, avec l'arrivée et le
  passage à renseigner ;
- le **Manifeste de chargement** : tout ce qui est chargé dans le véhicule au premier arrêt, groupage par
  groupage ;
- l'**Exécution de la tournée** : le prévu face au réalisé arrêt par arrêt, avec chaque retard ;
- les **Tournées du jour** (liste) ;
- la **Ponctualité des livraisons** (taux de ponctualité sur une période, par itinéraire et par agent) ;
- la **Fiche itinéraire** (depuis une route).

Voir [Export, impression et import](../prendre-en-main/export-impression-import.md).

## Règles à connaître

- **Un groupage ne se crée qu'entre deux magasins différents.**
- **Un ordre ne rejoint qu'un groupage** de même type et de mêmes magasins, et il doit être planifié.
- **Une tournée charge à son premier arrêt seulement**, au démarrage.
- **Un groupage sur une tournée suit la tournée**, jamais seul.
- **Un arrêt de livraison s'atteint avant de se livrer.**
- **Le premier arrêt ne se « livre » pas à la main** : il est desservi au démarrage.

## Pour aller plus loin

- [Ordres de transfert](./ordres-de-transfert.md)
- [Avis de retour](./avis-de-retour.md)
- [Tâches](./taches.md)
- [Aperçu de la mise à disposition](./apercu.md)
