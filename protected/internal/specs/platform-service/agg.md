---
title: "AGG — Agrégations inter-services"
sidebar_label: "AGG — Agrégations inter-services"
sidebar_position: 9
description: "Couche métier de la fonction AGG du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# AGG — Agrégations inter-services

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Agrégations inter-services est la console qui administre **depuis un seul écran, pour tous les
services**, les configurations de séquence (SEQ/BL/BO01) et les documents (ATT/BL/BO01) que le service
Plateforme conserve. Elle émet aussi, pour les services, le prochain numéro de chaque séquence et enregistre
les définitions qu'ils déclarent.

La console comprend deux écrans :

- **Séquences** : la liste des configurations de séquence de tous les services et la modification d'une
  configuration. Pour un type numéroté par site, chaque site qui a déjà reçu un code a sa propre ligne, à côté
  de la définition (fonction SEQ du service de base). L'application web regroupe les lignes par service et par
  type et montre le prochain code que la séquence émettra.
- **Documents** : la recherche des documents d'un service choisi, éventuellement pour un seul type
  d'enregistrement porteur, et leur téléchargement. Cet écran est en lecture seule : un document est déposé
  et supprimé sur l'enregistrement qui le porte (fonction ATT). Pour le service Plateforme, les fichiers des
  états (fonction RPT), le logo du compte et les photos des utilisateurs y figurent aussi, sous les porteurs
  Report, Account et AppUser.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| AGG/BL/VD01 | `BusinessService` | Service métier interrogé |

### AGG/BL/VD01 — Service métier interrogé

| Code | Description |
|---|---|
| workforce-service | Service Main-d'œuvre (WFC), préfixe workforce. |
| inventory-service | Service Inventaire (INV), préfixe inventory. |
| asset-service | Service Actifs (AST), préfixe asset. |
| maintenance-service | Service Maintenance (MNT), préfixe maintenance. |
| procurement-service | Service Achats (PRC), préfixe procurement. |
| common-dispatch | Mise à disposition commune (DSP), préfixe common-dispatch. Bibliothèque sans entrée propre dans l'annuaire de services : le service Plateforme l'appelle chez le service de mise à disposition du mode, qui l'héberge. |
| advanced-dispatch-service | Service Mise à disposition avancée (DSA), préfixe advanced-dispatch. Déployé en mode centre de retraitement seulement. |
| standard-dispatch-service | Service Mise à disposition standard (DSS), préfixe standard-dispatch. Déployé en mode intra-hospitalier seulement. |
| reprocessing-service | Service Retraitement (RPR), préfixe reprocessing. |

Le code est le nom sous lequel le service Plateforme classe les enregistrements et les privilèges du service :
son nom dans l'annuaire de services, sauf pour common-dispatch, nom propre de la bibliothèque hébergée. Le
préfixe est celui des clés de vue des écrans du service. La console accepte aussi platform-service, qui
désigne le service Plateforme lui-même, traité sur place. La même liste, avec platform-service, est celle des
services qu'un widget peut lire (TDB/BL/BO02/SEP01/VR01) et des préfixes de vue dont la fonction SHR conserve
les requêtes et les exports. Le service Système ne figure pas dans cette liste : la console ne l'interroge
pas.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| AGG/BL/BO02 | `SeedConfig` | Configuration de séquence d'un service | (service, entityName, siteCode) | — |
| AGG/BL/BO03 | `Document` | Document d'un service | Aucune : (service, identifiant) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

Le service propriétaire fait partie de la désignation des deux objets.

### AGG/BL/BO02 — Configuration de séquence d'un service

