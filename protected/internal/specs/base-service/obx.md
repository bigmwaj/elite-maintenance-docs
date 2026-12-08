---
title: "OBX — Boîte d'envoi transactionnelle"
sidebar_label: "OBX — Boîte d'envoi transactionnelle"
sidebar_position: 15
description: "Couche métier de la fonction OBX du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# OBX — Boîte d'envoi transactionnelle

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Un producteur ne remet jamais un événement directement au courtier de messages : il le publie par le service
de base, qui **remet au service Système**, en un seul appel, tous les événements d'une transaction **juste
avant sa validation**. **La réponse du service Système décide de la validation** : si les événements sont
enregistrés, la transaction est validée ; s'ils sont refusés, ou si le service Système est injoignable, elle
est annulée et l'appelant reçoit l'erreur.

Cette fonction ne spécifie que le côté du service qui publie : la boîte d'envoi, le relais qui envoie les
événements au courtier et la console Messages sont spécifiés par le service Système (Système, MSG). L'envoi
est **au moins une fois**. Les demandes de notification, seules, sont remises après la validation, en
arrière-plan (publication asynchrone). Les paramètres de la remise sont ceux de la configuration de chaque
service :

| Paramètre | Valeur par défaut | Rôle |
|---|---|---|
| `elite.outbox.client.enabled` | true | Le service remet ses événements au service Système (OBX/BL/NR01). |
| `elite.outbox.client.attempts` | 3 | Nombre total de tentatives d'une remise synchrone, faite avant la validation. |
| `elite.outbox.client.backoff` | 200 ms | Attente avant la deuxième tentative. |
| `elite.outbox.client.backoff-multiplier` | 5 | Facteur appliqué à chaque attente suivante : 200 ms, puis 1 s. |
| `elite.outbox.client.async-attempts` | 5 | Nombre total de tentatives d'une remise en arrière-plan (publication asynchrone, annulation). |
| `elite.outbox.client.async-backoff` | 1 s | Première attente entre deux tentatives en arrière-plan, doublée à chaque fois. |
| `elite.outbox.client.connect-timeout` | 1 s | Délai maximal de connexion au service Système. |
| `elite.outbox.client.read-timeout` | 2 s | Attente maximale de la réponse du service Système, par tentative. |

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| OBX/BL/VD01 | `OutboxStatus` | Statut d'un événement dans la boîte d'envoi |
| OBX/BL/VD02 | `OutboxIntakeOutcome` | Résultat de la remise ou de l'annulation d'un événement |

### OBX/BL/VD01 — Statut d'un événement dans la boîte d'envoi

| Code | Description |
|---|---|
| PENDING | Enregistré, pas encore envoyé. |
| SENDING | Pris par le relais, en cours d'envoi. |
| SENT_SUCCESS | Envoyé. |
| SENT_ERROR | La dernière tentative d'envoi a échoué. |
| CANCELLED | Annulé avant que le relais ne le prenne : jamais envoyé. |

Le statut appartient à la boîte d'envoi du service Système, qui spécifie son cycle (Système, MSG,
MSG/BL/VD01) ; le service qui publie ne le reçoit que dans la réponse à une remise ou à une annulation.

### OBX/BL/VD02 — Résultat de la remise ou de l'annulation d'un événement

| Code | Description |
|---|---|
| RECORDED | Remise : l'événement est enregistré par cet appel. |
| ALREADY_RECORDED | Remise : l'événement était déjà enregistré, avec le même contenu ; c'est une relance dont la première réponse s'est perdue, et un succès comme le premier. |
| CANCELLED | Annulation : l'événement est annulé, par cet appel ou par un précédent ; il ne sera jamais envoyé. |
| NOT_FOUND | Annulation d'un événement qui n'a jamais été enregistré : il n'y a rien à faire. |
| NOT_CANCELLABLE | Annulation arrivée trop tard : le relais a déjà pris ou envoyé l'événement, et le statut rendu dit lequel. |

Le service Système rend un résultat par événement, dans l'ordre de l'envoi (MSG/BL/VD02).

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| OBX/BL/BO01 | `OutboxMessageRequest` | Événement remis au service Système | Identifiant du message | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### OBX/BL/BO01 — Événement remis au service Système

