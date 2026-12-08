---
title: "BAS — Service de base"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service de base (base-service) : introduction, acteurs, standards de conception, nomenclature et capacités."
---

# BAS — Service de base

| Identifiant | Code | Fonctions |
|---|---|---|
| `base-service` | BAS | [DOC](./doc.md), [NOT](./not.md), [CLS](./cls.md), [STA](./sta.md), [SEQ](./seq.md), [IMP](./imp.md), [EXP](./exp.md), [QRY](./qry.md), [IND](./ind.md), [PRT](./prt.md), [TRA](./tra.md), [INC](./inc.md), [NTR](./ntr.md), [OBX](./obx.md) |

## Introduction

Le service de base **(base-service)** est une bibliothèque partagée, incluse dans chacun des services de
domaine de la plateforme Elite Maintenance (Plateforme, Actifs, Inventaire, Maintenance, Achats, Main-d'œuvre,
Mise à disposition avancée ou standard selon le mode d'application, Retraitement) et dans le service technique
Système ; il n'est pas déployé. Il réalise une seule fois ce que tous ces services offrent de la même façon :
les capacités qu'ils branchent sur leurs objets (voir Liste des fonctions) et le socle commun (sécurité des
routes, erreurs et messages traduits, traçabilité, réalisation des tâches de fond, indicateur de
synchronisation, mode d'application, hébergement d'un module).

Le service Plateforme conserve pour tous les services les documents, les notes, l'historique des statuts, les
requêtes enregistrées, les modèles d'export, les exports personnalisés et les séquences. Le service de base
donne à chaque service ce que lui seul peut faire (contrôler le porteur, exécuter les requêtes et les exports
sur ses écrans, contrôler les codes déjà pris) et relaie le reste vers le service Plateforme.

Ce document a deux rôles. Il fixe les standards de conception et la nomenclature communs à toutes les
spécifications fonctionnelles de la plateforme. Il spécifie ensuite chaque capacité comme une fonction, avec
les règles qu'elle applique partout où elle est branchée : les spécifications des services s'y réfèrent sans
les répéter.

## Acteurs

