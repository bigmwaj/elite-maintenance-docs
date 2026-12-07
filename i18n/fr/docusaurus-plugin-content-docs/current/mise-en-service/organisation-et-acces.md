---
sidebar_position: 2
title: "Organisation et accès"
description: "Déclarer l'organisation, le site, les contacts, les comptes, les rôles, les groupes de notification, les tableaux de bord et les rapports."
---

# Organisation et accès

Avant de prendre en charge un instrument, la plateforme doit savoir **qui est l'hôpital** et **qui a le droit de faire quoi**. Cette page suit l'ordre à respecter : l'organisation, le site, les personnes, leurs comptes, leurs rôles, puis ce qui facilite leur journée (notifications, tableaux de bord, rapports).

## Avant de commencer

:::note[Droits nécessaires]
Rôle livré d'administration (`STD-PLATFORM_ADMIN`). Il détient tous les privilèges, y compris l'importation de paquets de rapports.
:::

## 1. Le compte de l'organisation

Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Organisation</span> › <span class="ui">Compte</span>.

1. Saisissez le nom de l'organisation et son message d'accueil (le slogan).
2. Cliquez sur <span class="ui">Téléverser un logo</span> (PNG, JPEG, GIF ou WebP ; un logo large s'affiche le mieux).
3. Renseignez le courriel et le téléphone de soutien : ils apparaissent dans le pied de page.
4. Enregistrez.

Le logo et le nom servent aussi d'en-tête à tous les rapports imprimés.

## 2. Le site

Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Sites</span> et créez le site de l'hôpital.

:::info[Hôpital (intra-hospitalier)]
Un hôpital n'a **qu'un seul site actif**. La plateforme refuse d'en créer un second tant qu'un site actif existe. Un site désactivé ne compte plus.
:::

:::info[Centre de retraitement]
Un centre peut déclarer plusieurs sites actifs.
:::

À la création du site, la plateforme ouvre pour vous deux magasins techniques : <span class="ui">Sorti du magasin</span> (code `OUT`) et <span class="ui">Ajouté au kit</span> (code `KIT`). Ne les cherchez pas dans vos listes de choix : ils servent aux processus de la plateforme (sorties, kits). Le nouveau site est aussi ajouté automatiquement au rôle d'administration, et à aucun autre.

Un code de site ne se corrige pas : en cas d'erreur, désactivez le site et créez-en un autre.

## 3. Les contacts

Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Organisation</span> › <span class="ui">Contacts</span>. Un contact est une personne (ou une entreprise : fournisseur, propriétaire d'outil). **Chaque personne qui se connectera doit avoir un contact** ; vous pouvez aussi les importer depuis un classeur (voir [Export, impression et importation](../prendre-en-main/export-impression-import.md)).

Le courriel du contact est important : à la première connexion, la plateforme reconnaît la personne grâce à ce courriel. Il ne se modifie pas depuis la page de profil de la personne.

## 4. Les comptes utilisateurs

Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Sécurité</span> › <span class="ui">Utilisateurs</span> et créez un compte pour chaque contact qui se connecte.

- Un nouveau compte reçoit d'office le rôle de base `STD-CORE_USER` : son profil, ses requêtes sauvegardées, les exports et l'impression.
- La plateforme ne conserve **aucun mot de passe** : la personne se connecte avec le compte de l'établissement, et son courriel doit être le même que celui de son contact. C'est l'équipe d'Elite CSP qui voit à ce que ces comptes de connexion existent.
- Un compte sans rôle d'un métier ouvre l'application, mais presque aucun menu.

Voir [Utilisateurs et accès](../administration/utilisateurs-et-acces.md).

## 5. Les rôles

Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Sécurité</span> › <span class="ui">Rôles</span>. Les rôles livrés portent le préfixe `STD-`.

| Métier à l'hôpital | Rôle livré |
|---|---|
| Préposé et chef de l'URDM | `STD-REPROCESSING_OPERATOR` |
| Bloc opératoire, unités qui signalent des instruments | `STD-REPROCESSING_REQUESTER` |
| Répartiteur | `STD-DISPATCHER` |
| Demandeur de mise à disposition d'intervention | `STD-DISPATCH_REQUESTER` |
| Magasinier | `STD-STORE_KEEPER`, `STD-INVENTORY_MANAGER` |
| Acheteur | `STD-BUYER`, `STD-PROCUREMENT_MANAGER` |
| Technicien biomédical | `STD-MAINTENANCE_TECHNICIAN` (et `STD-MAINTENANCE_SUPERVISOR`, `STD-MAINTENANCE_PLANNER`, `STD-MAINTENANCE_MANAGER`) |
| Demande de travaux | `STD-REQUESTER` |
| Gestion des actifs et de la fiabilité | `STD-ASSET_MANAGER`, `STD-RELIABILITY_ENGINEER` |
| Main-d'œuvre | `STD-WORKFORCE_MANAGER` |
| Vérification | `STD-AUDITOR` |

Pour chaque rôle que vous utiliserez :

1. Ouvrez le rôle et cochez les **sites** qu'il couvre. **Un rôle sans site ne couvre aucun site** : ce n'est pas « tous les sites ».
2. Si votre établissement a des besoins particuliers, ajoutez ou retirez des privilèges. Pour un cas précis, créez plutôt un rôle de votre cru que de modifier un rôle livré : une mise à jour de la plateforme pourrait réécrire le rôle livré.
3. Attribuez le rôle aux utilisateurs (onglet des utilisateurs du rôle, ou depuis la fiche de l'utilisateur), directement ou par un groupe. Une attribution peut avoir une période de validité ; une période qui se termine avant son début est refusée.

:::warning[Composer un rôle sur mesure]
Certains gestes demandent des droits de lecture sur d'autres domaines. Par exemple, approuver un bon de commande demande aussi de lire les articles, les unités, les magasins, les outils, les sites et les contacts. Un rôle qui en manque un reçoit un refus en plein milieu de la tâche. Partez d'un rôle livré, c'est plus sûr.
:::

## 6. Les groupes et les groupes de notification

Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Sécurité</span> › <span class="ui">Groupes</span>. Un groupe réunit des personnes et se voit attribuer des rôles : modifier le groupe suffit alors à modifier les droits de tous ses membres.

Les groupes livrés dont le nom commence par `STD-NOTIF_` sont des **groupes de notification**. Ils sont livrés **vides** : tant qu'ils n'ont aucun membre, personne ne reçoit les notifications correspondantes (hormis les administrateurs, qui les reçoivent toutes). Ajoutez-y les bonnes personnes :

| Groupe | Reçoit notamment |
|---|---|
| `STD-NOTIF_REPROCESSING` | Un avis de retraitement ouvert, une prise en charge démarrée ou terminée |
| `STD-NOTIF_DISPATCH_DESK` | Une demande de mise à disposition soumise, un ordre reçu |
| `STD-NOTIF_DISPATCH_FOLLOWUP` | Une demande approuvée, révisée ou annulée ; un départ d'ordre ou de groupage |
| `STD-NOTIF_STOCK_ALERTS` | Un stock bas, un stock négatif |
| `STD-NOTIF_RECEIVING` | Une réception acceptée, une demande d'entrée d'outils ouverte |
| `STD-NOTIF_PURCHASING` | Une demande d'achat ou un bon de commande approuvé |
| `STD-NOTIF_MAINTENANCE_PLANNING` | Un bon de travail créé, une maintenance préventive générée |
| `STD-NOTIF_MAINTENANCE_EXECUTION` | Un changement de statut de bon de travail |
| `STD-NOTIF_MAINTENANCE_ALERTS` | Une erreur de génération de maintenance préventive |

Un groupe de notification rejoint **tous** ses membres, jamais seulement la personne que l'événement concerne. Voir [Notifications](../administration/notifications.md) et [Les notifications](../prendre-en-main/notifications.md).

## 7. Le site par défaut

Sur la fiche d'un utilisateur (ou, pour lui-même, sur son profil), le **site par défaut** doit être l'un des sites que couvrent ses rôles. Un nouveau compte n'en a pas, puisqu'il n'a encore aucun rôle : attribuez d'abord les rôles, puis fixez le site. Ce site pré-remplit les formulaires et sert au filtre `{mySite}` des listes.

## 8. Les tableaux de bord

Les tableaux de bord livrés sont déjà reliés aux rôles : chaque personne voit un onglet par tableau de bord de ses rôles (par exemple celui de l'opérateur de retraitement). Rien à faire, sauf si vous voulez en retirer ou en ajouter un à un rôle : ouvrez <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Tableaux de bord</span>. Voir [Tableaux de bord et widgets](../administration/tableaux-de-bord-et-widgets.md).

## 9. Les rapports livrés

Les fiches imprimables (fiche de prise en charge, feuille de transfert, plan de préparation…) existent sous forme de **paquets de rapports** que l'on importe une fois.

1. Ouvrez <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Rapports</span>.
2. Cliquez sur <span class="ui">Importer des paquets de rapports</span> et choisissez les fichiers fournis par Elite CSP. On peut en choisir plusieurs : chacun est importé à son tour, et un paquet refusé est signalé sans arrêter les autres.
3. Ouvrez un rapport importé : indiquez les **rôles** qui peuvent l'exécuter, et activez-le. Un rapport livré ne se supprime pas ; on le désactive.

L'importation d'un paquet demande le rôle d'administration, parce qu'un modèle de rapport contient des expressions exécutées par la plateforme. Voir [Rapports](../administration/rapports.md).

## Règles à connaître

- Une personne sans contact ne peut pas avoir de compte.
- Un rôle sans site ne donne accès à aucun site.
- Le site par défaut doit faire partie des sites des rôles de la personne.
- Le mode hôpital refuse un deuxième site actif.

## Pour aller plus loin

- [Catalogue et magasins](./catalogue-et-magasins.md)
- [Organisation et sites](../administration/organisation-et-sites.md)
- [Rôles et profils](../decouvrir/roles-et-profils.md)
