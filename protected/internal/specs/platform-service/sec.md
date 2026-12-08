---
title: "SEC — Sécurité"
sidebar_label: "SEC — Sécurité"
sidebar_position: 4
description: "Couche métier de la fonction SEC du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# SEC — Sécurité

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Sécurité administre qui peut faire quoi sur la plateforme : les comptes des utilisateurs, les
groupes, les rôles et le catalogue des privilèges que vérifient les règles d'accès de tous les services. Elle
calcule les droits effectifs de chaque utilisateur et tient le journal d'audit des changements de droits.

Un **utilisateur** est le compte d'accès d'un **contact** (fonction CTC). Un **privilège** est un droit
élémentaire sur une famille de routes, sur le passage à un statut ou sur une entrée de menu de l'application
web. Un **rôle** accorde des privilèges, couvre des **sites**, montre des **tableaux de bord** et autorise des
**états**. Un **groupe** rassemble des utilisateurs à qui l'on veut donner les mêmes rôles. Un utilisateur
reçoit ses rôles directement ou par ses groupes, par des affectations datées ; ses rôles, ses privilèges et
ses sites effectifs (règles BR de SEC/BL/BO01/XEP01 et SEC/BL/BO01/XEP03) ont une seule définition, que lisent
les écrans de la fonction, la résolution d'identité qui alimente le jeton de plateforme (fonction IDN), où le
joker « `*` » tient lieu de liste pour le titulaire d'un rôle qui accorde tous les privilèges (SEC/BL/BO03),
les tableaux de bord montrés à l'utilisateur (TDB) et les états qu'il peut imprimer (RPT).

Les utilisateurs, les groupes et les rôles s'importent par classeur, avec leurs affectations. Ils portent
l'indicateur de synchronisation (service de base, présentation générale), que l'application web montre selon
les réglages `elite.sync.user`, `elite.sync.group` et `elite.sync.role` du service, faux par défaut. Les
identités du fournisseur rattachées à un compte, la résolution d'identité, l'historique des connexions et le
profil de l'utilisateur connecté relèvent de la fonction IDN.

:::warning[À valider]

- Rien ne synchronise les rôles, les utilisateurs et les groupes avec un système externe : l'indicateur ne
  revient jamais à vrai, et la gouvernance de cette synchronisation reste à décider pour chaque installation.
  Une écriture en masse faite hors des entités n'est pas vue, et la réponse de la modification qui remet
  l'indicateur à faux peut encore le dire vrai.

:::

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| SEC/BL/VD01 | — (texte) | Action du journal d'audit |

### SEC/BL/VD01 — Action du journal d'audit

| Code | Description |
|---|---|
| ACCOUNT_CREATED | Création d'un compte (AppUser) : code du contact, activation et rôles reçus. |
| ACCOUNT_DISABLED | Désactivation d'un compte qui était actif (AppUser). |
| ACCOUNT_DEFAULT_SITE_CHANGED | Changement du site par défaut d'un compte (AppUser), par un administrateur ou depuis le profil : code avant et après. |
| USER_ROLE_ASSIGNED, USER_ROLE_REMOVED | Affectation d'un rôle à un compte ou changement de ses dates ; retrait du rôle (AppUser). L'entrée donne le rôle et les dates, avant et après. |
| USER_GROUP_ASSIGNED, USER_GROUP_REMOVED | Ajout d'un compte à un groupe ou changement des dates de l'appartenance ; retrait du compte (AppUser). |
| GROUP_ROLE_ASSIGNED, GROUP_ROLE_REMOVED | Affectation d'un rôle à un groupe ou changement de ses dates ; retrait du rôle (AppGroup). |
| ROLE_CREATED, ROLE_UPDATED, ROLE_DELETED | Création, changement du nom ou de la description, suppression d'un rôle (AppRole) : nom et description. |
| ROLE_PRIVILEGE_ADDED, ROLE_PRIVILEGE_REMOVED | Accord d'un privilège à un rôle ; retrait du privilège (AppRole). |
| ROLE_SITE_ADDED, ROLE_SITE_REMOVED | Ajout d'un site aux sites couverts par un rôle ; retrait du site (AppRole) : code du site. |
| ROLE_DASHBOARD_ADDED, ROLE_DASHBOARD_REMOVED | Tableau de bord montré à un rôle ; retrait du tableau de bord (AppRole), depuis le rôle ou depuis le tableau de bord : code du tableau de bord. |
| REPORT_ROLE_ADDED, REPORT_ROLE_REMOVED, REPORT_FILE_UPLOADED, REPORT_FILE_DELETED, REPORT_PACKAGE_IMPORTED | Écrites par la fonction RPT : autorisation d'un rôle à imprimer un état ou retrait de cette autorisation, téléversement ou suppression du fichier d'un état, import d'un paquet d'états. |

L'action est un texte stable, non une énumération : une requête enregistrée ou un export qui filtre sur une
action continue de fonctionner.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| SEC/BL/BO01 | `AppUser` | Utilisateur | contactCode | DOC, CLS, IMP |
| SEC/BL/BO02 | `AppGroup` | Groupe | name | IMP |
| SEC/BL/BO03 | `AppRole` | Rôle | name | IMP |
| SEC/BL/BO04 | `AppPrivilege` | Privilège | name | — |
| SEC/BL/BO05 | `AuditLog` | Entrée du journal d'audit | Aucune : désignée par son identifiant | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### SEC/BL/BO01 — Utilisateur

L'utilisateur est identifié par le code de son contact, qui est aussi le nom d'utilisateur du jeton de
plateforme : il n'a ni nom, ni adresse électronique, ni identifiant de connexion qui lui soient propres, et
les écrans affichent le nom du contact. Un contact a au plus un compte, et le contact d'un compte ne change
jamais. Le compte est activé ou désactivé, sans jamais disparaître ; désactivé, il est refusé à la connexion
(fonction IDN).

Le compte porte un site par défaut facultatif, que les écrans peuvent présélectionner, des classements (une
classification par système et par racine) et des documents, par exemple un formulaire d'accueil. Sa langue
préférée et sa photo de profil sont gérées par le profil (fonction IDN) ; la langue s'importe aussi par
classeur (CEP01).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO01/R01 | Affectation utilisateur-rôle | `UserRoleAssignment` | Rôle affecté directement à l'utilisateur, avec une date d'activation et une date d'expiration facultatives. Unique par (utilisateur, rôle). | — |
| SEC/BL/BO01/R02 | Affectation utilisateur-groupe | `UserGroupAssignment` | Groupe dont l'utilisateur est membre, avec une date d'activation et une date d'expiration facultatives. Unique par (utilisateur, groupe). | — |
| CTC/BL/BO01 | Contact | `Contact` | Personne ou entité dont l'utilisateur est le compte, choisie à la création et non modifiable. La suppression d'un contact qui a un compte est refusée. | DOC, CLS, SEQ, IMP, NOT |
| ORG/BL/BO02 | Site | `Site` | Site par défaut de l'utilisateur, facultatif, référencé par son code. | DOC, SEQ, IMP |
| Capacité CLS | Classement | `ClassificationRef`, `AttributeValue` | Classifications de l'utilisateur et valeurs de leurs attributs. | — |
| Fonction IDN | Identité du fournisseur, connexion | `AppUserIdentity`, `SignIn` | Comptes du fournisseur d'identité liés à l'utilisateur et historique de ses connexions. | — |

