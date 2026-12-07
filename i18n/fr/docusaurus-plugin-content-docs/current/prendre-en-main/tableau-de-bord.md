---
sidebar_position: 7
title: "Le tableau de bord"
description: "Lire les onglets, les sections et les widgets de votre tableau de bord."
---

# Le tableau de bord

En début de quart, le chef d'unité de l'URDM veut voir d'un coup d'œil : combien d'avis sont ouverts, combien de prises en charge sont démarrées, quelles tâches de suivi sont en retard. Le **tableau de bord** répond à cela, selon le travail de chacun.

## Un onglet par tableau de bord de vos rôles

Le tableau de bord (menu <span class="ui">Tableau de bord</span>, ou bouton <span class="ui">Aller au tableau de bord</span> de l'accueil) présente **un onglet par tableau de bord que vos rôles vous donnent**. Un préposé au retraitement, un répartiteur, un magasinier et un chef d'unité n'ont donc pas les mêmes onglets. Quand vous avez beaucoup d'onglets, les derniers se regroupent sous <span class="ui">Autres</span>. Si vos rôles n'en portent aucun : « Aucun tableau de bord n'est encore attribué à vos rôles. »

Le contenu d'un onglet **ne se charge que quand vous l'ouvrez** pour la première fois, puis il reste affiché pendant votre visite. Si un onglet ne s'ouvre pas, l'écran le dit (« Ce tableau de bord n'a pas pu être ouvert ») : actualisez pour réessayer.

## Sections et widgets

Un tableau de bord est organisé en **sections**, chacune occupant une part de la largeur de la page. Chaque section contient des **widgets** (les « tuiles »), qui se répartissent sur sa largeur. Une section peut être **compacte** : ses widgets deviennent alors de petites tuiles d'une ligne (icône, titre, chiffre). Un tableau de bord sans widget l'indique : « Ce tableau de bord n'a pas encore de widget. »

Il existe trois types de widgets :

| Type | Ce que vous y lisez |
|---|---|
| <span class="ui">Métrique</span> | Un **chiffre** préparé par la plateforme : avis ouverts, prises en charge démarrées, groupes en cours, bons de travail en retard… Il porte une icône. |
| <span class="ui">Liste</span> | Les **premières lignes** d'une liste de l'application (jusqu'à 50), avec le total : « n au total ». S'il n'y a rien : « Rien à afficher ». |
| <span class="ui">Indicateur clé</span> | Un **calcul sur une liste** : un nombre, une somme, une moyenne, un minimum, un maximum ou une **proportion en pourcentage**. Il peut être comparé à une **cible** et indiquer un état : <span class="ui">Conforme</span>, <span class="ui">À surveiller</span> ou <span class="ui">Critique</span>. |

### L'info-bulle (i)

Chaque widget a un petit **(i)** à côté de son titre. Survolez-le (ou donnez-lui le focus au clavier) : une phrase explique **ce qui est compté et pourquoi c'est utile**. En cas de doute sur un chiffre, commencez par là.

### Les sites pris en compte

Un widget de type métrique lit, selon sa configuration, <span class="ui">Tous les sites</span>, <span class="ui">Mes sites</span> (les sites couverts par vos rôles) ou <span class="ui">Mon site par défaut</span> (celui de votre [profil](./connexion-et-profil.md)). Dans un hôpital, qui n'a qu'un site, la différence ne se voit pas ; dans un centre de retraitement, elle compte.

Les widgets de type liste ou indicateur reprennent les **critères de la liste** sur laquelle ils sont bâtis : un widget compte ce que cette liste vous montrerait.

## Les données sont les vôtres

Un widget n'affiche que ce que **vous** auriez le droit de voir dans l'écran correspondant. Deux personnes qui regardent le même widget peuvent donc ne pas voir les mêmes données. Si vous n'avez pas le droit de lire les données d'un widget, il affiche un **cadenas** et le message « Vous ne pouvez pas voir ces données » : le reste du tableau de bord fonctionne normalement. Si le chargement échoue, le widget affiche « Impossible de charger ce widget ». Demandez à votre administrateur le rôle qui ouvre les données concernées.

## Actualiser

Les chiffres sont lus au moment où vous ouvrez l'onglet. Pour les relire, utilisez le bouton <span class="ui">Actualiser</span> (ou rechargez la page).

## Qui crée les tableaux de bord ?

Les tableaux de bord et leurs widgets sont conçus par les administrateurs. Si votre rôle le permet, un bouton <span class="ui">Modifier le tableau de bord</span> mène à sa conception : voir [Tableaux de bord et widgets](../administration/tableaux-de-bord-et-widgets.md).

## Pour aller plus loin

- [Se repérer dans l'application](./se-reperer.md)
- [Rapports et indicateurs du retraitement](../retraitement/rapports-et-indicateurs.md)
- [Tableaux de bord et widgets (administration)](../administration/tableaux-de-bord-et-widgets.md)