| Ref | Intitulé |
|---|---|
| BAS | [Service de base (bibliothèque partagée)](#bas) |
| SRV | [Services de domaine (Plateforme, Actifs, Inventaire, Maintenance, Achats, Main-d'œuvre, Mise à disposition avancée ou standard selon le mode d'application, Retraitement)](#srv) |
| PLT | [Service Plateforme](#plt) |
| SYS | [Service Système](#sys) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| IDP | [Fournisseur d'identité (Keycloak)](#idp) |

### BAS — Service de base {#bas}

Système spécifié. Bibliothèque sans base de données, processus ni point d'accès propres : ses points d'accès
sont servis sous le préfixe du service qui l'inclut, et les tables des capacités qu'un service garde sont dans
le schéma de ce service. Il ne consomme aucun événement. Depuis chaque service, il publie les demandes de
notification (NTR), l'annonce de la suppression d'un porteur (DOC) et celle de chaque changement de statut
(STA), et remet au service Système les événements de tous les producteurs (OBX).

### SRV — Services de domaine {#srv}

Chaque service de domaine branche sur ses objets les capacités dont ils ont besoin et déclare ce qui lui est
propre : cycles de statut, imports, vues de liste, objets imprimables, inclusions, codes de notification,
tâches de fond, objets suivis pour la synchronisation et règles d'accès de ses routes. Il n'appelle aucune
suppression des capacités : la suppression d'un porteur est annoncée par le service de base.

### PLT — Service Plateforme {#plt}

Service de domaine qui joue en plus plusieurs rôles transverses. Il tient le catalogue des privilèges que
vérifient les règles d'accès de tous les services, et dit à la passerelle qui est l'utilisateur connecté et
quels sont ses privilèges et ses sites. Il détient les systèmes de classification (CLS), le catalogue des
états imprimables (PRT), les tableaux de bord (IND) et les modèles de notification (NTR), et conserve ce que
les capacités lui confient (voir Introduction), que les services atteignent par ses routes internes (voir
Sécurité). Il consomme les trois événements que publie le service de base.

### SYS — Service Système {#sys}

Service technique (system-service), qui supervise la plateforme et ne porte aucun objet métier ; il inclut lui
aussi le service de base. Il tient **la seule boîte d'envoi** de la plateforme, à laquelle chaque service
remet ses événements (sa fonction MSG ; côté service qui publie, fonction OBX), et **lance toutes les tâches
de fond** (sa fonction BGT ; côté service propriétaire, voir Tâches de fond). Il ne consomme aucun événement.
Il est spécifié dans le document 9-System-service.

### WEB — Application web Elite Maintenance {#web}

Interface unique de la plateforme. Elle utilise les points d'accès des capacités à travers la passerelle. Elle
garde une minute les changements de statut qu'elle vient de faire, pour les montrer avant que l'historique,
enregistré en différé, les liste. Elle vérifie, une fois la connexion réussie, que son mode d'application est
celui de la passerelle (voir Mode d'application).

### GTW — Passerelle d'API {#gtw}

Point d'entrée unique (api-gateway-service). Elle authentifie l'utilisateur auprès du fournisseur d'identité,
puis émet un jeton de plateforme qu'elle signe, qui porte le code du contact de l'utilisateur, ses privilèges
effectifs (ou le seul joker `*` lorsqu'un de ses rôles accorde tous les privilèges, voir Sécurité), ses sites et
son site par défaut. Un jeton du fournisseur qui ne nomme aucun sujet est invalide et refusé. Elle admet les
requêtes mais n'autorise rien : chaque service décide, route par route. Elle filtre les routes internes des
services (voir Sécurité). Des deux services de mise à disposition, elle ne route que celui du mode de
l'installation, auquel elle envoie aussi les routes du module qu'il héberge (voir Module hébergé). Elle donne
à l'utilisateur connecté le mode d'application de l'installation, son nom affiché et le nom de son site par
défaut, que les formulaires de création proposent, et pose l'identifiant de corrélation de chaque requête.

Elle porte aussi le lien « gérer ma connexion » (mot de passe, méthodes de connexion) : l'application web ne
connaît jamais l'adresse du fournisseur d'identité. Ce lien passe par la passerelle, qui redirige
l'utilisateur vers la page de compte du fournisseur s'il détient le privilège `PROFILE_SIGN_IN_MANAGE` ou tous
les privilèges, et vers la page de refus de l'application web sinon. La passerelle ne donne ce lien à
l'utilisateur connecté que s'il peut l'ouvrir et qu'une page de compte est configurée (propriété
`bff.account-management-uri`).

### IDP — Fournisseur d'identité (Keycloak) {#idp}

Authentifie les personnes pour le compte de la passerelle, seule à lui parler. Aucun service ne voit un jeton
du fournisseur, et aucune autorisation n'en provient.

## Standards de conception

Cette section énonce les principes de la plateforme. Une spécification de service ne les rappelle pas : elle
ne documente que ce qui s'en écarte ou les précise.

### Architecture d'un service de domaine

Chaque service est une application Spring Boot autonome, enregistrée auprès de l'annuaire de services, avec
son propre schéma PostgreSQL, ses scripts de migration et son préfixe d'API. Un service ne lit jamais les
tables d'un autre : il l'interroge par son API, en transmettant le jeton de l'utilisateur. Ses réglages
d'exploitation peuvent venir du serveur de configuration ; un service démarre sur ses seuls fichiers lorsque
ce serveur est absent.

L'observabilité vient du service de base : traces OpenTelemetry (y compris à travers Kafka), métriques
Prometheus, sondes de vivacité et de disponibilité, journaux structurés au format ECS. Chaque requête porte un
**identifiant de corrélation** : posé par la passerelle, ou créé à l'entrée du service s'il manque, il est
écrit dans chaque ligne de journal, transmis aux services appelés, joint à chaque événement publié puis repris
par son consommateur, et rendu dans chaque réponse d'erreur.

Les traitements d'arrière-plan (tâches de fond, consommateurs Kafka, imports et purge de leurs rapports,
enregistrement des séquences au démarrage) sont journalisés de la même façon : leur début, puis leur réussite
avec son résultat et sa durée, ou leur échec avec sa cause, l'échec étant relancé pour que les reprises le
voient.

#### Découpage en couches

Tous les services suivent le même découpage, sous le paquet racine `ca.elitecsp.<contexte>` :

| Paquet | Contenu | Règle |
|---|---|---|
| `domain` | Entités JPA. | Aucune logique métier dans une entité : une valeur calculée va dans util. |
| `dto` | Requêtes et réponses. | Une requête ne porte jamais l'auteur d'une action ; il est pris dans le jeton. |
| `repository` | Dépôts Spring Data JPA. | — |
| `service` | Logique métier et transactions. | Toutes les décisions et toutes les écritures se font ici. Toute méthode qui transforme une entité en réponse est transactionnelle : rien n'est lu en dehors d'une transaction. |
| `web` | Contrôleurs REST. | Adaptateur d'entrée HTTP : aucune décision. |
| `messaging` | Écouteurs Kafka. | Adaptateur d'entrée Kafka, symétrique de web : il délègue à service. |
| `config` | Configuration de la sécurité, d'OpenAPI, de Kafka et du client HTTP. | La configuration de sécurité étend celle du service de base. |
| `mapper` | Correspondances entité → réponse. | Une interface par entité. |
| `util` | Fonctions pures et statiques. | Sans annotation de framework ; testables sans contexte. |
| `<couche>/core` | Déclarations propres au service de ce que le service de base fournit : cycles de statut, recherches des porteurs, vues de liste, définitions exportables, indicateurs, impression, catalogues d'inclusions, gestionnaire d'erreurs. | Une classe va dans core si le service de base en possède l'original ; une fonctionnalité propre au service reste à la racine de sa couche. Ce qui est identique partout est fourni directement par le service de base. |

#### Classes de base des entités

Les entités héritent leur identifiant et leurs colonnes d'audit de **AbstractCreatedEntity** (identifiant
généré par la persistance, date et auteur de création) ou de **AbstractAuditedEntity** (en plus, date et
auteur de modification, et version de verrouillage optimiste), selon les colonnes de leur table. Un
identifiant n'est jamais pré-rempli par l'application. Les lignes de traduction héritent de
**AbstractTranslation** (fonction TRA).

#### Mode d'application

Une installation fonctionne dans l'un de deux **modes d'application** : intra-hospitalier, le mode par défaut,
ou centre de retraitement. Le mode est un booléen (propriété `elite.application.reprocessing-center`, variable
d'environnement `ELITE_REPROCESSING_CENTER`), fourni aux services de domaine et à la passerelle, et qui doit
être le même pour tous. Chaque service le déclare dans sa propre configuration, et non dans le serveur de
configuration, pour qu'il ne puisse pas être perdu ; une valeur qui n'est pas un booléen empêche le service de
démarrer.

Une règle propre à un mode est appliquée par le service, qui lit le mode par le composant **ApplicationMode**
du service de base, jamais par la seule application web. Dépendent du mode :

- **Le service de mise à disposition déployé** : le service Mise à disposition avancée (DSA) en centre de
  retraitement, le service Mise à disposition standard (DSS) en mode intra-hospitalier, jamais les deux.
  Chacun refuse de démarrer dans l'autre mode, et la passerelle ne route que celui de son mode.
- **Les lignes que le service Plateforme réserve à un mode** : les privilèges, privilèges de menu, domaines
  système, attributions aux rôles, widgets, tableaux de bord et modèles de notification du service de mise à
  disposition de ce mode, chargés par les scripts du mode (voir Base de données et migrations).
- **Les règles qu'une spécification dit propres à un mode**, par exemple le magasin d'entreposage d'une
  demande de mise à disposition, qui peut être son magasin d'intervention en mode intra-hospitalier seulement
  (DSP, fonction DRQ).

Le mode d'une installation est choisi à son installation : en changer ensuite n'est pas prévu.

La passerelle lit la même variable et donne le mode à l'utilisateur connecté, jamais à un visiteur.
L'application web, dont le mode est fixé à sa construction, le compare à celui de la passerelle une fois la
connexion réussie : s'ils diffèrent, ou si la passerelle n'en donne aucun, elle affiche seulement une page
d'erreur de configuration, qui propose le choix de la langue et la déconnexion. La passerelle doit donc être
déployée avant l'application web. Ce contrôle ne ferme aucune API.

:::warning[À valider]

- Rien ne vérifie que les services de domaine d'une installation et la passerelle ont le même mode : le
  contrôle de l'application web ne porte que sur la passerelle, et seuls les deux services de mise à
  disposition contrôlent le leur au démarrage. Une passerelle d'un autre mode que les services route vers un
  service de mise à disposition qui n'est pas déployé.

:::

#### Module hébergé

Un **module hébergé** est une bibliothèque de domaine qu'un service déployé, son **hôte**, exécute dans son
propre processus, mais que la plateforme connaît sous le nom du module et non sous celui de l'hôte. La
plateforme en compte un : la Mise à disposition commune (common-dispatch, DSP), hébergée par le service de
mise à disposition du mode (DSA ou DSS). L'hôte déclare le module (composant **HostedModule**) par son nom de
service, son préfixe d'API et ses paquets : une classe appartient au module lorsqu'elle est dans l'un de ces
paquets, une vue de liste lorsque sa clé commence par le préfixe du module. Tout le reste de l'hôte garde le
nom de l'hôte.

- **Sous le nom du module** : ses routes, servies sous son propre préfixe, routes propres aux capacités
  comprises (types porteurs de séquences et de documents, vues et champs des écrans, définition exportable et
  exécution des exports personnalisés, indicateurs, données de widget, impression) ; les clés de ses vues de
  liste ; et tout ce que le service Plateforme classe par service : ses privilèges, ses séquences, ses
  documents, ses notes, l'historique des statuts et l'annonce de la suppression de ses porteurs, ses états et
  ses widgets. Le service est déterminé porteur par porteur (composant **ServiceIdentity**) ; un type de
  porteur inconnu est classé sous le nom de l'hôte.
- **À chacun ses listes.** Les listes que le service de base sert pour un service (types porteurs de
  séquences, types porteurs de documents, vues de liste, objets imprimables) ne donnent, sous le préfixe de
  l'hôte, que ce qui appartient à l'hôte ; le module sert les siennes sous son préfixe.
- **Sous le nom de l'hôte** : ce qui désigne l'expéditeur physique, c'est-à-dire la remise des événements au
  service Système (OBX), le service qui publie une demande de notification (NTR) et les journaux.
- **Appels.** L'hôte et le module s'appellent dans le processus, sans passer par le réseau, et leurs écritures
  partagent une même transaction.
- **Sécurité.** Le module n'a pas de configuration de sécurité : ses règles d'accès s'ajoutent à celles de
  l'hôte, et toute route de son préfixe qu'aucune règle ne nomme est refusée à tous. La passerelle envoie les
  routes de ce préfixe au service hôte.
- **Données.** Les tables du module sont dans le schéma de l'hôte, et ses indicateurs dans une vue à part de
  ce schéma (`common_dispatch_metric_value`), à côté de la vue `metric_value` de l'hôte. Le module livre la
  structure de ses tables et sa vue sous forme de modèles, recopiés dans les scripts de chaque hôte ; un test
  de chaque hôte vérifie que la copie est à jour.
- **Messages.** Les messages du module et les mots de ses états sont dans des fichiers à part
  (`i18n/messages-module`, `reports/messages-module`), lus entre ceux du service de base et ceux de l'hôte.
  Ces noms étant fixes, un service héberge au plus un module.

#### Tâches de fond

Aucun service ne planifie lui-même un traitement : toutes les tâches de fond sont déclarées et lancées par le
service Système (SYS, fonction BGT, qui spécifie aussi la prise d'une exécution par le service propriétaire et
le signalement de sa fin).

Le service propriétaire fournit le travail de la tâche, sous la forme d'un composant **TaskHandler**. Celui-ci
porte la clé de la tâche (`<préfixe du service>.<tâche>`, par exemple `maintenance.pm-generation`), telle que le
catalogue la déclare ; il reçoit les valeurs des paramètres en vigueur, fait tout le travail et rend en
quelques mots ce qu'il a fait ; un échec est une exception. Il ne prend aucun verrou, le service Système ne
lançant qu'une exécution d'une tâche à la fois. Un TaskHandler qui lit un paramètre que le service Système n'a
pas envoyé échoue. Deux TaskHandler de même clé empêchent le service de démarrer.

Les paramètres d'une tâche sont déclarés avec elle, chacun avec sa valeur par défaut et sa règle de
normalisation, seule à dire quelle valeur il accepte. Le relais de la boîte d'envoi, la purge des rapports
d'import (IMP) et l'enregistrement des séquences au démarrage (SEQ) ne sont pas des tâches de fond.

:::warning[À valider]

- Le service propriétaire ne retient les exécutions acceptées qu'en mémoire, dans chaque instance : une
  exécution acceptée puis interrompue par l'arrêt du service n'est ni reprise ni signalée, et reste en cours
  dans le service Système jusqu'à son délai d'abandon.

:::

#### Synchronisation avec les systèmes externes

Certains enregistrements disent si leur copie dans un système externe est à jour : les rôles, les utilisateurs
et les groupes (service Plateforme) et les articles (service Inventaire) portent un **indicateur de
synchronisation**, en lecture seule. Le mécanisme est fourni par le service de base à tout service qui déclare
un objet suivi :

- **L'indicateur** est un booléen de l'enregistrement, faux par défaut. Il figure dans la réponse de l'objet
  et parmi ses champs filtrables, jamais dans une requête.
- **Ce qui périme un enregistrement est déclaré** par objet suivi (composant SyncTracking) : sa clé de
  configuration, l'entité suivie, toujours suivie elle-même (colonnes et collections qu'elle possède), et ses
  dépendances. Une dépendance qui désigne l'enregistrement le périme à sa création, à sa modification et à sa
  suppression ; une dépendance que l'entité désigne périme tous les enregistrements qui la désignent. Les
  dépendances de chaque objet suivi sont spécifiées par son service. Une entité suivie que la persistance ne
  connaît pas empêche le service de démarrer.
- **La remise à faux** suit toute écriture de la persistance, quel qu'en soit l'auteur (écran, import, copie,
  affectation en masse) : à la fin de la transaction, et dans celle-ci, l'indicateur des enregistrements
  concernés est remis à faux, sans changer leur version ni leur date de modification. La réponse de l'écriture
  elle-même, construite avant, peut encore dire vrai : la lecture suivante dit ce que la base contient. Une
  écriture en masse faite par requête directe n'est pas vue.
- **La remise à vrai** est une opération du service de base (SyncStatusService.markSynced), destinée au
  synchroniseur qu'une installation ajoute.
- **L'affichage** dépend de la seule configuration : la propriété `elite.sync.<clé>` du service propriétaire
  (role, user et group pour le service Plateforme, item pour le service Inventaire ; false par défaut), que
  tout utilisateur authentifié peut lire. Lorsqu'elle vaut true, l'application web montre l'indicateur dans la
  liste et sur la fiche de l'objet ; l'indicateur est suivi quelle que soit sa valeur.

:::warning[À valider]

- Aucun synchroniseur n'existe et rien ne remet l'indicateur de synchronisation à vrai, la gouvernance des
  données étant décidée à chaque installation : il vaut faux pour tous les enregistrements, qu'il soit affiché
  ou non.

:::

### Objets métier

#### Identifiant et clé d'affaires

Chaque objet a un identifiant technique (UUID) qui n'a de sens que dans son service. Un objet désigné par les
utilisateurs ou par un autre service a en plus une clé d'affaires : un code, un numéro, ou une combinaison
(par exemple le site et le numéro d'un outil).

**La clé d'affaires est toujours unique et n'est jamais modifiable**, ce qui permet aux autres services de la
conserver comme référence. Les spécifications des services ne répètent pas ce principe et ne documentent que
les particularités d'une clé (clé composée, unicité limitée à un site).

En modification, la valeur reçue pour la clé est ignorée plutôt que refusée, car les écrans renvoient
l'enregistrement complet. Une clé saisie par erreur se corrige en supprimant ou en désactivant
l'enregistrement, puis en en créant un autre ; une clé désactivée reste prise et n'est jamais réattribuée.

Lorsqu'un objet appartient à un site et que son code est numéroté par site (fonction SEQ), sa clé d'affaires
est le couple (site, code) : le même code peut exister sur deux sites, et le site est fixé à la création.

#### Références entre objets

- **Au sein d'un service**, un objet en référence un autre par son identifiant.
- **Entre deux services**, un objet en référence un autre par sa clé d'affaires, jamais par son identifiant ;
  une clé composée est stockée entière. Le classement d'un enregistrement suit la même règle (fonction CLS).
- **Stocker une clé n'est pas la vérifier.** Aucune clé étrangère ne relie deux services ; une référence n'est
  contrôlée auprès du service propriétaire qu'au moment que le service appelant a choisi (à l'approbation, à
  la réception…), et ce choix est une règle de sa spécification (ED).
- **Retrouver un objet par sa clé** se fait par le filtre de la recherche : il n'existe pas de consultation
  par clé. Une clé inconnue donne une page vide, que l'appelant traduit en « introuvable ». Plusieurs clés se
  cherchent ensemble, par paquets de 50.
- **Écritures dans un autre service.** Un service peut demander à un autre d'enregistrer une action (un
  mouvement de stock, la libération d'une réservation), avec le jeton de l'utilisateur. Les refus sont rendus
  comme pour une lecture (accès refusé, introuvable, refus avec le détail du service appelé, service
  indisponible), et une écriture n'est jamais retentée : un appel resté sans réponse a pu être exécuté, et
  c'est l'appelant qui décide de la suite.
- **Contacts.** Tous les services, sauf le service Plateforme, lisent les contacts par un client commun du
  service de base : une lecture pour l'affichage rend ce qu'elle trouve et ne bloque rien si le service
  Plateforme ne répond pas ; une vérification refuse (accès refusé, code inconnu, autre refus, service
  indisponible).
- **Auteur des écritures.** L'auteur d'une création ou d'une modification est le code du contact de
  l'utilisateur connecté, pris dans le jeton. Les traitements sans utilisateur écrivent sous un acteur
  système : KAFKA pour un consommateur d'événements, SCHEDULER pour une tâche de fond, SYSTEM pour le
  démarrage.

#### Génération des codes

Le code d'un enregistrement peut toujours être saisi par l'utilisateur. La génération à partir d'une séquence,
commune ou propre à chaque site (fonction SEQ), est une aide : elle pré-remplit le champ, que l'utilisateur
peut encore modifier, et l'unicité est vérifiée de la même façon dans les deux cas. Une spécification écrit
donc que le code est « saisi par l'utilisateur ou généré à partir de la séquence XXX », et qu'il est généré
seulement lorsque le service le crée lui-même sans saisie possible.

### Capacités et leur branchement

Une capacité est un comportement générique qu'un service ajoute à certains de ses objets en les déclarant,
sans écrire de logique propre. Le tableau dit ce qui branche chacune :

| Capacité | Déclaré sur l'objet | Déclaré dans le service | Routes ajoutées |
|---|---|---|---|
| DOC Documents | L'entité est déclarée porteuse de documents. | La recherche du porteur ; le relais vers le service Plateforme sur le contrôleur de l'objet. | Documents d'un enregistrement ; types porteurs de documents. |
| NOT Notes | L'entité est déclarée porteuse de notes. | Comme DOC. | Notes d'un enregistrement. |
| CLS Classification | L'entité est déclarée porteuse d'un classement, tenu dans deux tables propres à l'objet. | L'application du classement à l'enregistrement de l'objet ; les champs de classification parmi ses champs filtrables. | Aucune : filtres par classification et par attribut. |
| STA Suivi de statut | L'entité est déclarée porteuse d'un statut (statut, date d'effet, motif). | Le cycle de statut, la famille de ses privilèges et la recherche du porteur ; au besoin, un service de statut propre. | Statut et historique des statuts d'un enregistrement. |
| SEQ Génération du code | L'annotation `@SeedField` sur le champ du code (préfixe, longueur, premier numéro, numérotation par site). | Facultativement, la génération sur le contrôleur de l'objet. | Génération d'un code ; types porteurs de séquences. |
| IMP Import de données | — | La définition de l'import et ses feuilles ; l'import sur le contrôleur de l'objet. | Imports de la ressource. |
| EXP Export de données | — | La vue de liste exportable de l'écran. | Définition exportable ; exécution d'un export personnalisé. |
| QRY Recherche et requêtes | Les champs filtrables. | La vue de liste de l'écran pour les requêtes enregistrées. | Paramètres de recherche des listes ; vues et champs des écrans. |
| IND Indicateurs | — | La vue des indicateurs du schéma (script `R__metric_value.sql`) ; les vues de liste des écrans. | Indicateurs ; données de widget. |
| PRT Impression des états | L'annotation `@ReportCarrier`, qui nomme la vue de liste de l'objet. | La vue de liste, qui charge aussi un enregistrement pour les états d'enregistrement. | Impression. |
| TRA Traductions | L'entité est déclarée porteuse de traductions et possède ses lignes de traduction. | Une table de traductions et son entité. | Aucune : les traductions voyagent avec le porteur. |
| INC Inclusion des dépendances | — | Un catalogue d'inclusions par type de réponse. | Aucune : paramètre de la consultation d'un enregistrement. |
| NTR Demandes de notification | — | La publication d'une demande, avec un code de notification et ses valeurs. | Aucune. |
| OBX Boîte d'envoi transactionnelle | — | Rien : chaque producteur publie ses événements par OutboxPublisher. | Aucune. |

Le type de porteur est le nom simple de la classe de l'entité, par exemple Item ou PurchaseOrder. Les
documents, les notes et l'historique des statuts sont rattachés à leur porteur par le triplet (service, type,
identifiant), où le service est le module pour le porteur d'un module hébergé, et les traductions par le
couple (type, identifiant) : aucune clé étrangère ne les relie. La suppression d'un porteur est donc annoncée
par le service de base, sans ligne dans le code de la suppression, et le service Plateforme supprime ses
documents, ses notes et son historique (DOC/BL/PC01, NOT/BL/PC01, STA/BL/PC01). Le classement, collection de
l'entité, disparaît avec elle.

### Statuts et historique

Le cycle de statut d'un objet est du code, non de la configuration : il déclare, pour chaque statut, les
statuts qui peuvent le suivre. Un statut ne change que par la fonction STA, qui spécifie la mécanique
commune : cycle, date d'effet, motif, valeur de statut, historique, statuts déduits par le système. **Un
changement de statut est gardé par le privilège du statut visé, non par le droit de modifier l'objet.**

Un objet ajoute son comportement propre de deux façons. Les crochets du cycle refusent un changement selon les
données de l'objet, enregistrent des champs liés au changement ou publient l'événement de l'objet, dans la
transaction du changement. Un service de statut propre à l'objet décide lui-même si le changement peut avoir
lieu, ou réalise le travail que le changement déclenche.

Dans une spécification, le cycle de vie d'un objet est décrit par sa table de transitions (conditions et
effets propres) ; la mécanique commune n'est pas répétée.

### Événements Kafka

- **Contrats partagés.** Les événements sont des classes immuables du module events-contracts, qui déclare
  aussi les noms des topics.
- **Publication avec la transaction.** Un producteur n'envoie jamais un événement lui-même : il le publie par
  la fonction OBX, qui le remet au service Système avec la transaction de la modification. Une transaction
  annulée n'annonce rien, et une remise refusée ou impossible annule la transaction.
- **Au moins une fois.** Un événement n'est jamais perdu une fois sa transaction validée, mais il peut être
  envoyé deux fois. Tout consommateur est donc idempotent : il écrit dans la transaction du traitement une
  trace unique de l'événement appliqué, ou ne crée que ce qui manque encore ; une seconde réception ne modifie
  rien.
- **Consommateurs.** La lecture reprend au dernier message, et un message en échec est retenté quatre fois
  puis déposé dans `<topic>.DLT` ; chaque service consommateur déclare cette politique dans sa propre
  configuration. Les consommateurs sont listés avec les topics (voir Topics Kafka).
- **Demandes de notification.** Elles sont publiées de façon asynchrone, après la validation de la transaction
  (fonction NTR) : une notification ne retarde ni ne fait échouer l'action, et peut être perdue.

### Erreurs et messages

Toute erreur est rendue au format RFC 7807 : un statut, un titre et un détail lisible, dans la langue de
l'appelant, ainsi que l'identifiant de corrélation de la requête.

| Situation | Statut HTTP | Précision |
|---|---|---|
| Enregistrement introuvable. | Introuvable | Un enregistrement qui existe mais n'appartient pas au porteur demandé est aussi introuvable, pour ne pas révéler qu'il existe ailleurs. |
| Règle métier non respectée. | Requête invalide | Lorsque le refus porte un seul message, sa clé est renvoyée avec l'erreur, ce qui permet à un écran de la placer sur le bon champ. |
| Champs de la requête invalides. | Requête invalide | Une ligne « champ : raison » par champ en erreur. |
| Corps illisible ou valeur de paramètre non convertible. | Requête invalide | Le champ fautif et la valeur reçue (tronquée à 50 caractères) sont cités. |
| Modification concurrente, ou contrainte d'unicité ou d'intégrité violée. | Conflit | La demande peut être retentée après rechargement. |
| Fichier envoyé trop volumineux pour le serveur. | Contenu trop volumineux | — |
| Magasin de documents ou service appelé indisponible. | Service appelé en erreur | Le détail nomme le service et l'élément qui n'a pas pu être vérifié ; pour le magasin de documents, l'opération peut être retentée telle quelle. |
| Erreur imprévue. | Erreur interne | Message générique ; la cause est journalisée. |
| Utilisateur non authentifié. | Non authentifié | — |
| Privilège manquant. | Accès refusé | — |

Les messages sont des clés traduites en anglais et en français : le service de base porte les messages
communs, chaque service ses messages propres, et un module hébergé les siens. La langue est celle que demande
l'appelant, ramenée à l'anglais ou au français (anglais par défaut). Les journaux restent en anglais. Une
spécification ne cite un message (MSG) que lorsqu'il est propre au service.

### Sécurité

- **Jeton de plateforme.** Un service n'accepte que le jeton signé par la passerelle, qu'il valide avec les
  clés publiques de celle-ci ; il ne garde aucune session. L'utilisateur est identifié par le code de son
  contact.
- **Autorités.** Chaque privilège effectif du jeton donne une autorité `PERM_<privilège>`, chaque rôle
  `ROLE_<rôle>` et chaque portée `SCOPE_<portée>`. Seul le jeton de service de la passerelle porte une portée
  (`platform.*`).
- **Tous les privilèges.** Le jeton d'un utilisateur dont un rôle effectif accorde tous les privilèges
  (Plateforme, SEC) porte, à la place de leur liste, le seul joker `*`. Le joker satisfait tout contrôle de
  privilège, dans les règles des routes comme dans les contrôles des données, et rien d'autre : une route
  fermée à tous le reste, et aucune portée n'en découle. Un privilège ajouté au catalogue est ainsi détenu
  sans attribution.
- **Une règle par famille de routes.** Une lecture exige `<RESSOURCE>_READ`, toute autre opération
  `<RESSOURCE>_WRITE` ; l'écriture n'implique pas la lecture, et une famille en lecture seule refuse toute
  écriture. Seule exception : le changement de statut exige la lecture de l'objet et le privilège du statut
  visé (STA).
- **Fermé par défaut.** Toute route du préfixe du service qu'aucune règle ne nomme est refusée à tous.
- **Catalogue.** Un privilège doit exister dans le catalogue du service Plateforme, faute de quoi aucun rôle
  ne peut le détenir et la route est fermée à tous. Chaque privilège nomme le service qu'il protège, ou common
  pour les familles communes à tous.
- **Routes des capacités.** Les routes d'une capacité imbriquées sous un porteur prennent ses privilèges. Les
  routes propres aux capacités sont protégées, dans chaque service sauf le service Plateforme, par sept règles
  déclarées une seule fois par le service de base : SEED_CONFIG (types porteurs de séquences), DOCUMENT (types
  porteurs de documents), SAVED_QUERY_ADMIN (administration des requêtes), SAVED_QUERY (vues et champs des
  écrans), EXPORT (définition exportable et exécution des exports personnalisés), `WIDGET_DATA_READ` (données
  de widget et indicateurs, lecture seule) et `PRINT_READ` (impression, lecture seule). Les réglages de
  synchronisation exigent seulement un utilisateur authentifié. Le service Plateforme écrit ses propres
  règles, qui protègent aussi ce qu'il conserve pour tous les services.
- **Contrôle des données.** L'export, les données de widget, les indicateurs, l'impression et l'inclusion
  d'une dépendance d'une autre famille vérifient en plus le privilège de lecture de l'écran, de l'indicateur
  ou de la dépendance lus.
- **Appels entre services.** Un appel d'un service à un autre transmet le jeton de l'utilisateur et exige donc
  ses privilèges dans le service appelé : changer le classement d'un enregistrement exige
  `CLASSIFICATION_READ` du service Plateforme, et imprimer un état exige que l'un des rôles de l'utilisateur
  porte cet état.
- **Routes internes.** Les routes internes des porteurs du service Plateforme exigent seulement un utilisateur
  authentifié, le service qui relaie ayant déjà contrôlé ses privilèges sur le porteur ; la passerelle les
  admet sur le seul jeton de plateforme, que possède un service qui relaie mais jamais un navigateur. Les
  autres routes internes n'exigent aucun jeton, un consommateur d'événements ou une tâche de fond n'en ayant
  pas, et la passerelle les refuse à tous : les séquences du service Plateforme, la remise des événements et
  le signalement de la fin d'une tâche de fond dans le service Système, la demande d'exécution d'une tâche de
  fond dans le service propriétaire.
- **Sites.** Le jeton porte les sites de l'utilisateur et son site par défaut. Ils ne filtrent aucun écran ;
  ils servent aux valeurs dynamiques des filtres et des paramètres d'état, et à la portée des indicateurs.
- **Routes publiques** : l'état de santé, les métriques Prometheus, les informations du service et la
  documentation OpenAPI.

:::warning[À valider]

- Les règles communes SEED_CONFIG, DOCUMENT et SAVED_QUERY_ADMIN nomment aussi des routes que les services de
  domaine ne servent pas (configuration des séquences, recherche des documents, administration des requêtes,
  servies par le service Plateforme) : faut-il les réduire ? Les routes internes sans jeton sont ouvertes à
  tout ce qui joint le service dans l'installation : seule la passerelle les protège de l'extérieur.

:::

### Règles de rédaction des spécifications fonctionnelles

#### Ce qui est documenté dans la spécification d'un service de domaine

- Les objets métier, leur clé d'affaires (nommée, sans rappeler qu'elle est unique et figée), leurs relations
  et les capacités qu'ils portent (colonne Capacités).
- Le cycle de vie de chaque objet qui porte un statut : ses transitions, leurs conditions et leurs effets.
- Toutes les fonctionnalités métier : celles qu'offrent ses contrôleurs et ses traitements non interactifs
  (consommation d'événement, tâche de fond).
- Parmi les fonctionnalités des capacités, seuls l'import (CEP01) et l'export (CEP02) sont listés, avec les
  règles propres à leur définition (colonnes, sens de la suppression), ainsi que le changement de statut
  (SEP10) quand l'objet porte un statut, ses transitions lui étant propres. Les fonctionnalités des autres
  capacités ne sont pas listées.
- Les règles propres au service (VR, NR, BR, PC, MSG, ED) et les événements qu'il publie ; le fait qu'un objet
  soit numéroté par site, qu'il soit imprimable ou qu'il offre des inclusions.

#### Ce qui est documenté dans le service de base

- Les fonctionnalités génériques de chaque capacité et leurs règles communes, dans l'onglet de sa fonction.
- Les principes communs de cet onglet, qui ne sont pas repris dans les services.

#### Règles d'écriture

- Une règle décrit un effet précis, vérifié dans le code. Elle dit ce que le code fait, non ce qu'il devrait
  faire ; un écart avec l'attendu est un point à valider, en rouge.
- Pas de règle triviale : une simple obligation de saisie ou une longueur maximale ne sont pas des règles.
- Lorsqu'une fonctionnalité produit plusieurs changements, une postcondition (PC) décrit chaque changement
  supplémentaire : autre objet touché, solde, statut, événement publié.
- Les spécificités sont triées par fonctionnalité, dans l'ordre de la vue d'ensemble, puis par type de règle :
  VR, NR, BR, PC, MSG.
- Une règle commune du service de base est citée par son code quand c'est utile, jamais recopiée.
- Le texte est en français ; les noms Java, les valeurs d'enum et les topics restent tels quels.
- Chaque document a un diagramme de package et un diagramme de classes par objet métier principal : éléments
  du document en bleu, relations dépendantes en jaune, éléments d'autres fonctions ou services en gris,
  domaines de valeur en vert.

## Nomenclature

### Codification des spécifications

#### Codes des services et des acteurs

Un service, un acteur et une fonction sont désignés par un code de trois lettres majuscules, unique dans le
projet. Le préfixe d'API est le segment propre au service dans le chemin de ses routes.

| Code | Intitulé | Module | Préfixe d'API |
|---|---|---|---|
| BAS | Service de base | `base-service` | Celui du service qui l'inclut |
| PLT | Service Plateforme | `platform-service` | `platform` |
| AST | Service Actifs | `asset-service` | `asset` |
| INV | Service Inventaire | `inventory-service` | `inventory` |
| MNT | Service Maintenance | `maintenance-service` | `maintenance` |
| PRC | Service Achats | `procurement-service` | `procurement` |
| WFC | Service Main-d'œuvre | `workforce-service` | `workforce` |
| DSP | Mise à disposition commune (module hébergé) | `common-dispatch` | `common-dispatch` |
| DSA | Service Mise à disposition avancée | `advanced-dispatch-service` | `advanced-dispatch` |
| DSS | Service Mise à disposition standard | `standard-dispatch-service` | `standard-dispatch` |
| RPR | Service Retraitement | `reprocessing-service` | `reprocessing` |
| SYS | Service Système | `system-service` | `system` |
| WEB | Application web Elite Maintenance | `frontend` | — |
| GTW | Passerelle d'API | `api-gateway-service` | `auth` |
| IDP | Fournisseur d'identité (Keycloak) | Externe | — |
| SRV | Services de domaine (acteur générique) | — | — |

Les codes PLT, AST, INV, MNT, PRC, WFC, DSP, DSA, DSS et RPR préfixent aussi, après STD-, les codes des
widgets et des tableaux de bord livrés (`STD-<code>-`…), ce qui les distingue de ceux qu'une installation
ajoute.

#### Éléments codifiés

| Élément | Format | Exemple | Remarque |
|---|---|---|---|
| Fonction | 3 lettres | REF, DOC | Unique dans le projet ; chaque fonction a un onglet « BL - `<code>` ». |
| Domaine de valeur | `<F>/BL/VD<nn>` | REF/BL/VD01 | Le plus souvent un enum Java. |
| Objet métier principal | `<F>/BL/BO<nn>` | REF/BL/BO01 | Objet du discours métier de la fonction. |
| Relation dépendante | `<BO>/R<nn>` | REF/BL/BO01/R01 | Objet qui n'existe que rattaché au BO (ligne, composant, définition…). |
| Fonctionnalité | `<BO>/<type><nn>` ou `<BO>/R<nn>/<type><nn>` | REF/BL/BO01/SEP01, MST/BL/BO01/R01/SEP04 | Le segment `R<nn>` est présent lorsque la fonctionnalité porte sur un objet dépendant : l'objet manipulé se lit dans la référence. Voir les types ci-dessous. |
| Règle d'une fonctionnalité | `<fonctionnalité>/<type><nn>` | REF/BL/BO01/SEP01/VR01 | Voir les types ci-dessous. |
| Règle commune à une fonction | `<F>/BL/<type><nn>` | DOC/BL/PC01 | Règle appliquée par plusieurs fonctionnalités ou par d'autres services. |
| Événement | `<fonctionnalité>/EV<nn>` | MST/BL/BO01/R02/SEP01/EV01 | Événement Kafka publié par la fonctionnalité. |
| Diagramme | `<SVC>-PKG`, `<F>-BO<nn>` | BAS-PKG, DOC-BO01 | Identifiant de la page du diagramme et de son emplacement dans le document. |

#### Types de fonctionnalités

| Type | Signification | Numéros |
|---|---|---|
| CEP | **Core Endpoint** Fonctionnalité de capacité : fournie par le service de base mais listée dans la spécification du service. | CEP01 import, CEP02 export, CEP03 print. |
| SEP | **Standard EndPoint** Opération CRUD ou changement de statut, sur le principal objet métier ou sur un de ses objets dépendants. | SEP01 créer, SEP02 modifier, SEP03 supprimer ou désactiver, SEP04 consulter, SEP05 rechercher, SEP10 changer de statut (SEP11, SEP12… pour ses variantes). |
| XEP | **eXtended EndPoint** Extension : fonctionnalité qui n'est ni une opération CRUD ni un changement de statut ; une opération CRUD est toujours codée SEP, jamais XEP. | XEP01, XEP02… par objet (principal ou dépendant), dans l'ordre de la vue d'ensemble. |
| BT | **Background Task** Traitement non interactif : consommation d'un événement, tâche de fond (lancée par le service Système, réalisée par un TaskHandler), traitement en arrière-plan. | BT01, BT02… |

#### Types de règles

| Type | Signification |
|---|---|
| VR | **Validation Rule** Règle de validation : condition à remplir, sans quoi la demande est refusée (go / no-go). |
| NR | **Normalization Rule** Règle de normalisation : la donnée est complétée, corrigée ou interprétée, sans refus. |
| BR | **Business Rule** Règle métier calculée : comment une valeur est obtenue. |
| PC | **Post Condition** Postcondition : changement produit en plus du changement principal (autre objet, solde, statut, événement). |
| MSG | Message propre au service, rendu à l'utilisateur. |
| ED | **External Dependency** Dépendance externe : appel à un autre service ou système, et comportement quand il ne répond pas. |
| EV | **Event** Événement publié. |

#### Noms des documents

Une spécification de service est un document nommé « `<n>-<Nom>-service` », où n est le numéro d'ordre du
document et Nom le nom du module (par exemple 2-Inventory-service). Ce document est 0-Base-Service. La
spécification d'un module hébergé porte le nom de son module (7-Common-dispatch). Le fichier des diagrammes
porte le même nom, avec l'extension .drawio, et contient une page par diagramme. Chaque document a un onglet
principal et un onglet « BL - `<code>` » par fonction.

### Nommage technique

Les conventions ci-dessous sont celles que suit le code ; elles servent à relier une spécification au code qui
la réalise.

#### Modules et paquets

- Un service de domaine est un module `<contexte>-service`, de paquet racine `ca.elitecsp.<contexte>`
  (platform, asset, inventory, maintenance, procurement, reprocessing, workforce ; advanceddispatch et
  standarddispatch pour advanced-dispatch-service et standard-dispatch-service) ; le service Système est
  system-service (`ca.elitecsp.system`) et le service de base `ca.elitecsp.base`. Le module hébergé
  common-dispatch, sans suffixe -service, a pour paquet racine `ca.elitecsp.dispatch`. Le schéma de la base de
  données porte le nom du contexte (`advanced_dispatch` et `standard_dispatch` pour les deux services de mise
  à disposition).
- Sous la racine, les couches du découpage (voir Découpage en couches), chacune avec son sous-paquet core.

#### Classes

| Élément | Nom | Exemple |
|---|---|---|
| Entité | Nom métier anglais, au singulier. | `Item`, `PurchaseOrder` |
| Requête, réponse | `<Entité>Request`, `<Entité>Response`. | `ItemRequest`, `ItemResponse` |
| Dépôt, service, contrôleur, correspondance | `<Entité>Repository`, `<Entité>Service`, `<Entité>Controller`, `<Entité>Mapper`. | `ItemService`, `ItemController` |
| Cycle de statut | `<Entité>StatusFlow`. | `ToolStatusFlow` |
| Logique de statut propre | `<Entité>StatusService`. | `PurchaseOrderStatusService` |
| Import | `<Entité>ImportDefinition`, `<Entité>ImportSheet`. | `ItemImportDefinition`, `KitComponentImportSheet` |
| Champs filtrables | `<Entité>FilterFields`. | `ItemFilterFields` |
| Déclarations des capacités | `<Sujet>Config`, dans `service/core`. | `IncludeConfig` |
| Client d'un autre service | `<Entité>Client`. | `ItemClient`, `StoreRoomClient` |
| Écouteur Kafka | `<Événement>Listener`. | `ReceptionPostedListener` |
| Tâche de fond | `<Sujet>Task` ; sa clé est `<préfixe du service>.<tâche>`, en minuscules séparées par des tirets. | `PmGenerationTask`, `NotificationPurgeTask` |
| Suivi de synchronisation | Un composant SyncTracking par objet suivi, dans `config/SyncConfig`. | `SyncConfig` |
| Événement | `<Objet><Fait>Event` (events-contracts). | `InventoryLowEvent`, `ReceptionPostedEvent` |
| Utilitaire | `<Sujet>Util`. | `InventoryUtil` |
| Clés de messages | `<Contexte>MessageKeys` : une classe par module, seule à déclarer ses clés, ce qu'un test vérifie. | `InventoryMessageKeys`, `PlatformMessageKeys` |
| Classe partagée du service de base | `Abstract<Sujet>` ou `<Sujet>CarrierEndpoints`. | `AbstractStatusService`, `NoteCarrierEndpoints` |

#### Points d'accès

- Une ressource est servie sous le préfixe du service, ou du module hébergé qui la détient, au pluriel et en
  minuscules séparées par des tirets : items, store-rooms, units-of-measure, purchase-orders.
- Un enregistrement est désigné par son identifiant, et une sous-ressource est imbriquée sous son parent.
- Une route interne est toujours sous le segment internal du préfixe du service (voir Sécurité).
- Une vue de liste est désignée par la clé `<contexte>.<ressource>` : inventory.items, inventory.store-rooms ;
  pour un module hébergé, le contexte est son préfixe (common-dispatch.dispatch-requests).

#### Topics Kafka

Un topic se nomme `<contexte>.<agrégat>.<événement>` : des points entre les trois segments, des tirets dans un
segment ; l'agrégat est l'objet qui sert de clé au message. Le topic des messages en échec d'un consommateur
est `<topic>.DLT`. Font exception `platform.notification.requested`, `platform.carrier.deleted` et
`platform.status.changed`, publiés par tous les services et nommés d'après leur consommateur. Topics de la
plateforme :

| Topic | Classe d'événement | Producteur | Consommateur |
|---|---|---|---|
| `asset.asset.updated` | `AssetUpdatedEvent` | AST | — |
| `asset.meter.reading-recorded` | `MeterReadingRecordedEvent` | AST | — |
| `inventory.stock.low` | `InventoryLowEvent` | INV | — |
| `maintenance.work-order.status-changed` | `WorkOrderStatusChangedEvent` | MNT | — |
| `maintenance.maintenance-plan.pm-generated` | `PMGeneratedEvent` | MNT | — |
| `procurement.purchase-order.created` | `PurchaseOrderCreatedEvent` | PRC | — |
| `procurement.purchase-order.status-changed` | `PurchaseOrderStatusChangedEvent` | PRC | — |
| `procurement.reception.posted` | `ReceptionPostedEvent` | PRC | INV |
| `procurement.invoice.approved` | `InvoiceApprovedEvent` | PRC | — |
| `dispatch.dispatch-request.approved` | `DispatchRequestApprovedEvent` | DSP | — |
| `dispatch.dispatch-request.cancelled` | `DispatchRequestCancelledEvent` | DSP | — |
| `dispatch.transfer-order.received` | `TransferOrderReceivedEvent` | DSA | RPR |
| `platform.site.created` | `SiteCreatedEvent` | PLT | INV |
| `platform.notification.requested` | `NotificationRequestedEvent` | BAS (tous les services) | PLT |
| `platform.carrier.deleted` | `CarrierDeletedEvent` | BAS (tous les services) | PLT |
| `platform.status.changed` | `StatusChangedEvent` | BAS (tous les services) | PLT |

#### Base de données et migrations

- Tables et colonnes en minuscules séparées par des soulignés.
- Colonnes d'audit : `created_at`, `created_by`, `updated_at`, `updated_by`, version ; une colonne qui
  signifie « qui a créé » s'appelle `created_by`, quel que soit le nom de l'acte.
- Tables des capacités, dans chaque schéma de domaine : la vue `metric_value` (et celle du module hébergé,
  voir Module hébergé) et, pour chaque objet classé, `<table>_classification` (avec le libellé de chaque
  branche) et `<table>_attribute_value`. Le schéma platform porte, pour tous les services, les tables des
  documents, des notes, de l'historique des statuts, des séquences, des requêtes enregistrées, des modèles
  d'export et des exports personnalisés, et seul il porte les tables de classification. Les traductions
  (translation) sont dans les schémas platform et reprocessing. Le schéma system porte la boîte d'envoi
  (`outbox_event`) et les tables des tâches de fond, sans vue `metric_value`. Les tables des objets suivis
  pour la synchronisation portent la colonne sync.
- Scripts dans `db/migration` : `V1__create_<domaine>_schema.sql` (toute la structure),
  `V2__load_<domaine>_reference_data.sql` (données nécessaires au fonctionnement, pour les seuls services
  Plateforme, Inventaire et Retraitement) et `R__metric_value.sql` (la vue des indicateurs, rejouée à chaque
  modification). Une évolution prend le numéro suivant, sous la forme d'un script `V<n>__<changement>.sql`
  idempotent. Un test de chaque service vérifie que V1 et V2 aboutissent aux mêmes tables, colonnes,
  contraintes et index que la chaîne complète des scripts, et qu'un script d'évolution rejoué n'y change
  rien ; il ne compare ni l'ordre des colonnes ni les vues.
- Les scripts sont appliqués à la main, dans l'ordre : aucun service ne migre son schéma au démarrage.
- Données de démonstration dans `db/mock/<domaine>_mock_data.sql` (pas une migration) ; widgets et tableaux de
  bord livrés dans le script `db/dashboard/dashboard.sql` du service Plateforme, rejoué après les migrations
  de tous les services. Le service Plateforme livre en plus, pour chaque mode d'application, les lignes
  propres au service de mise à disposition de ce mode : `db/mode/<mode>.sql` (privilèges, privilèges de menu,
  domaines système, attributions aux rôles), `db/dashboard/dashboard-<mode>.sql` (widgets et tableaux de bord)
  et `db/notification/notification-templates-<mode>.sql` (modèles de notification), où `<mode>` vaut
  intra-hospital ou reprocessing-center. Le script `db/mode`, idempotent, est appliqué à la main avec les
  migrations et efface d'abord les lignes de l'autre mode.

#### Clés de messages

Une clé de message se nomme `<portée>.<sujet>.<feuille>` à partir d'identifiants du code :
`error.document.tooLarge`, `error.import.missingColumns`, `error.statusTransition.invalid`. Les noms d'entités
se traduisent par `entity.<Entité>.one` et `entity.<Entité>.other`, les valeurs d'enum par
`enum.<Enum>.<VALEUR>`, les champs par `field.<propriété>`. Les messages du serveur prennent des arguments
positionnels. Les mots des états imprimés sont dans des fichiers à part.

#### Portées et privilèges

- Un privilège se nomme `<RESSOURCE>_READ` ou `<RESSOURCE>_WRITE`, la ressource en majuscules séparées par des
  soulignés : `ITEM_READ`, `PURCHASE_ORDER_WRITE`, `TOOL_STOCK_READ`. Le privilège d'un statut visé se nomme
  `<FAMILLE>_STATUS_<STATUT>` (`WORK_ORDER_STATUS_COMPLETED`). Quelques privilèges isolés suivent un autre nom
  (`WIDGET_DATA_READ`, `PRINT_READ`, `USER_DELETE`). Le joker `*` du jeton (voir Sécurité) n'est pas un
  privilège du catalogue.
- Les seules portées en usage sont celles du jeton de service de la passerelle, préfixées `platform.` (par
  exemple `platform.identity.resolve`).

## Fonctions

| Ref | Intitulé |
|---|---|
| DOC | [Documents](./doc.md) |
| NOT | [Notes](./not.md) |
| CLS | [Classification](./cls.md) |
| STA | [Suivi de statut](./sta.md) |
| SEQ | [Génération du code](./seq.md) |
| IMP | [Import de données](./imp.md) |
| EXP | [Export de données](./exp.md) |
| QRY | [Recherche et requêtes enregistrées](./qry.md) |
| IND | [Indicateurs et données des widgets](./ind.md) |
| PRT | [Impression des états](./prt.md) |
| TRA | [Traductions](./tra.md) |
| INC | [Inclusion des dépendances](./inc.md) |
| NTR | [Demandes de notification](./ntr.md) |
| OBX | [Boîte d'envoi transactionnelle](./obx.md) |

### DOC — Documents {#doc}

**Description.** Rattacher des fichiers à un enregistrement d'un service et les faire conserver par le service
Plateforme.

**Périmètre.** La fonction couvre les documents d'un enregistrement, le contrôle du porteur, la liste des
types porteurs et l'annonce de la suppression d'un porteur. Elle ne couvre pas la modification d'un document,
qui se fait en déposant un autre document, ni la recherche des documents de tous les services, propre au
service Plateforme.

### NOT — Notes {#not}

**Description.** Écrire sur un enregistrement des notes libres, datées et signées, que les autres utilisateurs
peuvent lire.

**Périmètre.** La fonction couvre les notes d'un enregistrement, conservées par le service Plateforme, et le
contrôle du porteur. Elle ne couvre pas les pièces jointes (fonction DOC).

### CLS — Classification {#cls}

**Description.** Classer un enregistrement dans une ou plusieurs branches des systèmes de classification du
service Plateforme, et lui faire porter des valeurs pour les attributs de ces branches.

**Périmètre.** La fonction couvre le côté porteur : le classement d'un enregistrement, ses valeurs
d'attributs, leur contrôle auprès du service Plateforme et la recherche par classification. Elle ne couvre pas
les systèmes de classification, qui appartiennent au service Plateforme, ni l'import du classement, qui n'est
pas importable.

### STA — Suivi de statut {#sta}

**Description.** Faire suivre à un enregistrement le cycle de statuts déclaré pour son type, sous le privilège
du statut visé, et faire conserver l'historique de ses changements par le service Plateforme.

**Périmètre.** La fonction couvre le changement de statut demandé par un utilisateur ou décidé par le système,
la consultation des statuts possibles et de l'historique, et l'annonce de chaque changement. Elle ne couvre
pas le contenu des cycles, ni les conditions, les effets et les événements propres à un objet, spécifiés par
son service.

### SEQ — Génération du code {#seq}

**Description.** Proposer le prochain code libre d'un type d'enregistrement à partir d'une séquence
configurable, tenue par le service Plateforme, commune à la table ou propre à chaque site.

**Périmètre.** La fonction couvre la génération d'un code, la numérotation par site, le contrôle des codes
déjà pris et les règles des configurations de séquence. Elle ne couvre pas la saisie du code, toujours
possible, ni le contrôle de son unicité à l'enregistrement, fait par le service qui porte l'objet.

### IMP — Import de données {#imp}

**Description.** Créer, modifier ou retirer des enregistrements en masse à partir d'un classeur, en
arrière-plan, et rendre à l'utilisateur son classeur annoté du résultat de chaque ligne.

**Périmètre.** La fonction couvre le modèle de classeur, l'exécution d'un import et ses rapports. Elle ne
couvre pas les colonnes de chaque import ni ce que fait chaque ligne, spécifiés dans la fonctionnalité CEP01
du service qui porte l'objet importé.

### EXP — Export de données {#exp}

**Description.** Exporter dans un classeur les lignes qu'un écran de liste sélectionne, avec les objets qui en
dépendent et les colonnes choisies.

**Périmètre.** La fonction couvre la définition exportable d'un écran, les modèles d'export, les exports
personnalisés et leur exécution par le service qui détient l'écran. Elle ne couvre pas la sélection des
lignes, faite par une requête enregistrée (fonction QRY).

### QRY — Recherche et requêtes enregistrées {#qry}

**Description.** Filtrer, trier et paginer tous les écrans de liste de la même façon, et enregistrer des
critères de recherche pour les réutiliser, les partager ou en faire la recherche par défaut d'un écran.

**Périmètre.** La fonction couvre les règles communes de recherche, les requêtes enregistrées et leur
exécution par le service qui détient l'écran. Elle ne couvre pas le choix des champs filtrables de chaque
écran, déclaré par le service, ni la recherche par classification (fonction CLS).

### IND — Indicateurs et données des widgets {#ind}

**Description.** Fournir aux tableaux de bord les valeurs qu'ils affichent : les indicateurs que le service
prépare dans sa base, et les comptes, lignes et agrégats calculés à partir de ses écrans de liste.

**Périmètre.** La fonction couvre les indicateurs lisibles, leur valeur selon une portée de sites, et les
données de widget. Elle ne couvre pas la définition des indicateurs, propre à chaque service, ni la conception
des widgets et des tableaux de bord, propre au service Plateforme.

### PRT — Impression des états {#prt}

**Description.** Imprimer en PDF, dans le service qui détient les données, les états que le service Plateforme
administre : la fiche d'un enregistrement ou la liste des lignes d'un écran.

**Périmètre.** La fonction couvre les objets imprimables du service, la préparation du dialogue d'impression
et l'impression. Elle ne couvre pas le catalogue des états, propre au service Plateforme.

### TRA — Traductions {#tra}

**Description.** Faire porter à un objet configurable les textes que les utilisateurs lisent (titre,
description, unité) dans chacune des langues de la plateforme.

**Périmètre.** La fonction couvre l'enregistrement des traductions avec leur porteur, leur restitution par
langue, leur copie et le choix du texte à afficher. Elle ne couvre ni les libellés des écrans ni les messages
du serveur ; seuls des objets des services Plateforme et Retraitement la portent.

### INC — Inclusion des dépendances {#inc}

**Description.** Rendre, à la demande, les dépendances d'un enregistrement avec sa consultation, en un seul
appel et sans ouvrir ce que l'utilisateur ne peut pas lire.

**Périmètre.** La fonction couvre la déclaration des inclusions d'un type de réponse, leur imbrication, et le
contrôle des chemins demandés et des privilèges. Elle ne couvre pas le choix des dépendances offertes par
chaque objet, déclaré par son service (la demande d'achat, le bon de commande et la réception du service
Achats, l'outil du service Inventaire), ni les dépendances tenues par un autre service, qui ne sont pas des
inclusions.

### NTR — Demandes de notification {#ntr}

**Description.** Demander au service Plateforme, par un code de notification et des valeurs, de prévenir les
destinataires du modèle qui porte ce code qu'une action a réussi ou échoué, ou de les informer d'un fait.

**Périmètre.** La fonction couvre la publication d'une demande de notification et la préparation de ses
valeurs. Elle ne couvre pas les modèles de notification ni la boîte de réception, propres au service
Plateforme, ni le choix des actions qui notifient, spécifié par chaque service comme un événement de ses
fonctionnalités.

### OBX — Boîte d'envoi transactionnelle {#obx}

**Description.** Faire partir tous les événements Kafka d'un service avec la modification qu'ils annoncent, en
les remettant au service Système juste avant la validation de la transaction.

**Périmètre.** La fonction couvre la publication d'un événement, la remise des événements d'une transaction,
le comportement lorsque le service Système refuse ou ne répond pas, et la publication asynchrone des demandes
de notification. Elle ne couvre pas la boîte d'envoi, son relais ni la console Messages (SYS, fonction MSG),
ni le contenu des événements et leur consommation, spécifiés par les services producteurs et consommateurs.

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 0-Base-Service ». |
