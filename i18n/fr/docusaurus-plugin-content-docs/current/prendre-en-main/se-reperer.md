---
sidebar_position: 2
title: "Se repérer dans l'application"
description: "Accueil, menu, fil d'Ariane, en-tête de page, navigation entre les fiches et pages refusées."
---

# Se repérer dans l'application

Le répartiteur doit passer d'une prise en charge à une demande de mise à disposition, puis vérifier un kit au magasin. Toutes les pages d'Elite Maintenance suivent la même organisation : une fois qu'on la connaît, on s'oriente partout.

## La page d'accueil

Une fois connecté, l'accueil présente votre organisation (« Bienvenue chez… ») et des **cartes**, une par module auquel vous avez accès, regroupées en <span class="ui">Modules métiers</span> et <span class="ui">Fonctionnalités support</span>. Une carte ouvre la première page du module que vos droits permettent d'ouvrir. Une carte annonce <span class="ui">À venir</span> quand le module n'est pas encore disponible, et <span class="ui">Vous n'avez pas accès à ce module</span> quand vos rôles ne l'ouvrent pas. Le bouton <span class="ui">Aller au tableau de bord</span> mène à votre [tableau de bord](./tableau-de-bord.md).

## Le menu latéral

Le menu de gauche ne montre **que ce que vos rôles vous ouvrent**. Un module n'apparaît que si au moins une de ses pages vous est ouverte. Le bouton <span class="ui">Afficher ou masquer la navigation</span> de l'en-tête le replie.

:::note[Pourquoi un menu absent ?]
Une page s'ouvre quand vous détenez le droit de lecture de ses données **et** le droit d'affichage de son entrée de menu. Si un collègue voit une page que vous ne voyez pas, comparez vos rôles dans l'onglet <span class="ui">Accès</span> de votre [profil](./connexion-et-profil.md). Un lien vers une page qui ne vous est pas ouverte mène à la page <span class="ui">Accès refusé</span> (voir plus bas).
:::

## Le fil d'Ariane

Sous l'en-tête, le fil d'Ariane (<span class="ui">Fil d'Ariane</span>) indique où vous êtes, par exemple <span class="ui">Retraitement</span> › <span class="ui">Prises en charge</span> › <span class="ui">Modifier</span>. Il suit le chemin du menu jusqu'à la page courante.

## L'en-tête de page

Chaque page porte le même en-tête :

- l'**icône** et le **titre** de la page, la même icône que son entrée de menu ;
- sur une **liste**, une courte description de l'objet géré ;
- sur une **fiche**, le **numéro de l'enregistrement** : « Numéro : **valeur** ». Quand l'objet appartient à un site, le site en fait partie : « Site : **SITE0001** · Numéro d'actif : **AST00042** ». Une fiche à trois niveaux, comme le stock, ajoute le magasin : site, magasin, numéro d'article ;
- les boutons d'action de la page (Enregistrer, Ajouter, Imprimer…), et à droite le menu <span class="ui">Autres actions</span>.

### Le menu Autres actions

Le menu aux trois points (<span class="ui">Autres actions</span>) **répète toutes les actions de l'en-tête**, en groupes séparés par un trait :

1. **Ce qui crée** : Ajouter ou Enregistrer, les autres façons de créer de la page, puis l'importation (voir [Export, impression et importation](./export-impression-import.md)).
2. **Ce qui travaille sur les données** : <span class="ui">Recherche avancée…</span>, <span class="ui">Réinitialiser la recherche</span>, <span class="ui">Exporter</span> et les actions propres à la page.
3. **La sortie** : Annuler ou Retour.

Un utilisateur en lecture seule ne voit pas le premier groupe.

## Pages en lecture seule

Si vous pouvez **lire** une page sans pouvoir y **écrire**, la plateforme ne cache rien, elle bloque les changements :

- sur une liste, le crayon devient <span class="ui">Consulter</span> ;
- sur une fiche, les champs sont grisés et les boutons de parcours (l'icône liste qui ouvre une sélection) sont retirés ;
- les boutons d'ajout, d'enregistrement, de téléversement, de changement de statut et d'importation n'apparaissent pas.

## Quitter une fiche avec des modifications non enregistrées

Si vous quittez une fiche alors que vous avez modifié des champs sans enregistrer, la plateforme vous **demande d'abord confirmation**. Cela vaut quand vous cliquez sur un lien, sur le menu, sur Retour, et même quand vous fermez l'onglet du navigateur. Rien n'est perdu par accident.

Les modifications que vous venez d'enregistrer ne déclenchent évidemment pas la question.

## Passer d'une fiche à l'autre

Quand vous ouvrez une fiche depuis une liste, des boutons de navigation apparaissent dans l'en-tête :

| Bouton | Action |
|---|---|
| `\|<` <span class="ui">Première fiche</span> | Va à la première fiche de la liste. |
| `<` <span class="ui">Fiche précédente</span> | Recule d'une fiche. |
| `>` <span class="ui">Fiche suivante</span> | Avance d'une fiche. |
| `>\|` <span class="ui">Dernière fiche</span> | Va à la dernière fiche. |
| <span class="ui">Retour à la liste</span> | Revient à la liste, avec vos filtres. |

Un compteur indique votre position (par exemple « 3 / 12 »). Les fiches suivent la liste telle que vous l'avez filtrée et triée. Deux garde-fous :

- si la fiche courante contient des modifications non enregistrées, la plateforme demande si vous voulez les <span class="ui">Abandonner</span> avant de changer de fiche ;
- si la liste a changé depuis que vous l'avez ouverte (des fiches ajoutées, supprimées ou réordonnées), la fiche suivante peut être introuvable : la plateforme propose alors de <span class="ui">Retour à la liste</span> pour la revoir telle qu'elle est.

## Le pied de page

Le pied de page affiche le copyright et le **soutien technique** de votre organisation : un numéro de téléphone (<span class="ui">Appeler le soutien technique</span>) et un courriel (<span class="ui">Écrire au soutien technique</span>). Chacun n'apparaît que s'il est renseigné. La page <span class="ui">À propos</span> reprend ces coordonnées.

## La page Accès refusé

Si vous ouvrez une page pour laquelle vous n'avez pas le droit, ou si une donnée principale de la page vous est refusée, la plateforme affiche **Accès refusé** : « Vous n'avez pas le rôle ou la permission requis pour consulter cette page. » Le bouton <span class="ui">Retour au tableau de bord</span> ou <span class="ui">Retour à l'application</span> vous ramène en lieu sûr.

Dans un formulaire, un refus sur une **liste secondaire** (la liste de choix d'un champ, par exemple) ne vous fait **pas** quitter la page : le champ vous dit qu'il n'a pas accès à la liste, et ce que vous avez saisi est conservé.

Pour obtenir l'accès, demandez à votre administrateur le rôle qui convient (voir [Rôles et profils](../decouvrir/roles-et-profils.md)).

## Pour aller plus loin

- [Listes et recherche](./listes-et-recherche.md)
- [Fiches : onglets, codes, statuts](./fiches.md)
- [Notifications](./notifications.md)
