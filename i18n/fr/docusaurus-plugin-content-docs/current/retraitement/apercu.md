---
sidebar_position: 1
title: "Le cycle de retraitement"
description: "Le parcours d'un instrument chirurgical de l'avis à la clôture, qui fait quoi, et la règle qui retient les instruments le temps du retraitement."
---

# Le cycle de retraitement

Le bloc opératoire vient de terminer une chirurgie. Les plateaux d'instruments sont sales et doivent revenir à l'unité de retraitement des dispositifs médicaux (URDM). Là, il faut savoir **ce qui est arrivé, où ça se trouve, ce qui est en cours de lavage, ce qui est prêt** — et ne jamais laisser un instrument se faire utiliser, déplacer ou compter deux fois pendant qu'il est traité.

C'est le cœur d'Elite Maintenance. Le module <span class="ui">Retraitement</span> suit chaque instrument et chaque kit depuis le moment où on le signale jusqu'à celui où il est de nouveau disponible, et garde la trace de qui a fait quoi, quand et où.

## Le parcours en un coup d'œil

```mermaid
flowchart LR
  A[Instruments au magasin] --> B[Avis ouvert]
  B --> C[Prise en charge en collecte]
  C --> D[En préparation]
  D --> E[Démarrée]
  E --> F[Terminée]
  F --> G[Clôturée]
  C --> X[Annulée]
  D --> X
```

| Étape | Ce qui se passe | Où |
|---|---|---|
| **Signalement** | Quelqu'un signale que des instruments d'un magasin doivent être retraités : c'est un **avis**. | <span class="ui">Retraitement</span> › <span class="ui">Avis</span> |
| **Collecte** | Une **prise en charge** s'ouvre pour le magasin. On y rassemble les instruments (outils et kits) dans un premier groupe, G1. | <span class="ui">Retraitement</span> › <span class="ui">Prises en charge</span> |
| **Préparation** | La gamme de collecte trie G1 en groupes (par exemple : lavage manuel ou lavage en machine). On ajuste les groupes et leurs gammes. | La fiche de la prise en charge, onglet <span class="ui">Groupes et instruments</span> |
| **Démarrage** | La prise en charge démarre : les gammes de traitement de chaque groupe deviennent exécutables. | Changement de statut |
| **Exécution** | On exécute, groupe par groupe, les opérations de la gamme, dans l'ordre : trempage, lavage, déplacement, désassemblage… | Onglet <span class="ui">Groupes et instruments</span> |
| **Fin** | Tous les groupes ont terminé : la prise en charge est <span class="statut">Terminée</span> et les instruments sont libérés. | Changement de statut |
| **Suivi** | On traite ce qui reste : instrument perdu ou abîmé, incident. | Onglet <span class="ui">Tâches de suivi</span> |
| **Clôture** | Quand plus aucune tâche de suivi n'est ouverte, on **clôture**. | Changement de statut |

## Qui fait quoi

| Personne | Rôle livré | Ce qu'elle fait dans le module |
|---|---|---|
| Infirmière du bloc, préposé qui renvoie des instruments, répartiteur | **Demandeur de retraitement** (`STD-REPROCESSING_REQUESTER`) | Émet et consulte des avis, peut fermer un avis sans suite. Ne voit pas les prises en charge. |
| Préposé ou chef d'unité de l'URDM | **Opérateur de retraitement** (`STD-REPROCESSING_OPERATOR`) | Tout le module : avis, prises en charge, groupes, opérations, tâches de suivi, gammes. Il dispose aussi des droits d'inventaire dont ses opérations ont besoin (déplacer des outils, désassembler un kit). |
| Répartiteur | **Répartiteur** (`STD-DISPATCHER`) | Consulte et émet des avis de retraitement, depuis son travail de mise à disposition. |
| Administrateur | `STD-PLATFORM_ADMIN` | Tout, y compris les gammes et leur configuration. |

:::note[Droits nécessaires]
Chaque écran s'ouvre avec le droit de lecture de sa famille (`REPROCESSING_NOTICE_READ`, `REPROCESSING_ORDER_READ`, `REPROCESSING_ROUTINE_READ`) et se modifie avec le droit d'écriture correspondant. Chaque **changement de statut** exige en plus le droit du statut visé, par exemple `REPROCESSING_ORDER_STATUS_STARTED`. Un administrateur les compose dans <span class="ui">Sécurité</span> › <span class="ui">Rôles</span>.
:::

## La règle qui protège les instruments : la retenue

Dès qu'un instrument entre dans une prise en charge, la plateforme **le retient** dans l'inventaire, au nom de la prise en charge. Tant que la retenue dure :

- aucun autre processus ne peut déplacer cet outil ou ce kit : seules les opérations de la prise en charge le peuvent ;
- aucune autre prise en charge non terminée ne peut le reprendre ;
- dans la liste d'ajout des instruments, il apparaît avec la mention <span class="ui">Retenu par</span> et ne peut pas être choisi.

La retenue est levée quand la prise en charge devient <span class="statut">Terminée</span> ou <span class="statut">Annulée</span>, ou quand on retire l'instrument de la prise en charge. À la fin, l'instrument est libre pour une prochaine prise en charge.

## Règles à connaître

- **Une seule prise en charge en collecte par magasin.** Les avis du magasin s'y rattachent ; une fois qu'elle quitte la collecte, une nouvelle peut s'ouvrir.
- **Un instrument est dans une seule prise en charge non terminée à la fois.**
- **On ne retraite que des outils et des kits.** Un kit entre avec les outils qu'il contient.
- **Une prise en charge démarrée ne s'annule plus** : elle va jusqu'à <span class="statut">Terminée</span>. On peut annuler en collecte et en préparation.
- **Rien ne se ferme tout seul** : ni un avis (même si ses instruments ont été retraités), ni une prise en charge terminée.
- Le **contrôle des instruments après retraitement**, la libération et ce qu'il advient des instruments au-delà de <span class="statut">Terminée</span> relèvent du suivi (les tâches de suivi), pas d'une étape du module.

:::info[Hôpital (intra-hospitalier)]
Dans un hôpital, les avis sont émis à la main ou depuis une tâche de mise à disposition.
:::

:::info[Centre de retraitement]
Dans un centre de retraitement, la réception d'un **ordre de transfert de retour** ouvre automatiquement un avis pour le magasin de destination. Voir [Les avis de retraitement](./avis.md).
:::

## Pour aller plus loin

- [Les avis de retraitement](./avis.md)
- [Les prises en charge](./prises-en-charge.md)
- [Groupes et exécution des gammes](./groupes-et-execution.md)
- [Les tâches de suivi](./taches-de-suivi.md)
- [Les gammes de retraitement](./gammes.md)
- [Rapports, tableaux de bord et notifications](./rapports-et-indicateurs.md)
- [Du bloc au retraitement : le scénario complet](../scenarios/du-bloc-au-retraitement.md)
