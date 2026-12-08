---
title: "PLT — Service Plateforme"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Plateforme (platform-service) : introduction, acteurs et fonctions."
---

# PLT — Service Plateforme

| Identifiant | Code | Fonctions |
|---|---|---|
| `platform-service` | PLT | [ORG — Organisation](./org.md), [CTC — Contacts](./ctc.md), [SEC — Sécurité](./sec.md), [IDN — Identité, connexions et profil](./idn.md), [CFG — Configuration](./cfg.md), [CSY — Systèmes de classification](./csy.md), [RPT — États](./rpt.md), [AGG — Agrégations inter-services](./agg.md), [ATT — Pièces jointes et historique](./att.md), [SHR — Requêtes et exports des services](./shr.md), [TDB — Tableaux de bord](./tdb.md), [NTF — Notifications](./ntf.md) |

## Introduction

Le service Plateforme (PLT) tient le socle commun de la plateforme Elite Maintenance : l'identité de
l'organisation et ses sites, le répertoire des contacts, la sécurité applicative (utilisateurs, groupes,
rôles, privilèges et droits effectifs), l'identité de l'utilisateur connecté, les modèles d'attributs et les
domaines de plateforme, les systèmes de classification, le catalogue des états imprimés, les tableaux de bord
de la page d'accueil et les notifications adressées aux utilisateurs. L'application web le présente sous
l'entrée de menu « Plateforme ».

Il conserve aussi, pour tous les services, les documents, les notes et l'historique des statuts de leurs
enregistrements (fonction ATT), leurs requêtes enregistrées, modèles d'export et exports personnalisés
(fonction SHR) et leurs configurations de séquence, qu'un administrateur consulte et modifie depuis une
console unique où il recherche aussi les documents de tous les services (fonction AGG). Les autres services
référencent un site ou un contact par son code, jamais par son identifiant.

Il s'adresse aux administrateurs de la plateforme, à chaque utilisateur pour son profil, ses tableaux de bord
et ses notifications, et aux autres services. Il inclut le service de base, dont les capacités portées par
ses propres objets sont décrites dans la spécification du service de base. Il publie l'événement
`platform.site.created` (fonction ORG) et consomme les événements `platform.notification.requested`
(fonction NTF), `platform.carrier.deleted` et `platform.status.changed` (fonction ATT).

## Acteurs