#### Cycle de vie

Sans objet : l'utilisateur ne porte pas de statut ; il est seulement activé ou désactivé.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SEC/BL/BO02 — Groupe

Le groupe est identifié par son nom. Il donne à ses membres les rôles qui lui sont affectés, et sert de
destinataire aux modèles de notification (fonction NTF), qui s'adressent à ses membres.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO02/R01 | Affectation groupe-rôle | `GroupRoleAssignment` | Rôle affecté au groupe, avec une date d'activation et une date d'expiration facultatives. Unique par (groupe, rôle). | — |
| SEC/BL/BO01/R02 | Affectation utilisateur-groupe | `UserGroupAssignment` | Membres du groupe, avec leurs dates d'appartenance. | — |
| NTF/BL/BO01 | Modèle de notification | `NotificationTemplate` | Modèles qui envoient leurs notifications aux membres du groupe. | — |

#### Cycle de vie

Sans objet : le groupe ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SEC/BL/BO03 — Rôle

Le rôle est identifié par son nom. Il accorde des privilèges, couvre des sites, montre des tableaux de bord et
autorise des états ; ces quatre ensembles sont de simples liens, sans dates, alors que ses affectations aux
utilisateurs et aux groupes sont datées. Un rôle qui ne liste aucun site n'en couvre aucun. Un rôle peut en
outre **accorder tous les privilèges** : cet indicateur, que seules les données de référence posent, vaut pour
les privilèges du catalogue comme pour ceux qui y seront ajoutés, quelle que soit la liste des privilèges du
rôle. Aucune fonctionnalité, import compris, ne le montre ni ne le modifie : le privilège `ROLE_WRITE` ne
permet pas de rendre un rôle tout-puissant.

Le titulaire effectif d'un tel rôle reçoit dans son jeton de plateforme le joker « `*` » à la place de la
liste de ses privilèges (IDN/BL/BO01/XEP01/BR02). Le joker satisfait toute vérification de privilège, dans les
règles d'accès des routes de tous les services, dans les contrôles que font leurs traitements et dans
l'application web, et rien d'autre : une route fermée à tous le reste, et la portée réservée à la passerelle
pour la résolution d'identité (fonction IDN) n'en découle pas.

:::warning[À valider]

- Les privilèges effectifs que présentent les écrans et le profil (SEC/BL/BO01/XEP01 et XEP02) sont calculés
  sur la liste des privilèges des rôles, sans tenir compte de l'indicateur : pour le titulaire d'un rôle qui
  accorde tous les privilèges, ils peuvent omettre un privilège que son jeton accorde, et retirer un
  privilège de la liste de STD-PLATFORM_ADMIN (SEC/BL/BO03/R01/SEP03) ne lui retire aucun droit.
  L'indicateur n'est visible sur aucun écran. Est-ce voulu ?

:::

Les données de référence livrent dix-neuf rôles, préfixés STD- (standard) pour les distinguer de ceux
qu'ajoute une installation. **STD-PLATFORM_ADMIN** est le seul rôle livré qui accorde tous les privilèges ;
sa liste, que montrent les écrans des rôles et des privilèges, porte aussi tous ceux du catalogue, privilèges
de menu compris, et lui seul liste ceux du service Système ; il reçoit chaque site créé (fonction ORG), peut
imprimer tous les états, et ses titulaires reçoivent toutes les notifications de la plateforme (fonction
NTF). **STD-CORE_USER**, affecté à tout compte créé (SEC/BL/BO01/SEP01/PC01), ouvre le profil et la gestion
de sa connexion chez le fournisseur d'identité (`PROFILE_SIGN_IN_MANAGE`, IDN/BL/BO01/XEP02/ED01), les
requêtes enregistrées, les exports et les impressions, les données des widgets, la lecture des domaines de
plateforme et des classifications, et le menu des tableaux de bord. Les dix-sept rôles métier sont
STD-ASSET_MANAGER, STD-AUDITOR, STD-BUYER, STD-DISPATCHER, STD-DISPATCH_REQUESTER, STD-INVENTORY_MANAGER,
STD-MAINTENANCE_MANAGER, STD-MAINTENANCE_PLANNER, STD-MAINTENANCE_SUPERVISOR, STD-MAINTENANCE_TECHNICIAN,
STD-PROCUREMENT_MANAGER, STD-RELIABILITY_ENGINEER, STD-REPROCESSING_OPERATOR, STD-REPROCESSING_REQUESTER,
STD-REQUESTER, STD-STORE_KEEPER et STD-WORKFORCE_MANAGER. Aucun rôle livré ne couvre de site. Trois comptes
techniques livrés (SUPERUSER, SYSADMIN, INTADMIN) détiennent STD-PLATFORM_ADMIN et STD-CORE_USER.

**Chaque rôle métier détient ce que son métier demande** : le privilège de lecture de chaque indicateur et de
chaque écran de ses tableaux de bord livrés, les privilèges d'écriture et les passages de statut qu'il fait
lui-même, et les privilèges que demandent ses formulaires et les appels de ses actions à d'autres services,
un appel portant les privilèges de l'utilisateur. Par exemple, la réception d'un ordre de transfert demande
les privilèges du stock du service Inventaire, et l'approbation d'un bon de commande ceux du catalogue, du
site et du contact. Un rôle métier ouvre le menu des écrans dont il détient l'écriture et, pour un
responsable, l'auditeur et l'ingénieur fiabilité, ceux de son module qu'il ne fait que lire ; un privilège
détenu pour un sélecteur ou pour un appel à un autre service n'ouvre aucun menu. Pour les factures
fournisseurs, STD-BUYER détient la lecture, l'écriture, les passages aux statuts SUBMITTED et CANCELLED et le
menu ; STD-PROCUREMENT_MANAGER y ajoute les passages aux statuts APPROVED, REJECTED et PAID.

**Mise à disposition.** STD-DISPATCHER détient, dans les données communes aux deux modes, les privilèges des
tâches et les menus des demandes et des tâches, et STD-DISPATCH_REQUESTER le menu des demandes. Le script du
mode (SEC/BL/BO04) leur accorde les privilèges de son service et les ajoute à la liste de STD-PLATFORM_ADMIN.
En mode centre de retraitement, STD-DISPATCHER reçoit tous les privilèges du service Mise à disposition
avancée (DSA), menus compris ; STD-DISPATCH_REQUESTER reçoit la lecture des ordres de transfert et la
confirmation de leur réception, la lecture et l'écriture des avis de retour avec leur menu, et la lecture des
tâches (`DISPATCH_TASK_READ`), que demande la réception d'un ordre. En mode intra-hospitalier, STD-DISPATCHER
reçoit tous les privilèges du service Mise à disposition standard (DSS), menu compris, et
STD-DISPATCH_REQUESTER la lecture des ordres de mise à disposition et leur menu.

