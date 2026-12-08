---
title: "ATT — Pièces jointes et historique"
sidebar_label: "ATT — Pièces jointes et historique"
sidebar_position: 10
description: "Couche métier de la fonction ATT du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# ATT — Pièces jointes et historique

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Pièces jointes et historique conserve, pour tous les services, ce qu'ils rattachent à leurs
enregistrements : les **documents** (fichiers déposés) et leur contenu, les **notes** et l'**historique des
statuts**. Leur usage par un porteur est décrit dans les fonctions DOC, NOT et STA du service de base.

**L'enregistrement porteur est désigné par (service, type, identifiant)** : le nom du service qui le détient
(par exemple asset-service), son type (par exemple Asset) et son identifiant. C'est une exception délibérée à
la règle selon laquelle un service ne conserve que la clé d'affaires des enregistrements d'un autre service :
le service Plateforme ne fait que comparer cet identifiant à celui que le service propriétaire met dans son
appel ; il ne l'affiche, ne le joint ni ne le résout jamais. Une pièce jointe n'est atteinte que par son
porteur et disparaît avec lui.

**Le service qui détient l'enregistrement autorise ; le service Plateforme conserve.** Le service vérifie
l'enregistrement et le privilège de l'utilisateur, puis relaie l'appel au service Plateforme avec le jeton de
l'utilisateur ; le dépôt et le téléchargement traversent ce relais en flux, sans être tenus en mémoire. La
suppression d'un porteur et chaque changement de statut sont annoncés par un événement, que la fonction
consomme. Les privilèges `DOCUMENT_READ` et `DOCUMENT_WRITE` ne protègent que la console des documents
(AGG/BL/BO03), qui les recherche et les télécharge en lecture seule.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

Le type de magasin et l'état de la vignette d'un document sont les domaines DOC/BL/VD01 et DOC/BL/VD02 du
service de base. Les statuts d'un changement de statut sont ceux de l'énumération du porteur, conservés par
leur nom.

Spécification des domaines de valeur : sans objet.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| ATT/BL/BO01 | `Document` | Document d'un enregistrement | Aucune : (service, type et identifiant du porteur, identifiant) | — |
| ATT/BL/BO02 | `Note` | Note d'un enregistrement | Aucune : (service, type et identifiant du porteur, identifiant) | — |
| ATT/BL/BO03 | `StatusChange` | Changement de statut d'un enregistrement | Aucune : identifiant de l'événement | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### ATT/BL/BO01 — Document d'un enregistrement

Le document est l'objet DOC/BL/BO01 du service de base, conservé pour tous les services et désigné par son
porteur et son identifiant. Ce qui le décrit est fixé au dépôt : un autre contenu est un autre document. Seul
le logo du compte (ORG/BL/BO01) est en lecture publique : aucun autre document n'est servi sans
authentification.