Un événement remis est le message par lequel le service qui publie transmet un événement de domaine au service
Système ; aucun service de domaine ne le conserve. Il est désigné par son **identifiant de message**, fixé à
la publication et jamais modifié. Les événements d'une transaction partent ensemble, dans un seul appel qui
nomme le service, et sont enregistrés tous ou aucun. Le contenu de l'événement est transmis en texte, pour
qu'aucun lecteur n'arrondisse un nombre ni ne réordonne un champ.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Service de base | Publication | `OutboxPublisher` | Interface que tout producteur appelle, en publication synchrone (OBX/BL/BO01/XEP01) ou asynchrone (OBX/BL/BO01/XEP03). | — |
| Services de domaine | Événement annoncé | Classes de events-contracts | Événement de domaine publié tel que le producteur l'a construit : services, changements de statut (STA), suppression d'un porteur (DOC), demandes de notification (NTR). | — |
| Service Système | Boîte d'envoi | — | Lieu unique où les événements de tous les services sont enregistrés, puis envoyés par le relais (Système, MSG). | — |

#### Cycle de vie

Sans objet dans le service qui publie : l'événement remis n'y est pas conservé. Le statut d'un événement
enregistré (OBX/BL/VD01) suit le cycle de la boîte d'envoi (Système, MSG).

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### OBX/BL/BO01 — Événement remis au service Système

#### Vue d'ensemble

| Ref | Description |
|---|---|
| OBX/BL/BO01/XEP01 | Publier un événement avec la transaction de l'appelant : il est remis au service Système juste avant la validation, et la réponse décide de la validation. |
| OBX/BL/BO01/XEP03 | Publier un événement de façon asynchrone : il est remis au service Système en arrière-plan, une fois la transaction validée ; réservé aux demandes de notification. |

