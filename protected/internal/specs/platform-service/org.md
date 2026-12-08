---
title: "ORG — Organisation"
sidebar_label: "ORG — Organisation"
sidebar_position: 2
description: "Couche métier de la fonction ORG du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# ORG — Organisation

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Organisation tient ce qui décrit l'organisation qui exploite l'installation : son compte,
c'est-à-dire son identité publique, et la liste de ses sites.

Le **compte de l'organisation** est unique : Elite Maintenance est déployée pour une seule organisation. Sa
**vitrine publique** est lue sans authentification par la page d'accueil, le pied de page et la page « À
propos » de l'application web, et par les services qui impriment des états, pour leur en-tête.

Un **site** est un lieu où l'organisation exerce son activité. Les autres services le référencent par son
code et numérotent leurs enregistrements dans leur site ; les sites servent aussi à la sécurité : un rôle
couvre une liste explicite de sites (SEC/BL/BO03), et les sites d'un utilisateur, ceux que couvrent ses rôles
effectifs, figurent dans son jeton de plateforme (fonction IDN).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| ORG/BL/VD01 | `SiteType` | Type de site |

### ORG/BL/VD01 — Type de site

| Code | Description |
|---|---|
| PLANT | Usine ou site de production. |
| WAREHOUSE | Entrepôt. |
| OFFICE | Bureau. |
| DISTRIBUTION_CENTER | Centre de distribution. |
| YARD | Cour ou parc extérieur. |
| OTHER | Autre type de site. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| ORG/BL/BO01 | `Account` | Compte de l'organisation | Aucune : l'objet est unique | DOC |
| ORG/BL/BO02 | `Site` | Site | code | DOC, SEQ, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### ORG/BL/BO01 — Compte de l'organisation

Le compte n'a pas de clé d'affaires : toutes ses fonctionnalités s'adressent à lui sans identifiant. Il est
livré par les données de référence et n'est ni créé ni supprimé par une fonctionnalité. Il porte le nom et le
slogan de l'organisation, son logo et son **contact d'assistance**, qui dit aux utilisateurs où demander de
l'aide : une adresse électronique, une adresse web et un numéro de téléphone, tous facultatifs.

Le **logo** est un document du compte, conservé par la fonction ATT, et le seul document de la plateforme
dont la lecture est publique. Le compte ne porte la capacité DOC que pour lui et n'offre pas l'onglet des
documents : le logo se téléverse et se supprime par ses propres fonctionnalités, et apparaît dans la
recherche des documents de la console (fonction AGG) sous le porteur Account.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| DOC/BL/BO01 | Logo | `Document` | Document du compte qui sert de logo, facultatif (ATT/BL/BO01). | — |
| Capacité PRT | En-tête des états | `ReportBranding` | Nom et logo de l'organisation imprimés dans l'en-tête des états de tous les services, lus par la vitrine publique (XEP03, XEP04). | — |

#### Cycle de vie

Sans objet : le compte ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### ORG/BL/BO02 — Site

Le site est identifié par son code, saisi par l'utilisateur ou généré à partir de la séquence du site
(préfixe SITE, quatre chiffres) ; les codes des sites sont numérotés sur l'ensemble des sites. Il a un type
(ORG/BL/VD01) et peut porter des documents, par exemple un plan du site. Aucun site n'est livré par les
données de référence : une installation crée elle-même son premier site.

