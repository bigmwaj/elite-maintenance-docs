---
sidebar_position: 1
title: "Connexion et profil"
description: "Ouvrir une session, choisir sa langue, tenir son profil à jour et se déconnecter."
---

# Connexion et profil

Le quart de soir commence à l'URDM. La préposée arrive au poste, ouvre Elite Maintenance et doit retrouver ses outils : les avis de retraitement à traiter, les prises en charge en cours. Cette page explique comment ouvrir sa session, régler sa langue et tenir son profil à jour.

## Ouvrir une session

Elite Maintenance n'a pas de mot de passe qui lui soit propre. Vous vous connectez par le **service de connexion de votre organisation** (celui que votre hôpital utilise déjà pour ses autres applications).

1. Ouvrez l'adresse d'Elite Maintenance dans votre navigateur.
2. Cliquez sur <span class="ui">Connexion</span>.
3. Identifiez-vous auprès du service de connexion de votre organisation.
4. Vous revenez dans Elite Maintenance, sur la page que vous aviez demandée.

La plateforme relie votre connexion à **votre compte Elite Maintenance** grâce à votre **courriel**, à condition que votre fournisseur d'identité l'ait **vérifié**. Ce sont les droits de votre compte (vos rôles) qui décident de ce que vous voyez, pas le service de connexion.

### Si la connexion est refusée

Vous pouvez être authentifié correctement et tout de même refusé par la plateforme. Un message l'explique sur la page d'accueil.

| Message | Ce que cela signifie | Que faire |
|---|---|---|
| Aucun compte ne correspond à votre adresse courriel | Aucun compte de la plateforme ne porte votre courriel. | Demandez à un administrateur de créer votre compte. |
| Plusieurs comptes utilisent votre adresse courriel | Le courriel est partagé par plusieurs comptes. | Demandez à un administrateur de corriger la situation. |
| Votre fournisseur d'identité n'a pas vérifié votre adresse courriel | Sans courriel vérifié, la plateforme ne peut pas vous reconnaître. | Faites vérifier votre courriel auprès du service de connexion de votre organisation. |
| Votre compte sur cette plateforme est désactivé | Votre compte existe mais est désactivé. | Demandez à un administrateur de le réactiver. |
| Votre compte n'a pas pu être vérifié pour le moment | Panne passagère. | Réessayez dans un instant. |
| Votre connexion n'a pas été acceptée | Refus sans autre précision. | Réessayez, puis contactez votre administrateur. |

:::tip
Les tentatives de connexion rattachées à votre compte sont conservées : vous les retrouvez dans l'onglet <span class="ui">Historique de connexion</span> de votre profil.
:::

## Choisir sa langue

Elite Maintenance existe en **français** et en **anglais**. Le sélecteur de langue (<span class="ui">Changer de langue</span>) se trouve dans l'en-tête. Quand vous changez de langue, la page se recharge : c'est voulu, pour que les dates, les nombres et les menus passent tous dans la nouvelle langue.

Vous pouvez aussi enregistrer une **langue préférée** dans votre profil. Elle s'applique à l'ouverture de la plateforme, **sur un navigateur où vous n'avez encore fait aucun choix**. Si vous avez déjà choisi une langue avec le sélecteur de l'en-tête, ce choix l'emporte.

## Votre profil

Ouvrez le menu utilisateur de l'en-tête (<span class="ui">Menu utilisateur</span>), puis <span class="ui">Profil</span>. La page <span class="ui">Mon profil</span> comporte trois onglets.

### Onglet Profil

- **Photo** : cliquez sur <span class="ui">Téléverser</span> pour choisir une image PNG, JPEG ou WebP de 2 Mo ou moins. <span class="ui">Retirer</span> supprime la photo.
- **Code du contact, Type et Courriel** : affichés, non modifiables. Le courriel ne se change pas ici, car c'est lui qui relie votre connexion à votre compte.
- **Titre, Prénom, Nom**, **Téléphone au travail**, **Téléphone à domicile**, **Adresse au travail**, **Adresse à domicile**.
- **Site par défaut** : le site que la plateforme présélectionne dans vos formulaires et dans les recherches (voir [Listes et recherche](./listes-et-recherche.md)). La liste ne propose que les sites couverts par vos rôles. Si le site enregistré n'est plus couvert, un avertissement vous le dit. Choisissez <span class="ui">Aucun site par défaut</span> pour ne pas en avoir.
- **Langue préférée** : <span class="ui">Utiliser la langue de mon navigateur</span>, English ou Français.

Enregistrez avec <span class="ui">Enregistrer</span> dans l'en-tête de la page.

Si votre administrateur l'autorise, un encadré <span class="ui">Mot de passe et connexion</span> propose le bouton <span class="ui">Gérer ma connexion</span>. Il ouvre, dans un nouvel onglet, la page de votre service de connexion où vous gérez votre mot de passe et vos méthodes d'authentification. Si l'encadré est absent, c'est que cette option n'est pas ouverte pour vous.

### Onglet Accès

Il liste, en lecture seule, vos **rôles**, vos **groupes**, vos **sites** couverts et vos **privilèges**. C'est l'endroit où vérifier pourquoi un menu ou un bouton n'apparaît pas pour vous.

### Onglet Historique de connexion

Vos dernières tentatives de connexion résolues à votre compte, réussies ou refusées.

## La page À propos

Depuis le menu utilisateur, <span class="ui">À propos</span> présente :

- le produit et son slogan, « Conçue pour le retraitement. Prête pour la maintenance. » ;
- votre organisation (nom, slogan, logo) sous <span class="ui">Installation</span> ;
- le <span class="ui">Mode de fonctionnement</span> : <span class="ui">Intra-hospitalier</span> ou <span class="ui">Centrale de retraitement</span> (voir [Modes d'installation](../decouvrir/modes-d-installation.md)) ;
- l'<span class="ui">Assistance</span> : les coordonnées du soutien technique, ou l'invitation à contacter votre administrateur.

## La page de configuration incohérente

Si, après votre connexion, vous arrivez sur une page intitulée **La configuration de la solution n'est pas cohérente**, ce n'est pas un problème de votre compte. L'écran et le serveur ne s'accordent pas sur le mode de fonctionnement (intra-hospitalier ou centrale de retraitement), ou le serveur ne l'indique pas. La page affiche le mode de l'interface et celui du serveur. L'application reste indisponible jusqu'à la correction : **contactez votre administrateur**. Seuls le changement de langue et la déconnexion sont offerts.

## Se déconnecter

Ouvrez le menu utilisateur, puis cliquez sur <span class="ui">Déconnexion</span>. Votre session est fermée et vous êtes ramené à l'accueil. Sur un poste partagé (un poste de l'URDM, par exemple), déconnectez-vous toujours en quittant.

Si votre session expire pendant que vous travaillez, la plateforme vous renvoie vers la connexion ; vous revenez ensuite à la page où vous étiez.

## Pour aller plus loin

- [Se repérer dans l'application](./se-reperer.md)
- [Rôles et profils](../decouvrir/roles-et-profils.md)
- [Utilisateurs et accès](../administration/utilisateurs-et-acces.md)
