---
sidebar_position: 3
title: "Classification"
description: "Concevoir les systèmes de classification, leurs arbres et leurs attributs, pour ranger et retrouver les instruments, kits, équipements et autres enregistrements."
---

# Classification

À l'URDM, un instrument n'est pas seulement « un instrument » : c'est un **instrument de laparoscopie**, un **ancillaire d'orthopédie**, un **dispositif qui exige un nettoyage manuel**. La classification permet de ranger les enregistrements dans des **arbres** que vous concevez, de leur donner des **attributs** propres à chaque branche (diamètre, stérilisation à basse température, nombre de pièces…) et de les **retrouver** ensuite par ces critères.

La classification appartient à la plateforme tout entière : un même système peut servir à classer des articles, des actifs, des emplacements, des bons de travail, des employés, des équipes, des contacts, des comptes, des demandes d'achat et des plans de maintenance.

## Avant de commencer

:::note[Droits nécessaires]
Rôle **Administrateur de la plateforme**. Pour déléguer : `CLASSIFICATION_READ` et `CLASSIFICATION_WRITE` (systèmes et classifications), `ATTRIBUTE_TEMPLATE_READ` et `ATTRIBUTE_TEMPLATE_WRITE` (modèles d'attributs). Pour **classer** un enregistrement, il suffit de `CLASSIFICATION_READ`, que le rôle Utilisateur de base possède déjà.
:::

Les écrans sont sous <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> : <span class="ui">Systèmes de classification</span> et <span class="ui">Modèles d'attributs</span>.

## Les notions

| Notion | Ce que c'est |
|---|---|
| **Système de classification** | Une hiérarchie complète, par exemple « Type de dispositif » ou « Famille chirurgicale ». |
| **Classification** | Un nœud de l'arbre d'un système. Le premier niveau s'appelle la **racine**. |
| **Attribut** | Une information que renseigne tout enregistrement classé à cet endroit. |
| **Modèle d'attribut** | Une définition d'attribut réutilisable, que plusieurs classifications peuvent rattacher. |

## Créer un système et son arbre

1. Ouvrez <span class="ui">Systèmes de classification</span> et choisissez <span class="ui">Ajouter un système de classification</span>.
2. Saisissez le code (ou générez-le), le **nom** (ce que le concepteur retrouve) et, au besoin, une <span class="ui">Position</span>. Si deux systèmes donnent le même attribut à un enregistrement, celui dont le numéro est le plus petit décide du comportement.
3. Dans la section d'affichage, saisissez les **traductions** (voir plus bas), puis <span class="ui">Créer</span>.
4. Ouvrez l'onglet <span class="ui">Classifications</span> et choisissez <span class="ui">Ajouter une classification racine</span>. Pour descendre d'un niveau, utilisez <span class="ui">Ajouter une classification enfant</span> sur le nœud voulu.

Chaque nœud a deux actions : le **crayon** modifie la classification elle-même (code, nom, actif, documentation, traductions) et <span class="ui">Modifier les attributs</span> (icône de réglages) ouvre ses attributs.

### Le chemin de code

Un nœud est désigné par son **chemin de code**, de la racine vers lui : `INSTRUMENT/LAPAROSCOPIE/TROCART`. C'est ce chemin que les enregistrements conservent. Trois conséquences :

- un code n'a besoin d'être unique que **sous son parent** ;
- le code ne peut pas contenir de barre oblique (`/`) ;
- **le code, le parent et le système d'un nœud sont figés** une fois créés. Une classification reste sous le parent auquel elle a été ajoutée. Pour déplacer un nœud, créez-le ailleurs et classez-y à nouveau.

## Les attributs d'une classification

Dans <span class="ui">Modifier les attributs</span>, l'en-tête nomme le nœud par toute sa hiérarchie, la liste montre ses attributs dans l'ordre d'affichage du formulaire, et les attributs **hérités des ancêtres** sont rappelés plus bas. Un enregistrement classé à cet endroit renseigne les attributs du nœud **et** ceux de tous ses ancêtres.

Le bouton <span class="ui">Ajouter un attribut</span> offre deux manières :

- **<span class="ui">Rattacher un modèle d'attribut</span>** : vous choisissez un modèle de la bibliothèque. Il garde sa définition ; vous ajoutez seulement s'il est <span class="ui">Requis</span>, sa <span class="ui">Valeur par défaut</span> et sa position. Le bouton <span class="ui">Nouvel attribut…</span> crée un modèle sur-le-champ, pour qui détient `ATTRIBUTE_TEMPLATE_WRITE`.
- **<span class="ui">Définir un attribut ici</span>** : l'attribut n'existe que sur ce nœud. Vous saisissez sa définition complète.

### Règles à connaître

- Chaque attribut a un **code**, et c'est sous ce code que les enregistrements stockent la valeur. Le code, la source (modèle ou définition propre) et, pour une définition propre, les deux types sont **figés** après l'enregistrement.
- **Un code d'attribut n'apparaît qu'une fois sur un même chemin**, de la racine à la feuille. Un code déjà utilisé par un ancêtre ou un descendant est refusé.
- Un modèle encore rattaché quelque part ne peut pas être supprimé.

## Les modèles d'attributs

<span class="ui">Configuration</span> › <span class="ui">Modèles d'attributs</span> est la bibliothèque des définitions réutilisables. Un modèle précise :

| Champ | Contenu |
|---|---|
| <span class="ui">Type de saisie</span> | <span class="ui">Texte</span>, <span class="ui">Zone de texte</span>, <span class="ui">Liste déroulante</span> ou <span class="ui">Liste à choix multiples</span>. |
| <span class="ui">Type de données</span> | <span class="ui">Texte</span>, <span class="ui">Nombre</span>, <span class="ui">Oui/Non</span> ou <span class="ui">Date</span>. |
| <span class="ui">Valeur minimale</span>, <span class="ui">Valeur maximale</span> | Bornes d'un nombre. La valeur minimale ne peut pas dépasser la valeur maximale. |
| <span class="ui">Options</span> | Pour une liste : les choix possibles. Au moins une option est exigée. |

Le code d'un modèle est figé. Le type de saisie et le type de données ne changent plus tant qu'une classification utilise le modèle. La **valeur** d'une option est figée aussi, car les enregistrements la stockent : une autre valeur est une nouvelle option.

### Des choix qui viennent d'un domaine plateforme

Pour une liste, l'<span class="ui">Options issues de</span> propose deux sources : <span class="ui">Sa propre liste</span> ou <span class="ui">Un domaine plateforme</span>. Dans le second cas, les **valeurs actives du domaine** sont les choix, et le type d'attribut suit celui du domaine. Cela permet de tenir une liste en un seul endroit, partagée avec d'autres usages. Voir [Domaines plateforme](./domaines-plateforme.md).

## Les traductions

Les systèmes, les classifications, les modèles d'attributs et leurs options, ainsi que les attributs définis sur une classification, se traduisent en anglais et en français. Le **nom** est celui du concepteur ; les utilisateurs lisent le **titre** de leur langue (et la description), et le nom seulement s'il n'y a pas de traduction. Pour une option, utilisez la boîte de traductions du tableau d'options : une option modifiée dans le tableau garde ses traductions.

## Désactiver, jamais supprimer

Le bouton <span class="ui">Désactiver</span> d'un système ou d'une classification les retire des choix, sans toucher aux enregistrements déjà classés : ils **gardent** leur classification. Plus rien ne peut y être classé de nouveau. Une classification qui a encore des enfants actifs ne peut pas être désactivée. Un chemin qui a servi une fois reste réservé pour toujours : on ne le réutilise pas.

## Classer un enregistrement

Sur la fiche d'un enregistrement classable, l'onglet <span class="ui">Classification</span> montre **une ligne par branche** :

1. Choisissez <span class="ui">Ajouter une classification</span> et un système. Un système déjà utilisé reste offert : un enregistrement peut être classé dans **plusieurs branches** d'un même système, une seule classification par racine.
2. Choisissez le nœud dans l'arbre (<span class="ui">Choisir dans l'arbre</span>).
3. Renseignez les attributs qui apparaissent, un champ par branche et par attribut.
4. Enregistrez la fiche.