Un site n'est jamais supprimé : il est actif ou désactivé. Un site désactivé reste listé et consultable et
garde son code, jamais réattribué, que les autres services conservent ; les écrans ne le proposent pas à la
saisie d'un enregistrement.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO03 | Rôle | `AppRole` | Rôles qui couvrent le site. | IMP |
| SEC/BL/BO01 | Utilisateur | `AppUser` | Utilisateurs dont c'est le site par défaut, par le code du site. | DOC, CLS, IMP |
| Service Inventaire | Magasin, outil, demande d'entrée d'outils | — | Site de l'enregistrement, par son code ; chacun est numéroté dans son site. Le service ouvre les magasins système d'un site à sa création (ORG/BL/BO02/SEP01/EV01). | — |
| Service Actifs | Actif, emplacement, compteur | — | Site de l'enregistrement, par son code ; la clé d'affaires est le couple (site, code). Un actif ne change jamais de site : un déplacement vers un autre site crée un second actif. | — |
| Service Achats | Demande d'achat, bon de commande, réception | — | Site de destination, par son code ; numérotation dans le site. L'approbation d'un bon de commande vérifie que le site existe. | — |
| Service Maintenance | Bon de travail, plan de maintenance, génération préventive | — | Site de l'intervention, par son code ; numérotation dans le site. | — |
| Mise à disposition commune (DSP), service de mise à disposition du mode (DSA ou DSS) | Demande de mise à disposition (DSP) ; ordre de transfert, groupage, itinéraire, tournée, avis de retour (DSA) ; ordre de mise à disposition (DSS) | — | Site de l'enregistrement, par son code ; la clé d'affaires est le couple (site, code). La demande, l'ordre de transfert, le groupage, la tournée, l'avis de retour et l'ordre de mise à disposition sont numérotés dans leur site ; le site d'une demande est celui de son magasin d'intervention. | — |
| Service Retraitement | Avis de retraitement, prise en charge, instrument | — | Site de l'enregistrement, par son code ; la clé d'affaires de l'avis et de la prise en charge est le couple (site, code), et chacun est numéroté dans son site. Les gammes de retraitement sont communes à tous les sites. | — |
| Capacité SEQ | Séquence par site | `SeedConfig` | Compteur de séquence de chaque service, pour chaque site et chaque objet numéroté dans son site (AGG/BL/BO02). | — |

#### Cycle de vie

Sans objet : le site ne porte pas de statut ; il est seulement actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### ORG/BL/BO01 — Compte de l'organisation

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ORG/BL/BO01/SEP02 | Modifier le nom, le slogan et le contact d'assistance de l'organisation. |
| ORG/BL/BO01/SEP04 | Consulter le compte de l'organisation. |
| ORG/BL/BO01/XEP01 | Changer le logo de l'organisation par une image téléversée. |
| ORG/BL/BO01/XEP02 | Supprimer le logo de l'organisation. |
| ORG/BL/BO01/XEP03 | Consulter la vitrine publique, sans authentification. |
| ORG/BL/BO01/XEP04 | Afficher le logo de l'organisation, sans authentification. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ORG/BL/BO01/SEP04 | ORG/BL/BO01/SEP04/NR01 | Si le compte est absent (base restaurée sans ses données de référence), il est créé avec le nom « Elite Maintenance » et sans slogan plutôt que de faire échouer l'appel ; il en va de même pour toutes les fonctionnalités du compte, y compris la vitrine publique. |
| ORG/BL/BO01/SEP02 | ORG/BL/BO01/SEP02/VR01 | Une adresse électronique non vide doit être une adresse de courriel valide. Une adresse web non vide doit commencer par `https://`, suivi d'un hôte, et ne contenir aucun espace : tout autre schéma, par exemple `javascript:`, est refusé, car chaque utilisateur ouvre cette adresse d'un clic depuis la page « À propos ». Un numéro de téléphone non vide est fait de chiffres, d'espaces, de points, de tirets et de parenthèses, précédés éventuellement du signe +. |
| ORG/BL/BO01/SEP02 | ORG/BL/BO01/SEP02/NR01 | Le nom, le slogan et les trois coordonnées du contact d'assistance (adresse électronique, adresse web, téléphone) prennent les valeurs de la demande. Une coordonnée vide ou faite seulement d'espaces efface la valeur enregistrée ; une valeur non vide est enregistrée sans ses espaces de début et de fin. |
| ORG/BL/BO01/XEP01 | ORG/BL/BO01/XEP01/VR01 | Le logo doit être une image matricielle : le type déclaré du fichier doit être `image/png`, `image/jpeg`, `image/gif` ou `image/webp` (MSG01). Le SVG est refusé, car le logo est affiché tel quel dans une page publique et un SVG peut contenir du script. |
| ORG/BL/BO01/XEP01 | ORG/BL/BO01/XEP01/PC01 | Le fichier est enregistré comme document public du compte (fonction ATT) et le compte désigne ce document comme logo. |
| ORG/BL/BO01/XEP01 | ORG/BL/BO01/XEP01/PC02 | Le logo précédent, s'il existe, est supprimé avec son fichier une fois le compte enregistré ; si l'enregistrement du compte échoue, le document téléversé est supprimé et l'organisation garde son logo. |
| ORG/BL/BO01/XEP01 | ORG/BL/BO01/XEP01/MSG01 | `error.platform.account.logoNotAnImage` : « Le logo doit être une image de l'un de ces types : `{0}` ». |
| ORG/BL/BO01/XEP02 | ORG/BL/BO01/XEP02/PC01 | Le document du logo et son fichier sont supprimés. |
| ORG/BL/BO01/XEP03 | ORG/BL/BO01/XEP03/BR01 | La vitrine ne donne que le nom, le slogan, l'identifiant du document du logo, qui sert à l'écran à forcer le rechargement d'un logo changé, et le contact d'assistance. Tout ce que contient cette réponse est public. |
| ORG/BL/BO01/XEP04 | ORG/BL/BO01/XEP04/BR01 | Le logo est servi pour être affiché dans la page (et non téléchargé), avec son type déclaré, l'interdiction pour le navigateur d'en deviner un autre, et une mise en cache publique de cinq minutes. Sans logo, il est introuvable. Seul un document dont la lecture est publique peut être servi ainsi. |

