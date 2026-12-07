---
sidebar_position: 4
title: "Kit incomplet ou instrument perdu"
description: "Que faire quand un instrument manque ou est abîmé : tâche de suivi, kit hors service, remplacement d'un outil, casier et tâche d'investigation en centre."
---

# Kit incomplet ou instrument perdu

Pendant le lavage, la préposée s'aperçoit qu'une pince du plateau manque, ou qu'une autre est tordue. Il faut garder une trace de ce qui s'est passé (avec des photos), décider du sort du kit, puis le réparer ou le remplacer. Ce scénario suit ces trois temps.

## Avant de commencer

:::note[Droits nécessaires]
Opérateur de retraitement (`STD-REPROCESSING_OPERATOR`, `REPROCESSING_ORDER_WRITE`) pour la tâche de suivi ; magasinier (`STD-STORE_KEEPER`, `TOOL_WRITE`) pour retirer, remplacer ou mettre au rebut ; répartiteur (`STD-DISPATCHER`, `DISPATCH_TASK_WRITE`) pour les tâches d'investigation en centre.
:::

## 1. Laisser une trace : la tâche de suivi

Une **tâche de suivi** explique une situation d'une prise en charge : instrument perdu ou endommagé, incident. Elle appartient à la prise en charge, jamais à un outil.

1. Ouvrez la prise en charge, onglet <span class="ui">Tâches de suivi</span>, et cliquez sur <span class="ui">Ajouter une tâche de suivi</span>.
2. Saisissez un titre et la description de ce qui a été constaté. La tâche est <span class="statut">À faire</span>.
3. Ajoutez les **photos et les notes** : depuis la liste <span class="ui">Retraitement</span> › <span class="ui">Tâches</span>, l'action <span class="ui">Photos et notes</span> les ouvre. Prenez la photo de l'instrument abîmé, ou de la place vide dans le plateau.
4. Quand la situation est réglée, cliquez sur <span class="ui">Marquer faite</span>. Pour une tâche devenue inutile, cliquez sur <span class="ui">Annuler la tâche</span>.

:::warning[Elles bloquent la clôture]
Une prise en charge ne peut être <span class="statut">Clôturée</span> tant qu'une tâche de suivi reste <span class="statut">À faire</span>. Une tâche <span class="statut">Faite</span> ou <span class="statut">Annulée</span> ne se modifie plus. Voir [Tâches de suivi](../retraitement/taches-de-suivi.md).
:::

## 2. Le kit devient Hors service

Un kit qui n'a plus tous ses composants ne peut pas rester en service sous sa quantité acceptée : la plateforme le fait passer à <span class="statut">Hors service</span> d'elle-même, avec la mention que le kit est sous le seuil. Aucun mouvement ne le rendra opérationnel tant que la composition n'est pas rétablie : un kit passe à <span class="statut">Opérationnel</span> seulement quand chaque composant atteint sa quantité acceptée.

Sur la fiche du kit, onglet <span class="ui">Composition</span>, l'état de chaque composant se lit : <span class="ui">Complet</span>, <span class="ui">Utilisable</span> ou <span class="ui">Sous le seuil accepté</span>.

## 3. Retirer ou remplacer

Dans l'onglet <span class="ui">Composition</span> du kit, chaque outil et chaque matière a ses actions :

| Situation | Action |
|---|---|
| L'outil abîmé doit quitter le kit | <span class="ui">Retourner dans un magasin</span> : il retourne dans le magasin d'où il venait (ou un autre magasin réel du site). |
| Un outil du même article le remplace | <span class="ui">Remplacer par un autre outil</span> : le remplaçant doit être du même article, opérationnel, libre, et se trouver dans le magasin choisi ; l'échange se fait d'un coup. |
| Une matière doit sortir | <span class="ui">Retourner dans un magasin</span> ou <span class="ui">Mettre au rebut</span> (un motif est exigé). |

Un outil définitivement perdu ou irréparable se met au rebut par son statut (<span class="statut">À mettre au rebut</span>, puis <span class="statut">Mis au rebut</span>).

Quand le remplaçant est en place, refaites les étapes de [Préparer un kit](./preparer-un-kit.md) pour rendre le kit <span class="statut">Opérationnel</span>.

:::tip[Kit à bout de souffle]
Un kit <span class="statut">Assemblé</span>, <span class="statut">Opérationnel</span> ou <span class="statut">Hors service</span> peut être désassemblé (<span class="statut">Désassemblé</span>). Pour le détruire, il est démantelé (<span class="statut">Démantelé</span>) : le contenant sort aussi et est mis au rebut. C'est définitif : plus aucun mouvement n'est accepté sur un kit démantelé.
:::

## En centre de retraitement : le casier et la tâche d'investigation

:::info[Centre de retraitement]
Quand le matériel arrive d'un établissement avec un problème (perte, non-conformité), il est reçu dans un **casier d'investigation** (voir [Catalogue et magasins](../mise-en-service/catalogue-et-magasins.md)).

1. Sur l'ordre de transfert, ouvrez l'onglet des tâches et ajoutez une tâche de type <span class="ui">Investigation</span> (une tâche est « Standard » ou « Investigation »). Les tâches de tous les ordres se suivent dans <span class="ui">Mise à disposition</span> › <span class="ui">Tâches</span>.
2. Sur la ligne concernée, choisissez le casier d'investigation comme **casier de destination**.
3. Recevez l'ordre. **La plateforme refuse de recevoir une ligne dans un casier d'investigation tant que l'ordre n'a pas de tâche d'investigation non annulée.** La vérification est faite avant que rien ne bouge.
4. Les tâches se font progresser : <span class="statut">À faire</span>, <span class="statut">En cours</span>, <span class="statut">Terminée</span> ou <span class="statut">Annulée</span>. Elles restent modifiables même sur un ordre déjà reçu ; seule une tâche terminée ou annulée est figée.

Depuis une tâche, le répartiteur peut aussi émettre un avis de retraitement (l'origine est alors <span class="ui">Tâche de mise à disposition</span>).
:::

## Règles à connaître

- Une tâche de suivi ne se rattache qu'à une prise en charge, pas à un outil.
- Le remplaçant d'un outil doit être du même article, opérationnel, libre et dans la même salle.
- Une tâche terminée ou annulée ne se modifie plus.

## Pour aller plus loin

- [Tâches de suivi](../retraitement/taches-de-suivi.md)
- [Tâches de mise à disposition](../mise-a-disposition/taches.md)
- [Kits](../instruments-et-stock/kits.md)