Un fichier technique du service Plateforme (logo, photo d'un utilisateur, fichier d'un état) s'écrit en deux
temps : ses règles propres (type d'une photo, contrôle d'un modèle d'état) sont vérifiées, le document est
déposé, puis l'objet qui le désigne est enregistré. Si cet enregistrement échoue, le document déposé est
effacé ; un document auquel il succède n'est effacé qu'une fois l'enregistrement validé. Ce qui peut rester
est un document orphelin, que rien ne désigne ni ne sert.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| DOC/BL/BO01 | Document | `Document` | Objet du service de base que le document représente ; ses règles de dépôt, de téléchargement et de suppression s'appliquent. | — |
| Services de domaine | Enregistrement porteur | `DocumentCarrier` | Enregistrement auquel le document est rattaché, sans clé étrangère. Le service qui le détient vérifie son existence avant tout appel. | DOC |
| Magasin de documents | Contenu | `DocumentStoreClient` | Contenu du fichier, rangé dans le magasin configuré pour le service Plateforme (répertoire local ou compartiment S3, `elite.document.store`) sous la clé `<service>/<type>/<identifiant du porteur>/<identifiant aléatoire>.<extension>`, de sorte qu'un seul magasin sert tous les services sans collision ; la vignette prend la même clé suffixée de `-thumb.jpg`. | — |
| ORG/BL/BO01 | Compte de l'organisation | `Account` | Le logo est un document du compte, le seul dont la lecture est publique. | DOC |
| AGG/BL/BO03 | Document d'un service | `Document` | Vue de la console, qui recherche et télécharge les documents de chaque service. | — |

#### Cycle de vie

Sans objet : le document ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### ATT/BL/BO02 — Note d'un enregistrement

La note est l'objet NOT/BL/BO01 du service de base, conservé pour tous les services et désigné par son porteur
et son identifiant. Seuls son titre et son contenu changent après l'écriture : une note ne change jamais de
porteur.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| NOT/BL/BO01 | Note | `Note` | Objet du service de base que la note représente ; ses règles d'écriture et de modification s'appliquent. | — |
| Services de domaine | Enregistrement porteur | `NoteCarrier` | Enregistrement sur lequel la note est écrite, sans clé étrangère ; le service qui le détient vérifie son existence avant tout appel. | NOT |

#### Cycle de vie

Sans objet : la note ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### ATT/BL/BO03 — Changement de statut d'un enregistrement

Le changement de statut est l'objet STA/BL/BO01 du service de base, conservé pour tous les services et désigné
par l'identifiant de l'événement qui l'a annoncé. Ses statuts source et cible sont conservés par le nom du
membre de l'énumération du porteur ; la valeur du statut garde son libellé tel qu'il se lisait au moment du
choix ; son auteur et son instant sont ceux de l'événement et non ceux de son traitement. Le statut courant
d'un enregistrement, sa date et son motif restent dans le service qui le détient.

Il n'est jamais saisi par un utilisateur ni modifié : un changement inscrit par erreur se corrige par le
changement inverse, et les lignes ne disparaissent qu'avec leur porteur.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| STA/BL/BO01 | Changement de statut | `StatusChange` | Objet du service de base que la ligne représente ; le changement lui-même, ses conditions et ses effets sont ceux du service qui détient le porteur. | — |
| Services de domaine | Porteur de statut | `StatusCarrier` | Enregistrement dont le statut a changé, sans clé étrangère. | STA |
| CFG/BL/BO02/R01 | Valeur du statut | `PlatformDomainValue` | Valeur du groupe du statut cible dans le domaine système de son énumération, facultative, conservée par son texte avec son libellé et ses traductions figés au moment du choix. | — |
| Service de base | Événement | `StatusChangedEvent` | Événement publié par le service qui a changé le statut, dont la ligne reprend l'identifiant, l'acteur et l'instant. | — |

#### Cycle de vie

Sans objet : la ligne de l'historique ne porte pas de statut propre ; elle rapporte un changement de statut du
porteur.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### Règles communes de la fonction

Ces règles s'appliquent à toutes les fonctionnalités de la fonction ; elles ne sont pas répétées dans les
spécificités de chaque objet.

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Fonctionnalités des porteurs : ATT/BL/BO01, ATT/BL/BO02, ATT/BL/BO03/XEP01 | ATT/BL/VR01 | Les fonctionnalités des porteurs n'exigent qu'un appelant authentifié, sans privilège : le service qui détient le porteur a déjà vérifié l'enregistrement et le privilège de l'utilisateur. Elles ne sont jamais atteintes de l'extérieur : la passerelle ne les admet que sur un jeton de plateforme et les refuse à une session du navigateur comme à un jeton du fournisseur d'identité. |
| Fonctionnalités des porteurs : ATT/BL/BO01, ATT/BL/BO02, ATT/BL/BO03/XEP01 | ATT/BL/NR01 | Le porteur est celui que l'appel désigne. Le service Plateforme ne vérifie ni qu'il existe, ni qu'il appartient au service nommé : il ne fait que comparer. |
| Opérations sur un élément : ATT/BL/BO01, ATT/BL/BO02 | ATT/BL/VR02 | Un document ou une note atteint par un porteur doit lui appartenir ; sinon il est introuvable, comme un élément qui n'existe pas, et n'est jamais refusé, ce qui confirmerait qu'il existe ailleurs. |
| Objets du service Plateforme | ATT/BL/NR02 | Les documents, les notes et l'historique des objets du service Plateforme (contacts, sites, utilisateurs, compte, états) sont lus et écrits sur place, sous le nom platform-service, chaque appel dans sa propre transaction : un élément introuvable ne fait pas échouer la transaction de l'appelant. |
| Fonctionnalités des porteurs : ATT/BL/BO01, ATT/BL/BO02, ATT/BL/BO03/XEP01 | ATT/BL/ED01 | Un refus du service Plateforme est rendu au demandeur avec son message. Une panne du service Plateforme rend les pièces jointes et l'historique indisponibles, sans jamais rendre une liste vide, et ne touche pas les autres fonctionnalités de l'enregistrement. |

:::warning[À valider]

- Les fonctionnalités des porteurs font confiance au service appelant : tout appelant qui présente un jeton de
  plateforme peut lire, déposer ou effacer les pièces jointes de n'importe quel porteur, sans contrôle de son
  existence ni des droits de l'utilisateur. Une base d'un service de domaine restaurée sans le schéma
  platform perd ses pièces jointes, et une base platform restaurée seule garde celles d'enregistrements
  disparus.

:::

### ATT/BL/BO01 — Document d'un enregistrement

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ATT/BL/BO01/XEP01 | Déposer un document sur un porteur. Objet : DOC/BL/BO01/XEP01. |
| ATT/BL/BO01/XEP02 | Lister les documents d'un porteur. Objet : DOC/BL/BO01/XEP02. |
| ATT/BL/BO01/XEP03 | Consulter les métadonnées d'un document d'un porteur. Objet : DOC/BL/BO01/XEP03. |
| ATT/BL/BO01/XEP04 | Consulter un document d'un porteur avec son précédent et son suivant, à une position donnée. Objet : DOC/BL/BO01/XEP09. |
| ATT/BL/BO01/XEP05 | Télécharger le contenu d'un document. Objet : DOC/BL/BO01/XEP04. |
| ATT/BL/BO01/XEP06 | Télécharger la vignette d'un document. Objet : DOC/BL/BO01/XEP05. |
| ATT/BL/BO01/XEP07 | Supprimer un document d'un porteur et son contenu. Objet : DOC/BL/BO01/XEP06. |
| ATT/BL/BO01/BT01 | Effacer ce que la fonction conserve pour un porteur dont la suppression est annoncée : ses notes, ses documents et leur contenu, et son historique des statuts. |

Un document ne se modifie pas et n'est atteint que par son porteur, hormis par la console (AGG/BL/BO03) et par
la lecture publique du logo (ORG/BL/BO01/XEP04).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ATT/BL/BO01/XEP01 | ATT/BL/BO01/XEP01/NR01 | Le nom de fichier transmis à part l'emporte sur celui du fichier déposé, qu'un relais ne garde pas toujours intact lorsqu'il n'est pas en ASCII. Le nom est nettoyé et son extension en est déduite ; le nom d'origine est conservé. |
| ATT/BL/BO01/XEP01 | ATT/BL/BO01/XEP01/VR01 | Le contenu ne doit pas être vide, ne doit pas dépasser la taille maximale configurée pour le service Plateforme et doit être d'un type admis (règles de dépôt de la fonction DOC du service de base). |
| ATT/BL/BO01/XEP01 | ATT/BL/BO01/XEP01/BR01 | Le contenu est écrit dans le magasin avant la ligne, et effacé si l'enregistrement de la ligne échoue : un contenu orphelin est invisible et récupérable, alors qu'une ligne sans contenu serait un téléchargement toujours en échec. La vignette d'une image est en attente (PENDING), celle d'un autre fichier sans objet (NOT_APPLICABLE). |
| ATT/BL/BO01/XEP01 | ATT/BL/BO01/XEP01/NR02 | La lecture publique vaut faux sauf demande contraire ; seul le service Plateforme la pose, pour le logo du compte (ORG/BL/BO01/XEP01). |
| ATT/BL/BO01/XEP02 | ATT/BL/BO01/XEP02/NR01 | Un porteur sans document donne une liste vide. |
| ATT/BL/BO01/XEP04 | ATT/BL/BO01/XEP04/NR01 | La position 0 désigne le document le plus récent ; la réponse donne aussi le nombre de documents du porteur. |
| ATT/BL/BO01/XEP05, XEP06 | ATT/BL/BO01/XEP05/NR01 | Le contenu est rendu en pièce jointe, jamais pour affichage, sous un nom de fichier qui garde les caractères non ASCII. Une vignette qui n'a pas encore été produite est introuvable. |
| ATT/BL/BO01/XEP07 | ATT/BL/BO01/XEP07/PC01 | La ligne est effacée, puis le contenu et la vignette ; un échec du magasin est seulement journalisé : le document a disparu pour tous ses lecteurs. |
| ATT/BL/BO01/BT01 | ATT/BL/BO01/BT01/ED01 | L'événement `platform.carrier.deleted` est publié par chaque service, dans la transaction de la suppression, lorsque l'application supprime un enregistrement porteur de documents, de notes ou d'un statut, objets du service Plateforme compris ; il désigne le porteur par (service, type, identifiant). |
| ATT/BL/BO01/BT01 | ATT/BL/BO01/BT01/BR01 | Le traitement est attribué à l'acteur système KAFKA. Il est idempotent : un événement reçu une seconde fois ne trouve rien à effacer. Les notes, les lignes des documents et l'historique des statuts sont effacés dans une seule transaction, puis le contenu des documents ; un échec du magasin est seulement journalisé, comme le nombre d'éléments effacés. Une pièce jointe survit donc à son porteur le temps de l'événement, sans que rien la lise entre-temps. |
| ATT/BL/BO01/BT01 | ATT/BL/BO01/BT01/BR02 | Un traitement en échec est retenté avec un délai croissant, puis l'événement part sur le topic `platform.carrier.deleted.DLT`, comme pour les autres événements que consomme le service (NTF/BL/BO02/BT01/BR04). |

:::warning[À valider]

- Une suppression faite en masse ou directement en base n'est pas annoncée, et les pièces jointes du porteur
  restent alors sans être jamais lues ni effacées. Un document déposé dont l'objet désignant n'a pas été
  enregistré, ou dont le contenu n'a pas pu être effacé, laisse un contenu orphelin que rien ne récupère ;
  faut-il un traitement de nettoyage ?

:::

### ATT/BL/BO02 — Note d'un enregistrement

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ATT/BL/BO02/XEP01 | Écrire une note sur un porteur. Objet : NOT/BL/BO01/XEP01. |
| ATT/BL/BO02/XEP02 | Lister les notes d'un porteur. Objet : NOT/BL/BO01/XEP02. |
| ATT/BL/BO02/XEP03 | Consulter une note d'un porteur. Objet : NOT/BL/BO01/XEP03. |
| ATT/BL/BO02/XEP04 | Consulter une note d'un porteur avec sa précédente et sa suivante, à une position donnée. Objet : NOT/BL/BO01/XEP06. |
| ATT/BL/BO02/XEP05 | Modifier le titre et le contenu d'une note. Objet : NOT/BL/BO01/XEP04. |
| ATT/BL/BO02/XEP06 | Supprimer une note. Objet : NOT/BL/BO01/XEP05. |

Les notes d'un porteur disparaissent avec lui (ATT/BL/BO01/BT01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ATT/BL/BO02/XEP01, XEP05 | ATT/BL/BO02/XEP01/VR01 | Le titre et le contenu sont contrôlés comme dans la fonction NOT du service de base : un contenu est obligatoire. |
| ATT/BL/BO02/XEP01 | ATT/BL/BO02/XEP01/NR01 | L'auteur est l'utilisateur du jeton (code de son contact) ; l'auteur de la dernière modification reste vide. |
| ATT/BL/BO02/XEP02, XEP04 | ATT/BL/BO02/XEP02/NR01 | Les notes sont rendues les plus récentes d'abord ; la position 0 de la fenêtre désigne la plus récente. |
| ATT/BL/BO02/XEP05 | ATT/BL/BO02/XEP05/NR01 | Seuls le titre et le contenu changent ; l'auteur de la dernière modification est l'utilisateur du jeton. |

### ATT/BL/BO03 — Changement de statut d'un enregistrement

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ATT/BL/BO03/XEP01 | Lister l'historique des statuts d'un porteur. Objet : STA/BL/BO01/XEP03. |
| ATT/BL/BO03/BT01 | Inscrire un changement de statut annoncé par un service. |

Aucun changement de statut n'est saisi, modifié ni effacé à la demande ; l'historique d'un porteur disparaît
avec lui (ATT/BL/BO01/BT01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ATT/BL/BO03/XEP01 | ATT/BL/BO03/XEP01/NR01 | L'historique est trié par date d'effet décroissante, puis par instant d'inscription décroissant. |
| ATT/BL/BO03/XEP01 | ATT/BL/BO03/XEP01/ED01 | Les services lisent l'historique avec le jeton de l'utilisateur, après avoir vérifié le porteur : une panne du service Plateforme met le panneau de l'historique en erreur, sans jamais le rendre vide. |
| ATT/BL/BO03/BT01 | ATT/BL/BO03/BT01/ED01 | L'événement `platform.status.changed` est publié par chaque service, dans la transaction du changement de statut (fonction STA du service de base), sous la clé du porteur, de sorte que les changements d'un même porteur restent dans l'ordre. Un changement annulé n'est jamais annoncé. |
| ATT/BL/BO03/BT01 | ATT/BL/BO03/BT01/BR01 | Un événement dont l'identifiant est déjà inscrit est ignoré : chaque changement est inscrit une seule fois, même reçu plusieurs fois. Le traitement est attribué à l'acteur système KAFKA, mais la ligne garde l'acteur et l'instant de l'événement. |
| ATT/BL/BO03/BT01 | ATT/BL/BO03/BT01/PC01 | Une ligne est créée sous l'identifiant de l'événement, que le service a déjà rendu en réponse au changement : sa réponse désigne ainsi la ligne qui existera. Le changement n'apparaît dans l'historique que quelques secondes après avoir été fait (délai de remise des événements, service Système, fonction MSG), davantage pendant une indisponibilité du courtier ou du service Plateforme ; l'application web garde une minute les changements qu'elle vient de faire, pour les montrer dans le panneau des statuts entre-temps. |

:::warning[À valider]

- L'historique est différé, et une installation dont le courtier ou le service Plateforme est arrêté accumule
  des changements qui ne sont pas encore listés ; ce délai est-il acceptable ? Pendant une panne du service
  Système, tout changement de statut et toute suppression d'un porteur sont refusés, dans tous les services.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. Elle consomme les événements `platform.carrier.deleted` (ATT/BL/BO01/BT01) et `platform.status.changed` (ATT/BL/BO03/BT01). |
