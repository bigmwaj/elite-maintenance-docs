---
sidebar_position: 1
title: "Utilisateurs et accès"
description: "Créer les comptes, composer les rôles et les groupes, limiter les sites couverts et suivre qui a fait quoi."
---

# Utilisateurs et accès

Une nouvelle préposée arrive à l'unité de retraitement des dispositifs médicaux (URDM). Le magasinier du bloc change de poste. Un technicien biomédical quitte l'hôpital. Chaque fois, l'administrateur doit décider **qui entre dans la plateforme, ce qu'il voit et ce qu'il peut modifier**. Cette page explique comment la plateforme répond à ces questions : des comptes, des rôles, des groupes et des privilèges.

## Avant de commencer

:::note[Droits nécessaires]
Le rôle **Administrateur de la plateforme** (`STD-PLATFORM_ADMIN`) donne accès à tout. Pour déléguer, accordez les privilèges de la famille concernée (`USER_READ` et `USER_WRITE`, `ROLE_READ` et `ROLE_WRITE`, `GROUP_READ` et `GROUP_WRITE`) et le privilège de menu correspondant.
:::

Les écrans se trouvent sous <span class="ui">Plateforme</span> › <span class="ui">Sécurité</span> : <span class="ui">Utilisateurs</span>, <span class="ui">Rôles</span>, <span class="ui">Privilèges</span>, <span class="ui">Groupes</span> et <span class="ui">Journaux d'audit</span>.

## Comment la plateforme décide de ce qu'une personne peut faire

Le principe est simple : **la plateforme, et elle seule, décide**. Le service de connexion de votre organisation prouve qui est la personne ; il ne donne aucun droit dans Elite Maintenance. Les droits viennent des rôles attribués au compte.

```mermaid
flowchart LR
  A[Contact] --> B[Compte]
  B --> C[Rôles]
  B --> D[Groupes]
  D --> C
  C --> E[Privilèges]
  C --> F[Sites couverts]
  C --> G[Tableaux de bord]
```