Objet : SEQ/BL/BO01. La configuration de séquence est désignée par le service qui l'utilise, le type
d'enregistrement dont elle génère les codes et, pour la séquence d'un site, le code du site ; la ligne sans
site est la définition. La console ne la crée ni ne la supprime : la définition est enregistrée au démarrage
du service qui la déclare (AGG/BL/BO02/XEP02), ou à défaut à la première demande d'un code, et la séquence
d'un site à la première génération d'un code pour ce site (AGG/BL/BO02/XEP01).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEQ/BL/BO01 | Configuration de séquence | `SeedConfig` | Objet du service de base que la ligne représente. | — |
| AGG/BL/VD01 | Service | `BusinessService` | Service qui utilise la configuration, ou platform-service. | — |
| ORG/BL/BO02 | Site | `Site` | Site de la séquence, pour un type numéroté par site ; aucun pour la définition et pour un type numéroté sur l'ensemble de ses enregistrements. | SEQ |
| Services de domaine | Type d'enregistrement | `@SeedField` | Type dont le code est généré par la séquence, déclaré par le service qui le détient (AGG/BL/BO02/XEP02). | SEQ |
| Service de base | Génération du code | `SeedCodeGenerator` | Composant de chaque service qui demande le prochain numéro (AGG/BL/BO02/XEP01). | — |

#### Cycle de vie

Sans objet : la configuration de séquence ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### AGG/BL/BO03 — Document d'un service

Objet : ATT/BL/BO01, dont le document de la console est une vue. Il est désigné par le service qui détient
son enregistrement porteur et par son identifiant.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| ATT/BL/BO01 | Document | `Document` | Objet conservé par la fonction ATT que la vue représente. | — |
| AGG/BL/VD01 | Service | `BusinessService` | Service qui détient le porteur du document, ou platform-service. | — |
| Services de domaine | Type porteur de documents | `DocumentCarrierResponse` | Types d'enregistrements qui peuvent porter des documents, que seul chaque service connaît ; ils alimentent les choix du service et du type de l'écran de recherche. | DOC |

#### Cycle de vie

