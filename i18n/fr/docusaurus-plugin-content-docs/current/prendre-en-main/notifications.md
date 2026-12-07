---
sidebar_position: 6
title: "Notifications"
description: "La cloche, les messages non lus, l'ouverture d'un message et le lien vers l'enregistrement concerné."
---

# Notifications

Un avis de retraitement vient d'être ouvert pour un retour du bloc, ou une prise en charge a démarré : la plateforme prévient les personnes concernées sans qu'elles aient à surveiller les listes. Ces messages arrivent dans la **cloche** de l'en-tête.

## Qui reçoit quoi

Les notifications sont envoyées à des **groupes** de personnes (par exemple, le groupe qui suit les entrées d'outils ou celui qui suit les alertes de stock), selon un **modèle** défini par l'administrateur. Vous ne recevez que ce qui concerne les groupes dont vous êtes membre. Les administrateurs de la plateforme reçoivent toutes les notifications.

Contenu et destinataires se règlent dans [Notifications (administration)](../administration/notifications.md).

## La cloche

La cloche se trouve dans l'en-tête. Quand vous avez des messages non lus, un **badge** affiche leur nombre. La plateforme relit ce nombre régulièrement, à chaque changement de page et quand vous revenez sur l'onglet du navigateur. Elle ne le fait pas quand l'onglet est caché.

Cliquez sur la cloche : un menu montre vos **dix dernières** notifications. Chacune affiche :

- une **icône** (celle du modèle ou, à défaut, une icône selon le résultat : <span class="ui">Succès</span>, <span class="ui">Erreur</span> ou <span class="ui">Information</span>) ;
- un **titre** ;
- une **description**, limitée à deux lignes.

Le menu propose <span class="ui">Tout marquer comme lu</span> et <span class="ui">Tout voir</span>. S'il n'y a rien : « Aucune notification. »

## Ouvrir un message

Cliquez sur une notification (ou donnez-lui le focus au clavier et appuyez sur Entrée ou Espace) : elle est **marquée comme lue** et son message complet s'ouvre dans une fenêtre.

## Aller à l'enregistrement concerné

Quand la notification pointe vers un enregistrement, un **bouton** est présent sur sa ligne :

- <span class="ui">Consulter l'enregistrement</span> : ouvre la fiche dans la plateforme, et marque la notification comme lue ;
- <span class="ui">Ouvrir le lien dans un nouvel onglet</span> : pour une notification qui vient d'un système extérieur, ouvre l'adresse dans un nouvel onglet.

Un clic sur ce bouton ne rouvre pas en plus la fenêtre du message. Pas de bouton ? Alors la notification n'a pas de lien exploitable.

## La page Notifications

<span class="ui">Tout voir</span> ouvre la page <span class="ui">Notifications</span> : « Ce qui vous a été envoyé au cours du dernier mois », paginée, avec le même fonctionnement que le menu de la cloche et le bouton <span class="ui">Tout marquer comme lu</span>.

## Règles à connaître

- **Les notifications sont conservées un mois.** Lues ou non, elles sont ensuite supprimées automatiquement.
- **Le texte est composé à l'ouverture.** Si l'administrateur corrige le texte d'un modèle, les notifications déjà reçues affichent la nouvelle version.
- Si le modèle d'une notification a été supprimé, elle affiche : « Le modèle de cette notification n'existe plus ». Elle n'a alors ni texte ni lien.
- Si le chargement échoue, la plateforme l'indique (« Impossible de charger les notifications ») sans vous sortir de votre page.
- Une notification est une **information**, pas une tâche : elle ne remplace pas le suivi des listes et des statuts.

## Pour aller plus loin

- [Se repérer dans l'application](./se-reperer.md)
- [Notifications (administration)](../administration/notifications.md)
