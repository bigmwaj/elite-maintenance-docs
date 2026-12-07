---
sidebar_position: 3
title: "Listes et recherche"
description: "Filtrer, trier et paginer une liste, bâtir une recherche avancée et enregistrer ses requêtes."
---

# Listes et recherche

Le chef d'unité veut voir, avant la relève, tous les avis de retraitement ouverts depuis plus de deux jours à son site. Le magasinier cherche les kits d'un magasin. Toutes les listes d'Elite Maintenance se filtrent, se trient et se parcourent de la même façon, et la recherche avancée permet de garder une requête pour la relancer chaque jour.

## Lire une liste

Une liste présente un tableau : une ligne par enregistrement, une colonne par champ utile. En bas, la pagination indique la plage affichée (« 1 – 25 sur 120 ») et permet de choisir le nombre d'<span class="ui">Éléments par page</span>, de passer à la <span class="ui">Page suivante</span> ou <span class="ui">Page précédente</span>, ou d'aller à la <span class="ui">Première page</span> ou <span class="ui">Dernière page</span>.

Le **crayon** de chaque ligne ouvre la fiche. Il devient <span class="ui">Consulter</span> si vous n'avez que le droit de lecture.

## Trier

Cliquez sur l'en-tête d'une colonne pour trier la liste ; un second clic inverse le sens. Les colonnes qui ne se trient pas (certains champs de classification, par exemple) n'y réagissent pas.

## Filtrer par colonne

La ligne sous les en-têtes contient un champ de filtre par colonne. Tapez une valeur : la liste se réduit. Plusieurs filtres se **cumulent** (ET).

Un petit bouton d'**opérateur** accompagne les champs. Il change la manière de comparer la valeur :

| Opérateur | Signification |
|---|---|
| contient | Le texte contient la valeur (le choix par défaut sur un champ texte). |
| égal à (exact) | La valeur exacte. |
| différent de | Tout sauf cette valeur. |
| supérieur à, inférieur à | Comparaison de nombres. |
| à partir du, jusqu'au | Bornes d'une date. |
| est l'une de, n'est aucune de | Plusieurs valeurs séparées par des virgules. |
| est sous (ou est), n'est pas sous | Sur une classification : le nœud lui-même ou ses descendants. |
| est sans valeur, a une valeur | Le champ est vide, ou il est rempli. |

Certains champs (statut, actif/inactif, oui/non) se filtrent par une simple liste de choix : <span class="ui">Tous</span>, <span class="ui">Actif</span>, <span class="ui">Inactif</span>.

L'icône <span class="ui">Réinitialiser la recherche</span> (un filtre barré) efface les filtres et revient à la liste complète.

## La recherche avancée

L'icône <span class="ui">Recherche avancée…</span> (une loupe avec une liste) ouvre une fenêtre pour les recherches qui dépassent les filtres de colonne. Quand une recherche est en vigueur, l'icône prend la couleur principale et son info-bulle le dit : <span class="ui">Recherche avancée… (une recherche restreint cette liste)</span>. Ainsi, une liste réduite ne se confond jamais avec la liste complète.

La fenêtre a trois onglets : <span class="ui">Requête</span>, <span class="ui">Tri</span> et <span class="ui">Aide</span>.

### Groupes et critères

Une recherche est faite de **groupes**. La règle est simple :

- les **critères d'un même groupe** se cumulent : il faut qu'ils soient **tous** vrais (<span class="ui">Toutes ces conditions</span>) ;
- les **groupes entre eux** sont reliés par <span class="ui">OU</span> : un enregistrement qui répond à **un seul** groupe est retenu ;
- un seul groupe suffit.

Pour construire un groupe, cliquez sur <span class="ui">Ajouter un groupe</span>, puis <span class="ui">Ajouter un critère</span> : choisissez le <span class="ui">Champ</span>, l'<span class="ui">Opérateur</span> et la <span class="ui">Valeur</span>. Sans groupe, toutes les lignes sont listées.

