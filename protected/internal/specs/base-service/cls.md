---
title: "CLS — Classification"
sidebar_label: "CLS — Classification"
sidebar_position: 4
description: "Couche métier de la fonction CLS du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# CLS — Classification

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Cette fonction décrit le côté **porteur** de la classification : ce qu'un enregistrement classé conserve,
comment son classement est contrôlé et comment il sert à la recherche. Les systèmes de classification, leurs
classifications, leurs attributs et les modèles d'attributs sont définis dans le service Plateforme (CSY).

Un porteur désigne chaque classification par ses clés d'affaires : le **code du système** et le **chemin de
codes** de la classification, de la racine à elle (POMPES/CENTRIFUGES). Il a **au plus une classification par
racine** d'un système ; il peut donc être classé dans plusieurs branches d'un même système, et dans plusieurs
systèmes. Chaque branche (système, racine) apporte ses attributs, pour lesquels le porteur conserve des
valeurs, et garde un libellé lisible.

Le classement et les valeurs accompagnent la création, la modification, la consultation et la recherche du
porteur.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| CLS/BL/VD01 | `AttributeInputType` | Type de saisie d'un attribut |
| CLS/BL/VD02 | `AttributeType` | Type de donnée d'un attribut |

Ces deux domaines qualifient les attributs définis dans le service Plateforme ; le service de base s'en sert
pour contrôler les valeurs portées.

### CLS/BL/VD01 — Type de saisie d'un attribut

| Code | Description |
|---|---|
| TEXT | Texte sur une ligne. |
| TEXTAREA | Texte sur plusieurs lignes. |
| SELECT | Choix d'une option dans une liste. |
| MULTISELECT | Choix de plusieurs options dans une liste ; la valeur est la liste des options, séparées par des virgules. |

### CLS/BL/VD02 — Type de donnée d'un attribut

| Code | Description |
|---|---|
| STRING | Chaîne de caractères. |
| NUMBER | Nombre ; seul type qui accepte une valeur minimale et une valeur maximale. |
| BOOLEAN | Vrai ou faux (true, false). |
| DATE | Date au format ISO (AAAA-MM-JJ). |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| CLS/BL/BO01 | `ClassificationRef` | Classement d'un enregistrement | (porteur, systemCode, rootCode) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### CLS/BL/BO01 — Classement d'un enregistrement

Un classement rattache le porteur à une classification d'une branche. La racine, premier code du chemin, est
conservée à part parce qu'elle fait partie de la clé. Les classements et les valeurs d'attributs appartiennent
au porteur et disparaissent avec lui.