:::warning[À valider]

- Les données de référence accordent au rôle STD-DISPATCHER un « privilège » STD-DISPATCH_REQUESTER, qui est
  le nom d'un rôle et ne figure pas au catalogue. Le dispatcheur doit-il recevoir le rôle de requérant, et ses
  tableaux de bord, par un autre moyen ?
- Aucun rôle métier livré ne couvre de site, et un site créé n'est ajouté qu'à STD-PLATFORM_ADMIN : tant
  qu'un administrateur n'ajoute pas les sites aux rôles métier, leurs titulaires n'ont aucun site couvert ni
  site par défaut possible. STD-REPROCESSING_OPERATOR détient `TOOL_STOCK_WRITE` et `TOOL_WRITE`, donc tout
  mouvement d'outil, comme STD-DISPATCHER et STD-STORE_KEEPER, et STD-DISPATCH_REQUESTER détient l'écriture
  du stock de matériel et d'outils pour ses appels au service Inventaire : est-ce voulu ?

:::

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO03/R01 | Privilège du rôle | `AppRole.privileges` | Privilège du catalogue accordé par le rôle. | — |
| SEC/BL/BO03/R02 | Site couvert | `AppRole.sites` | Site couvert par le rôle. | — |
| SEC/BL/BO03/R03 | Tableau de bord du rôle | `AppRole.dashboards` | Tableau de bord montré aux détenteurs du rôle ; lien géré aussi depuis le tableau de bord (fonction TDB). | — |
| SEC/BL/BO03/R04 | État du rôle | `AppRole.reports` | État que les détenteurs du rôle peuvent imprimer ; lien géré depuis l'état (fonction RPT). | — |
| SEC/BL/BO04 | Privilège | `AppPrivilege` | Privilèges que le rôle peut accorder. | — |
| ORG/BL/BO02 | Site | `Site` | Sites que le rôle peut couvrir. | DOC, SEQ, IMP |
| TDB/BL/BO01 | Tableau de bord | `Dashboard` | Tableaux de bord que le rôle peut montrer. | SEQ, IMP |
| RPT/BL/BO01 | État | `Report` | États que le rôle peut autoriser. | DOC, SEQ |
| SEC/BL/BO01/R01, SEC/BL/BO02/R01 | Affectations du rôle | `UserRoleAssignment`, `GroupRoleAssignment` | Utilisateurs et groupes à qui le rôle est affecté. | — |

#### Cycle de vie

Sans objet : le rôle ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SEC/BL/BO04 — Privilège

Le privilège est identifié par son nom : `<FAMILLE>_READ` ou `<FAMILLE>_WRITE` pour une famille de routes,
`<FAMILLE>_STATUS_<STATUT>` pour le passage d'un objet à un statut, `MENU_<ENTRÉE>` pour une entrée de menu,
avec quelques noms propres (`USER_DELETE`, `PROFILE_SIGN_IN_MANAGE`, `PRINT_READ`, `WIDGET_DATA_READ`). Il
nomme la ressource protégée et le service dont il protège les routes ou les écrans (par exemple
inventory-service ; common-dispatch pour la Mise à disposition commune, selon la liste AGG/BL/VD01), ou common
pour les familles que tous les services protègent de la même façon : SEED_CONFIG, DOCUMENT, SAVED_QUERY,
SAVED_QUERY_ADMIN, EXPORT, `PRINT_READ`, qui ouvre l'impression des états des écrans que l'on peut lire, et
`WIDGET_DATA_READ`. Les écrans présentent common comme « Commun (tous les services) ».

Le catalogue est livré par les données de référence et aucune fonctionnalité ne le modifie ; un privilège qui
n'y figure pas ne peut être détenu par aucun rôle, et la route qu'il protège n'est alors ouverte qu'aux
titulaires d'un rôle qui accorde tous les privilèges. Les données de référence communes aux deux modes
d'application livrent 195 privilèges, privilèges de menu compris : 48 du service Plateforme, 32 du service
Achats, 25 du service Inventaire, 19 du service Main-d'œuvre, 17 du service Retraitement, 14 du service
Actifs, 12 du service Maintenance, 10 de la Mise à disposition commune (common-dispatch), 6 du service
Système et 12 de la famille common. Le script de données de référence du mode y ajoute, en mode centre de
retraitement, les 23 privilèges du service Mise à disposition avancée (advanced-dispatch-service), soit 218
privilèges, ou, en mode intra-hospitalier, les 6 privilèges du service Mise à disposition standard
(standard-dispatch-service), soit 201. Ceux du service Système sont `MESSAGE_READ` (console des messages),
`BACKGROUND_TASK_READ` (lecture des tâches de fond de tous les services et de leurs exécutions),
`BACKGROUND_TASK_WRITE` (planification, activation, désactivation et lancement d'une tâche) et les trois
menus de ses consoles. La spécification de chaque service liste ses privilèges.

**Privilèges de menu.** Les privilèges `MENU_<ENTRÉE>`, un par entrée du menu de l'application web (50
communs aux deux modes, 5 de plus en mode centre de retraitement et 1 de plus en mode intra-hospitalier),
sont classés sous le service dont ils ouvrent l'écran et ne protègent que l'interface : une entrée de menu, sa
page de liste et ses pages de consultation et de modification ne s'ouvrent qu'à l'utilisateur qui détient à
la fois le privilège de menu de l'entrée et le privilège de lecture de l'écran. Aucune route d'aucun service
n'en exige : une liste de sélection ou le sélecteur d'un formulaire lit les contacts, les articles ou les
outils pour un utilisateur qui n'a pas le menu correspondant.

**Privilèges propres à un mode.** Les privilèges du service de mise à disposition du mode sont livrés par un
script de données de référence par mode, appliqué une fois à l'installation avec les données communes et sans
effet à une seconde application : il retire d'abord du catalogue les privilèges de l'autre mode, avec leurs
accords aux rôles, ajoute ceux du sien et les accorde aux rôles livrés. En mode centre de retraitement, ce
sont ceux des ordres de transfert, des avis de retour, des groupages et des tournées (familles
TRANSFER_ORDER, RETURN_NOTICE, SHIPMENT et RUN) et cinq menus ; en mode intra-hospitalier, ceux des ordres de
mise à disposition (famille DISPATCH_ORDER) et leur menu. Les privilèges des demandes et des tâches (familles
DISPATCH_REQUEST et DISPATCH_TASK, menus `MENU_DISPATCH_REQUEST` et `MENU_DISPATCH_TASK`), classés sous
common-dispatch, font partie des données communes.

:::warning[À valider]

