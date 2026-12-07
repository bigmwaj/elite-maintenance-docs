---
sidebar_position: 1
title: "Aperçu de la maintenance"
description: "La maintenance des équipements de l'hôpital, par extension du retraitement."
---

# Aperçu de la maintenance

Un laveur-désinfecteur tombe en panne un lundi matin ; un autoclave doit être vérifié tous les trois
mois ; une pompe doit changer de salle. À l'hôpital, l'unité de retraitement ne peut pas se permettre
d'arrêter : ses équipements doivent être connus, suivis et entretenus.

:::info[Par extension]
Elite Maintenance est d'abord la plateforme du **retraitement** des dispositifs médicaux. La
maintenance des équipements vient **par extension** : elle sert l'hôpital autour du retraitement
(laveurs-désinfecteurs, stérilisateurs et autoclaves, équipements biomédicaux, installations
techniques). Elle n'est pas nécessaire pour retraiter des instruments, mais elle garde en état ce dont
le retraitement dépend.
:::

## Ce que couvre ce module

| Besoin | Où le faire | Page |
|---|---|---|
| Connaître les équipements, leurs emplacements et leurs compteurs | <span class="ui">Actifs</span> › <span class="ui">Actifs</span>, <span class="ui">Emplacements</span>, <span class="ui">Compteurs</span> | [Actifs, emplacements et compteurs](actifs-emplacements-compteurs.md) |
| Planifier, exécuter et clôturer une intervention | <span class="ui">Maintenance</span> › <span class="ui">Bons de travail</span> | [Bons de travail](bons-de-travail.md) |
| Entretenir à intervalle régulier | <span class="ui">Maintenance</span> › <span class="ui">Maintenance préventive</span> | [Maintenance préventive](maintenance-preventive.md) |

Le parcours type : on **décrit l'équipement** (un actif, à un emplacement, avec ses compteurs), on
**planifie** son entretien (un plan de maintenance préventive) et la plateforme **crée les bons de
travail** à l'échéance ; un technicien les exécute, en consommant des pièces du magasin
([articles](../instruments-et-stock/articles.md)) et des heures de [main-d'œuvre](../main-doeuvre.md).

## Qui fait quoi

| Rôle livré | Ce qu'il fait ici |
|---|---|
| Demandeur (`STD-REQUESTER`) | Signale une panne en créant une demande d'intervention. |
| Planificateur (`STD-MAINTENANCE_PLANNER`) | Planifie les travaux et la maintenance préventive. |
| Superviseur (`STD-MAINTENANCE_SUPERVISOR`) | Supervise l'exécution des bons de travail. |
| Technicien (`STD-MAINTENANCE_TECHNICIAN`) | Exécute les bons de travail. |
| Gestionnaire de la maintenance (`STD-MAINTENANCE_MANAGER`) | Pilote l'ensemble ; son tableau de bord suit la charge de travail. |
| Gestionnaire des actifs (`STD-ASSET_MANAGER`) | Tient le registre des équipements. |

Les rôles sont décrits dans [Rôles et profils](../decouvrir/roles-et-profils.md).

## Règles communes

- Un équipement, un emplacement, un bon de travail ou un plan **appartient à un site**. Le site se
  choisit en premier, et **ne change plus** une fois la fiche créée.
- Le numéro d'une fiche (actif, bon de travail, plan…) se saisit ou se **génère** avec le bouton à
  icône d'étiquette (par exemple <span class="ui">Générer le numéro de bon de travail</span>) ; il est
  numéroté **par site**. Choisissez donc le site d'abord.
- Les fiches se rangent selon vos [systèmes de classification](../administration/classification.md)
  (onglet <span class="ui">Classification</span>).

## Pour aller plus loin

- [Actifs, emplacements et compteurs](actifs-emplacements-compteurs.md)
- [Bons de travail](bons-de-travail.md)
- [Maintenance préventive](maintenance-preventive.md)
- Un exemple complet : [Maintenance d'un laveur-désinfecteur](../scenarios/maintenance-d-un-laveur-desinfecteur.md)