:::warning[À valider]

- Le type du logo est contrôlé sur le type déclaré par le navigateur, alors que la photo de profil
  (IDN/BL/BO01/XEP05) l'est sur le contenu du fichier, et aucune taille maximale propre au logo n'est fixée.
  Un logo WebP est accepté mais le moteur d'impression ne sait pas l'imprimer dans l'en-tête des états.
- L'adresse web du contact d'assistance est contrôlée avant le retrait de ses espaces de début et de fin, et
  « https » doit être écrit en minuscules : une adresse collée avec une espace en tête ou écrite `HTTPS://`
  est refusée au lieu d'être corrigée. L'adresse électronique n'est contrôlée que sur sa forme, et le numéro
  de téléphone que sur ses caractères : une suite de tirets est acceptée.

:::

### ORG/BL/BO02 — Site

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ORG/BL/BO02/CEP01 | Importer des sites à partir d'un classeur. |
| ORG/BL/BO02/CEP02 | Exporter des sites (écran de liste `platform.sites`). |
| ORG/BL/BO02/SEP01 | Créer un site. |
| ORG/BL/BO02/SEP02 | Modifier un site. |
| ORG/BL/BO02/SEP03 | Désactiver un site. |
| ORG/BL/BO02/SEP04 | Consulter un site. |
| ORG/BL/BO02/SEP05 | Rechercher des sites, actifs ou non. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ORG/BL/BO02/CEP01 | ORG/BL/BO02/CEP01/NR01 | Le classeur a un onglet Site de cinq colonnes : Code (clé), Name et Type (obligatoires, Type parmi ORG/BL/VD01), Address et Description. L'indicateur d'activité et la couverture par les rôles ne s'importent pas : un site désactivé ne se réactive pas par import, et les sites s'affectent aux rôles par le classeur des rôles (SEC/BL/BO03/CEP01). |
| ORG/BL/BO02/CEP01 | ORG/BL/BO02/CEP01/PC01 | Une ligne créée l'est comme en SEP01, avec le même refus en mode intra-hospitalier, l'ajout au rôle STD-PLATFORM_ADMIN et l'événement `platform.site.created` ; une ligne modifiée l'est comme en SEP02 ; une ligne en DELETE, comme en SEP03, désactive le site. |
| ORG/BL/BO02/SEP01 | ORG/BL/BO02/SEP01/VR01 | En mode intra-hospitalier (mode d'application : service de base), la création est refusée tant qu'un site actif existe (ORG/BL/BO02/SEP01/MSG01) ; un site désactivé ne compte pas, ce qui permet de refaire un site saisi par erreur. En mode centre de retraitement, le nombre de sites n'est pas limité. |
| ORG/BL/BO02/SEP01 | ORG/BL/BO02/SEP01/NR01 | Un site est créé actif. |
| ORG/BL/BO02/SEP01 | ORG/BL/BO02/SEP01/PC01 | Le site est ajouté aux sites couverts par le rôle STD-PLATFORM_ADMIN (SEC/BL/BO03), s'il existe, et à aucun autre rôle ; sans cela, aucun rôle ne couvrirait le site créé, les rôles livrés n'en couvrant aucun. |
| ORG/BL/BO02/SEP01 | ORG/BL/BO02/SEP01/PC02 | L'événement `platform.site.created` est publié dans la transaction de la création (ORG/BL/BO02/SEP01/EV01) : si sa remise échoue, la création du site est annulée, de sorte qu'un site dont la création est annulée n'ouvre aucun magasin dans le service Inventaire. L'événement peut être reçu deux fois, ce que le service Inventaire absorbe : il n'ouvre un magasin système que s'il n'existe pas. |
| ORG/BL/BO02/SEP02 | ORG/BL/BO02/SEP02/NR01 | Le nom, le type, l'adresse et la description sont modifiables ; l'indicateur d'activité ne l'est pas : un site désactivé le reste. |
| ORG/BL/BO02/SEP03 | ORG/BL/BO02/SEP03/PC01 | Le site est désactivé et non supprimé : il garde ses documents, les rôles qui le couvrent et les utilisateurs dont il est le site par défaut. |
| ORG/BL/BO02/SEP05 | ORG/BL/BO02/SEP05/NR01 | Tous les champs du site, l'indicateur d'activité et les dates de création et de modification sont filtrables ; le tri par défaut est le code. |
| ORG/BL/BO02/SEP01 | ORG/BL/BO02/SEP01/MSG01 | « Une installation intra-hospitalière n'a qu'un seul site, et il existe déjà » (`error.platform.singleSite`). |

:::warning[À valider]

- Aucune fonctionnalité, ni l'import, ne réactive un site désactivé. Un site inactif reste couvert par les
  rôles, figure dans les sites du jeton de plateforme (IDN/BL/BO01/XEP01), peut être choisi comme site par
  défaut et est accepté par les autres services ; seuls les écrans s'abstiennent de le proposer. En mode
  intra-hospitalier, désactiver le site actif permet d'en créer un autre, et les deux restent couverts et
  acceptés.
- Aucune fonctionnalité ne republie l'événement d'un site, y compris lorsqu'il reste en erreur dans la boîte
  d'envoi (service Système, fonction MSG), et la désactivation d'un site n'est pas publiée. Pendant une panne
  du service Système, aucun site ne peut être créé.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| ORG/BL/BO02/SEP01 | ORG/BL/BO02/SEP01/EV01 | `platform.site.created`, avec le code et le nom du site : publié à la création d'un site, y compris par chaque ligne créée par l'import (ORG/BL/BO02/CEP01). Consommé par le service Inventaire, qui ouvre les deux magasins système du site (magasin virtuel et magasin des articles ajoutés aux kits), sans lesquels le site ne peut ni sortir un outil ni préparer un kit. |
