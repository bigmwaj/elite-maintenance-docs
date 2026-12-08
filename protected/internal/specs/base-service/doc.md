---
title: "DOC — Documents"
sidebar_label: "DOC — Documents"
sidebar_position: 2
description: "Couche métier de la fonction DOC du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# DOC — Documents

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Un **document** est un fichier rattaché à un enregistrement d'un service : la fiche technique d'un article, le
plan d'un site, le bon de livraison d'une réception. L'enregistrement est son **porteur**, désigné par le nom
du service qui le détient, son type et son identifiant ; le porteur d'un module hébergé est désigné par le nom
du module (onglet principal, Module hébergé).

Le service qui détient le porteur **autorise, puis relaie** : les fonctionnalités des documents sont offertes
sous le porteur et en prennent les privilèges, et chaque demande est transmise au service Plateforme, qui
conserve les documents de tous les services (Plateforme, ATT).

Un document est fixé au dépôt : changer un fichier revient à déposer un autre document et à supprimer le
premier.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| DOC/BL/VD01 | `DocumentStorageType` | Type de magasin de documents |
| DOC/BL/VD02 | `ThumbnailStatus` | État de la vignette |

### DOC/BL/VD01 — Type de magasin de documents

| Code | Description |
|---|---|
| LOCAL | Répertoire local ou monté. |
| AWS_S3 | Compartiment S3 ou compatible S3. |

### DOC/BL/VD02 — État de la vignette

| Code | Description |
|---|---|
| NOT_APPLICABLE | Le document n'est pas une image : aucune vignette n'est attendue. |
| PENDING | Image en attente de vignette. |
| GENERATED | Vignette produite. |
| FAILED | La production de la vignette a échoué ; elle n'est pas retentée. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| DOC/BL/BO01 | `Document` | Document | Aucune : désigné par son identifiant | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### DOC/BL/BO01 — Document

Le document associe à son porteur un fichier, décrit par ses métadonnées (nom assaini et nom d'origine, type,
taille, empreinte, titre et description facultatifs, auteur, date de dépôt) ; le contenu est rangé à part,
dans un magasin de documents dont le type est noté sur le document. Le lien au porteur est une simple
désignation : le service Plateforme compare le porteur d'une demande à celui du document sans l'interpréter.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Services de domaine | Enregistrement porteur | `DocumentCarrier` | Enregistrement auquel le document est rattaché. Chaque service déclare les types d'enregistrements qui portent des documents. | DOC |
| Service de base | Relais des documents | `CarrierDocuments` | Composant commun à tous les services : il vérifie le type et l'existence du porteur, puis transmet la demande au service Plateforme avec le jeton, la langue et l'identifiant de corrélation de l'utilisateur. Le fichier transite sans être gardé en mémoire. | — |
| Service Plateforme | Stockage des documents | `DocumentService` | Conserve les métadonnées et le contenu, et applique les règles de dépôt, de lecture et de suppression. | — |
| Service de base | Fenêtre de consultation | `ItemWindow` | Document affiché, avec le précédent, le suivant, sa position et le nombre de documents du porteur. Commune aux documents et aux notes (NOT/BL/BO01/XEP06). | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Ces fonctionnalités sont offertes sous chaque enregistrement porteur, dans tout service qui branche la
capacité ; les spécifications des services de domaine n'en répètent pas les règles.

### DOC/BL/BO01 — Document

#### Vue d'ensemble

| Ref | Description |
|---|---|
| DOC/BL/BO01/XEP01 | Déposer un document sur un enregistrement, avec un titre et une description facultatifs. |
| DOC/BL/BO01/XEP02 | Lister les documents d'un enregistrement. |
| DOC/BL/BO01/XEP03 | Consulter les métadonnées d'un document d'un enregistrement. |
| DOC/BL/BO01/XEP09 | Consulter un document d'un enregistrement à une position donnée, avec son précédent et son suivant (fenêtre de consultation). |
| DOC/BL/BO01/XEP04 | Télécharger le contenu d'un document. |
| DOC/BL/BO01/XEP05 | Télécharger la vignette d'un document. |
| DOC/BL/BO01/XEP06 | Supprimer un document et son contenu. |
| DOC/BL/BO01/XEP08 | Lister les types d'enregistrements du service qui peuvent porter des documents. |

