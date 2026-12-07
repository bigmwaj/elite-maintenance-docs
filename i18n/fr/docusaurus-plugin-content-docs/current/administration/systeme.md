---
sidebar_position: 9
title: "Système"
description: "Superviser les messages entre les parties de la plateforme, régler les tâches de fond et chercher les documents joints."
---

# Système

Le menu <span class="ui">Système</span> sert à **superviser** la plateforme : vérifier que ses messages internes partent bien, et régler les **tâches planifiées** qui tournent sans personne devant l'écran (générer les bons de travail préventifs, purger l'historique). Il s'adresse à l'administrateur, pas aux utilisateurs courants.

## Avant de commencer

:::note[Droits nécessaires]
Rôle **Administrateur de la plateforme**. Pour déléguer : `MESSAGE_READ` (messages) et `BACKGROUND_TASK_READ` / `BACKGROUND_TASK_WRITE` (tâches de fond), avec les privilèges de menu correspondants.
:::

## Messages sortants et sujets des messages

Quand une partie de la plateforme doit en informer une autre (une réception acceptée qui crédite le stock, un ordre reçu qui ouvre un avis de retraitement, une notification), elle dépose un **message** dans une boîte d'envoi commune, qui le transmet ensuite. Les deux écrans de supervision sont **en lecture seule**.

### Messages sortants

<span class="ui">Système</span> › <span class="ui">Messages sortants</span> liste les messages, du plus récent au plus ancien. Filtrez par service, par statut, par sujet et par jour de création. Ouvrir une ligne affiche le message en entier : son contenu, son identifiant et sa dernière erreur.

| Statut | Signification |
|---|---|
| <span class="statut">En attente</span> | Enregistré, pas encore pris en charge. |
| <span class="statut">En cours d'envoi</span> | En train d'être transmis. |
| <span class="statut">Envoyé</span> | Transmis. |
| <span class="statut">Erreur</span> | La transmission a échoué. |
| <span class="statut">Annulé</span> | Jamais envoyé, conservé pour mémoire. |

Les colonnes utiles : <span class="ui">Tentatives</span>, <span class="ui">Dernière erreur</span> et <span class="ui">Prochaine tentative</span>. Une ligne marquée <span class="ui">Jamais réessayé</span> est un message **illisible** : il est conservé pour enquête et ne repart pas.

Ce qu'il faut en retenir :

- Quand le canal de transmission est indisponible, la plateforme **ne renonce jamais** : elle réessaie à des intervalles de plus en plus longs, dans l'ordre, jusqu'à ce que ça passe. Quelques lignes en <span class="statut">Erreur</span> pendant une panne sont normales ; un statut <span class="statut">Erreur</span> qui dure sans changement de **Tentatives** mérite un appel au soutien technique.
- Un message est transmis **au moins une fois** : le récepteur sait ignorer un doublon.
- Les messages envoyés sont purgés après **sept jours** ; les messages en erreur sont conservés.

### Sujets des messages

<span class="ui">Système</span> › <span class="ui">Sujets des messages</span> regroupe la boîte d'envoi par **sujet**, avec le nombre de messages par statut, les services concernés, la <span class="ui">Dernière écriture</span> et le <span class="ui">Dernier envoi</span>. Un compte ouvre la liste des messages de ce sujet et de ce statut. Seuls les messages encore conservés comptent : un message envoyé puis purgé n'apparaît plus.

## Tâches de fond

Certains travaux se font **tout seuls, à heure fixe** : ce sont les tâches de fond. <span class="ui">Système</span> › <span class="ui">Tâches de fond</span> les liste, avec leur horaire, leur état et leurs exécutions.

### Les trois tâches

| Tâche | Ce qu'elle fait | Horaire par défaut (UTC) | Paramètre |
|---|---|---|---|
| Génération des bons de travail préventifs | Crée les bons de travail préventifs de chaque plan de maintenance actif arrivé à échéance. | Chaque jour à 06:00 | <span class="ui">Anticipation (jours)</span>, 0 par défaut : les plans échus dans ce nombre de jours sont générés dès maintenant. |
| Purge des notifications | Supprime les notifications plus anciennes que la durée de conservation, lues ou non. | Chaque jour à 03:00 | <span class="ui">Conservation (jours)</span>, 30 par défaut. |
| Purge des exécutions de tâches de fond | Supprime l'historique des exécutions plus anciennes que la durée de conservation. | Chaque jour à 03:30 | <span class="ui">Conservation (jours)</span>, 90 par défaut. |

