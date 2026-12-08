---
title: "WFC — Service Main-d'œuvre"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Main-d'œuvre (workforce-service) : introduction, acteurs et fonctions."
---

# WFC — Service Main-d'œuvre

| Identifiant | Code | Fonctions |
|---|---|---|
| `workforce-service` | WFC | [SKL — Compétences](./skl.md), [WRK — Travailleurs](./wrk.md), [TEA — Équipes](./tea.md), [PLN — Planification](./pln.md) |

## Introduction

Le service Main-d'œuvre gère les personnes qui réalisent la maintenance : les travailleurs, employés ou
sous-traitants, leurs compétences, les équipes dans lesquelles ils sont organisés et la planification de leur
temps de travail. Il tient le référentiel des qualifications, des certifications et des profils d'équipe,
mesure la couverture de chaque équipe au regard de son profil, et tient les horaires, les congés et les jours
fériés.

Un travailleur est un contact du service Plateforme : son nom et ses coordonnées sont tenus sur le contact, et
il est identifié par le code de ce contact, que le service Maintenance conserve sur les ordres de travail.

Le service inclut le service de base, dont il utilise les capacités documents, classification (travailleurs et
équipes), suivi de statut (travailleurs), génération du code, import, export, impression (travailleurs et
équipes) et indicateurs. Aucun de ses objets n'est numéroté par site.

## Acteurs

| Ref | Intitulé |
|---|---|
| WFC | [Service Main-d'œuvre](#wfc) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| PLT | [Service Plateforme](#plt) |
| MNT | [Service Maintenance](#mnt) |
| SYS | [Service Système](#sys) |
| BAS | [Service de base](#bas) |

### WFC — Service Main-d'œuvre {#wfc}

Système spécifié. Il détient les qualifications, les certifications, les profils d'équipe, les travailleurs
avec ce qu'ils détiennent, les équipes, les horaires, les congés et les jours fériés. Il publie l'événement
`platform.status.changed` à chaque changement de statut d'un travailleur (WRK/BL/BO01/SEP10/EV01) et
l'événement `platform.carrier.deleted` à chaque suppression d'une qualification, d'une certification, d'un
profil d'équipe ou d'une équipe (SKL/BL/BO01/SEP03/EV01, SKL/BL/BO02/SEP03/EV01, SKL/BL/BO03/SEP03/EV01,
TEA/BL/BO01/SEP03/EV01) ; il n'en consomme aucun. Il ne livre aucune donnée de référence.

### WEB — Application web Elite Maintenance {#web}

Interface des responsables de la main-d'œuvre et des planificateurs, qui y tiennent les compétences, les
profils d'équipe, les travailleurs et les équipes, et y planifient les horaires, les congés et les jours
fériés.

### GTW — Passerelle d'API {#gtw}

Point d'entrée des appels de l'application web. Le service accorde chaque opération d'après les privilèges de
l'utilisateur : `WORKER_READ` et `WORKER_WRITE` pour les travailleurs, `TEAM_READ` et `TEAM_WRITE` pour les
équipes et les profils d'équipe, `QUALIFICATION_READ` et `QUALIFICATION_WRITE` pour les qualifications et les
certifications, `SCHEDULE_READ` et `SCHEDULE_WRITE` pour les horaires, les congés et les jours fériés. Un
changement de statut d'un travailleur exige en outre le privilège du statut cible (fonction WRK).

### PLT — Service Plateforme {#plt}

Il détient les contacts : un travailleur et l'entreprise d'un sous-traitant sont des contacts référencés par
leur code, dont le service lui demande les noms à afficher. Il détient aussi les systèmes de classification
des travailleurs et des équipes, le catalogue des états imprimables et le domaine de plateforme WorkerStatus,
où se choisit la valeur de statut d'un travailleur.

Il conserve les documents des objets du service, l'historique des statuts des travailleurs, les requêtes
enregistrées, les modèles d'export, les exports personnalisés et la configuration des séquences. Il consomme
les deux événements du service et ses tableaux de bord lisent les indicateurs et les vues de liste du service.

### MNT — Service Maintenance {#mnt}

Il désigne le planificateur, le superviseur et les travailleurs d'un ordre de travail par le code de contact
du travailleur, sans appeler le service Main-d'œuvre. C'est pourquoi ce code ne peut pas changer.

### SYS — Service Système {#sys}

Il reçoit les événements publiés par le service et les envoie ; les messages du service se consultent dans sa
console Messages. Aucune de ses tâches de fond ne s'exécute dans le service Main-d'œuvre.

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service. Elle fournit les capacités des objets, la recherche des écrans de liste,
la publication des événements et les indicateurs.

## Fonctions

| Ref | Intitulé |
|---|---|
| SKL | [Compétences](./skl.md) |
| WRK | [Travailleurs](./wrk.md) |
| TEA | [Équipes](./tea.md) |
| PLN | [Planification](./pln.md) |

### SKL — Compétences

**Description.** Tenir le référentiel des compétences : les qualifications que l'organisation reconnaît à un
travailleur, les certifications délivrées par une autorité extérieure et les profils d'équipe, qui énoncent ce
qui est attendu d'une équipe d'un certain type.

**Périmètre.** La fonction couvre les qualifications, les certifications et les profils d'équipe avec leurs
exigences. Elle ne couvre pas ce qu'un travailleur détient (fonction WRK) ni la couverture d'une équipe
(fonction TEA).

### WRK — Travailleurs

**Description.** Tenir les travailleurs, employés ou sous-traitants, et suivre leur situation d'emploi.

**Périmètre.** La fonction couvre le travailleur créé à partir d'un contact, son affectation à une équipe, ses
qualifications et ses certifications détenues et son cycle de statut. Elle ne couvre pas le nom et les
coordonnées du travailleur, tenus sur le contact dans le service Plateforme, ni ses horaires et ses congés
(fonction PLN).

### TEA — Équipes

**Description.** Organiser les travailleurs en équipes et mesurer si les membres de chaque équipe couvrent ce
que son profil attend.

**Périmètre.** La fonction couvre les équipes, leur rattachement à un profil, leur chef d'équipe et la
consultation de leur couverture. Elle ne couvre pas l'affectation d'un travailleur à une équipe, réalisée sur
le travailleur (fonction WRK), ni la définition des exigences, tenue sur le profil d'équipe (fonction SKL).

### PLN — Planification

**Description.** Planifier le temps de travail : les horaires de chaque travailleur, ses congés et les jours
fériés de l'organisation.

**Périmètre.** La fonction couvre les horaires, créés un à un ou pour tous les membres actifs d'une équipe, les
congés d'un travailleur et les jours fériés. Elle ne couvre pas l'affectation des travailleurs aux ordres de
travail, réalisée par le service Maintenance, ni le contrôle des chevauchements entre horaires, congés et
jours fériés.

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 4-Workforce-service ». |