| Ref | Intitulé |
|---|---|
| PLT | [Service Plateforme](#plt) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| IDP | [Fournisseur d'identité (Keycloak)](#idp) |
| SRV | [Services métier (Inventaire, Achats, Main-d'œuvre, Actifs, Maintenance, Mise à disposition, Retraitement)](#srv) |
| BAS | [Service de base](#bas) |
| SYS | [Service Système](#sys) |

### PLT — Service Plateforme {#plt}

Système spécifié. Il détient les objets de ses fonctions et, pour tous les services, les documents, les
notes, l'historique des statuts, les requêtes enregistrées, les modèles d'export, les exports personnalisés
et les configurations de séquence.

### WEB — Application web Elite Maintenance {#web}

Interface des utilisateurs et des administrateurs, qui utilise toutes les fonctions du service par la
passerelle d'API. Elle n'affiche une entrée de menu, sa liste et ses pages qu'à l'utilisateur qui détient le
privilège de lecture de l'écran et le privilège de menu de l'entrée (fonction SEC). Sa page d'accueil
publique affiche, sans authentification, le nom, le slogan et le logo de l'organisation, et son pied de page
et sa page « À propos » le contact d'assistance (fonction ORG). Sa cloche montre à chacun ses notifications
(fonction NTF). Elle calcule elle-même le verdict des widgets KPI (fonction TDB) et ne montre l'indicateur de
synchronisation des rôles, des utilisateurs et des groupes que si la configuration du service le demande.

### GTW — Passerelle d'API {#gtw}

Point d'entrée unique. Après l'authentification par le fournisseur d'identité, elle demande au service
Plateforme de résoudre l'identité de l'utilisateur, puis signe un jeton de plateforme qui porte le code de
son contact, ses privilèges effectifs, ou le joker « `*` » pour le titulaire d'un rôle qui accorde tous les
privilèges (fonction SEC), ses sites et son site par défaut ; elle donne aussi à l'application web, avec la
session, le nom affiché de l'utilisateur et le nom de son site par défaut, que la résolution lui fournit ;
elle relit l'identité à chaque renouvellement du jeton et rapporte chaque connexion admise ou refusée
(fonction IDN). Elle ouvre à l'utilisateur qui détient le privilège `PROFILE_SIGN_IN_MANAGE` la page de
gestion de sa connexion chez le fournisseur d'identité (IDN/BL/BO01/XEP02/ED01). Elle laisse passer sans
authentification la vitrine publique du compte, réserve aux services les routes des porteurs de la fonction
ATT et refuse à tout appelant les routes internes du service (sécurité des routes : service de base).

### IDP — Fournisseur d'identité (Keycloak) {#idp}

Authentifie les personnes. Le service Plateforme ne l'appelle pas : il relie chaque compte du fournisseur
(émetteur et sujet) à un utilisateur de la plateforme, à la première connexion, par le courriel vérifié de
son contact. Les mots de passe et l'authentification restent hors du périmètre du service.

### SRV — Services métier {#srv}

Ils référencent les sites et les contacts par leur code (fonctions ORG et CTC). Chacun confie au service
Plateforme les documents, les notes et l'historique des statuts de ses enregistrements (fonction ATT), ses
requêtes enregistrées, modèles d'export et exports personnalisés (fonction SHR) et ses configurations de
séquence, dont il demande chaque numéro (fonction AGG) ; chacun lit la définition des états qu'il imprime
(fonction RPT), sert à la console la liste de ses types porteurs de documents (fonction AGG) et sert les
indicateurs et les vues de liste lus par les widgets (fonction TDB). Chacun, sauf la Mise à disposition
commune (DSP), le service de mise à disposition du mode et le service Retraitement, classe ses
enregistrements dans les systèmes de classification du service Plateforme (fonction CSY). Le service Actifs
référence un domaine de plateforme personnalisé par son code, dont il vérifie l'existence et la nature
(fonction CFG). Les services Maintenance, Achats, Inventaire et Retraitement, la Mise à disposition commune
(DSP) et le service de mise à disposition du mode demandent des notifications (fonction NTF). Le service
Inventaire consomme l'événement `platform.site.created` pour ouvrir les magasins système du site. La mise à
disposition se présente au service Plateforme sous trois noms (AGG/BL/VD01) : la Mise à disposition commune
(DSP), bibliothèque qu'héberge le service de mise à disposition du mode et que le service Plateforme appelle
chez cet hôte, et, selon le mode d'application, le service Mise à disposition avancée (DSA) ou le service
Mise à disposition standard (DSS) ; les privilèges et les domaines système propres à un mode sont livrés par
le script de données de référence de ce mode (fonctions SEC et CFG).

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service Plateforme comme dans chaque service métier. Elle fournit les capacités
des objets du service et, dans chaque service, relaie vers le service Plateforme ce qu'il conserve pour tous,
exécute les requêtes enregistrées et les exports personnalisés, demande les codes générés et publie les
événements et les demandes de notification. Ces mécanismes sont décrits dans la spécification du service de
base.

### SYS — Service Système {#sys}

Service technique de la plateforme, décrit dans sa propre spécification. Il reçoit les événements que publie
le service Plateforme (fonction MSG) et lance la tâche de fond de purge des notifications, que le service
Plateforme exécute (fonction BGT ; fonction NTF). Le catalogue des privilèges du service Plateforme classe
sous system-service les privilèges de ses consoles (fonction SEC).

## Fonctions

| Ref | Intitulé |
|---|---|
| ORG | [Organisation](./org.md) |
| CTC | [Contacts](./ctc.md) |
| SEC | [Sécurité](./sec.md) |
| IDN | [Identité, connexions et profil](./idn.md) |
| CFG | [Configuration](./cfg.md) |
| CSY | [Systèmes de classification](./csy.md) |
| RPT | [États](./rpt.md) |
| AGG | [Agrégations inter-services](./agg.md) |
| ATT | [Pièces jointes et historique](./att.md) |
| SHR | [Requêtes et exports des services](./shr.md) |
| TDB | [Tableaux de bord](./tdb.md) |
| NTF | [Notifications](./ntf.md) |

### ORG — Organisation

**Description.** Tenir l'identité de l'organisation (nom, slogan, logo, contact d'assistance) et la liste de
ses sites.

**Périmètre.** La fonction couvre le compte unique de l'organisation, son logo et sa vitrine publique, ainsi
que les sites : import, export, création (un seul site actif en mode intra-hospitalier), modification,
désactivation, consultation et recherche, avec la publication de l'événement `platform.site.created`.

Elle ne couvre pas les objets rattachés à un site dans les autres services ni leur numérotation par site, ni
la couverture des sites par les rôles (fonction SEC).

### CTC — Contacts

**Description.** Tenir le répertoire des personnes et des entreprises avec lesquelles l'organisation est en
relation ; le contact est la référence commune, par son code, des autres services.

**Périmètre.** La fonction couvre l'import, l'export, la création, la modification, la suppression, la
consultation et la recherche des contacts, ainsi que leur classement et leurs valeurs d'attributs.

Elle ne couvre pas ce qui fait d'un contact un utilisateur (fonction SEC), un fournisseur (service Achats) ou
un travailleur (service Main-d'œuvre), ni les systèmes de classification (fonction CSY).

### SEC — Sécurité

**Description.** Administrer les droits d'accès à la plateforme : utilisateurs, groupes, rôles et catalogue
des privilèges ; calculer les droits effectifs et tenir le journal d'audit.

**Périmètre.** La fonction couvre les utilisateurs, les groupes et les rôles, leurs affectations datées,
l'accord des privilèges, des sites et des tableaux de bord aux rôles, le calcul des privilèges effectifs et
des sites couverts, le catalogue des privilèges, les rôles livrés, le journal d'audit et l'indicateur de
synchronisation des rôles, des utilisateurs et des groupes.

Elle ne couvre pas les identités, les connexions et le profil (fonction IDN), ni les contacts (CTC), les
sites (ORG), la conception des tableaux de bord (TDB) ou des états (RPT).

### IDN — Identité, connexions et profil

**Description.** Dire qui est l'utilisateur connecté : relier les comptes du fournisseur d'identité aux
utilisateurs, fournir à la passerelle l'identité et les droits du jeton de plateforme, tenir l'historique des
connexions et offrir à chacun son profil.

**Périmètre.** La fonction couvre la résolution d'identité, avec liaison à la première connexion,
l'enregistrement des connexions rapportées par la passerelle, la consultation de son propre historique, son
profil et sa photo, ainsi que le privilège qui ouvre à l'utilisateur la gestion de sa connexion par la
passerelle.

Elle ne couvre pas l'authentification (fournisseur d'identité) ni la gestion des utilisateurs, des rôles et
des affectations (fonction SEC).

### CFG — Configuration

**Description.** Tenir les bibliothèques transverses de la plateforme : les modèles d'attributs que les
classifications attachent et les domaines de plateforme, personnalisés (CUSTOM) ou système (SYSTEM).

**Périmètre.** La fonction couvre la conception, la traduction, l'import et l'export des modèles d'attributs
et de leurs options, et des domaines de plateforme et de leurs valeurs.

Elle ne couvre pas l'attachement d'un modèle à une classification (fonction CSY), ni l'usage des domaines par
les compteurs du service Actifs, par les changements de statut (fonction STA du service de base) et par les
paramètres à choix des états (fonction RPT).

### CSY — Systèmes de classification

**Description.** Concevoir les systèmes de classification, leurs arbres de classifications et les attributs
qu'elles définissent, et résoudre ces classifications pour tous les services.

**Périmètre.** La fonction couvre les systèmes, les classifications, leurs attributs et leurs options, leur
traduction, leur désactivation et leur import, la navigation dans l'arbre et la résolution des attributs
effectifs et des libellés des classifications.

Elle ne couvre pas ce que conservent les enregistrements classés ni le contrôle de leurs valeurs (fonction
CLS du service de base), ni les modèles d'attributs (fonction CFG).

### RPT — États

**Description.** Tenir le catalogue des états imprimés, livrés avec la plateforme (SYSTEM) ou propres à
l'installation (CUSTOM), les rôles qui peuvent les imprimer et leurs paquets.

**Périmètre.** La fonction couvre la conception d'un état, de ses paramètres et de ses fichiers, son
attribution aux rôles, l'export et l'import de paquets, et la liste et la définition d'exécution des états de
l'utilisateur connecté.

Elle ne couvre pas l'impression elle-même, faite par le service qui détient l'objet (fonction PRT du service
de base).

### AGG — Agrégations inter-services

**Description.** Administrer depuis une console unique les configurations de séquence et les documents de
tous les services.

**Périmètre.** La fonction couvre la liste et la modification des séquences, l'émission du prochain numéro
d'une séquence et l'enregistrement des définitions que déclare chaque service, ainsi que la recherche et le
téléchargement des documents de chaque service et la liste de leurs types porteurs.

Elle ne couvre pas le dépôt ni la suppression des documents, faits sur l'enregistrement porteur (fonction
ATT), ni la console des messages (service Système, fonction MSG).

### ATT — Pièces jointes et historique

**Description.** Conserver, pour tous les services, les documents et leur contenu, les notes et l'historique
des statuts de leurs enregistrements, que chaque service autorise et relaie.

**Périmètre.** La fonction couvre les documents et les notes d'un enregistrement porteur de n'importe quel
service, l'inscription des changements de statut et la lecture de l'historique d'un porteur, et la
suppression de ce qu'elle conserve pour un porteur supprimé.

Elle ne couvre pas le contrôle de l'enregistrement porteur ni des droits de l'utilisateur, faits par le
service qui détient l'enregistrement (fonctions DOC, NOT et STA du service de base), ni la recherche des
documents de la console (fonction AGG).

### SHR — Requêtes et exports des services

**Description.** Conserver, pour tous les services, les requêtes enregistrées, les modèles d'export et les
exports personnalisés de leurs écrans de liste, et les donner au service qui les exécute.

**Périmètre.** La fonction couvre le cycle complet des requêtes enregistrées, des modèles d'export et des
exports personnalisés des écrans de tous les services, l'administration des requêtes, et leur résolution pour
le service qui les exécute.

Elle ne couvre pas l'exécution d'une requête ni la production du classeur d'un export, faites par le service
qui détient l'écran (fonctions QRY et EXP du service de base).

### TDB — Tableaux de bord

**Description.** Concevoir les tableaux de bord de la page d'accueil et la bibliothèque des widgets, les
montrer à des rôles et donner à chaque utilisateur les siens.

**Périmètre.** La fonction couvre les tableaux de bord, leurs sections et placements, les widgets, leurs
traductions, leur import, leur export, leur copie et le catalogue livré.

Elle ne couvre pas le calcul des valeurs affichées, servi par chaque service (fonction IND du service de
base), ni l'attribution depuis le rôle (fonction SEC).

### NTF — Notifications

**Description.** Prévenir les utilisateurs, dans l'application, de ce qui se passe sur la plateforme :
adapter les modèles de notification livrés, créer les notifications qu'un service demande et donner à chaque
utilisateur les siennes.

**Périmètre.** La fonction couvre les modèles de notification et leurs groupes destinataires, la création des
notifications à la réception de l'événement `platform.notification.requested`, les notifications de
l'utilisateur connecté et leur purge.

Elle ne couvre pas la publication des demandes de notification (fonction NTR du service de base), ni les
groupes et leurs membres (fonction SEC), ni la planification de la purge (service Système, fonction BGT), ni
l'envoi par courriel.

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 1-Platform-service ». |