XEP01 et XEP03 sont appelées par les producteurs ; la fonction n'ajoute aucune route aux services de domaine.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes | OBX/BL/NR01 | Activation. Tout service qui inclut le service de base remet ses événements au service Système, sauf si `elite.outbox.client.enabled` vaut false : il ne publie alors aucun événement (tests). Le service Système écrit ses propres événements sur place, dans sa boîte d'envoi. Le client HTTP du service est recherché à la première publication : un service qui publie sans en déclarer un échoue à ce moment. |
| Toutes | OBX/BL/BR01 | Livraison au moins une fois. Un événement dont la transaction est validée a été enregistré par le service Système et n'est pas perdu, mais il peut être envoyé deux fois. Tout consommateur doit donc être idempotent ; l'identifiant du message étant celui de l'événement, écarter les doublons sur l'identifiant de l'événement suffit. |
| OBX/BL/BO01/XEP01, XEP03 | OBX/BL/BO01/XEP01/VR01 | Un événement que l'encodage JSON ne peut pas écrire est refusé aussitôt, comme une erreur de programmation du producteur : l'appelant échoue. |
| OBX/BL/BO01/XEP01, XEP03 | OBX/BL/BO01/XEP01/NR01 | L'événement est préparé à la publication avec son identifiant de message, son topic, sa clé (facultative ; les messages d'une même clé sont livrés dans l'ordre), le nom de sa classe, son contenu JSON (dates au format ISO), l'identifiant de corrélation de la requête en cours (vide pour un traitement sans requête) et l'instant de la publication. |
| OBX/BL/BO01/XEP01, XEP03 | OBX/BL/BO01/XEP01/NR02 | Identifiant du message : celui de l'événement ; un objet qui n'en a pas reçoit un identifiant tiré au hasard, fixé une fois pour le message. La remise est idempotente sur cet identifiant : une relance renvoie les mêmes identifiants, et le service Système répond qu'il avait déjà l'événement. |
| OBX/BL/BO01/XEP01 | OBX/BL/BO01/XEP01/BR01 | Transaction. Dans une transaction, l'événement est retenu avec les autres événements de la transaction ; juste avant la validation, après l'écriture en base de ce que la persistance retient encore (pour que les événements nés de cette écriture, comme la suppression d'un porteur, en fassent partie) et après les autres traitements d'avant validation, le lot entier est remis en un seul appel. Un événement publié pendant la validation, après le départ du lot, est remis seul, et un refus fait encore échouer la validation. Une transaction intérieure indépendante forme son propre lot, remis avec sa propre validation. Hors de toute transaction, l'événement est remis aussitôt, et un échec est renvoyé à l'appelant. Une transaction annulée avant sa validation n'appelle personne et n'annonce rien. |
| OBX/BL/BO01/XEP01 | OBX/BL/BO01/XEP01/BR02 | La réponse décide de la validation. La remise réussit lorsque le service Système rend un résultat par événement et que chacun vaut RECORDED ou ALREADY_RECORDED (ce dernier cas est journalisé) ; la transaction est alors validée. Tout autre résultat, un refus ou une absence de réponse après les tentatives annule la transaction, et l'appelant reçoit l'erreur : une modification qui ne peut pas être annoncée n'est pas validée. |
| OBX/BL/BO01/XEP01 | OBX/BL/BO01/XEP01/PC01 | Annulation. Lorsque la transaction n'est finalement pas validée alors que des événements ont été remis (la base refuse la validation, ou toutes les réponses se sont perdues), le service de base demande au service Système, en arrière-plan, d'annuler ces événements ; la demande est idempotente. Un événement annulé est journalisé ; un événement que le relais a déjà pris (NOT_CANCELLABLE) sera envoyé pour une modification qui n'a pas eu lieu, ce qui est journalisé comme une erreur qui le nomme, de même qu'une annulation qui n'aboutit pas. Le relais attend 5 secondes avant d'envoyer un événement remis (Système, MSG), ce qui laisse normalement à l'annulation le temps d'arriver. |
| OBX/BL/BO01/XEP01, XEP03 | OBX/BL/BO01/XEP01/ED01 | Service Système. La remise appelle le service Système directement, par l'annuaire de services (sous le profil local, à l'adresse `elite.internal.system-url`), jamais par la passerelle, qui refuse les routes internes à tous. Aucun jeton n'est transmis, un consommateur d'événements ou une tâche de fond publiant sans jeton ; l'identifiant de corrélation et la langue le sont. L'appel a ses propres délais, plus courts que ceux des autres appels du service. Un refus (message mal formé, ou identifiant déjà enregistré avec un autre contenu) n'est jamais retenté. Une panne (erreur du service Système, délai dépassé, aucune instance) est retentée selon les paramètres de la remise ; si toutes les tentatives échouent, le service Système est déclaré indisponible. |
| OBX/BL/BO01/XEP03 | OBX/BL/BO01/XEP03/BR01 | Publication asynchrone. L'événement est remis une fois la transaction de l'appelant validée (aussitôt hors de toute transaction), en arrière-plan, avec l'identifiant de corrélation de l'appelant ; une transaction annulée ne remet rien. Une remise qui échoue après ses tentatives est journalisée comme une erreur qui nomme le message, et l'événement est perdu, de même que si le service s'arrête entre-temps : l'appelant n'est jamais retardé ni mis en échec. Seules les demandes de notification sont publiées ainsi (NTR). Dans le service Système, une publication asynchrone est écrite sur place, comme une publication synchrone. |

:::warning[À valider]

- Toute écriture qui publie un événement (changement de statut, suppression d'un porteur, réception, création
  d'un site…) dépend de la disponibilité du service Système : s'il ne répond pas après trois tentatives (une
  dizaine de secondes au plus), la transaction est annulée et l'utilisateur reçoit une erreur. Cette
  dépendance est-elle acceptée ?
- Lorsqu'une transaction échoue à la validation après la remise et que l'annulation arrive plus de 5 secondes
  plus tard, ou n'aboutit pas après cinq tentatives, l'événement est envoyé pour une modification qui n'a pas
  eu lieu ; seul le journal du service le signale.
- La remise est ouverte sans jeton à tout ce qui joint le service Système dans l'installation, et le nom du
  service qui remet est celui que l'appelant déclare : rien n'empêche un composant de l'installation de
  publier un événement au nom d'un autre service.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
