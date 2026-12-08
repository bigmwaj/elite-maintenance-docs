---
title: "CTC — Contacts"
sidebar_label: "CTC — Contacts"
sidebar_position: 3
description: "Couche métier de la fonction CTC du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# CTC — Contacts

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

Un **contact** est une personne ou une entreprise avec laquelle l'organisation est en relation : le chargé de
compte d'un fournisseur, une entreprise sous-traitante, un inspecteur, un employé. Il est la référence
commune des autres services, qui le désignent par son code.

Un **utilisateur** (SEC/BL/BO01) est le compte d'accès d'un contact : un contact a au plus un compte, et le
code du contact est l'identifiant de l'utilisateur dans toute la plateforme, y compris comme auteur des
écritures.

Le contact peut être classé, porte des documents et des notes, s'importe par classeur et s'imprime, en fiche
et en liste, depuis ses écrans (vue `platform.contacts`).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| CTC/BL/VD01 | `ContactType` | Type de contact |
| CTC/BL/VD02 | `Title` | Civilité |
| CTC/BL/VD03 | `Sex` | Sexe |

### CTC/BL/VD01 — Type de contact

| Code | Description |
|---|---|
| PERSON | Personne : civilité, prénom et nom obligatoires ; sexe, adresse et téléphone personnels possibles. |
| COMPANY | Entreprise : raison sociale obligatoire ; ni nom de personne, ni sexe, ni coordonnées personnelles. |

### CTC/BL/VD02 — Civilité

| Code | Description |
|---|---|
| MR | Monsieur. |
| MRS | Madame. |
| MS | Madame, sans indication d'état civil. |
| DR | Docteur. |
| PROF | Professeur. |
| ENG | Ingénieur. |

### CTC/BL/VD03 — Sexe

| Code | Description |
|---|---|
| MALE | Masculin. |
| FEMALE | Féminin. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| CTC/BL/BO01 | `Contact` | Contact | code | DOC, CLS, SEQ, IMP, NOT |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### CTC/BL/BO01 — Contact

Le contact est identifié par son code, saisi par l'utilisateur ou généré à partir de la séquence du contact
(préfixe CTC, six chiffres), unique et numéroté sur l'ensemble des contacts. Les contacts des comptes
techniques livrés avec la plateforme (SUPERUSER, SYSADMIN, INTADMIN) ont des codes hors séquence, car ces
codes sont aussi les identifiants de ces comptes.

Le **type** (CTC/BL/VD01) détermine les informations que porte le contact ; une personne et une entreprise
ont toutes deux un courriel, une adresse et un téléphone professionnels, et une personne peut porter le nom
de l'entreprise pour laquelle elle travaille. Le type est fixé à la création, comme le code : en changer
effacerait en silence le nom, le sexe et les coordonnées personnelles.