Les clés conservées sont celles du service Plateforme : le code et le parent d'une classification ne changent
jamais, et une classification se désactive sans jamais disparaître, de sorte qu'un chemin conservé reste
valable.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| CLS/BL/BO01/R01 | Valeur d'attribut | `AttributeValue` | Valeur portée pour un attribut d'une branche du porteur ; sa clé est (porteur, système, racine, code d'attribut). Les branches ne sont jamais fusionnées : un même code d'attribut dans deux branches donne deux valeurs. Une valeur vide n'est pas conservée. | — |
| CLS/BL/BO01/R02 | Libellé du classement | `ClassificationLabel` | Copie lisible de la branche, conservée avec le classement : nom et titres traduits du système et de chaque classification du chemin. Elle permet de lire un enregistrement sans appel au service Plateforme. Elle ne fait pas partie de l'identité du classement. | — |
| Services de domaine | Enregistrement classé | `ClassificationCarrier` | Porteur d'un classement : contact et utilisateur (Plateforme), actif et emplacement (Actifs), article (Inventaire), ordre de travail et plan de maintenance (Maintenance), demande d'achat (Achats), équipe et employé (Main-d'œuvre). | CLS |
| Service Plateforme | Système de classification, classification | `ResolvedClassification` | Classification désignée par (code du système, chemin de codes), résolue avec son état actif et celui de son système. | — |
| Service Plateforme | Attribut de la branche | `EffectiveAttributeResponse` | Attribut défini par la classification choisie ou l'un de ses ancêtres ; son type de saisie (CLS/BL/VD01), son type de donnée (CLS/BL/VD02), ses options, son caractère obligatoire et ses bornes servent au contrôle des valeurs. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Ces fonctionnalités accompagnent celles du porteur, dans tout service qui branche la capacité ; les
spécifications des services de domaine n'en répètent pas les règles.

### CLS/BL/BO01 — Classement d'un enregistrement

#### Vue d'ensemble

| Ref | Description |
|---|---|
| CLS/BL/BO01/XEP01 | Classer un enregistrement et enregistrer ses valeurs d'attributs, avec sa création ou sa modification. |
| CLS/BL/BO01/SEP04 | Consulter le classement, le libellé de chaque branche et les valeurs d'un enregistrement, avec sa consultation. |
| CLS/BL/BO01/SEP05 | Rechercher les enregistrements par leur classement et par leurs valeurs d'attributs, dans la liste du porteur. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| CLS/BL/BO01/XEP01 | CLS/BL/VR01 | Chaque classement a un chemin bien formé (un ou plusieurs codes non vides séparés par « / », sans espace autour) et, si une racine est fournie, elle est égale au premier code du chemin ; sinon « Référence de classification invalide ». |
| CLS/BL/BO01/XEP01 | CLS/BL/VR03 | Un porteur reçoit une seule classification par système et par racine ; deux classements de la même branche sont refusés. |
| CLS/BL/BO01/XEP01 | CLS/BL/VR04 | Une classification ajoutée au porteur doit être active, ainsi que son système ; une classification déjà portée peut être conservée après sa désactivation. |
| CLS/BL/BO01/XEP01 | CLS/BL/VR02 | Les valeurs sont contrôlées contre les attributs des branches du porteur : une valeur doit correspondre à un attribut d'une de ses branches (sinon elle est refusée sous la forme SYSTÈME/RACINE/CODE) ; un attribut obligatoire doit avoir une valeur non vide ; une valeur NUMBER doit être un nombre compris entre les bornes ; une valeur BOOLEAN doit valoir true ou false ; une valeur DATE doit être une date ISO ; une valeur de liste doit être l'une des options (chacune pour MULTISELECT). Toutes les erreurs sont signalées ensemble, dans un seul refus, et nomment l'attribut par son libellé dans la langue de la requête (TRA). |
| CLS/BL/BO01/XEP01 | CLS/BL/NR01 | La racine est déduite du chemin. Sans classement ni valeur dans la demande, le porteur n'en garde aucun. |
| CLS/BL/BO01/XEP01 | CLS/BL/NR02 | Si les classements et les valeurs non vides reçus sont exactement ceux que le porteur a déjà (le libellé n'entre pas dans la comparaison), rien n'est contrôlé et le service Plateforme n'est pas interrogé sur les définitions : un enregistrement dont le classement ne change pas reste modifiable pendant une panne du service Plateforme. Seuls les classements conservés sans libellé sont libellés (CLS/BL/NR04). |
| CLS/BL/BO01/XEP01 | CLS/BL/NR03 | Les attributs d'une branche sont ceux de la classification choisie et de chacun de ses ancêtres ; chaque branche est contrôlée séparément. |
| CLS/BL/BO01/XEP01 | CLS/BL/NR04 | Libellé. Un classement dont le chemin ne change pas garde son libellé ; un classement dont le chemin change, ou conservé sans libellé, reçoit celui du service Plateforme (CLS/BL/ED02). Un libellé fourni par l'appelant est ignoré. Un classement que le service Plateforme ne sait pas libeller garde un libellé vide. |
| CLS/BL/BO01/XEP01 | CLS/BL/BR01 | Les écritures qui ne passent pas par un utilisateur recopient au lieu de résoudre : une modification par import rend au porteur le classement et les valeurs qu'il a déjà (le classement n'est pas importable) ; une copie d'enregistrement et un traitement sans jeton recopient le classement tel quel, libellé compris, sans appel au service Plateforme. |
| CLS/BL/BO01/XEP01 | CLS/BL/PC01 | Le porteur porte exactement les classements et les valeurs de la demande, chaque classement avec son libellé ; ils sont écrits dans la même écriture que le porteur. |
| CLS/BL/BO01/XEP01 | CLS/BL/ED01 | Les classements sont résolus auprès du service Plateforme avec le jeton de l'utilisateur, qui doit détenir `CLASSIFICATION_READ`. Une classification inconnue est introuvable, un refus d'accès reste un refus d'accès et une référence refusée donne « Référence de classification invalide ». Si le service Plateforme ne répond pas ou répond autrement, la demande échoue : elle n'est jamais acceptée sans contrôle. Le service Plateforme résout ses propres porteurs sans appel. |
| CLS/BL/BO01/XEP01 | CLS/BL/ED02 | Les libellés sont lus auprès du service Plateforme avec le jeton de l'utilisateur (`CLASSIFICATION_READ`), en une lecture groupée pour tous les classements de l'enregistrement qui en manquent. Cette lecture ne fait jamais échouer l'enregistrement : une absence de réponse, un refus ou un délai dépassé laisse les libellés vides, ce qui est journalisé. Le service Plateforme lit ses propres libellés sans appel. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/VR01 | Un critère classification s'écrit `classification:<opérateur>:<système>:<chemin>` : le code du système est ce qui précède le premier deux-points de la valeur, le chemin est le reste (CLS/BL/VR01). Les opérateurs admis sont under (par défaut), eq et nunder. Une valeur sans système ou dont le chemin est mal formé est refusée (`error.filter.classificationValue`). |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/VR02 | Un critère attribute s'écrit `attribute:<opérateur>:<système>:<chemin>:<code d'attribut>:<type>:<valeur>`. Le type est STRING, NUMBER, DATE, BOOLEAN ou LIST (un attribut à choix multiple), sans tenir compte de la casse ; la valeur est tout ce qui suit le quatrième deux-points et peut elle-même en contenir. Le critère est refusé (`error.filter.attributeValue`, qui rappelle l'écriture attendue et les types) s'il n'a pas ses cinq segments, si le système ou le code d'attribut est vide, si le chemin est mal formé, si le type est inconnu, ou si la valeur est vide alors que l'opérateur en attend une. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/VR03 | L'opérateur d'un critère attribute doit être admis par son type : STRING accepte eq, ne, like, in, ni, nu et nn ; NUMBER et DATE acceptent eq, ne, gt, lt, ge, le, nu et nn, et NUMBER en plus in et ni ; BOOLEAN accepte eq, ne, nu et nn ; LIST accepte eq, ne, in, ni, nu et nn. Sinon le critère est refusé (`error.filter.attributeOperator`, qui nomme l'opérateur et le type). |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/VR04 | La valeur comparée doit se lire dans le type du critère : un nombre pour NUMBER, une date ISO pour DATE, true ou false pour BOOLEAN ; chaque valeur d'une liste (in, ni) est contrôlée. Sinon le critère est refusé (`error.filter.attributeTypedValue`, qui cite la valeur et le type). Avec nu et nn, la valeur est ignorée et peut être vide. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/NR01 | Les champs classification et attribute sont offerts par la liste de tout porteur classé, dans la grammaire commune des filtres : ils se combinent avec les autres critères, et la description des champs de la vue (QRY/BL/BO02/XEP02) donne leurs opérateurs admis et leur opérateur par défaut (under, eq). Ils ne sont pas triables, un enregistrement pouvant porter plusieurs classements : un tri qui les nomme est refusé comme un champ inconnu. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/NR02 | Le type d'un critère attribute est écrit par l'appelant : les valeurs sont conservées en texte et seul le service Plateforme connaît le type d'un attribut ; le dialogue de recherche avancée, qui a lu la définition de l'attribut, l'inscrit dans le critère. La valeur portée est retrouvée par sa clé (CLS/BL/BO01/R01), la racine étant le premier code du chemin ; le reste du chemin ne sert pas à la comparaison et permet seulement au dialogue de relire la définition de l'attribut à la réouverture d'une requête enregistrée. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/NR03 | Valeurs dynamiques. La valeur d'un critère attribute de type DATE peut être `{today}`, `{today+N}` ou `{today-N}`, résolue à chaque recherche comme pour un champ date (QRY/BL/BO02/XEP03/BR03). Les autres valeurs dynamiques ne s'appliquent pas à ces deux champs. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/NR04 | Les deux critères se conservent comme les autres dans une requête enregistrée, un widget, un export personnalisé ou un état de liste. Leur forme étant la même dans tous les services, le service Plateforme la contrôle aussi lorsqu'il enregistre la requête d'une vue d'un autre service (QRY/BL/BO01/SEP01/VR02), avec les mêmes refus (VR01 à VR04) ; que la vue accepte ces champs est contrôlé à l'exécution par le service qui détient l'écran. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/BR01 | Critère classification. under retient les enregistrements classés, dans le système et la branche nommés, à la classification donnée ou à l'un de ses descendants ; eq, ceux classés à cette classification exactement ; nunder, ceux qui ne sont classés ni à cette classification ni sous elle. L'existence de la classification n'est pas vérifiée : une classification inconnue ne retient aucun enregistrement (tous, pour nunder), et une classification désactivée se recherche comme une autre. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/BR02 | Critère attribute. La valeur portée est comparée sans ses espaces de début et de fin, et une valeur vide compte comme une absence de valeur. STRING et BOOLEAN se comparent sans tenir compte de la casse, like cherchant le texte dans la valeur. NUMBER se compare comme un nombre, et seulement lorsque le texte conservé se lit comme un nombre : sinon la valeur ne répond à aucune comparaison, sans faire échouer la recherche. DATE se compare comme une date ISO. Pour LIST, eq retient les enregistrements qui portent l'option, et in ceux qui portent l'une des options données. nn retient les enregistrements qui ont une valeur pour l'attribut, nu ceux qui n'en ont pas. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/BR03 | Négation. ne, ni, nunder et nu sont la négation de la forme positive : ils retiennent aussi les enregistrements qui ne portent rien pour la branche ou l'attribut. « Débit différent de 50 » retient ainsi un enregistrement sans débit, et « pas sous POMPES » un enregistrement classé ailleurs ou non classé. |
| CLS/BL/BO01/SEP05 | CLS/BL/BO01/SEP05/BR04 | La recherche compare les clés conservées par le porteur, sans appel au service Plateforme. Un enregistrement classé dans plusieurs branches, ou qui porte plusieurs valeurs, compte pour une seule ligne de la page et de son total. |

:::warning[À valider]

- Un attribut rendu obligatoire, ou ajouté, après le classement d'un enregistrement n'est contrôlé qu'à la
  prochaine modification de son classement ou de ses valeurs ; la valeur par défaut d'un attribut n'est jamais
  appliquée par le serveur.
- Le libellé est une copie figée, qui ne suit pas un titre modifié ensuite dans le service Plateforme ; un
  libellé resté vide n'est rempli qu'au prochain enregistrement du porteur. Faut-il un rafraîchissement ?
- Le type écrit dans un critère attribute n'est pas rapproché de la définition de l'attribut : un type erroné,
  un code d'attribut, une classification ou un système inconnus ne sont pas refusés et ne retiennent aucun
  enregistrement (tous, avec un opérateur de négation). Les nombres sont comparés en virgule flottante.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