Un document ne se modifie pas. La recherche des documents hors de leur porteur appartient à la console du
service Plateforme.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| DOC/BL/BO01/XEP01, XEP02, XEP09 | DOC/BL/BO01/XEP01/VR01 | Le type de porteur doit être déclaré dans le service et le porteur doit exister ; sinon la demande est refusée (type de porteur inconnu, ou porteur introuvable). Ce contrôle est fait par le service qui détient le porteur, avant tout appel au service Plateforme, qui applique les autres règles du dépôt. |
| DOC/BL/BO01/XEP01 | DOC/BL/BO01/XEP01/VR02 | Le fichier ne doit pas être vide. |
| DOC/BL/BO01/XEP01 | DOC/BL/BO01/XEP01/VR03 | La taille du fichier est limitée par la taille maximale configurée dans le service Plateforme (25 Mo par défaut) ; le message cite la limite et la taille reçue. Au-delà de la limite du serveur (30 Mo par défaut), la demande est refusée avant d'atteindre le service. |
| DOC/BL/BO01/XEP01 | DOC/BL/BO01/XEP01/VR04 | Le type MIME doit figurer dans la liste des types autorisés du service Plateforme (types exacts ou génériques comme `image/*`) ; une liste vide, valeur livrée, accepte tous les types. |
| DOC/BL/BO01/XEP01 | DOC/BL/BO01/XEP01/NR01 | Le nom du fichier est assaini : sans chemin, sans caractères interdits ni points initiaux, 255 caractères au maximum, « document » s'il ne reste rien. Le nom d'origine est conservé à part et arrive intact même s'il n'est pas ASCII. L'extension est mise en minuscules (20 caractères au maximum, sinon aucune) ; un type MIME absent vaut `application/octet-stream`. |
| DOC/BL/BO01/XEP01 | DOC/BL/BO01/XEP01/PC01 | Le contenu est écrit dans le magasin du service Plateforme, puis les métadonnées sont enregistrées avec l'empreinte SHA-256 ; si l'enregistrement échoue, le contenu écrit est effacé du magasin. |
| DOC/BL/BO01/XEP01 | DOC/BL/BO01/XEP01/PC02 | Une image est mise en attente de vignette (PENDING) ; tout autre fichier est marqué NOT_APPLICABLE. |
| DOC/BL/BO01/XEP09 | DOC/BL/BO01/XEP09/NR01 | Les documents sont rangés par date de dépôt décroissante, l'identifiant départageant deux dépôts de même date ; la position part de 0, le dernier dépôt, et vaut 0 par défaut. Une position au-delà du dernier document rend le dernier, une position négative le premier, si bien qu'une visionneuse retombe toujours sur un document existant. Un porteur sans document rend une fenêtre vide : aucun document, position 0, total 0. |
| DOC/BL/BO01/XEP09 | DOC/BL/BO01/XEP09/BR01 | La fenêtre donne les métadonnées du document à la position retenue, celles du précédent (aucun pour le premier) et du suivant (aucun pour le dernier), la position retenue et le nombre total de documents du porteur. |
| DOC/BL/BO01/XEP03, XEP04, XEP05, XEP06 | DOC/BL/BO01/XEP03/VR01 | Le document doit appartenir au porteur de la demande (même service, même type, même identifiant) ; sinon il est introuvable. Cette comparaison est faite par le service Plateforme ; le service qui détient le porteur ne vérifie pas lui-même le porteur. |
| DOC/BL/BO01/XEP04, XEP05 | DOC/BL/BO01/XEP04/NR01 | Le fichier est toujours servi en pièce jointe, jamais affiché dans le navigateur, sous son nom assaini (encodé selon la RFC 6266 pour les caractères non ASCII). Si le magasin ne peut pas le servir, la demande échoue. |
| DOC/BL/BO01/XEP05 | DOC/BL/BO01/XEP05/VR01 | Un document sans vignette produite répond « introuvable ». |
| DOC/BL/BO01/XEP06 | DOC/BL/BO01/XEP06/PC01 | Le service Plateforme supprime les métadonnées, puis le contenu et la vignette ; si le magasin refuse, l'échec est journalisé et la suppression du document est maintenue. |
| DOC/BL/BO01/XEP08 | DOC/BL/BO01/XEP08/NR01 | Sont listés tous les types porteurs du service, avec le nom du service. Un service qui héberge un module ne liste que ses propres types ; le module liste les siens, sous son préfixe et avec son nom. La fonctionnalité est fournie par le service de base, sans code dans le service, qui peut lui substituer la sienne. |
| XEP01 à XEP06, XEP09 | DOC/BL/ED01 | La réponse du service Plateforme est relayée : « introuvable » et un refus d'accès restent tels quels, tout autre refus est rendu avec la phrase du service Plateforme, déjà dans la langue de l'utilisateur ; une absence de réponse ou une erreur du service Plateforme est signalée comme une indisponibilité. Une liste n'est jamais rendue vide à la place d'une erreur, et une écriture n'est pas retentée. Le porteur lui-même reste consultable et modifiable pendant une panne du service Plateforme. |
| Suppression d'un porteur (services de domaine) | DOC/BL/PC01 | La suppression d'un enregistrement qui porte des documents, des notes ou un statut est annoncée par le service de base, sans code dans le service : l'événement DOC/BL/EV01 est publié avec la transaction de la suppression (OBX/BL/BO01/XEP01), et une suppression annulée n'annonce rien. Une suppression en masse par requête n'est pas vue : elle doit publier l'événement elle-même. Une désactivation conserve les documents. |

:::warning[À valider]

- Aucun traitement ne produit les vignettes, alors que les images restent en attente (PENDING) ; un document
  déposé ne peut être ni renommé ni titré après coup.
- La fenêtre de consultation (XEP09) suit toujours la date de dépôt décroissante, quel que soit le tri demandé
  à la liste (XEP02) : un écran qui trie sa liste autrement parcourt-il les documents dans un autre ordre que
  celui qu'il affiche ?
- Un document survit à son porteur le temps que l'événement `platform.carrier.deleted` soit traité, et
  indéfiniment après une suppression en masse par requête. Une panne du service Plateforme rend indisponibles
  les documents de tous les services.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| Suppression d'un porteur (DOC/BL/PC01) | DOC/BL/EV01 | `platform.carrier.deleted`, publié à la suppression d'un enregistrement qui porte des documents, des notes ou un statut ; il désigne le porteur par son service, son type et son identifiant. Consommé par le service Plateforme, qui supprime les documents (contenu et vignette compris), les notes et l'historique des statuts du porteur ; une seconde réception est sans effet. |
