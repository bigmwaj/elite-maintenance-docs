---
title: "STA — Suivi de statut"
sidebar_label: "STA — Suivi de statut"
sidebar_position: 5
description: "Couche métier de la fonction STA du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# STA — Suivi de statut

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Un enregistrement qui porte un **statut** (porteur de statut) suit le cycle que son service a déclaré pour son
type : pour chaque statut, la liste des statuts qui peuvent le suivre ; un statut qui n'en a aucun est
terminal. Le porteur garde son statut courant, la **date d'effet** à laquelle il y est entré, le **motif** du
dernier changement et, s'il en a été choisi une, la **valeur de statut**, qui précise ce statut sans en
changer le comportement : le cycle, les privilèges et les événements ne lisent que le statut. Chaque
changement ajoute une ligne à l'**historique des statuts**, conservé par le service Plateforme (Plateforme,
ATT).

Un statut change de deux façons. Un utilisateur le demande ; la demande est contrôlée contre le privilège du
statut visé, contre le cycle et contre les conditions propres au porteur. Ou le système le déduit d'un fait
accompli (une commande entièrement reçue, une demande convertie) ; il est alors enregistré sans ces contrôles,
mais avec le même historique. Le service qui porte l'objet décrit, dans sa table de transitions, les
conditions et les effets propres à chaque changement, et les événements qu'il publie.

## Domaines de valeur

Aucun domaine de valeur propre : les statuts sont des enums des porteurs, spécifiés par leurs services.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| STA/BL/BO01 | `StatusChange` | Changement de statut | Aucune : désigné par son identifiant | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### STA/BL/BO01 — Changement de statut

Ligne de l'historique des statuts d'un porteur, désigné par le nom de son service, son type et son
identifiant. Son identifiant est celui de l'événement qui l'annonce ; son auteur et son horodatage sont ceux
du changement, non ceux de son enregistrement. Le statut précédent est vide pour un enregistrement qui n'avait
pas de statut ; les statuts sont conservés par leur nom. La ligne n'est jamais modifiée : une erreur se
corrige par un autre changement.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Services de domaine | Porteur de statut | `StatusCarrier` | Enregistrement dont le statut est suivi. Un porteur qu'aucun opérateur ne fait évoluer ne conserve pas de valeur de statut. | STA |
| Services de domaine | Cycle de statut | `StatusFlowDefinition` | Cycle déclaré dans le code pour un type de porteur : enum des statuts et, pour chacun, les statuts suivants possibles ; famille des privilèges de statut ; crochets pour les conditions, les effets et l'événement propres au porteur. | — |
| Service Plateforme | Privilège de statut | — | Privilège `<FAMILLE>_STATUS_<STATUT>` du catalogue (par exemple `WORK_ORDER_STATUS_COMPLETED`), que le rôle de l'utilisateur doit lui donner pour choisir ce statut ; la famille est déclarée par le cycle du porteur. | — |
| Service Plateforme | Valeur de statut | — | Valeur d'un domaine plateforme système nommé d'après l'enum des statuts (par exemple WorkOrderStatus), dont chaque groupe porte le nom d'un statut et contient ses valeurs. | — |
| events-contracts | Annonce du changement | `StatusChangedEvent` | Événement publié à chaque changement, qui porte toute la ligne d'historique (STA/BL/BO01/XEP01/EV01). | — |

#### Cycle de vie

Sans objet : le changement de statut est un enregistrement d'historique ; il ne porte pas lui-même de statut.

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### STA/BL/BO01 — Changement de statut

#### Vue d'ensemble

