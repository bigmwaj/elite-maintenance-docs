---
sidebar_position: 7
title: "Rapports, tableaux de bord et notifications"
description: "Les trois rapports livrés du retraitement, les tableaux de bord de l'opérateur et du demandeur, et les notifications envoyées à l'équipe."
---

# Rapports, tableaux de bord et notifications

Le chef d'unité veut une feuille à poser près du chariot, savoir à l'ouverture combien d'avis attendent et quelles prises en charge sont en cours, et que l'équipe soit prévenue quand quelque chose démarre. Le module de retraitement livre tout cela.

## Les rapports livrés

Trois rapports sont livrés avec la plateforme (leur nom commence par `STD-`).

| Rapport | Où | Qui le voit | Contenu |
|---|---|---|---|
| **Prise en charge** | Fiche d'une prise en charge, bouton d'impression | Opérateur de retraitement, administrateur | L'en-tête (site, magasin, casier, gamme de collecte, statut, dates), les avis rattachés, les groupes **en arbre** avec leur gamme, statut, valeur de partition, leurs instruments (état, emplacement, contenant, kit d'appartenance) et leurs opérations (type, minutes prévues, faite par, faite le), les kits désassemblés sortis des groupes, et les tâches de suivi. Un résumé donne le nombre d'instruments et d'opérations faites. |
| **Prises en charge** (liste) | Liste des prises en charge, menu d'impression | Opérateur de retraitement, administrateur | Les lignes de la liste, dans la recherche et les filtres en vigueur, avec le nombre de prises en charge. Trois paramètres facultatifs : <span class="ui">Statut</span>, <span class="ui">Créée à partir du</span>, <span class="ui">Créée avant le</span>. |
| **Avis de retraitement** | Fiche d'un avis, bouton d'impression | Demandeur de retraitement, opérateur, administrateur | L'origine, la référence, le magasin, le statut, la prise en charge à laquelle l'avis est rattaché avec son statut, et les notes. |

La feuille de la prise en charge et celle de l'avis sont à **impression rapide** : un bouton d'impression leur est dédié dans l'en-tête de la fiche. Le rapport de la liste se choisit dans <span class="ui">Imprimer…</span>. Voir [Export, impression et import](../prendre-en-main/export-impression-import.md).

:::note[Si un rapport n'apparaît pas]
Les rapports livrés ne s'installent pas tout seuls : un administrateur doit les importer une fois (voir [Rapports](../administration/rapports.md)). Un rapport n'est proposé qu'aux rôles qui le portent.
:::

La feuille de la prise en charge est un bon support pour le dossier de lot : imprimez-la à la fin du retraitement, quand le statut est <span class="statut">Terminée</span>.

## Les tableaux de bord

Le tableau de bord est la page d'accueil de l'utilisateur ; chaque tableau de bord y est un onglet (voir [Tableau de bord](../prendre-en-main/tableau-de-bord.md)). Les tableaux de bord du retraitement parlent d'**ordres** et de **signalements** là où les écrans parlent de prises en charge et d'avis : c'est la même chose.

### « Retraitement » (opérateur)

Pour l'**Opérateur de retraitement** et l'administrateur.

| Élément | Ce qu'il montre |
|---|---|
| Signalements ouverts | Les avis émis, pas encore rattachés. |
| Ordres en préparation | Les prises en charge en collecte ou en préparation, pas encore démarrées. |
| Ordres en cours | Les prises en charge démarrées, pas terminées. |
| Tâches de suivi à faire | Les tâches de suivi à faire ; une prise en charge ne peut pas être clôturée tant qu'il en reste. |
| Groupes à traiter | Les groupes des prises en charge démarrées encore en attente ou en cours : les opérations qui restent. |
| Ordres terminés (30 jours) | Les prises en charge terminées dans les 30 derniers jours, clôturées ou non. |
| Signalements à prendre en charge (liste) | Les avis ouverts, les plus anciens d'abord : code, origine, référence, magasin, date, site. |
| Ordres en cours de traitement (liste) | Les prises en charge en collecte, en préparation ou démarrées, les plus anciennes d'abord. |
| Tâches de suivi à faire (liste) | Les plus anciennes d'abord, chacune avec sa prise en charge. |
| Ordres à clôturer (liste) | Les prises en charge <span class="statut">Terminée</span> pas encore clôturées. |

Un second onglet, « Instruments », réunit pour l'opérateur ce qu'il récupère de l'inventaire : les kits à préparer et les outils hors service ou opérationnels.

### « Mes signalements de retraitement » (demandeur)

Pour le **Demandeur de retraitement** : la liste de **ses propres** avis encore ouverts ou rattachés, les plus récents d'abord, avec leur statut, leur magasin et la prise en charge où ils ont atterri.

### Qui voit quoi

Chaque indicateur lit les données avec **les droits de la personne** : quelqu'un qui n'a pas le droit de lire les prises en charge voit un cadenas plutôt que le chiffre.
## Les notifications

Trois événements préviennent l'équipe, dans la cloche en haut de l'écran (voir [Notifications](../prendre-en-main/notifications.md)). Elles sont envoyées au groupe **`STD-NOTIF_REPROCESSING`**, « Reprocessing: notices raised, orders started and completed », et aux administrateurs.

| Code | Quand | Ce que dit la notification | Ce qu'elle ouvre |
|---|---|---|---|
| `RPR-NOTICE-OPEN` | Un avis naît : à la main, depuis une tâche de mise à disposition, ou à la réception d'un ordre de retour. | « Avis de retraitement … - magasin … » : le site, le magasin, l'origine, qui l'a levé. | La fiche de l'avis. |
| `RPR-ORDER-START` | Une prise en charge démarre. | « Prise en charge de retraitement … démarrée » : le magasin, le site, qui l'a démarrée, le nombre d'instruments (outils de kits compris). | La fiche de la prise en charge. |
| `RPR-ORDER-COMPLETE` | Une prise en charge est terminée. | « … terminée » : le nombre d'instruments libérés, et le rappel d'ouvrir les tâches de suivi s'il reste quelque chose à faire. | La fiche de la prise en charge. |

**Le groupe est livré vide.** Pour que le préposé et le chef d'unité reçoivent ces notifications, un administrateur doit y ajouter les membres (<span class="ui">Sécurité</span> › <span class="ui">Groupes</span>). Le texte et le destinataire des modèles se règlent dans <span class="ui">Configuration</span> › <span class="ui">Modèles de notification</span> (voir [Notifications](../administration/notifications.md)). Le texte est rempli au moment de la lecture : changer le modèle change aussi les notifications déjà reçues.

## Pour aller plus loin

- [Le cycle de retraitement](./apercu.md)
- [Les prises en charge](./prises-en-charge.md)
- [Tableau de bord](../prendre-en-main/tableau-de-bord.md)
- [Rapports (administration)](../administration/rapports.md)
