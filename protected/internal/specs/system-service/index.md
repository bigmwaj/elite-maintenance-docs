---
title: "SYS — Service Système"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Système (system-service) : introduction, acteurs et fonctions."
---

# SYS — Service Système

| Identifiant | Code | Fonctions |
|---|---|---|
| `system-service` | SYS | [MSG — Messages](./msg.md), [BGT — Tâches de fond](./bgt.md) |

## Introduction

Le service Système est le service **technique** de la plateforme Elite Maintenance : il ne tient aucun
enregistrement d'un domaine métier, mais ce qui fait fonctionner et permet de surveiller la plateforme dans
son ensemble. Il s'adresse à l'administrateur de la plateforme et aux autres services.

Il a deux fonctions. Il détient la **boîte d'envoi unique** de la plateforme : chaque service lui remet les
événements qu'il publie, son relais les envoie au courtier de messages et la console **Messages** montre où
en est chaque message (fonction MSG). Il lance les **tâches de fond** de toute la plateforme, à leur horaire
ou à la demande, en confie le travail au service propriétaire de chaque tâche et en garde l'historique
(fonction BGT).

La disponibilité du service conditionne celle de la plateforme : une opération qui publie un événement avant
de valider sa transaction attend sa réponse (Base, OBX), et aucune tâche de fond ne démarre pendant son
arrêt. Ses dates et ses horaires sont en temps universel (UTC).

## Acteurs

| Ref | Intitulé |
|---|---|
| SYS | [Service Système](#sys) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| SRV | [Services de domaine (Plateforme, Inventaire, Achats, Main-d'œuvre, Actifs, Maintenance, Mise à disposition avancée ou standard selon le mode d'application, Retraitement)](#srv) |
| PLT | [Service Plateforme](#plt) |
| KFK | [Courtier de messages (Kafka)](#kfk) |
| BAS | [Service de base](#bas) |

### SYS — Service Système {#sys}

Système spécifié. Il détient les messages de la boîte d'envoi de toute la plateforme, le registre des tâches
de fond, leurs paramètres et l'historique de leurs exécutions. Il exécute lui-même sa propre tâche de fond,
la purge des exécutions.

Il ne publie et ne consomme aucun événement qui lui soit propre : les messages qu'il envoie sont ceux des
autres services, tels qu'ils les ont construits. Il ne demande aucune notification, ne fournit aucun
indicateur et ne porte ni documents, ni notes, ni séquence, ni état imprimé.

### WEB — Application web Elite Maintenance {#web}

Interface de l'administrateur de la plateforme. Elle présente le service sous l'entrée de menu « Système » et
sur une carte de la page d'accueil, avec trois écrans : « Messages sortants », « Sujets des messages » et
« Tâches de fond ». Elle affiche les textes d'une tâche et de ses paramètres dans la langue de l'utilisateur.
Chaque écran demande, outre le privilège de lecture de sa fonction, son privilège de menu. Tous ses appels
passent par la passerelle d'API.

### GTW — Passerelle d'API {#gtw}

Point d'entrée des appels de l'application web, qu'elle transmet au service avec les privilèges de
l'utilisateur (Base, tab1). Le service exige `MESSAGE_READ` pour la lecture des messages,
`BACKGROUND_TASK_READ` pour la lecture des tâches de fond et de leurs exécutions, et `BACKGROUND_TASK_WRITE`
pour la modification d'une tâche et la demande d'exécution ; les écrans exigent en outre les privilèges de
menu `MENU_OUTBOX_EVENT`, `MENU_OUTBOX_TOPIC` et `MENU_BACKGROUND_TASK`. Toute route que ces règles ne
couvrent pas est refusée à tous.

La passerelle refuse à tous les routes internes, que les services appellent directement et sans jeton, de
l'intérieur de la grappe de services : la remise et l'annulation des messages, la demande d'exécution d'une
tâche et le compte rendu de sa fin.

Ces privilèges sont chargés par les données de référence du service Plateforme (Plateforme, SEC), classés
sous le service Système. Aucun rôle livré ne leur est propre : le rôle STD-PLATFORM_ADMIN, qui détient tous
les privilèges de la plateforme, les détient.

### SRV — Services de domaine {#srv}

Chaque service de domaine remet au service Système les événements qu'il publie et annule ceux d'une
transaction qui n'a finalement pas été validée (Base, OBX). Chaque message porte le nom du service émetteur,
que la console Messages affiche.

Un service propriétaire d'une tâche de fond reçoit du service Système la demande d'exécution, fait le travail
avec les valeurs de paramètres reçues, puis lui signale la fin. Deux services de domaine ont une tâche : le
service Maintenance (génération des bons de travail préventifs) et le service Plateforme (purge des
notifications). Le travail de chaque tâche est spécifié par son service.

### PLT — Service Plateforme {#plt}

Outre son rôle de service de domaine (acteur SRV), le service Plateforme détient les privilèges du service
Système et les rôles qui les portent, et calcule les droits effectifs de l'utilisateur (Plateforme, SEC).

### KFK — Courtier de messages (Kafka) {#kfk}

Reçoit les messages que le relais lui remet, sur le topic et avec la clé de chaque message, et les livre aux
services qui les écoutent. Le message a exactement le format d'un envoi direct par le service émetteur : les
consommateurs ignorent l'existence de la boîte d'envoi. Le service Système n'interroge jamais le courtier.

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service. Elle fournit le mécanisme de la boîte d'envoi, que seul le service
Système active, et, dans les autres services, la remise des événements au service Système (Base, OBX). Elle
fournit aussi, dans tout service propriétaire d'une tâche de fond, le côté exécutant : prise de la demande,
exécution, compte rendu de fin et journalisation.

## Fonctions

| Ref | Intitulé |
|---|---|
| MSG | [Messages](./msg.md) |
| BGT | [Tâches de fond](./bgt.md) |

### MSG — Messages

**Description.** Tenir la boîte d'envoi unique de la plateforme : recevoir les événements que chaque service
publie, les envoyer au courtier de messages et montrer à l'administrateur où en est chaque message.

**Périmètre.** La fonction couvre la réception et l'annulation des messages, le relais vers le courtier, la
purge des messages envoyés et la console en lecture seule. Elle ne couvre pas la publication côté émetteur
(Base, OBX), ni le contenu des événements et leur consommation (services de domaine).

### BGT — Tâches de fond

**Description.** Lancer les tâches de fond de toute la plateforme à leur horaire ou à la demande, garder la
trace de chaque exécution et permettre à l'administrateur de régler chaque tâche.

**Périmètre.** La fonction couvre le catalogue des tâches, leur horaire, leur activation et leurs paramètres,
le lancement et le suivi des exécutions, la console et la purge des exécutions. Elle ne couvre pas le travail
que fait chaque tâche (service propriétaire). Le relais de la boîte d'envoi et sa purge (fonction MSG) et la
purge des rapports d'import ne sont pas des tâches de fond du catalogue.

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 9-System-service ». |