Le **nom affiché** n'est pas enregistré : c'est la raison sociale pour une entreprise, et « Nom, Prénom » pour
une personne (une seule partie si l'autre manque) ; il ne peut donc être ni filtré ni trié. Le **courriel**
n'est ni obligatoire ni unique : une boîte partagée peut appartenir à une entreprise et à la personne qui y
répond. Il sert cependant à lier un compte du fournisseur d'identité à un utilisateur lors de sa première
connexion (IDN/BL/BO01/XEP01).

Le contact est classé, dans chaque système de classification, sous au plus une classification par racine,
avec les valeurs des attributs que définissent ces classifications et le libellé de chaque branche (service
de base, fonction CLS). Il n'a pas d'indicateur d'activité : il est supprimé définitivement.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Capacité CLS | Classement | `ClassificationRef`, `AttributeValue` | Classifications du contact et valeurs de leurs attributs. | — |
| SEC/BL/BO01 | Utilisateur | `AppUser` | Compte d'accès du contact, s'il en a un ; l'utilisateur reprend le code du contact. | DOC, CLS, IMP |
| Service Achats | Fournisseur, demande d'achat | — | Fournisseur rattaché au contact par son code, qui doit être une entreprise ; demandeur d'une demande d'achat, vérifié à l'approbation. | — |
| Service Main-d'œuvre | Travailleur | — | Travailleur rattaché au contact par son code. | — |
| Service Inventaire | Outil, demande d'entrée d'outils | — | Fournisseur de l'outil ou de la livraison, par le code du contact, qui doit être une entreprise. L'outil conserve aussi le nom de son fournisseur et celui de son propriétaire, copiés quand le code change, à défaut le code. | — |
| Mise à disposition commune (DSP), service Mise à disposition avancée (DSA) | Demande de mise à disposition, tâche (DSP) ; ordre de transfert, groupage, tournée (DSA) | — | Requérant de la demande, contact pour qui elle est faite et responsable d'une tâche (DSP), agent mobile prévu et réel de l'ordre de transfert, du groupage et de la tournée (DSA), par le code du contact ; le nom du contact est copié quand le code est écrit. | — |

#### Cycle de vie

Sans objet : le contact ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### CTC/BL/BO01 — Contact

#### Vue d'ensemble

| Ref | Description |
|---|---|
| CTC/BL/BO01/CEP01 | Importer des contacts à partir d'un classeur. |
| CTC/BL/BO01/CEP02 | Exporter des contacts (écran de liste `platform.contacts`). |
| CTC/BL/BO01/SEP01 | Créer un contact, avec ses classements et ses valeurs d'attributs. |
| CTC/BL/BO01/SEP02 | Modifier un contact. |
| CTC/BL/BO01/SEP03 | Supprimer un contact. |
| CTC/BL/BO01/SEP04 | Consulter un contact, ou seulement ses valeurs d'attributs. |
| CTC/BL/BO01/SEP05 | Rechercher des contacts. |

Une personne qui a un compte modifie aussi une partie de son propre contact depuis son profil
(IDN/BL/BO01/XEP03).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| CTC/BL/BO01/CEP01 | CTC/BL/BO01/CEP01/NR01 | Le classeur a un onglet Contact : Code (clé), Contact Type (obligatoire), Title, First Name, Last Name, Sex, Company Name, Email, Work Address, Home Address, Work Phone, Home Phone. Les classements et les valeurs d'attributs ne s'importent pas. |
| CTC/BL/BO01/CEP01 | CTC/BL/BO01/CEP01/NR02 | Une ligne créée l'est comme en SEP01, sans aucun classement. Une ligne modifiée l'est comme en SEP02, en gardant les classements et les valeurs d'attributs du contact ; un type différent de celui du contact est ignoré sans message. |
| CTC/BL/BO01/CEP01 | CTC/BL/BO01/CEP01/PC01 | Une ligne en DELETE, comme en SEP03, supprime le contact, avec le même refus pour un contact qui a un compte. |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/VR01 | Une personne doit avoir une civilité, un prénom et un nom ; chaque information manquante est signalée par son propre message (MSG01 à MSG03). Un prénom ou un nom fait seulement d'espaces est considéré comme manquant. |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/VR02 | Une entreprise doit avoir une raison sociale (MSG04). |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/NR01 | Les informations qui ne concernent pas le type sont effacées : civilité, prénom, nom, sexe, adresse et téléphone personnels pour une entreprise. La raison sociale est conservée pour une personne. |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/NR02 | Les textes sont débarrassés de leurs espaces de début et de fin ; une valeur vide est enregistrée comme absente. |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/MSG01 | `error.platform.contact.titleRequired` : « Le titre est requis pour un contact de type personne ». |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/MSG02 | `error.platform.contact.firstNameRequired` : « Le prénom est requis pour un contact de type personne ». |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/MSG03 | `error.platform.contact.lastNameRequired` : « Le nom est requis pour un contact de type personne ». |
| CTC/BL/BO01/SEP01 | CTC/BL/BO01/SEP01/MSG04 | `error.platform.contact.companyNameRequired` : « Le nom de l'entreprise est requis pour un contact de type entreprise ». |
| CTC/BL/BO01/SEP02 | CTC/BL/BO01/SEP02/NR01 | Le type reçu est ignoré : les règles CTC/BL/BO01/SEP01/VR01, VR02, NR01 et NR02 s'appliquent au type enregistré. Toutes les autres informations, classements et valeurs d'attributs compris, prennent les valeurs de la demande. |
| CTC/BL/BO01/SEP02 | CTC/BL/BO01/SEP02/PC01 | La modification d'un contact qui a un compte utilisateur remet à faux l'indicateur de synchronisation de ce compte (SEC/BL/BO01/SEP04/NR02), dans la même transaction. |
| CTC/BL/BO01/SEP03 | CTC/BL/BO01/SEP03/VR01 | Un contact qui a un compte utilisateur (SEC/BL/BO01) ne peut pas être supprimé. |
| CTC/BL/BO01/SEP03 | CTC/BL/BO01/SEP03/PC01 | Le contact est supprimé définitivement, avec ses classements et ses valeurs d'attributs. |
| CTC/BL/BO01/SEP03 | CTC/BL/BO01/SEP03/PC02 | La suppression est annoncée par l'événement `platform.carrier.deleted`, publié dans la même transaction ; les documents et les notes du contact sont supprimés à sa réception (ATT/BL/BO01/BT01). |
| CTC/BL/BO01/SEP05 | CTC/BL/BO01/SEP05/NR01 | Toutes les informations enregistrées du contact, son identifiant et ses dates de création et de modification sont filtrables. Le tri par défaut est le code. |
| CTC/BL/BO01/SEP05 | CTC/BL/BO01/SEP05/NR02 | La liste accepte aussi la recherche avancée par classification et par valeur d'attribut, non triable, qui vaut également pour les requêtes enregistrées, les widgets, les exports et les états (service de base, fonctions CLS et QRY). |

:::warning[À valider]

- Un contact est supprimé définitivement sans vérifier qu'un autre service le référence par son code ni qu'il
  figure comme auteur d'écritures ; son code peut alors être réattribué. Les noms que l'outil, la Mise à
  disposition commune (DSP) et le service Mise à disposition avancée (DSA) copient à côté du code ne suivent
  pas un changement de nom du contact.
- À l'import, un type de contact différent du type enregistré est ignoré sans message et la ligne est déclarée
  modifiée. Les contacts des comptes techniques livrés (SUPERUSER, SYSADMIN, INTADMIN) sont des personnes
  sans civilité ni prénom : leur modification, y compris depuis le profil, exige de saisir ces deux
  informations.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