Sans objet : le document ne porte pas de statut.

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
| Séquences et documents : AGG/BL/BO02/SEP02, SEP04, SEP05 ; AGG/BL/BO03/SEP05, XEP01 | AGG/BL/NR02 | Les configurations de séquence et les documents de tous les services sont lus et modifiés sur place, sans appel à un autre service et sans contrôle du nom du service contre la liste AGG/BL/VD01 ; seul le service Plateforme vérifie le privilège de la famille (SEED_CONFIG, DOCUMENT, classées sous common). |
| Appels aux services : AGG/BL/BO03/XEP02 | AGG/BL/ED01 | L'appel transmet le jeton et la langue de l'utilisateur : le service appelé applique ses propres règles d'accès, et ses messages reviennent dans cette langue. Un refus du service appelé (droit manquant, élément introuvable, règle métier) est rendu tel quel, avec son message ; sans message, « The owning service rejected the request: `<motif>` ». Une erreur interne du service appelé est rendue comme une erreur de passerelle, de même qu'un service injoignable (« The owning service could not be reached »). Le délai de connexion est de 2 secondes et le délai de réponse de 10 secondes, par défaut ; aucun appel n'est retenté. |
| Liste de synthèse : AGG/BL/BO03/XEP02 | AGG/BL/ED02 | Les services de la liste AGG/BL/VD01 sont interrogés en parallèle ; l'attente est celle du service le plus lent, dans la limite des délais de AGG/BL/ED01. Un service qui ne répond pas, qui répond par une erreur ou qui refuse l'accès est omis de la liste (l'échec est seulement journalisé) : la liste est rendue sans erreur, avec les réponses des autres services et celle du service Plateforme. Le service de mise à disposition de l'autre mode, absent de l'installation, est ainsi toujours omis. |

:::warning[À valider]

- Une liste de synthèse ne signale pas à l'utilisateur qu'un service a été omis (AGG/BL/ED02) : une liste
  incomplète ne se distingue pas d'une liste complète. Le service de mise à disposition de l'autre mode est
  interrogé, et son échec journalisé, à chaque liste de synthèse : faut-il l'écarter selon le mode
  d'application ? Les messages d'indisponibilité ou de refus sans détail d'un service appelé (AGG/BL/ED01) ne
  sont pas traduits.

:::

### AGG/BL/BO02 — Configuration de séquence d'un service

#### Vue d'ensemble

| Ref | Description |
|---|---|
| AGG/BL/BO02/SEP02 | Modifier une configuration de séquence d'un service. Objet : SEQ/BL/BO01/SEP02. |
| AGG/BL/BO02/SEP04 | Consulter une configuration de séquence d'un service. Objet : SEQ/BL/BO01/SEP04. |
| AGG/BL/BO02/SEP05 | Lister les configurations de séquence de tous les services, définitions et séquences des sites. Objet : SEQ/BL/BO01/SEP05. |
| AGG/BL/BO02/XEP01 | Émettre le prochain numéro d'une séquence pour le service qui le demande (appel interne). Objet : SEQ/BL/BO01/XEP01. |
| AGG/BL/BO02/XEP02 | Enregistrer les définitions de séquence que déclare un service à son démarrage (appel interne). Objet : SEQ/BL/BO01/BT01. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| AGG/BL/BO02/SEP02, SEP04 | AGG/BL/BO02/SEP02/VR01 | La configuration doit appartenir au service nommé par la demande ; sinon elle est introuvable, comme une configuration qui n'existe pas. |
| AGG/BL/BO02/SEP02 | AGG/BL/BO02/SEP02/NR01 | Seuls le préfixe, la longueur et le dernier numéro émis sont modifiés ; le service, le type et le site de la configuration, qui forment sa clé, ne changent jamais et sont ignorés sans erreur (SEQ/BL/BO01/SEP02/NR01 et NR02). |
| AGG/BL/BO02/SEP05 | AGG/BL/BO02/SEP05/BR01 | La liste réunit toutes les configurations conservées, triées par service, par type d'enregistrement, puis par site, la définition sans site en tête ; un tri demandé est ignoré. |
| AGG/BL/BO02/XEP01, XEP02 | AGG/BL/BO02/XEP01/VR01 | Ces appels internes sont ouverts sans jeton à tout appelant qui atteint le service Plateforme, car des codes sont aussi générés sans utilisateur (génération des bons de travail préventifs) ; la passerelle les refuse à tous, et le service Plateforme n'est joignable que depuis le cluster. Un jeton, s'il est transmis, désigne l'auteur de la modification de la séquence. |
| AGG/BL/BO02/XEP01 | AGG/BL/BO02/XEP01/BR01 | La définition de la séquence (service, type) est verrouillée ; absente, parce que le service ne l'a pas encore déclarée, elle est créée à partir des valeurs de la demande (préfixe, longueur, premier numéro). Pour un type numéroté par site, la séquence du site est lue, ou créée à la première demande du site à partir de la définition, dont elle reprend le préfixe, la longueur et le dernier numéro émis, sous le verrou de la définition. |
| AGG/BL/BO02/XEP01 | AGG/BL/BO02/XEP01/PC01 | Le dernier numéro émis est augmenté de un et le code est rendu, formé du préfixe et du numéro complété de zéros jusqu'à la longueur. Chaque numéro est validé dans sa propre transaction : il est consommé même si le service qui l'a demandé annule la sienne, de sorte que la numérotation peut présenter des trous. |
| AGG/BL/BO02/XEP01 | AGG/BL/BO02/XEP01/ED01 | Les services l'appellent directement, sans passer par la passerelle. Le service demandeur vérifie lui-même la règle du site et, si le code rendu est déjà pris dans sa propre table (code saisi, import, enregistrement antérieur à la séquence), en demande un autre, dans la limite de 1 000 essais. Le service Plateforme génère ses propres codes sur place. |
| AGG/BL/BO02/XEP02 | AGG/BL/BO02/XEP02/NR01 | Pour chaque type déclaré, la définition est créée si elle n'existe pas, avec le préfixe et la longueur déclarés et un dernier numéro émis égal au premier numéro déclaré moins un ; une définition existante n'est jamais modifiée, de sorte qu'un redéploiement ne défait pas le réglage d'un administrateur. |
| AGG/BL/BO02/XEP02 | AGG/BL/BO02/XEP02/BR01 | Chaque définition est enregistrée dans sa propre transaction : deux instances qui déclarent la même définition en même temps n'en créent qu'une, le refus de la seconde étant ignoré. Le service déclarant réessaie en arrière-plan tant que le service Plateforme est indisponible ; une séquence jamais déclarée est créée à la première demande d'un code (AGG/BL/BO02/XEP01/BR01). |

:::warning[À valider]

- La génération des codes de tous les services dépend du service Plateforme : pendant sa panne, aucun
  enregistrement à code généré ne peut être créé, alors que les lectures, les modifications et les codes
  saisis restent possibles. La numérotation sans trou n'est pas garantie, et tout appelant du cluster peut
  faire avancer une séquence par l'appel interne sans jeton.

:::

### AGG/BL/BO03 — Document d'un service

#### Vue d'ensemble

| Ref | Description |
|---|---|
| AGG/BL/BO03/SEP05 | Rechercher les documents d'un service nommé, éventuellement pour un seul type d'enregistrement porteur. Objet : ATT/BL/BO01. |
| AGG/BL/BO03/XEP01 | Télécharger un document trouvé. Objet : ATT/BL/BO01. |
| AGG/BL/BO03/XEP02 | Lister les services qui détiennent des documents et, pour chacun, ses types d'enregistrements porteurs. Objet : DOC/BL/BO01/XEP08. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| AGG/BL/BO03/SEP05 | AGG/BL/BO03/SEP05/VR01 | Le service est obligatoire : une recherche porte sur un seul service à la fois, et l'écran n'affiche rien tant qu'il n'est pas choisi (AGG/BL/BO03/SEP05/MSG01). |
| AGG/BL/BO03/SEP05 | AGG/BL/BO03/SEP05/NR01 | Les documents sont rendus par date de dépôt décroissante ; un service ou un type inconnus donnent une liste vide. |
| AGG/BL/BO03/SEP05 | AGG/BL/BO03/SEP05/MSG01 | « serviceName est requis pour rechercher des documents » (`error.platform.serviceNameRequiredToSearch`). |
| AGG/BL/BO03/XEP01 | AGG/BL/BO03/XEP01/VR01 | Le service est obligatoire (AGG/BL/BO03/XEP01/MSG01). |
| AGG/BL/BO03/XEP01 | AGG/BL/BO03/XEP01/NR01 | Le document est lu par son identifiant, quel que soit son service : le nom du service est exigé mais ne sert pas à le trouver. Le fichier est rendu en pièce jointe avec son nom et son type enregistrés. Il est lu entièrement en mémoire avant d'être rendu ; le téléchargement depuis le porteur (ATT/BL/BO01/XEP05) reste celui des gros fichiers. |
| AGG/BL/BO03/XEP01 | AGG/BL/BO03/XEP01/MSG01 | « serviceName est requis pour télécharger un document » (`error.platform.serviceNameRequiredToDownload`). |
| AGG/BL/BO03/XEP02 | AGG/BL/BO03/XEP02/NR01 | Le service Plateforme vient en tête, suivi des services qui ont répondu (AGG/BL/ED02) ; chaque service décrit ses propres types porteurs. Un service qui ne déclare aucun type porteur, ou qui n'a pas de point d'accès des documents, n'est pas proposé. |

:::warning[À valider]

- Le téléchargement de la console sert, à tout titulaire de `DOCUMENT_READ`, n'importe quel document de
  n'importe quel service par son identifiant, sans contrôle du service nommé ni des droits de l'utilisateur
  sur l'enregistrement porteur.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