### Les heures sont en UTC

**Tous les horaires sont en temps universel (UTC)**, pas à l'heure du Québec : 06:00 UTC tombe à 01:00 ou 02:00 le matin selon la saison. Ajustez l'horaire en conséquence. De même, « aujourd'hui » pour la génération préventive est la date UTC.

### Modifier l'horaire d'une tâche

1. Ouvrez la tâche.
2. Dans <span class="ui">Horaire</span>, saisissez l'horaire sous forme de **cron de six champs** : seconde, minute, heure, jour du mois, mois, jour de la semaine. Exemple : `0 0 3 * * *` pour chaque jour à 03:00 UTC. Le menu <span class="ui">Horaires courants</span> propose les cas fréquents (toutes les 15 minutes, chaque heure, chaque jour à 03:00 ou 06:00, chaque dimanche, le premier du mois) ; l'écran traduit l'horaire en clair.
3. Cochez ou décochez <span class="ui">Activée</span>. Une tâche désactivée est <span class="statut">Non planifiée (désactivée)</span> : elle ne part plus toute seule.
4. Réglez les <span class="ui">Paramètres</span> de la tâche : chaque valeur a un défaut, rappelé sous le champ, et <span class="ui">Revenir à la valeur par défaut</span> le rétablit.
5. Enregistrez. Le service applique l'horaire et les paramètres sous 30 secondes.

Un lien <span class="ui">Revenir à l'horaire par défaut</span> annule votre changement ; la liste signale les tâches dont l'horaire diffère du défaut.

### Lancer maintenant

<span class="ui">Lancer maintenant</span> demande une exécution immédiate : elle démarre sous quelques secondes (l'écran annonce jusqu'à 30 s) et l'écran indique qui l'a demandée. Si la tâche est déjà **en cours**, la demande attend la fin de l'exécution.

### L'historique des exécutions

La section <span class="ui">Exécutions</span> d'une tâche liste chacune de ses exécutions : le <span class="ui">Déclencheur</span> (<span class="statut">Planifiée</span> ou <span class="statut">Lancée à la main</span>), l'heure de départ, la <span class="ui">Durée</span>, la personne qui l'a demandée, l'instance qui l'a faite, et le <span class="ui">Résultat</span> : <span class="statut">En cours</span>, <span class="statut">Réussie</span> ou <span class="statut">Échouée</span>. Le résultat d'une exécution réussie dit ce qu'elle a fait (le nombre de bons générés, de notifications purgées…).

### Règles à connaître

- **Une seule exécution à la fois** par tâche : si une exécution est encore en cours à l'heure suivante, cette occurrence est sautée.
- Si la plateforme a été arrêtée au moment prévu, les occurrences manquées ne sont exécutées qu'**une seule fois** au retour.
- Une exécution dont la fin n'est jamais rapportée est abandonnée comme <span class="statut">Échouée</span> au bout de deux heures.
- Si le service concerné est indisponible à l'heure prévue, l'exécution est <span class="statut">Échouée</span> tout de suite ; la prochaine occurrence réessaiera.

:::tip[Quand la génération préventive est en retard]
Les plans de maintenance préventive en retard parce qu'une génération a échoué sont signalés par la notification `MNT-PM-GENERATE-ERROR` (voir [Notifications](./notifications.md)). Consultez alors l'historique de la tâche pour la cause.
:::

## Documents

<span class="ui">Analytique</span> › <span class="ui">Documents</span> permet de **chercher parmi tous les fichiers joints** aux enregistrements de la plateforme (photos d'instruments, certificats, bons signés…), quel que soit l'écran d'où ils ont été ajoutés.

1. Choisissez un <span class="ui">Service</span> : seuls ceux qui contiennent des documents sont proposés.
2. Au besoin, restreignez à une entité (ou laissez <span class="ui">Toutes les entités</span>).
3. Lancez la recherche et téléchargez le fichier voulu.

Chaque fichier se retrouve aussi sur la fiche de l'enregistrement auquel il est joint (onglet <span class="ui">Documents</span>) ; l'écran d'analyse est surtout utile pour retrouver un fichier dont on ne sait plus à quoi il était joint.

## Pour aller plus loin

- [Notifications](./notifications.md)
- [Rapports et indicateurs du retraitement](../retraitement/rapports-et-indicateurs.md)
- [Maintenance préventive](../maintenance/maintenance-preventive.md)
