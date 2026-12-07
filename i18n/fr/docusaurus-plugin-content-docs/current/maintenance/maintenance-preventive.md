---
sidebar_position: 4
title: "Maintenance préventive"
description: "Planifier l'entretien régulier des équipements et laisser la plateforme créer les bons de travail à l'échéance."
---

# Maintenance préventive

Le stérilisateur à vapeur doit être contrôlé tous les trois mois ; le laveur-désinfecteur, une fois par
mois. Personne ne devrait avoir à s'en souvenir : on décrit l'entretien **une fois** dans un **plan de
maintenance**, et la plateforme crée chaque fois le bon de travail à l'échéance.

:::info[Par extension]
La maintenance préventive vient **par extension** du retraitement. Elle protège les équipements dont
l'unité de retraitement dépend (laveurs-désinfecteurs, stérilisateurs, autoclaves, équipements
biomédicaux) en évitant qu'ils tombent en panne au milieu d'une journée chargée.
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Planificateur (`STD-MAINTENANCE_PLANNER`) : `MAINTENANCE_PLAN_READ` / `MAINTENANCE_PLAN_WRITE`.
La génération automatique ne demande aucun droit : elle est faite par la plateforme.
:::

Il faut un site et un [actif](actifs-emplacements-compteurs.md) : un plan nomme toujours l'actif qu'il
entretient.

## Créer un plan

1. Ouvrez <span class="ui">Maintenance</span> › <span class="ui">Maintenance préventive</span>, puis cliquez
   sur <span class="ui">Planifier une maintenance préventive</span>.
2. Dans **Identification**, choisissez le **site**, puis le code du plan (<span class="ui">Générer le code du plan</span>
   ou saisie libre), le nom et la description.
3. Dans **Portée**, choisissez l'<span class="ui">Actif</span> (obligatoire) et, si le plan couvre un point
   fixe, l'<span class="ui">Emplacement</span>.
4. Dans **Planification**, choisissez la <span class="ui">Fréquence</span> :

| Fréquence | Pour… |
|---|---|
| <span class="statut">Quotidienne</span>, <span class="statut">Hebdomadaire</span>, <span class="statut">Mensuelle</span>, <span class="statut">Trimestrielle</span>, <span class="statut">Semestrielle</span>, <span class="statut">Annuelle</span> | Un entretien à intervalle de calendrier. |
| <span class="statut">Selon le compteur</span> | Un entretien lié à l'usage ; la plateforme ne calcule pas d'échéance de calendrier (voir plus bas). |

5. Indiquez la <span class="ui">Valeur de fréquence</span> (« toutes les N périodes » : 2 avec
   <span class="statut">Mensuelle</span> donne un entretien tous les deux mois), la
   <span class="ui">Prochaine échéance</span> et les <span class="ui">Heures estimées</span>.
6. Cliquez sur <span class="ui">Créer le plan</span>.

Le site d'un plan est fixé à la création. L'onglet <span class="ui">Classification</span> range le plan
selon vos [systèmes de classification](../administration/classification.md).

## Comment les bons sont générés

La génération est une **tâche de fond quotidienne** de la plateforme, pas une action à faire.

1. **Chaque jour à 06:00 UTC** (heure universelle ; ajustez à votre fuseau), la plateforme cherche les
   plans **actifs** dont la prochaine échéance est arrivée ou dépassée.
2. Pour chacun, elle crée un **bon de travail de type `PREVENTIVE` au statut**
   <span class="statut">Brouillon</span>, qui reprend du plan : le nom, la description, le site, l'actif,
   l'emplacement, les heures estimées, l'échéance et les classifications. Son numéro vient d'une suite
   de numérotation propre à la génération (préfixe `PMWO`), distincte de celle des bons créés à la main.
3. Elle note la date de génération sur le plan et **avance la prochaine échéance** selon la
   fréquence : un plan mensuel dû le 1er mars sera dû le 1er avril.
4. Elle envoie la notification `MNT-PM-GENERATE` aux membres du groupe de la
   planification (voir [Notifications](../prendre-en-main/notifications.md)).

Le bon créé est un **brouillon** : un planificateur le revoit, puis le fait suivre son cours normal
(voir [Bons de travail](bons-de-travail.md)).

### Générer tout de suite

Dans la liste, <span class="ui">Générer maintenant</span> crée le bon d'un plan sans attendre le prochain
passage ; un message confirme : « Bon de travail généré à partir de ‹ nom du plan › ».

### Générer à l'avance : les jours d'avance

Par défaut, un plan n'est généré que le jour de son échéance. L'administrateur peut régler le paramètre
**jours d'avance** (`leadDays`, 0 par défaut) pour que les bons soient créés quelques jours plus tôt, de
sorte que le technicien dispose du temps de préparer pièces et outils. Il se règle, comme l'heure
d'exécution, dans <span class="ui">Système</span> › <span class="ui">Tâches de fond</span> (voir
[Système](../administration/systeme.md)). Une exécution manquée parce que la plateforme était arrêtée
n'est rattrapée qu'**une seule fois**.

### Historique de génération

L'onglet <span class="ui">Bons de travail générés</span> du plan liste chaque bon créé : son numéro et la
date et l'heure de génération. Si aucun n'a encore été créé, l'onglet l'indique.

## Règles à connaître

- **Chaque plan est traité seul.** Si la génération échoue pour un plan, les autres sont quand même
  générés ; le plan en échec **reste dû** et sera retenté au prochain passage. Les administrateurs sont
  alors notifiés (`MNT-PM-GENERATE-ERROR`).
- **Plan « Selon le compteur »** : après une génération, la plateforme ne fixe aucune prochaine échéance.
  Pour déclencher le cycle suivant, saisissez vous-même la prochaine échéance dans le plan.
- **L'échéance se lit en heure universelle (UTC)** : un plan dû « aujourd'hui » l'est selon la date UTC.
- Un bon généré **n'est pas modifié par le plan ensuite** : modifier le plan n'affecte que les bons à venir.

## Pour aller plus loin

- [Bons de travail](bons-de-travail.md)
- [Actifs, emplacements et compteurs](actifs-emplacements-compteurs.md)
- [Système](../administration/systeme.md) : régler l'heure et les jours d'avance de la génération.
