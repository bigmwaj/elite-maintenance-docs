---
sidebar_position: 5
title: "Export, impression et importation"
description: "Sortir des données en tableur, imprimer un rapport en PDF et charger des enregistrements depuis un tableur."
---

# Export, impression et importation

La direction demande, avant la rencontre mensuelle, la liste des kits non opérationnels de chaque magasin, en tableur. Le répartiteur doit imprimer la feuille de transfert d'un ordre avant de partir. Le magasinier reçoit du fournisseur un fichier de cent articles à charger. Trois besoins, trois outils : l'**export**, l'**impression** et l'**importation**.

## Exporter vers un tableur

L'export produit un fichier **XLSX** à partir d'une liste. Il se trouve dans le menu <span class="ui">Autres actions</span> de l'en-tête de la liste, sous <span class="ui">Exporter</span>.

:::note[Droits nécessaires]
Voir le sous-menu demande le droit de lecture des exports (`EXPORT_READ`). Créer ou modifier des exports et des modèles demande aussi le droit d'écriture (`EXPORT_WRITE`). Dans tous les cas, **l'export ne montre que ce que vous pouvez déjà lister** : sans le droit de lire les bons de commande, vous n'exportez pas de bons de commande.
:::

### Les deux notions

- Un **modèle d'export** décrit **quels objets et quels champs** vont dans le fichier : l'objet principal de la liste, et au besoin ses dépendances (les lignes d'un bon de commande, par exemple). Pour chaque champ coché, vous donnez un **en-tête de colonne**, et chaque objet a un **nom d'onglet**. Les champs se réordonnent avec <span class="ui">Monter</span> et <span class="ui">Descendre</span>.
- Un **export personnalisé** est **un modèle exécuté sur une requête enregistrée** de la même liste : le modèle dit quelles colonnes, la requête dit quelles lignes (voir [Listes et recherche](./listes-et-recherche.md)).

### Lancer un export

1. Ouvrez le menu <span class="ui">Autres actions</span> de la liste, puis <span class="ui">Exporter</span>.
2. Le sous-menu liste les exports personnalisés de l'écran (la liste ne se charge qu'à l'ouverture). Un cadenas marque un export privé, un globe un export public. S'il n'y en a aucun : <span class="ui">Aucun export personnalisé</span>.
3. Cliquez sur celui qui vous convient : le fichier se télécharge.

### Créer ses propres exports

Dans le même sous-menu :

- <span class="ui">Modèles d'export…</span> : créez un <span class="ui">Nouveau modèle</span>. La section <span class="ui">Objets et champs</span> sert à cocher les champs. Il faut cocher **au moins un champ de l'objet principal**, donner un nom distinct à chaque onglet (31 caractères au plus, sans `/ ? * : [ ]`) et un en-tête à chaque champ coché.
- <span class="ui">Exports personnalisés…</span> : créez un <span class="ui">Nouvel export personnalisé</span> en choisissant un modèle et une requête. Le bouton <span class="ui">Nouvelle requête…</span> permet de bâtir la requête sur place.

### Privé, public, copie

Les modèles et les exports personnalisés suivent la règle des requêtes enregistrées :

- **privé** : vous seul le voyez et le modifiez ;
- **public** : visible de tous, mais **plus personne ne peut le modifier ni le supprimer** ; pour le faire évoluer, <span class="ui">Copier</span> en fait une copie (« Copie de… ») ;
- un export personnalisé **public exige un modèle et une requête enregistrée publics** : sans quoi les autres utilisateurs ne pourraient pas l'exécuter ;
- un modèle ou une requête **utilisé par un export** ne peut pas être supprimé.

### Limite

Un export traite **au plus 5 000 lignes** de l'objet principal. Au-delà, la plateforme refuse et demande de **resserrer la requête** : ajoutez un filtre (un site, une période) et relancez.

## Imprimer un rapport

Les rapports sont des documents PDF (feuille d'ordre, fiche d'avis, liste de bons, préparation de kit…) conçus par votre administrateur. Un rapport est rattaché à une **page de liste** (il imprime les lignes de la liste) ou à une **fiche** (il imprime l'enregistrement ouvert). Vous ne voyez que **les rapports attribués à vos rôles**.

### Imprimer

1. Ouvrez la liste ou la fiche, puis cliquez sur l'icône d'impression de l'en-tête, ou choisissez <span class="ui">Imprimer…</span> dans le menu <span class="ui">Autres actions</span>.
2. La fenêtre <span class="ui">Imprimer</span> liste les rapports disponibles pour cette page. S'il n'y en a pas : « Aucun rapport ne peut être imprimé depuis cet écran. »
3. Choisissez un rapport. La fenêtre de ses **paramètres** s'ouvre, avec le titre et la description du rapport.
4. Renseignez les paramètres : dates, listes de choix, cases à cocher, nombres, textes. Les champs requis sont marqués, et certains textes doivent respecter un format. Les valeurs proposées par défaut sont calculées pour vous et pour l'enregistrement (votre site par défaut, la date du jour…).
5. Choisissez la <span class="ui">Langue</span> : le rapport est imprimé dans cette langue.
6. Cliquez sur <span class="ui">Imprimer</span>. Le PDF s'ouvre **dans un nouvel onglet** ; si votre navigateur bloque l'ouverture, il se télécharge.

Quand vous imprimez depuis une **liste**, le rapport reprend les filtres, la recherche et le tri de l'écran : vous imprimez ce que vous voyez, dans la limite de 5 000 lignes (au-delà, la plateforme demande de resserrer la liste).

### Les boutons d'impression directe

Votre administrateur peut marquer certains rapports comme **impression directe**. Ils apparaissent alors comme **un bouton à part** dans l'en-tête, avec leur propre icône, et se lancent d'un clic avec les valeurs par défaut, sans fenêtre de paramètres. Ces boutons, comme la liste des rapports, n'apparaissent qu'après la **première ouverture** de la liste d'impression sur la page : l'ouverture d'une page ne coûte donc aucune demande inutile.

### Si l'impression est refusée

- « Vous n'êtes pas autorisé à imprimer ce rapport. » : le rapport n'est pas attribué à vos rôles.
- « Le rapport n'a pas pu être imprimé. » : réessayez, puis signalez-le à votre administrateur.
- L'en-tête d'un rapport montre le logo et le nom de votre organisation. Si le logo n'est pas dans un format compatible, le rapport s'imprime sans logo.

Le détail de la conception des rapports est dans [Rapports (administration)](../administration/rapports.md).

## Importer depuis un tableur

L'importation charge ou met à jour **plusieurs enregistrements d'un coup** depuis un fichier **XLSX**. Elle est offerte sur les listes qui la prévoient, dans le menu <span class="ui">Autres actions</span> (premier groupe), sous le nom <span class="ui">Importer des</span> suivi de l'objet (par exemple « Importer des articles »). Elle demande le droit d'écriture de la page.

### Les trois étapes de la fenêtre

**1. Obtenir le modèle.** Cliquez sur <span class="ui">Télécharger le modèle</span>. Le tableur contient une colonne par champ, une ligne d'exemple et une feuille <span class="ui">Instructions</span> qui décrit ce que chaque colonne accepte. Si l'objet a plusieurs feuilles (un article et ses composants de kit, par exemple), la fenêtre les nomme : **elles se chargent dans l'ordre**, de sorte qu'une ligne d'une feuille peut faire référence à une ligne créée plus haut dans le même fichier.

**2. Téléverser le fichier.** Déposez le tableur rempli dans la zone prévue, ou cliquez pour le chercher. Seuls les fichiers **.xlsx** sont acceptés, **jusqu'à 10 Mo**. Un fichier vide, trop gros ou qui n'est pas un tableur est refusé avec un message. Cliquez sur <span class="ui">Lancer l'importation</span>.

**3. Suivre le rapport.** L'importation se **poursuit en arrière-plan** : vous pouvez fermer la fenêtre et y revenir plus tard. La liste des rapports de la fenêtre (<span class="ui">Actualiser l'historique des importations</span>) montre l'importation en cours (« Importation en cours… »), puis son résultat.

### Que fait chaque ligne ?

Chaque ligne du tableur indique ce qu'elle demande dans sa colonne **Opération**. Quatre valeurs existent :

| Opération | Effet |
|---|---|
| <span class="ui">Synchroniser</span> | **Colonne vide** : l'enregistrement est **ajouté s'il est nouveau**, **mis à jour s'il existe déjà**. |
| <span class="ui">Ajouter</span> | Crée l'enregistrement. |
| <span class="ui">Mettre à jour</span> | Modifie un enregistrement existant. |
| <span class="ui">Supprimer</span> | Supprime l'enregistrement (ou le désactive, pour les objets que la plateforme ne supprime jamais). |

Un même fichier peut mêler plusieurs opérations. Pour l'écriture des colonnes, l'en-tête de chaque colonne sert à la plateforme à retrouver le champ : **ne changez pas les en-têtes** du modèle.

### Le rapport d'importation

Chaque importation produit un **rapport** :

- un résumé : « 12 lignes importées », ou « 9 lignes sur 12 importées — 3 en échec », ou « Rien n'a été importé » ;
- la date de lancement et, pour un fichier à plusieurs feuilles, le décompte par feuille ;
- le bouton <span class="ui">Télécharger le rapport</span> : le rapport détaillé de l'importation, à consulter pour savoir pourquoi des lignes ont été refusées. Corrigez les lignes concernées dans votre fichier, puis relancez ;
- le bouton <span class="ui">Supprimer le rapport</span> : retire le rapport de la liste. **Les enregistrements déjà importés ne sont pas touchés.**

:::tip
Le résumé distingue les lignes importées de celles en échec. Corrigez le fichier et relancez pour ne charger que ce qui manque, grâce à la colonne vide (<span class="ui">Synchroniser</span>), qui ajoute ou met à jour sans erreur.
:::

## Pour aller plus loin

- [Listes et recherche](./listes-et-recherche.md)
- [Fiches : onglets, codes, statuts](./fiches.md)
- [Rapports (administration)](../administration/rapports.md)
- [Rapports et indicateurs du retraitement](../retraitement/rapports-et-indicateurs.md)