- Un **compte** est toujours rattaché à **un contact** (la personne dans l'annuaire). Il n'y a pas de nom d'utilisateur séparé : c'est le code du contact qui identifie le compte.
- Un **rôle** regroupe des privilèges, des sites et des tableaux de bord.
- Un **groupe** regroupe des comptes et reçoit des rôles : tous ses membres les obtiennent.
- Un **privilège** ouvre une famille d'écrans, en lecture ou en écriture.

## Créer un compte

1. Vérifiez que la personne existe dans <span class="ui">Organisation</span> › <span class="ui">Contacts</span>. Son **courriel** doit être renseigné, car il sert à la première connexion.
2. Ouvrez <span class="ui">Sécurité</span> › <span class="ui">Utilisateurs</span> et choisissez <span class="ui">Ajouter un utilisateur</span>.
3. Dans le champ <span class="ui">Contact</span>, tapez le nom ou choisissez dans la liste avec le bouton de recherche.
4. Choisissez <span class="ui">Créer l'utilisateur</span>.
5. Une fois le compte créé, attribuez-lui des rôles (onglet <span class="ui">Rôles</span>) et, au besoin, des groupes (onglet <span class="ui">Groupes</span>).
6. Si la personne travaille surtout sur un site, choisissez son <span class="ui">Site par défaut</span> (voir plus bas).

Le contact d'un compte ne peut plus être changé après la création : changer de contact donnerait à une autre personne tous les rôles du compte. Pour remplacer quelqu'un, créez un nouveau compte.

### La première connexion

À sa première connexion, la personne s'authentifie auprès du service de connexion de votre organisation. La plateforme cherche alors **le compte dont le contact porte le même courriel, vérifié par ce service**. Si elle le trouve, elle lie définitivement les deux ; les connexions suivantes n'ont plus besoin du courriel. Sinon, la connexion est refusée et la page d'accueil dit pourquoi.

:::tip[À retenir]
Le courriel du contact doit être **identique** à celui du service de connexion. Une faute de frappe dans le contact est la cause la plus fréquente d'une première connexion refusée.
:::

### Le rôle de base de chaque compte

Tout nouveau compte reçoit automatiquement le rôle **Utilisateur de base** (`STD-CORE_USER`). Il donne ce dont chacun a besoin : modifier son propre profil, enregistrer ses requêtes de liste, exporter et imprimer, lire les chiffres de ses tableaux de bord et consulter les listes de valeurs et les classifications utilisées par les formulaires. Un compte sans autre rôle ne voit donc presque rien d'autre que son profil et sa page d'accueil.

### Le site par défaut

Le champ <span class="ui">Site par défaut</span> est présélectionné dans tous les formulaires qui demandent un site. Règle à connaître : il doit être **l'un des sites couverts par les rôles du compte**. Un compte neuf n'a encore aucun rôle ; le champ n'est donc disponible qu'après l'enregistrement du compte et l'attribution d'un rôle qui couvre au moins un site. Si un rôle expire plus tard, la fiche signale que le site n'est plus couvert ; choisissez-en un autre ou aucun.

## Désactiver ou supprimer un compte

La colonne <span class="ui">Statut</span> de la liste des utilisateurs indique si le compte est <span class="statut">Actif</span> ou <span class="statut">Inactif</span>. Un compte inactif est refusé à la connexion (la personne voit « votre compte sur cette plateforme est désactivé ») et ne reçoit plus de notifications. Pour retirer l'accès d'une personne qui part, retirez aussi ses rôles et ses groupes, ou laissez leur date de fin arriver. La suppression d'un compte demande le privilège `USER_DELETE`.

## Les rôles

Ouvrez <span class="ui">Sécurité</span> › <span class="ui">Rôles</span>. La fiche d'un rôle comporte jusqu'à six onglets :

| Onglet | Ce qu'il contient |
|---|---|
| <span class="ui">Rôle</span> | Le nom et la description. |
| <span class="ui">Utilisateurs</span> | Les comptes qui ont ce rôle, avec leurs dates. |
| <span class="ui">Groupes</span> | Les groupes qui reçoivent ce rôle. |
| <span class="ui">Privilèges</span> | Ce que le rôle permet. |
| <span class="ui">Sites</span> | Les sites que le rôle couvre. |
| <span class="ui">Tableaux de bord</span> | Les tableaux de bord que le rôle affiche (visible si vous pouvez lister les tableaux de bord). |

Le bouton de copie de la fiche crée un nouveau rôle à partir d'un rôle existant : c'est la bonne façon de bâtir un rôle maison à partir d'un rôle livré.

### Les sites couverts : vide veut dire aucun site

Dans l'onglet <span class="ui">Sites</span>, cochez les sites que le rôle couvre. **Un rôle sans aucun site coché ne couvre aucun site**, il ne couvre pas « tous les sites ». Les sites d'une personne sont l'ensemble des sites de tous ses rôles du moment. Cette information alimente le site par défaut et la portée « mes sites » des tableaux de bord.

Un site créé plus tard est ajouté automatiquement au seul rôle Administrateur de la plateforme. Pour les autres rôles, cochez-le vous-même.

### Les tableaux de bord d'un rôle

L'onglet <span class="ui">Tableaux de bord</span> choisit ceux que le rôle affiche. Chaque personne voit un onglet par tableau de bord, tous rôles confondus. Voir [Tableaux de bord et widgets](./tableaux-de-bord-et-widgets.md).

## Les groupes

Un groupe sert à traiter **plusieurs personnes d'un coup** : « tous les préposés de l'URDM », « l'équipe de nuit du bloc ». Ouvrez <span class="ui">Sécurité</span> › <span class="ui">Groupes</span>, créez le groupe, ajoutez ses membres (onglet <span class="ui">Utilisateurs</span>) et ses rôles (onglet <span class="ui">Rôles</span>). Les privilèges d'une personne sont l'union de ceux de ses rôles directs et de ceux des rôles de ses groupes.

Les groupes servent aussi de **destinataires des notifications** : voir [Notifications](./notifications.md).

## Les dates de début et de fin

Chaque attribution (utilisateur ↔ rôle, utilisateur ↔ groupe, groupe ↔ rôle) peut porter une <span class="ui">Date d'activation</span> et une <span class="ui">Date d'expiration</span>. L'attribution a l'un de trois états, affichés dans la colonne <span class="ui">Statut</span> :

| Statut | Signification |
|---|---|
| <span class="statut">Planifié</span> | La date d'activation est dans le futur : rien n'est encore accordé. |
| <span class="statut">Actif</span> | L'attribution est en vigueur aujourd'hui. |
| <span class="statut">Expiré</span> | La date d'expiration est passée : rien n'est plus accordé. |

C'est la bonne réponse à une suppléance, un stage ou un contrat à durée limitée : posez la date de fin dès l'attribution plutôt que d'y penser plus tard. **Une date de fin antérieure à la date de début est refusée.**

## Les privilèges

Un privilège s'écrit en majuscules : une famille et un droit, par exemple `REPROCESSING_ORDER_WRITE`. L'écran <span class="ui">Sécurité</span> › <span class="ui">Privilèges</span> les liste en lecture seule, avec le service concerné ; vous ne les créez pas, ils sont livrés avec la plateforme.

Quatre sortes de privilèges coexistent :

- **Lecture et écriture** (`<FAMILLE>_READ`, `<FAMILLE>_WRITE`) : la lecture ouvre l'écran et ses données, l'écriture permet de créer, modifier et supprimer. Elles protègent les données elles-mêmes.
- **Menu** (`MENU_<ÉCRAN>`) : il **affiche** l'entrée dans le menu et autorise l'adresse de l'écran. Il ne protège pas les données. Un utilisateur qui a `CONTACT_READ` pour alimenter un champ de choix peut utiliser ce champ sans voir l'écran Contacts dans son menu.
- **Statut** (`<FAMILLE>_STATUS_<STATUT>`) : le droit de **faire passer** un enregistrement à un statut précis. Il est distinct du droit de le modifier. Par exemple, un préposé peut modifier une prise en charge sans pouvoir la clôturer.
- **Particuliers** : par exemple `PROFILE_SIGN_IN_MANAGE`, qui affiche le lien « Gérer ma connexion » du profil. Une installation de démonstration peut le retirer du rôle Utilisateur de base.

:::warning[Un rôle doit contenir les lectures dont ses formulaires ont besoin]
Quand un écran appelle une autre partie de la plateforme, il le fait **avec les droits de la personne**. Approuver un bon de commande exige, en plus de l'écriture sur les bons de commande, la lecture des articles, des unités de mesure, des magasins, des outils, des sites et des contacts. Un rôle auquel il en manque une reçoit un refus en plein milieu du travail. En composant un rôle, pensez aux lectures « de soutien » autant qu'aux droits du métier.
:::

Le rôle Administrateur de la plateforme est particulier : il accorde **tous les privilèges, présents et à venir**, sans qu'on ait à les lui attribuer. Aucun autre rôle ne peut l'imiter.

## Les rôles livrés

Les rôles livrés portent le préfixe `STD-` et se lisent à part de ceux que vous ajoutez. Ils sont un point de départ : copiez-en un pour l'adapter plutôt que de le modifier.

| Rôle (code) | À qui il s'adresse |
|---|---|
| Administrateur de la plateforme (`STD-PLATFORM_ADMIN`) | Accès complet. Il reçoit aussi toutes les notifications et peut imprimer tous les rapports. |
| Utilisateur de base (`STD-CORE_USER`) | Donné à chaque compte : profil, requêtes enregistrées, exports, impression, lecture des tableaux de bord. |
| Opérateur de retraitement (`STD-REPROCESSING_OPERATOR`) | Prend les instruments en charge et conduit leur retraitement ; il détient aussi les droits d'inventaire que ses étapes appellent. |
| Demandeur de retraitement (`STD-REPROCESSING_REQUESTER`) | Signale des instruments à retraiter (avis). |
| Répartiteur (`STD-DISPATCHER`) | Traite les demandes de mise à disposition et leur livraison ; lit et écrit les avis de retraitement. |
| Demandeur de mise à disposition (`STD-DISPATCH_REQUESTER`) | Demande du matériel d'intervention et confirme sa réception. |
| Magasinier (`STD-STORE_KEEPER`) | Tient les magasins, le stock, les outils et la réception. |
| Gestionnaire d'inventaire (`STD-INVENTORY_MANAGER`) | Gère le catalogue d'articles, les niveaux de stock et les magasins. |
| Acheteur (`STD-BUYER`) | Demandes d'achat, bons de commande et fournisseurs. |
| Gestionnaire des approvisionnements (`STD-PROCUREMENT_MANAGER`) | Achats, dépenses et base de fournisseurs. |
| Gestionnaire de la maintenance (`STD-MAINTENANCE_MANAGER`) | Gère les opérations de maintenance. |
| Planificateur de la maintenance (`STD-MAINTENANCE_PLANNER`) | Planifie et ordonnance le travail. |
| Superviseur de la maintenance (`STD-MAINTENANCE_SUPERVISOR`) | Supervise l'exécution du travail. |
| Technicien de maintenance (`STD-MAINTENANCE_TECHNICIAN`) | Exécute les tâches. |
| Demandeur (`STD-REQUESTER`) | Soumet des demandes de travail. |
| Gestionnaire des actifs (`STD-ASSET_MANAGER`) | Gère le registre des actifs et leur santé. |
| Ingénieur fiabilité (`STD-RELIABILITY_ENGINEER`) | Analyse les défaillances. |
| Gestionnaire de la main-d'œuvre (`STD-WORKFORCE_MANAGER`) | Équipes, horaires et certifications. |
| Auditeur (`STD-AUDITOR`) | Accès en lecture seule pour l'audit. |

:::note[Les noms exacts]
Les rôles sont enregistrés avec la description en anglais ci-dessus ; les titres en français de ce tableau en sont la traduction. Dans l'écran <span class="ui">Rôles</span>, cherchez par le code.
:::

:::info[Hôpital (intra-hospitalier)]
Les rôles Répartiteur et Demandeur de mise à disposition reçoivent les droits sur les **ordres** de mise à disposition (lecture, écriture, statuts <span class="statut">Planifié</span>, <span class="statut">Préparé</span>, <span class="statut">Livré</span>).
:::

:::info[Centre de retraitement]
Les mêmes rôles reçoivent les droits sur les ordres de transfert, les avis de retour, les groupages et les tournées.
:::

## Suivre qui a fait quoi

### Le journal d'audit

<span class="ui">Sécurité</span> › <span class="ui">Journaux d'audit</span> est un historique **en lecture seule** des changements sur la sécurité et les comptes : création, modification et suppression de rôles, attributions de privilèges, de sites et de tableaux de bord, attributions utilisateur ↔ rôle, utilisateur ↔ groupe et groupe ↔ rôle (avec leurs dates avant et après), création et désactivation de comptes, changement de site par défaut, rôles et fichiers de rapports. Chaque ligne indique <span class="ui">Quand</span>, <span class="ui">Auteur</span>, <span class="ui">Action</span> et l'objet touché. Une attribution qui ne change rien n'écrit rien.

Rien d'autre que la sécurité et les comptes n'y est encore consigné : les modifications d'une prise en charge ou d'un bon de travail n'y figurent pas.

### L'historique de connexion

Chaque personne retrouve ses propres connexions dans <span class="ui">Mon profil</span> › <span class="ui">Historique de connexion</span>. Seules les tentatives résolues à un compte y sont enregistrées : une tentative dont le courriel ne correspond à aucun compte n'est pas conservée.

## Règles à connaître

- Le courriel d'un compte ne se modifie pas depuis le profil : c'est lui qui lie la première connexion.
- La plateforme ne détient aucun mot de passe. Le lien <span class="ui">Gérer ma connexion</span> du profil mène à la page de compte de votre service de connexion, pour les titulaires de `PROFILE_SIGN_IN_MANAGE`.
- Les sites couverts par un rôle sont une **information** : aucun écran ne filtre encore ses listes selon eux.
- Un changement de rôle peut mettre quelques minutes à atteindre la session d'une personne déjà connectée ; en cas de doute, demandez-lui de se reconnecter.

## Pour aller plus loin

- [Rôles et profils](../decouvrir/roles-et-profils.md)
- [Organisation et sites](./organisation-et-sites.md)
- [Mise en service : organisation et accès](../mise-en-service/organisation-et-acces.md)
- [Connexion et profil](../prendre-en-main/connexion-et-profil.md)
