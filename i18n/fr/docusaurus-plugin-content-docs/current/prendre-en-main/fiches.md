---
sidebar_position: 4
title: "Les fiches et leurs onglets"
description: "Créer et modifier un enregistrement, générer un code, choisir une valeur liée, joindre des documents, suivre le statut et classer."
---

# Les fiches et leurs onglets

Un avis de retraitement vient d'arriver à l'URDM. La préposée ouvre une fiche, y joint la photo d'un instrument abîmé, ajoute une note pour l'équipe de soir et fait passer l'avis à l'étape suivante. Tous ces gestes passent par la **fiche** : la page d'un enregistrement, avec ses onglets. Les fiches de tous les modules (avis, prises en charge, kits, outils, bons de travail, bons de commande…) fonctionnent de la même façon.

## Créer ou modifier une fiche

1. Depuis une liste, cliquez sur le bouton d'ajout (par exemple <span class="ui">Ajouter</span>) pour créer, ou sur le crayon d'une ligne pour modifier.
2. Remplissez le formulaire. Les champs obligatoires affichent un message du type « Le champ est requis » quand ils sont vides.
3. Cliquez sur <span class="ui">Enregistrer</span> dans l'en-tête de la page. Un message confirme la création ou la mise à jour.

Les modifications non enregistrées ne se perdent pas par accident : voir [Se repérer dans l'application](./se-reperer.md).

La plateforme garde aussi qui a créé l'enregistrement et qui l'a modifié en dernier, avec les dates (« Créé par… le… », « Modifié par… le… »).

## Des onglets chargés à la première visite

Une fiche se compose souvent d'un formulaire principal et de plusieurs onglets : <span class="ui">Documents</span>, <span class="ui">Notes</span>, <span class="ui">Statut</span>, <span class="ui">Classification</span>, des lignes, des réservations, etc. **Un onglet ne charge ses données que la première fois que vous l'ouvrez**, ce qui rend l'ouverture de la fiche rapide. Un onglet déjà ouvert reste à jour pendant votre visite.

:::note
Les onglets d'écriture (Documents, Notes, Statut, Classification) suivent vos droits d'écriture sur la page : sans eux, vous lisez mais vous ne modifiez pas.
:::

## Les codes générés

La plupart des enregistrements portent un numéro unique (numéro d'avis, de prise en charge, de bon de travail, d'outil…). Un bouton <span class="ui">Générer</span> (l'icône dièse) à côté du champ propose le **prochain numéro de la séquence**. Vous pouvez aussi le saisir vous-même : **générer un code est une aide, pas une obligation**, et le champ reste modifiable avant l'enregistrement.

Règles à connaître :

- **La numérotation est par site** pour les objets qui appartiennent à un site : un bon de travail `WO000001` au site A et un `WO000001` au site B sont deux bons différents. Le numéro **et le site** forment ensemble l'identité de l'enregistrement.
- **Choisissez le site d'abord.** Le bouton de génération reste désactivé tant que le site n'est pas choisi : « Choisissez d'abord le site : les codes sont numérotés par site ». Si vous changez de site après avoir généré un code, le code est effacé.
- **Le site ne change plus après la création**, car il fait partie de l'identité de l'enregistrement.
- Un numéro déjà utilisé est refusé (« Le numéro … est déjà utilisé »).

Les séquences (préfixe, longueur) se règlent dans <span class="ui">Configuration</span> › <span class="ui">Configurations de numérotation</span> ; voir [Numérotation](../administration/numerotation.md).

## Choisir une valeur liée

Beaucoup de champs désignent un autre enregistrement : un site, un magasin, un article, un contact, un fournisseur. Deux gestes existent, et ils se combinent :

- **Taper dans le champ.** Une liste de suggestions apparaît ; choisissez la bonne ligne. Si la liste est vide, c'est que rien ne correspond ou que vous n'avez pas le droit de lire cette liste.
- **Le bouton liste** (<span class="ui">Parcourir les sites</span>, <span class="ui">Parcourir les articles</span>, <span class="ui">Parcourir les magasins</span>…). Il ouvre une **fenêtre de sélection** paginée, avec ses propres filtres. Choisissez la ligne puis validez avec <span class="ui">Sélectionner</span>. Ce bouton est toujours la même icône liste : s'il ouvre une fenêtre de sélection, c'est celui-là.

Sur une fiche en lecture seule, les boutons de parcours sont retirés : choisir une valeur, c'est modifier.

:::tip[Magasins et casiers]
Un magasin se choisit **dans le site de l'enregistrement**, et un <span class="ui">Casier / Emplacement</span> dans son magasin. Choisissez donc d'abord le site, puis le magasin, puis le casier.
:::

Les dates et heures se saisissent au format `AAAA-MM-JJ HH:mm` ou par le calendrier (bouton <span class="ui">Choisir une date et une heure</span>), avec des raccourcis <span class="ui">Hier</span>, <span class="ui">Aujourd'hui</span>, <span class="ui">Demain</span>, <span class="ui">Maintenant</span>.

## L'onglet Documents

L'onglet <span class="ui">Documents</span> garde les fichiers joints à l'enregistrement : photo d'un instrument abîmé, fiche technique, rapport de contrôle.

1. Cliquez sur <span class="ui">Joindre un document</span>.
2. Déposez le fichier dans la zone prévue, ou cliquez pour le chercher. Un fichier vide ou trop volumineux est refusé, avec la limite indiquée.
3. Au besoin, donnez un titre : il remplace le nom du fichier dans la liste.
4. Validez : le document est téléversé.

Pour chaque document, vous pouvez le **télécharger** (<span class="ui">Télécharger</span>), voir ses **détails** (<span class="ui">Détails</span> : type, taille, auteur et date du téléversement, aperçu quand il existe) ou le **supprimer** (<span class="ui">Supprimer</span>). La suppression retire aussi le fichier stocké et ne peut pas s'annuler.

Les **photos** jointes s'affichent dans une visionneuse (<span class="ui">Images</span>) où l'on passe d'une image à l'autre. C'est ce qui permet, par exemple, d'ouvrir la photo d'un outil ou d'un kit depuis une ligne de demande de mise à disposition.

## L'onglet Notes

L'onglet <span class="ui">Notes</span> sert à laisser un mot à l'équipe : un contexte, une consigne, une anomalie.

- <span class="ui">Ajouter une note</span> : donnez un titre (facultatif) et le texte. Une note ne peut pas être vide.
- <span class="ui">Modifier la note</span> et <span class="ui">Supprimer la note</span> à chaque ligne. Une note modifiée porte la mention « modifiée » avec la date de la dernière modification.

## L'onglet Statut

Certains objets suivent un **cycle de vie** : un avis passe de <span class="statut">Ouvert</span> à <span class="statut">Rattaché</span> ou <span class="statut">Fermé</span>, une prise en charge de <span class="statut">En collecte</span> à <span class="statut">En préparation</span>, et ainsi de suite. L'onglet <span class="ui">Statut</span> montre le **statut actuel**, depuis quand il l'est, et l'**historique** des changements (date d'effet, statut précédent, nouveau statut, mémo, date et auteur).

### Changer le statut

1. Cliquez sur <span class="ui">Changer le statut</span>.
2. Choisissez le <span class="ui">Nouveau statut</span>. La liste ne propose que les **statuts vers lesquels le cycle de vie permet d'aller** et pour lesquels **vous détenez le droit** : changer un statut est un droit distinct du droit de modifier la fiche.
3. Si le statut le demande, saisissez le **mémo** (obligatoire pour certains statuts : le message le dit). Le mémo est limité en longueur.
4. Au besoin, indiquez la **date d'effet** : la date à laquelle le changement a réellement pris effet, éventuellement antérieure à aujourd'hui.
5. Si le statut se précise en plusieurs **valeurs** (un raffinement défini par votre administrateur), choisissez la valeur ; la valeur par défaut est présélectionnée. Elle ne change ni le cycle de vie ni les règles, seulement le libellé affiché.
6. Confirmez : « Statut modifié. »

Ce que vous pouvez voir à la place du bouton :

- <span class="ui">Modification non autorisée</span> : il existe des statuts suivants, mais vos rôles ne vous permettent d'en choisir aucun. Demandez à un administrateur le privilège de statut nécessaire.
- <span class="ui">Statut final</span> : l'enregistrement est arrivé au bout de son cycle de vie et ne peut plus être modifié.

Certains changements sont faits par la plateforme elle-même (le passage d'un avis à <span class="statut">Rattaché</span> quand on l'attache à une prise en charge, par exemple) : ils n'ont pas de bouton.

:::note[L'historique peut retarder de quelques instants]
Le changement que vous venez de faire s'affiche **tout de suite** dans l'historique, même si l'historique officiel n'est pas encore à jour : la plateforme garde pendant une minute les changements que vous venez d'effectuer. Une actualisation un peu plus tard montre l'historique complet.
:::

## L'onglet Classification

La **classification** range un enregistrement dans les systèmes de classement de l'organisation (par famille de dispositifs, par spécialité chirurgicale, par criticité…). Un enregistrement peut être classé dans **plusieurs branches** d'un même système.

1. Ouvrez l'onglet <span class="ui">Classification</span>.
2. Cliquez sur <span class="ui">Ajouter une classification</span> et choisissez un système.
3. Dans l'arbre, choisissez la classification (<span class="ui">Classer dans…</span>). Les branches déjà utilisées n'y figurent plus.
4. Le fil de la branche s'affiche (famille › sous-famille › …). Le bouton <span class="ui">Changer la classification</span> le modifie, <span class="ui">Non classé</span> (la croix) le retire.
5. Les **attributs** que la classification apporte s'affichent dessous, un champ par attribut, avec leurs bornes (<span class="ui">Entre</span>, <span class="ui">Au moins</span>, <span class="ui">Au plus</span>) et les champs requis marqués. Remplissez-les.
6. Enregistrez la fiche.

Règles à connaître :

- Une classification **désactivée** n'est pas proposée pour un nouveau classement ; une classification déjà portée par l'enregistrement peut y rester.
- Les attributs de deux branches différentes sont **deux champs distincts**, avec deux valeurs, même s'ils portent le même nom.
- Un enregistrement dont l'onglet n'a pas été ouvert n'est pas modifié : sa classification est conservée telle quelle.
- Les titres des branches sont **ceux du moment du classement** : si l'administrateur renomme ensuite un nœud, la fiche continue de montrer l'ancien titre jusqu'au prochain enregistrement qui le met à jour.

Dans le bloc <span class="ui">Identification</span> de la fiche, les classifications sont résumées sur une ligne, séparées par un point médian (le détail complet dans l'info-bulle). Le bouton <span class="ui">Modifier les classifications</span> mène à l'onglet et, si vous pouvez écrire, ouvre directement le menu d'ajout.

## Pour aller plus loin

- [Listes et recherche](./listes-et-recherche.md)
- [Export, impression et importation](./export-impression-import.md)
- [Classification (administration)](../administration/classification.md)
- [Concepts clés](../decouvrir/concepts-cles.md)