:::tip[Exemple à l'URDM]
Pour voir les avis de retraitement ouverts **ou** attachés à une prise en charge, créez deux groupes, chacun avec un critère sur le statut.

Pour voir les avis ouverts **et** créés par vous, mettez deux critères dans un seul groupe.
:::

### Classification et attributs

Pour les objets qui se classent (articles, actifs, employés, etc.), chaque groupe comporte deux blocs en plus des critères habituels :

- **Classification** : retrouve les enregistrements classés sous un nœud d'un système. Choisissez le <span class="ui">Système</span>, puis <span class="ui">Choisir dans l'arbre</span> pour désigner la classification ; l'opérateur « est sous (ou est) » inclut les sous-classifications.
- **Attributs de classification** : retrouve les enregistrements selon la valeur d'un attribut que leur classification leur donne. Choisissez la classification, puis l'<span class="ui">Attribut</span> et sa valeur. Si la classification ne définit aucun attribut, la fenêtre le dit.

Ces deux blocs se combinent avec les critères de leur groupe. Dans l'arbre de choix, les classifications désactivées restent proposées : une recherche doit pouvoir retrouver des enregistrements classés sous un nœud retiré.

### Trier

L'onglet <span class="ui">Tri</span> permet de choisir le champ (<span class="ui">Trier par</span>), puis <span class="ui">Puis par</span> pour ajouter des tris, et le <span class="ui">Sens</span> : <span class="ui">Croissant</span> ou <span class="ui">Décroissant</span>. Par défaut, <span class="ui">L'ordre de la liste</span> s'applique.

### Appliquer

<span class="ui">Appliquer</span> ferme la fenêtre et réduit la liste.

## Valeurs dynamiques

Au lieu d'une valeur fixe, certains champs acceptent une **valeur dynamique**, recalculée **à chaque exécution** de la recherche et **pour la personne qui l'exécute**. Cliquez sur le bouton <span class="ui">Utiliser une valeur dynamique</span> à côté de la valeur du critère. Il n'apparaît que sur les champs qui l'acceptent.

| Valeur | Disponible sur | Signifie |
|---|---|---|
| `{today}` | Champs de date et de date-heure | Aujourd'hui. Sur un champ date-heure, le tout début de la journée. |
| `{today-7}`, `{today+3}` | Champs de date et de date-heure | Un nombre de jours avant (moins) ou après (plus) aujourd'hui. Dans la fenêtre, saisissez le nombre dans la case <span class="ui">± jours</span>. |
| `{me}` | <span class="ui">Créé par</span>, <span class="ui">Modifié par</span> | Vous, la personne qui exécute la recherche. |
| `{mySite}` | Champs de site | Votre site par défaut, tel que défini dans votre [profil](./connexion-et-profil.md). |

Exemples :

- <span class="ui">Date d'échéance</span> jusqu'au `{today}` : tout ce qui arrive à échéance aujourd'hui ou qui est en retard.
- <span class="ui">Créé le</span> à partir du `{today-7}` : tout ce qui a été créé ces sept derniers jours.
- <span class="ui">Créé par</span> égal à `{me}` : les enregistrements que vous avez créés.
- <span class="ui">Site</span> égal à `{mySite}` : les enregistrements de votre propre site.

À savoir :

- Une requête enregistrée **conserve la valeur dynamique elle-même**, pas la date ou le nom qu'elle représentait au moment de l'enregistrement. Une requête partagée « Créé par égal à Moi » montre donc à chacun ses propres enregistrements, et « les 7 derniers jours » restent les 7 derniers jours le mois suivant.
- « Aujourd'hui » est le jour courant en **UTC** (temps universel). Selon votre fuseau horaire, il peut changer en soirée plutôt qu'à votre minuit.
- **Une valeur dynamique sans valeur ne correspond à rien.** Si vous n'avez pas de site par défaut, un critère sur `{mySite}` ne retourne **aucun** enregistrement (il ne retourne pas tout, et ne produit pas d'erreur). Réglez votre site par défaut dans le profil.
- Le bouton est proposé pour les comparaisons à **une seule valeur**, pas pour « contient », « est l'une de » ni « n'est aucune de ». Avec « est l'une de », vous pouvez tout de même saisir une valeur dynamique comme l'une des valeurs de la liste.

L'onglet <span class="ui">Aide</span> de la fenêtre reprend ces explications.

## Les requêtes enregistrées

Une requête qui vous sert souvent s'**enregistre**. Dans la fenêtre de recherche avancée, la zone <span class="ui">Requêtes enregistrées</span> liste celles de l'écran ; choisissez-en une pour charger ses groupes (<span class="ui">Aucune — groupes ci-dessous</span> revient à une recherche libre).

- **Enregistrer** : <span class="ui">Enregistrer comme nouvelle requête</span>. Donnez un <span class="ui">Nom</span> et choisissez la <span class="ui">Visibilité</span>.
- **Mettre à jour** : <span class="ui">Enregistrer les modifications de cette requête</span>. La fenêtre signale <span class="ui">Modifiée depuis son chargement</span> quand vous avez changé une requête chargée.
- **Requête par défaut** : <span class="ui">En faire ma requête par défaut pour cette liste</span> applique la requête à chaque ouverture de la liste. <span class="ui">Ne plus l'utiliser par défaut</span> annule.
- **Supprimer** une requête enregistrée.

### Privée ou publique

| Visibilité | Qui la voit | Peut-on la modifier ? |
|---|---|---|
| <span class="ui">Privée</span> | Vous seul. | Oui, et vous pouvez la supprimer. |
| <span class="ui">Publique</span> | Tout le monde. | **Non** : une requête publique peut être exécutée ou copiée, pas modifiée. |

<span class="ui">Rendre publique</span> est **irréversible** : une fois publique, vous ne pouvez plus la modifier, la rendre privée ni la supprimer. Pour la faire évoluer, <span class="ui">Copier en requête privée</span> crée une copie (« Copie de… ») que vous modifiez à votre guise. Une requête qui appartient à quelqu'un d'autre se traite de la même façon : on l'exécute ou on la copie.

:::note
Une requête enregistrée est aussi la base des **exports personnalisés** et de certains **widgets** : voir [Export, impression et importation](./export-impression-import.md).
:::

## Règles à connaître

- Un champ qui vous est refusé ne bloque pas la page : la liste de choix indique que vous n'y avez pas accès.
- Les listes que vous consultez ne vous montrent que ce que vos rôles vous permettent de lire.
- Quand vous changez rapidement de filtre, seule la réponse à la **dernière** demande s'affiche : la liste ne montre jamais des lignes qui ne correspondent pas aux filtres visibles.

## Pour aller plus loin

- [Fiches : onglets, codes, statuts](./fiches.md)
- [Export, impression et importation](./export-impression-import.md)
- [Se repérer dans l'application](./se-reperer.md)