- Les scripts de données de référence des modes sont appliqués à la main, hors des migrations de la base de
  données, et rien ne vérifie au démarrage que celui du mode configuré l'a été : sans lui, le catalogue ne
  porte aucun privilège du service de mise à disposition du mode, dont les routes ne s'ouvrent qu'aux
  titulaires d'un rôle qui accorde tous les privilèges. Le script d'un mode retire aussi les privilèges de
  l'autre mode aux rôles propres à l'installation.

:::

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO03/R01 | Privilège du rôle | `AppRole.privileges` | Rôles qui accordent le privilège. | — |
| Services de domaine | Règle d'accès | — | Familles de routes que le privilège protège, déclarées dans la configuration de sécurité du service qu'il nomme, et statuts que protège un privilège de statut. | — |

#### Cycle de vie

Sans objet : le privilège ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SEC/BL/BO05 — Entrée du journal d'audit

L'entrée du journal d'audit conserve un fait de sécurité qui a changé : son auteur (code de contact de
l'utilisateur ou acteur système), l'action (SEC/BL/VD01), le type de l'enregistrement concerné (AppUser,
AppGroup, AppRole, Report, Dashboard) et sa clé d'affaires (code du contact, nom du groupe ou du rôle, code
de l'état), les valeurs avant et après, limitées aux seuls faits qui ont changé, l'adresse IP et la date.
Chaque fonctionnalité qui change un droit, import compris, écrit dans la transaction du changement l'entrée
de l'action correspondante, une par fait réellement changé : une demande qui ne change rien (réaffecter à
l'identique, modifier un rôle sans changer son nom ni sa description, désactiver un compte déjà inactif)
n'écrit rien. Une entrée n'est jamais modifiée. L'adresse est le premier relais de l'en-tête
`X-Forwarded-For`, sinon l'adresse de la connexion : elle est informative.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| — | Aucune relation | — | L'auteur et l'enregistrement concerné sont conservés par valeur, sans référence. | — |

#### Cycle de vie

Sans objet : l'entrée ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### SEC/BL/BO01 — Utilisateur

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SEC/BL/BO01/CEP01 | Importer des utilisateurs à partir d'un classeur, avec le site par défaut et la langue. |
| SEC/BL/BO01/CEP02 | Exporter des utilisateurs, avec leurs affectations de rôles et de groupes. |
| SEC/BL/BO01/SEP01 | Créer un utilisateur à partir d'un contact. |
| SEC/BL/BO01/SEP02 | Modifier un utilisateur : classements, valeurs d'attributs et site par défaut. |
| SEC/BL/BO01/SEP03 | Désactiver un utilisateur. |
| SEC/BL/BO01/SEP04 | Consulter un utilisateur, ou seulement ses valeurs d'attributs. |
| SEC/BL/BO01/SEP05 | Rechercher des utilisateurs. |
| SEC/BL/BO01/XEP01 | Consulter les privilèges effectifs d'un utilisateur. |
| SEC/BL/BO01/XEP02 | Consulter ses propres privilèges effectifs (« Mes privilèges »). |
| SEC/BL/BO01/XEP03 | Lister les sites couverts par les rôles effectifs d'un utilisateur, parmi lesquels se choisit son site par défaut. |
| SEC/BL/BO01/R01/SEP01 | Affecter un rôle à un utilisateur, ou modifier les dates d'une affectation existante. |
| SEC/BL/BO01/R01/SEP03 | Retirer un rôle à un utilisateur. |
| SEC/BL/BO01/R01/SEP04 | Consulter les rôles affectés à un utilisateur. |
| SEC/BL/BO01/R01/SEP05 | Lister les utilisateurs à qui un rôle est affecté, depuis le rôle. |
| SEC/BL/BO01/R01/XEP01 | Affecter plusieurs rôles, ou tous les rôles, à un utilisateur, avec les mêmes dates. |
| SEC/BL/BO01/R01/XEP02 | Retirer plusieurs rôles, ou tous les rôles, à un utilisateur. |
| SEC/BL/BO01/R01/XEP03 | Affecter un rôle à plusieurs utilisateurs, ou à tous, avec les mêmes dates, depuis le rôle. |
| SEC/BL/BO01/R01/XEP04 | Retirer un rôle à plusieurs utilisateurs, ou à tous, depuis le rôle. |
| SEC/BL/BO01/R02/SEP01 | Ajouter un utilisateur à un groupe, ou modifier les dates d'une appartenance existante. |
| SEC/BL/BO01/R02/SEP03 | Retirer un utilisateur d'un groupe. |
| SEC/BL/BO01/R02/SEP04 | Consulter les groupes dont un utilisateur est membre. |
| SEC/BL/BO01/R02/SEP05 | Lister les membres d'un groupe, depuis le groupe. |
| SEC/BL/BO01/R02/XEP01 | Ajouter un utilisateur à plusieurs groupes, ou à tous les groupes, avec les mêmes dates. |
| SEC/BL/BO01/R02/XEP02 | Retirer un utilisateur de plusieurs groupes, ou de tous les groupes. |
| SEC/BL/BO01/R02/XEP03 | Ajouter plusieurs utilisateurs, ou tous, à un groupe, avec les mêmes dates, depuis le groupe. |
| SEC/BL/BO01/R02/XEP04 | Retirer plusieurs utilisateurs, ou tous, d'un groupe, depuis le groupe. |