Un même code d'attribut présent dans deux branches donne **deux champs et deux valeurs** distinctes : les branches ne sont jamais fusionnées. Le bloc d'identification de la fiche résume les classifications, séparées par un point médian.

Une classification désactivée ne peut pas être choisie à nouveau, mais celle qu'un enregistrement porte déjà peut rester. Si la plateforme ne peut pas lire les définitions au moment d'enregistrer, la fiche reste modifiable tant qu'on ne touche pas à sa classification.

:::note[Le titre est conservé tel quel]
Quand un enregistrement est classé, la plateforme garde **une copie des titres** du système et des nœuds. Renommer un nœud plus tard ne change pas ce qui s'affiche sur les enregistrements déjà classés, avant qu'ils soient réenregistrés.
:::

## Chercher par classification

Dans la recherche avancée d'une liste (voir [Listes et recherche](../prendre-en-main/listes-et-recherche.md)), chaque groupe de critères offre trois blocs : les critères de l'écran, <span class="ui">Classification</span> et <span class="ui">Attributs de classification</span>. Vous pouvez chercher :

- les enregistrements **sous** un nœud (lui-même ou un descendant), **exactement** à ce nœud, ou **hors** de ce nœud (y compris ceux qui ne sont classés nulle part dans ce système) ;
- les enregistrements dont un attribut a une valeur donnée, avec les opérateurs adaptés au type (texte, nombre, date, oui/non, liste), y compris « aucune valeur » et « a une valeur ».

Ces critères s'enregistrent comme les autres dans une requête enregistrée, et servent aussi aux widgets, aux exports et aux rapports de liste.

## Pour aller plus loin

- [Domaines plateforme](./domaines-plateforme.md)
- [Articles](../instruments-et-stock/articles.md)
- [Mise en service : catalogue et magasins](../mise-en-service/catalogue-et-magasins.md)