| Ref | Description |
|---|---|
| STA/BL/BO01/XEP01 | Changer le statut d'un enregistrement, avec une date d'effet, un motif facultatif et une valeur de statut facultative. C'est la fonctionnalité SEP10 des services. |
| STA/BL/BO01/XEP02 | Consulter le statut courant d'un enregistrement, les statuts qu'il peut prendre ensuite et ceux que l'utilisateur peut choisir. |
| STA/BL/BO01/XEP03 | Consulter l'historique des statuts d'un enregistrement. |
| STA/BL/BO01/BT01 | Enregistrer un statut décidé par le système, à la demande d'un traitement du service propriétaire. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/VR01 | Le type de porteur doit avoir un cycle déclaré dans le service, et le porteur doit exister. |
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/VR02 | Le statut demandé doit être une valeur de l'enum du porteur ; le refus cite les statuts valides. |
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/VR05 | L'utilisateur doit détenir le privilège `<FAMILLE>_STATUS_<STATUT>` du statut visé ; ce contrôle passe avant tous les autres (VR03, VR04). Le droit de choisir un statut ne découle pas du droit de modifier l'enregistrement : le changement n'exige par ailleurs que le privilège de lecture du porteur, si bien qu'un approbateur peut approuver sans pouvoir modifier. Une ligne d'import qui retire un enregistrement par son statut est soumise au même contrôle. |
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/VR03 | Les conditions propres au porteur sont vérifiées ensuite : leur motif de refus l'emporte sur le refus générique du cycle. |
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/VR04 | Le changement doit figurer dans le cycle à partir du statut courant ; passer au statut courant ou quitter un statut terminal est refusé (« Transition de statut invalide »). |
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/VR06 | Une valeur de statut, si elle est nommée, doit être une valeur active du groupe du statut visé dans le domaine plateforme de l'enum du porteur ; sinon « … n'est pas une valeur active du statut … » (`error.status.valueUnknown`). Ce contrôle passe après tous les autres. Il est fait auprès du service Plateforme avec le jeton de l'utilisateur : un refus d'accès, une absence de réponse ou un service sans client HTTP refusent le changement ; un changement sans valeur n'appelle personne. |
| STA/BL/BO01/XEP01 | STA/BL/BO01/XEP01/NR01 | Lorsque le porteur a un service de statut propre, c'est lui qui traite la demande : il peut ajouter des vérifications et des traitements autour du changement. |
| STA/BL/BO01/XEP01, BT01 | STA/BL/BO01/XEP01/PC01 | Le porteur prend le statut demandé, la date d'effet, le motif et la valeur de statut, avec une copie figée de son libellé dans chaque langue ; un motif vide efface le motif précédent, et un changement sans valeur efface la valeur précédente. La date d'effet est saisie et peut être antérieure au jour de la saisie (un arrêt constaté le vendredi et saisi le lundi). |
| STA/BL/BO01/XEP01, BT01 | STA/BL/BO01/XEP01/PC02 | Les effets propres au porteur (par exemple une date de début ou de fin) sont enregistrés dans la même écriture que le statut. |
| STA/BL/BO01/XEP01, BT01 | STA/BL/BO01/XEP01/PC03 | Le service qui change un statut n'écrit pas la ligne d'historique : il l'annonce par l'événement STA/BL/BO01/XEP01/EV01, publié avec la transaction du changement (OBX/BL/BO01/XEP01), avec pour auteur l'utilisateur connecté ou l'acteur système du traitement. Un changement annulé n'apparaît donc jamais dans l'historique, et un changement validé y figure quelques secondes plus tard, davantage pendant une absence du courtier ou du service Plateforme ; le changement n'attend jamais le service Plateforme, mais il est refusé si l'événement ne peut pas être remis. Un service qui ne publie aucun événement (contexte de test réduit) n'enregistre pas d'historique. La réponse désigne, par l'identifiant de l'événement, la ligne que le service Plateforme enregistrera. |
| STA/BL/BO01/XEP01, BT01 | STA/BL/BO01/XEP01/PC04 | Le crochet du porteur est appelé avec l'auteur : c'est là que le service prépare son événement de changement de statut, s'il en a un. |
| STA/BL/BO01/XEP02 | STA/BL/BO01/XEP02/NR01 | Les statuts suivants sont donnés dans l'ordre de déclaration de l'enum, sans le statut courant ; une liste vide signifie un statut terminal. |
| STA/BL/BO01/XEP02 | STA/BL/BO01/XEP02/NR02 | Les statuts que l'utilisateur peut choisir sont les statuts suivants dont il détient le privilège ; un écran ne propose que ceux-là. |
| STA/BL/BO01/XEP02 | STA/BL/BO01/XEP02/NR03 | La réponse donne aussi la date, le motif, la valeur de statut courante avec son libellé figé, et le domaine plateforme des statuts du porteur, où un écran trouve les valeurs qu'il peut proposer pour chaque statut. |
| STA/BL/BO01/XEP03 | STA/BL/BO01/XEP03/VR01 | Le type de porteur doit avoir un cycle déclaré dans le service, et le porteur doit exister ; ce contrôle est fait par le service qui détient le porteur, avant l'appel au service Plateforme. |
| STA/BL/BO01/XEP03 | STA/BL/BO01/XEP03/NR01 | L'historique est rendu par date d'effet puis horodatage décroissants. Un changement fait il y a moins d'une seconde peut ne pas encore y figurer. |
| STA/BL/BO01/XEP03 | STA/BL/BO01/XEP03/ED01 | L'historique se lit sous le porteur, dans son service, qui le demande au service Plateforme avec le jeton de l'utilisateur et relaie sa réponse comme pour les documents (DOC/BL/ED01) : une absence de réponse est une erreur, jamais un historique vide. Le statut, sa date, son motif et sa valeur, portés par l'enregistrement, restent lisibles. |
| STA/BL/BO01/BT01 | STA/BL/BO01/BT01/NR01 | Un statut décidé par le système n'est contrôlé ni contre le privilège, ni contre le cycle, ni contre les conditions du porteur ; il doit seulement être une valeur de l'enum. Il est enregistré avec la date et le motif que fournit le traitement, sans valeur de statut. |
| Suppression d'un porteur (services de domaine) | STA/BL/PC01 | La suppression d'un porteur est annoncée par le service de base (DOC/BL/PC01, événement DOC/BL/EV01) ; le service Plateforme supprime alors son historique de statuts. |

:::warning[À valider]

- La création d'un porteur n'écrit pas de première ligne d'historique. L'historique est différé : un
  changement n'y figure qu'après le passage de son événement par la boîte d'envoi et le courtier ;
  l'application web masque ce délai en gardant une minute les changements qu'elle vient de faire.

:::

## Événements

L'événement de changement de statut propre à un porteur, s'il en a un, est spécifié par son service
(STA/BL/BO01/XEP01/PC04). Le service de base publie, pour tous les porteurs, l'annonce de la ligne
d'historique.

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| STA/BL/BO01/XEP01, BT01 | STA/BL/BO01/XEP01/EV01 | Publication de l'événement `platform.status.changed` à chaque changement de statut, clé = identifiant du porteur, si bien que les changements d'un même porteur restent dans l'ordre. Consommé par le service Plateforme, qui enregistre la ligne d'historique une seule fois, sous l'identifiant de l'événement et avec son auteur et son instant. |