Les affectations s'importent aussi par les classeurs des rôles (SEC/BL/BO03/CEP01) et des groupes
(SEC/BL/BO02/CEP01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SEC/BL/BO01/CEP01 | SEC/BL/BO01/CEP01/NR01 | Le classeur a un onglet de trois colonnes : Contact Code, la clé, Default Site Code et Language (en ou fr). Les classements, les rôles et les groupes ne s'importent pas par cet onglet. |
| SEC/BL/BO01/CEP01 | SEC/BL/BO01/CEP01/VR01 | Une ligne qui crée un compte doit désigner un contact existant et laisser le site par défaut vide (SEC/BL/BO01/SEP01/VR03) : il faut affecter les rôles, puis redéposer le classeur en SYNC. |
| SEC/BL/BO01/CEP01 | SEC/BL/BO01/CEP01/NR02 | Une cellule vide ne change rien. Un site par défaut changé suit SEP02/VR01 ; une langue autre que en ou fr fait échouer la ligne. Redéposer les mêmes valeurs ne change rien. |
| SEC/BL/BO01/CEP01 | SEC/BL/BO01/CEP01/PC01 | Une ligne de création suit SEP01, rôle STD-CORE_USER compris, puis le compte reçoit sa langue ; une ligne de suppression désactive le compte comme en SEP03. |
| SEC/BL/BO01/CEP02 | SEC/BL/BO01/CEP02/NR01 | L'export des utilisateurs comprend, rattachées par le code de contact, leurs affectations de rôles et de groupes, avec leurs dates et l'indicateur d'affectation effective. |
| SEC/BL/BO01/SEP01 | SEC/BL/BO01/SEP01/VR01 | Le contact doit exister. |
| SEC/BL/BO01/SEP01 | SEC/BL/BO01/SEP01/VR02 | Un contact ne peut avoir qu'un compte (SEC/BL/BO01/SEP01/MSG01). |
| SEC/BL/BO01/SEP01 | SEC/BL/BO01/SEP01/VR03 | Un site par défaut ne peut pas être choisi à la création, le compte ne couvrant encore aucun site (SEC/BL/BO01/SEP02/MSG01) ; il se choisit en modification. |
| SEC/BL/BO01/SEP01 | SEC/BL/BO01/SEP01/NR01 | Le code du compte est lu sur le contact. Le compte est créé activé. |
| SEC/BL/BO01/SEP01 | SEC/BL/BO01/SEP01/PC01 | Le rôle STD-CORE_USER, s'il existe, est affecté au compte sans date d'activation ni d'expiration. |
| SEC/BL/BO01/SEP01 | SEC/BL/BO01/SEP01/MSG01 | `error.platform.contactHasAccount` : « Ce contact possède déjà un compte utilisateur : `{0}` ». |
| SEC/BL/BO01/SEP02 | SEC/BL/BO01/SEP02/VR01 | Un site par défaut choisi ou changé doit être l'un des sites couverts par les rôles effectifs de l'utilisateur à la date du jour (XEP03/BR01) ; un code de site inconnu est refusé de la même façon (SEC/BL/BO01/SEP02/MSG01). |
| SEC/BL/BO01/SEP02 | SEC/BL/BO01/SEP02/NR01 | Le contact ne change pas. Un site par défaut vide efface le site par défaut ; un site par défaut inchangé n'est pas revérifié, même s'il a cessé d'être couvert : il reste enregistré, mais la résolution d'identité (IDN) ne le transmet pas. |
| SEC/BL/BO01/SEP02 | SEC/BL/BO01/SEP02/MSG01 | `error.platform.defaultSiteNotCovered` : « Le site par défaut doit être couvert par les rôles actuels de l'utilisateur : `{0}` ». |
| SEC/BL/BO01/SEP03 | SEC/BL/BO01/SEP03/VR01 | La désactivation exige le privilège `USER_DELETE`, et non `USER_WRITE`. |
| SEC/BL/BO01/SEP03 | SEC/BL/BO01/SEP03/NR01 | Le compte désactivé garde ses affectations, ses documents et son site par défaut. Aucune fonctionnalité ne réactive un compte. |
| SEC/BL/BO01/SEP04, SEP05 | SEC/BL/BO01/SEP04/NR01 | Les rôles et les groupes présentés avec un utilisateur sont ses rôles affectés directement et ses groupes, limités aux affectations effectives à la date du jour ; les rôles reçus par un groupe n'y figurent pas. |
| SEC/BL/BO01/SEP04, SEP05 | SEC/BL/BO01/SEP04/NR02 | L'indicateur de synchronisation de l'utilisateur est remis à faux par toute modification du compte (site par défaut, langue, activation, photo, classements et valeurs d'attributs), de son contact (CTC/BL/BO01) ou de ses affectations de rôles et de groupes (ajout, changement de dates, retrait). |
| SEC/BL/BO01/SEP05 | SEC/BL/BO01/SEP05/NR01 | La recherche porte sur le code et l'identifiant du contact, l'activation, le site par défaut, la date de création, l'indicateur de synchronisation et l'identifiant ; les rôles et les groupes ne sont ni filtrables ni triables. Le tri par défaut est le code de contact. |
| SEC/BL/BO01/SEP05 | SEC/BL/BO01/SEP05/NR02 | La recherche par classification et par attribut s'applique aux utilisateurs, y compris pour les requêtes enregistrées, les widgets, les exports et les états (service de base, fonctions CLS et QRY) ; ces deux critères ne sont pas triables. |
| SEC/BL/BO01/XEP01 | SEC/BL/BO01/XEP01/BR01 | Une affectation est effective à la date du jour (date du serveur) si sa date d'activation est absente ou antérieure ou égale à cette date, et si sa date d'expiration est absente ou postérieure ou égale à cette date : les deux bornes sont incluses. |
| SEC/BL/BO01/XEP01 | SEC/BL/BO01/XEP01/BR02 | Les rôles effectifs sont les rôles des affectations utilisateur-rôle effectives et, pour chaque affectation utilisateur-groupe effective, les rôles des affectations groupe-rôle effectives de ce groupe. Les deux périodes d'un rôle reçu par un groupe doivent donc être effectives le même jour. |
| SEC/BL/BO01/XEP01 | SEC/BL/BO01/XEP01/BR03 | Les privilèges effectifs sont l'union des privilèges des rôles effectifs, chacun une fois, triés par nom. Ils sont calculés sans tenir compte de l'activation du compte. |
| SEC/BL/BO01/XEP01 | SEC/BL/BO01/XEP01/NR01 | Les privilèges effectifs se filtrent et se trient comme le catalogue (SEC/BL/BO04/SEP05/NR01). Un critère de filtre ou de tri inconnu est refusé, même pour un utilisateur qui ne détient aucun privilège. |
| SEC/BL/BO01/XEP02 | SEC/BL/BO01/XEP02/VR01 | Ouvert à tout utilisateur connecté, sans privilège `USER_READ`. Le compte est celui dont le code de contact est le nom d'utilisateur du jeton ; sans compte, l'utilisateur est introuvable. |
| SEC/BL/BO01/XEP02 | SEC/BL/BO01/XEP02/NR01 | Le calcul est celui de SEC/BL/BO01/XEP01, à la date du jour : il peut différer des privilèges que porte le jeton en cours, que la passerelle ne relit qu'au renouvellement du jeton (IDN/BL/BO01/XEP01/ED01). |
| SEC/BL/BO01/XEP02 | SEC/BL/BO01/XEP02/NR02 | La liste est rendue entière, triée par nom : l'application web la lit une fois pour savoir ce que détient l'utilisateur connecté. |
| SEC/BL/BO01/XEP03 | SEC/BL/BO01/XEP03/BR01 | Les sites couverts sont l'union des sites des rôles effectifs (XEP01/BR02), chacun une fois, triés par code ; les sites désactivés en font partie tant qu'un rôle les liste. |
| SEC/BL/BO01/R01/SEP01 | SEC/BL/BO01/R01/SEP01/VR01 | L'utilisateur et le rôle doivent exister ; le compte peut être désactivé. |
| SEC/BL/BO01/R01/SEP01 | SEC/BL/BO01/R01/SEP01/VR02 | Si les deux dates sont données, la date d'activation ne doit pas être postérieure à la date d'expiration (MSG01) ; une même date aux deux bornes donne une affectation d'un jour. La règle vaut pour toutes les affectations datées : R01 et R02 (SEP01, XEP01, XEP03), SEC/BL/BO02/R01 et les onglets d'affectation des imports. |
| SEC/BL/BO01/R01/SEP01 | SEC/BL/BO01/R01/SEP01/NR01 | Si le rôle est déjà affecté, l'affectation existante prend les deux dates reçues, une date absente effaçant la précédente. Sans dates, l'affectation n'est pas datée. |
| SEC/BL/BO01/R01/SEP01 | SEC/BL/BO01/R01/SEP01/MSG01 | `error.platform.assignmentWindowInverted` : « La date d'activation (`{0}`) ne doit pas être postérieure à la date d'expiration (`{1}`) ». |
| SEC/BL/BO01/R01/SEP03 | SEC/BL/BO01/R01/SEP03/NR01 | L'utilisateur et le rôle doivent exister ; retirer un rôle non affecté ne fait rien. Un rôle reçu par un groupe n'est pas concerné. |
| SEC/BL/BO01/R01/SEP04, SEP05 | SEC/BL/BO01/R01/SEP04/NR01 | Toutes les affectations sont listées, effectives ou non, avec leurs dates et un indicateur d'affectation effective à la date du jour (XEP01/BR01). Depuis le rôle, chaque ligne nomme l'utilisateur par son code de contact. |
| SEC/BL/BO01/R01/XEP01, XEP02, XEP03, XEP04 | SEC/BL/BO01/R01/XEP01/NR01 | L'opération est groupée, dans une seule transaction : un identifiant inconnu la fait échouer en entier. Chaque élément suit les règles de R01/SEP01 ou R01/SEP03. « Tous » désigne tous les rôles existants, ou tous les comptes existants, désactivés compris. |
| SEC/BL/BO01/R02/SEP01 | SEC/BL/BO01/R02/SEP01/VR01 | L'utilisateur et le groupe doivent exister ; le compte peut être désactivé. Les dates suivent SEC/BL/BO01/R01/SEP01/VR02. |
| SEC/BL/BO01/R02/SEP01 | SEC/BL/BO01/R02/SEP01/NR01 | Les dates d'une appartenance existante ou créée suivent SEC/BL/BO01/R01/SEP01/NR01. |
| SEC/BL/BO01/R02/SEP03 | SEC/BL/BO01/R02/SEP03/NR01 | L'utilisateur perd les rôles qu'il recevait par ce groupe. L'utilisateur et le groupe doivent exister ; retirer un non-membre ne fait rien. |
| SEC/BL/BO01/R02/SEP04, SEP05 | SEC/BL/BO01/R02/SEP04/NR01 | Toutes les appartenances sont listées, effectives ou non, avec leurs dates et un indicateur d'appartenance effective à la date du jour. |
| SEC/BL/BO01/R02/XEP01, XEP02, XEP03, XEP04 | SEC/BL/BO01/R02/XEP01/NR01 | Comme SEC/BL/BO01/R01/XEP01/NR01, avec les règles de R02/SEP01 ou R02/SEP03. « Tous » désigne tous les groupes existants, ou tous les comptes existants, désactivés compris. |

### SEC/BL/BO02 — Groupe

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SEC/BL/BO02/CEP01 | Importer des groupes et leurs membres à partir d'un classeur. |
| SEC/BL/BO02/CEP02 | Exporter des groupes, avec leurs affectations de rôles et leurs membres. |
| SEC/BL/BO02/SEP01 | Créer un groupe. |
| SEC/BL/BO02/SEP02 | Modifier un groupe. |
| SEC/BL/BO02/SEP03 | Supprimer un groupe. |
| SEC/BL/BO02/SEP04 | Consulter un groupe. |
| SEC/BL/BO02/SEP05 | Rechercher des groupes. |
| SEC/BL/BO02/R01/SEP01 | Affecter un rôle à un groupe, ou modifier les dates d'une affectation existante. |
| SEC/BL/BO02/R01/SEP03 | Retirer un rôle à un groupe. |
| SEC/BL/BO02/R01/SEP04 | Consulter les rôles affectés à un groupe. |
| SEC/BL/BO02/R01/SEP05 | Lister les groupes à qui un rôle est affecté, depuis le rôle. |
| SEC/BL/BO02/R01/XEP01 | Affecter plusieurs rôles, ou tous les rôles, à un groupe, avec les mêmes dates. |
| SEC/BL/BO02/R01/XEP02 | Retirer plusieurs rôles, ou tous les rôles, à un groupe. |
| SEC/BL/BO02/R01/XEP03 | Affecter un rôle à plusieurs groupes, ou à tous, avec les mêmes dates, depuis le rôle. |
| SEC/BL/BO02/R01/XEP04 | Retirer un rôle à plusieurs groupes, ou à tous, depuis le rôle. |

Les membres d'un groupe se gèrent par l'affectation utilisateur-groupe (SEC/BL/BO01/R02), y compris depuis le
groupe. Les rôles d'un groupe s'importent par le classeur des rôles (SEC/BL/BO03/CEP01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SEC/BL/BO02/CEP01 | SEC/BL/BO02/CEP01/NR01 | Le classeur a deux onglets, chargés dans cet ordre et lus en sens inverse pour une suppression. Group : Name, la clé, et Description ; un import ne renomme pas un groupe et ne modifie que sa description. Group Member : Group Name et Contact Code, la clé, puis Activation Date et Expiration Date facultatives ; une ligne peut nommer un groupe créé par le même classeur. |
| SEC/BL/BO02/CEP01 | SEC/BL/BO02/CEP01/VR01 | Dans l'onglet Group Member, le groupe et le compte (désigné par le code de son contact) doivent exister, et les dates suivent SEC/BL/BO01/R01/SEP01/VR02 ; sinon la ligne est en échec. |
| SEC/BL/BO02/CEP01 | SEC/BL/BO02/CEP01/PC01 | Une ligne Group de suppression suit SEP03. Une ligne Group Member affecte le compte au groupe comme en SEC/BL/BO01/R02/XEP03, ses deux dates s'appliquant à l'appartenance (une cellule vide laissant la période ouverte) ; en suppression, elle retire le compte du groupe comme en SEC/BL/BO01/R02/XEP04. |
| SEC/BL/BO02/CEP02 | SEC/BL/BO02/CEP02/NR01 | L'export des groupes comprend, rattachés par le nom, leurs affectations de rôles et leurs membres, avec leurs dates et l'indicateur d'affectation effective. |
| SEC/BL/BO02/SEP03 | SEC/BL/BO02/SEP03/VR01 | La suppression est refusée tant qu'un modèle de notification (fonction NTF) a le groupe pour destinataire (SEC/BL/BO02/SEP03/MSG01) : il faut d'abord désigner un autre groupe dans le modèle. La règle vaut aussi pour l'import (CEP01/PC01). |
| SEC/BL/BO02/SEP03 | SEC/BL/BO02/SEP03/PC01 | La suppression est définitive et emporte les affectations de rôles du groupe et les appartenances de ses membres, qui perdent les rôles reçus par lui. Elle n'est pas refusée lorsque le groupe a encore des membres. |
| SEC/BL/BO02/SEP03 | SEC/BL/BO02/SEP03/MSG01 | `error.inUse` : « Suppression impossible de `{0}` : au moins un enregistrement de type `{1}` y fait encore référence ». |
| SEC/BL/BO02/SEP04, SEP05 | SEC/BL/BO02/SEP04/NR01 | Les rôles présentés avec un groupe sont ceux de ses affectations effectives à la date du jour ; ils ne sont ni filtrables ni triables. La recherche porte sur le nom, la description, les dates de création et de modification et l'indicateur de synchronisation ; le tri par défaut est le nom. |
| SEC/BL/BO02/SEP04, SEP05 | SEC/BL/BO02/SEP04/NR02 | L'indicateur de synchronisation du groupe est remis à faux par toute modification de son nom, de sa description, de ses membres ou de ses rôles (ajout, changement de dates, retrait). |
| SEC/BL/BO02/R01/SEP01 | SEC/BL/BO02/R01/SEP01/VR01 | Le groupe et le rôle doivent exister. Les dates suivent SEC/BL/BO01/R01/SEP01/VR02. |
| SEC/BL/BO02/R01/SEP01 | SEC/BL/BO02/R01/SEP01/NR01 | Les dates d'une affectation existante ou créée suivent SEC/BL/BO01/R01/SEP01/NR01. |
| SEC/BL/BO02/R01/SEP01 | SEC/BL/BO02/R01/SEP01/PC01 | Les membres du groupe reçoivent le rôle pendant les jours où leur appartenance et l'affectation sont toutes deux effectives (SEC/BL/BO01/XEP01/BR02). |
| SEC/BL/BO02/R01/SEP03 | SEC/BL/BO02/R01/SEP03/NR01 | Les membres perdent le rôle reçu par ce groupe. Le groupe et le rôle doivent exister ; retirer un rôle non affecté ne fait rien. |
| SEC/BL/BO02/R01/SEP04, SEP05 | SEC/BL/BO02/R01/SEP04/NR01 | Toutes les affectations sont listées, effectives ou non, avec leurs dates et un indicateur d'affectation effective à la date du jour. |
| SEC/BL/BO02/R01/XEP01, XEP02, XEP03, XEP04 | SEC/BL/BO02/R01/XEP01/NR01 | Comme SEC/BL/BO01/R01/XEP01/NR01, avec les règles de R01/SEP01 ou R01/SEP03. « Tous » désigne tous les rôles, ou tous les groupes, existants. |

:::warning[À valider]

- Le nom, clé d'affaires du groupe, est modifiable par SEP02 sans contrôle d'unicité (un nom déjà pris est
  refusé par la base de données, sans message métier), alors que l'import le traite comme une clé non
  modifiable. La création, la modification et la suppression d'un groupe ne sont pas journalisées,
  contrairement à celles d'un rôle.

:::

### SEC/BL/BO03 — Rôle

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SEC/BL/BO03/CEP01 | Importer des rôles et leurs liens à partir d'un classeur de six onglets. |
| SEC/BL/BO03/CEP02 | Exporter des rôles, avec leurs privilèges, leurs sites et leurs affectations aux utilisateurs et aux groupes. |
| SEC/BL/BO03/SEP01 | Créer un rôle. |
| SEC/BL/BO03/SEP02 | Modifier un rôle. |
| SEC/BL/BO03/SEP03 | Supprimer un rôle. |
| SEC/BL/BO03/SEP04 | Consulter un rôle, avec ses privilèges et ses sites. |
| SEC/BL/BO03/SEP05 | Rechercher des rôles. |
| SEC/BL/BO03/R01/SEP01 | Accorder un privilège à un rôle. |
| SEC/BL/BO03/R01/SEP03 | Retirer un privilège à un rôle. |
| SEC/BL/BO03/R01/XEP01 | Accorder plusieurs privilèges, ou tous les privilèges du catalogue, à un rôle. |
| SEC/BL/BO03/R01/XEP02 | Retirer plusieurs privilèges, ou tous les privilèges, à un rôle. |
| SEC/BL/BO03/R02/SEP01 | Ajouter un site aux sites couverts par un rôle. |
| SEC/BL/BO03/R02/SEP03 | Retirer un site des sites couverts par un rôle. |
| SEC/BL/BO03/R02/XEP01 | Ajouter plusieurs sites, ou tous les sites, à un rôle. |
| SEC/BL/BO03/R02/XEP02 | Retirer plusieurs sites, ou tous les sites, d'un rôle. |
| SEC/BL/BO03/R03/SEP01 | Montrer un tableau de bord aux détenteurs d'un rôle. |
| SEC/BL/BO03/R03/SEP03 | Cesser de montrer un tableau de bord aux détenteurs d'un rôle. |
| SEC/BL/BO03/R03/SEP04 | Lister les tableaux de bord d'un rôle, dans l'ordre des onglets. |

Les affectations d'un rôle aux utilisateurs et aux groupes, y compris depuis le rôle, sont décrites sous
SEC/BL/BO01/R01 et SEC/BL/BO02/R01. Les états qu'un rôle autorise (R04) se gèrent depuis l'état, dans la
fonction RPT.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SEC/BL/BO03/CEP01 | SEC/BL/BO03/CEP01/NR01 | Les six onglets sont chargés dans l'ordre Role, Role Privilege, Role Site, Role Dashboard, Role User, Role Group, et lus en sens inverse pour une suppression ; un onglet absent est ignoré. Role : Name, la clé, et Description ; un import ne renomme pas un rôle et ne modifie que sa description. Chaque autre onglet désigne le lien par Role Name et par son autre côté : Privilege, Site Code, Dashboard Code, Contact Code ou Group Name ; Role User et Role Group ont en plus Activation Date et Expiration Date facultatives. |
| SEC/BL/BO03/CEP01 | SEC/BL/BO03/CEP01/VR01 | Le rôle et l'autre côté du lien doivent exister (le rôle peut être créé par le même classeur) ; sinon la ligne est en échec. Les dates de Role User et Role Group suivent SEC/BL/BO01/R01/SEP01/VR02. |
| SEC/BL/BO03/CEP01 | SEC/BL/BO03/CEP01/NR02 | Une ligne qui désigne un lien Role Privilege, Role Site ou Role Dashboard existant ne change rien. Les deux dates d'une ligne Role User ou Role Group s'appliquent à l'affectation, une cellule vide laissant la période ouverte. |
| SEC/BL/BO03/CEP01 | SEC/BL/BO03/CEP01/PC01 | Une ligne Role de suppression suit SEP03. Une ligne de lien l'établit comme R01/SEP01, R02/SEP01, R03/SEP01, SEC/BL/BO01/R01/XEP03 ou SEC/BL/BO02/R01/XEP03 ; en suppression, elle le retire comme la fonctionnalité de retrait correspondante. |
| SEC/BL/BO03/CEP02 | SEC/BL/BO03/CEP02/NR01 | L'export des rôles comprend, rattachés par le nom, leurs privilèges, leurs sites et leurs affectations aux utilisateurs et aux groupes, avec leurs dates et l'indicateur d'affectation effective. Les tableaux de bord et les états ne sont pas exportés. |
| SEC/BL/BO03/SEP03 | SEC/BL/BO03/SEP03/PC01 | La suppression est définitive et emporte les affectations du rôle aux utilisateurs et aux groupes et ses liens vers ses privilèges, ses sites, ses tableaux de bord et ses états ; ses détenteurs perdent ses privilèges et ses sites. Elle n'est pas refusée lorsque le rôle est encore affecté. |
| SEC/BL/BO03/SEP04, SEP05 | SEC/BL/BO03/SEP04/NR01 | Les privilèges et les sites présentés avec un rôle ne sont ni filtrables ni triables. La recherche porte sur le nom, la description, les dates de création et de modification et l'indicateur de synchronisation ; le tri par défaut est le nom. |
| SEC/BL/BO03/SEP04, SEP05 | SEC/BL/BO03/SEP04/NR02 | L'indicateur de synchronisation du rôle est remis à faux par toute modification de son nom, de sa description, de ses privilèges, de ses sites, de ses tableaux de bord, de ses états ou de ses affectations aux utilisateurs et aux groupes (ajout, changement de dates, retrait). |
| SEC/BL/BO03/R01/SEP01 | SEC/BL/BO03/R01/SEP01/NR01 | Le rôle et le privilège doivent exister ; accorder un privilège déjà accordé ne fait rien. Le privilège s'ajoute, sans date, aux privilèges effectifs de tous les détenteurs effectifs du rôle. |
| SEC/BL/BO03/R01/SEP03 | SEC/BL/BO03/R01/SEP03/NR01 | Le rôle doit exister ; retirer un privilège non accordé, ou inconnu, ne fait rien. |
| SEC/BL/BO03/R01/XEP01, XEP02 | SEC/BL/BO03/R01/XEP01/NR01 | L'opération est groupée, dans une seule transaction. Un privilège inconnu à accorder la fait échouer en entier ; un privilège inconnu à retirer est ignoré. « Tous » désigne tout le catalogue. |
| SEC/BL/BO03/R02/SEP01 | SEC/BL/BO03/R02/SEP01/NR01 | Le rôle et le site doivent exister ; un site désactivé est accepté ; ajouter un site déjà couvert ne fait rien. Le site s'ajoute aux sites couverts de tous les détenteurs effectifs du rôle. |
| SEC/BL/BO03/R02/SEP03 | SEC/BL/BO03/R02/SEP03/NR01 | Le rôle doit exister ; retirer un site non couvert ne fait rien. Le site par défaut d'un utilisateur qui cesse ainsi d'être couvert n'est pas effacé (SEC/BL/BO01/SEP02/NR01). |
| SEC/BL/BO03/R02/XEP01, XEP02 | SEC/BL/BO03/R02/XEP01/NR01 | Chaque site est traité comme en R02/SEP01 ou R02/SEP03, dans une seule transaction : un site inconnu à ajouter fait échouer toute l'opération. « Tous » désigne tous les sites existants, désactivés compris ; retirer tous les sites laisse le rôle sans aucun site. |
| SEC/BL/BO03/R03/SEP01 | SEC/BL/BO03/R03/SEP01/NR01 | Le rôle et le tableau de bord doivent exister ; montrer un tableau de bord déjà montré ne fait rien. C'est le même lien que celui que la fonction TDB gère depuis le tableau de bord. |
| SEC/BL/BO03/R03/SEP03 | SEC/BL/BO03/R03/SEP03/NR01 | Le rôle doit exister ; retirer un tableau de bord non montré ne fait rien. |
| SEC/BL/BO03/R03/SEP04 | SEC/BL/BO03/R03/SEP04/NR01 | Les tableaux de bord sont triés par rang d'onglet puis par code, actifs ou non. |

:::warning[À valider]

- Le nom, clé d'affaires du rôle, est modifiable par SEP02 sans contrôle d'unicité (un nom déjà pris est
  refusé par la base de données, sans message métier). Les rôles livrés STD-CORE_USER et STD-PLATFORM_ADMIN
  se renomment et se suppriment comme les autres, alors que la création d'un compte, celle d'un site et
  l'envoi des notifications les retrouvent par leur nom.

:::

### SEC/BL/BO04 — Privilège

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SEC/BL/BO04/CEP02 | Exporter le catalogue des privilèges. |
| SEC/BL/BO04/SEP04 | Consulter un privilège. |
| SEC/BL/BO04/SEP05 | Rechercher des privilèges, notamment par service. |

L'accord d'un privilège à un rôle est décrit sous SEC/BL/BO03/R01.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SEC/BL/BO04/CEP02, SEP04, SEP05 | SEC/BL/BO04/SEP04/VR01 | La consultation, la recherche et l'export du catalogue exigent `ROLE_READ` : il n'existe pas de privilège propre au catalogue. |
| SEC/BL/BO04/SEP05 | SEC/BL/BO04/SEP05/NR01 | La recherche porte sur le nom, la ressource, le service, la description et la date de création ; le tri par défaut est le nom. Le service vaut le nom d'un service de l'annuaire, system-service compris, common-dispatch pour la Mise à disposition commune, ou common. |

### SEC/BL/BO05 — Entrée du journal d'audit

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SEC/BL/BO05/CEP02 | Exporter des entrées du journal d'audit. |
| SEC/BL/BO05/SEP05 | Rechercher dans le journal d'audit. |
| SEC/BL/BO05/XEP01 | Consulter les entrées d'un auteur. |
| SEC/BL/BO05/XEP02 | Consulter les entrées d'un enregistrement, désigné par son type et sa clé d'affaires. |
| SEC/BL/BO05/XEP03 | Consulter les entrées d'une période. |

Aucune fonctionnalité n'écrit, ne modifie ni ne supprime une entrée directement.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SEC/BL/BO05/SEP05 | SEC/BL/BO05/SEP05/NR01 | La recherche porte sur la date, l'auteur (code et nom), l'action, le type et la clé de l'enregistrement, l'adresse IP et l'identifiant ; les valeurs avant et après ne sont pas filtrables. Le tri par défaut présente d'abord les entrées les plus récentes. |
| SEC/BL/BO05/XEP01 | SEC/BL/BO05/XEP01/NR01 | L'auteur est comparé au code enregistré comme auteur de l'entrée (code de contact ou acteur système). |
| SEC/BL/BO05/XEP03 | SEC/BL/BO05/XEP03/NR01 | La période est donnée par deux instants, tous deux inclus. |

:::warning[À valider]

- Seuls les droits (comptes, affectations, rôles) et les états sont journalisés ; les contacts, les sites,
  les groupes eux-mêmes et la configuration ne le sont pas. Le privilège `AUDIT_WRITE` n'ouvre aucune route.
  Les consultations XEP01 à XEP03 n'appliquent pas de tri par défaut.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
