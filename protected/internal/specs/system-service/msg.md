---
title: "MSG — Messages"
sidebar_label: "MSG — Messages"
sidebar_position: 2
description: "Couche métier de la fonction MSG du service Système : boîte d'envoi, domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# MSG — Messages

Fonction du [service Système (SYS)](./index.md).

## Vue d'ensemble

La plateforme a une seule **boîte d'envoi** (outbox), tenue par le service Système. Un **message** est un
événement qu'un service publie, en attente d'envoi ou déjà envoyé au courtier de messages.

Le service Système reçoit les messages de chaque transaction d'un service émetteur (la publication côté
émetteur est décrite dans Base, OBX). Son **relais** les envoie au courtier dans l'ordre de leur
enregistrement, et la **console Messages** les montre en lecture seule, par message et par **sujet** (topic).

Les paramètres de la boîte d'envoi sont ceux de la configuration du service Système :

| Paramètre | Valeur par défaut | Rôle |
|---|---|---|
| `elite.outbox.schema` | system | Schéma de la boîte d'envoi ; sa présence fait du service le détenteur de la boîte d'envoi (MSG/BL/NR01). |
| `elite.outbox.publish-delay` | 5 s | Délai de publication : temps laissé à l'émetteur pour annuler un message reçu avant que le relais puisse l'envoyer. |
| `elite.outbox.relay-enabled` | true | Démarrage du relais avec le service. |
| `elite.outbox.poll-interval` | 1 s | Pause entre la fin d'un relevé et le début du suivant. |
| `elite.outbox.batch-size` | 100 | Nombre maximal de messages pris par un relevé. |
| `elite.outbox.max-backoff` | 5 min | Attente maximale du relais après des échecs successifs du transport. |
| `elite.outbox.stale-after` | 5 min | Délai après lequel un message laissé au statut SENDING par un relais arrêté est dû une seconde fois. |
| `elite.outbox.retention` | 7 jours | Durée de conservation d'un message envoyé, pendant laquelle une reprise le retrouve enregistré. |
| `elite.outbox.send-timeout` | 10 s | Attente maximale de l'acceptation d'un message par le transport. |

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| MSG/BL/VD01 | `OutboxStatus` | Statut d'un message |
| MSG/BL/VD02 | `OutboxIntakeOutcome` | Résultat de la réception ou de l'annulation d'un message |

### MSG/BL/VD01 — Statut d'un message

| Code | Description |
|---|---|
| PENDING | En attente : enregistré, pas encore envoyé. |
| SENDING | En cours d'envoi : pris par un relais. |
| SENT_SUCCESS | Envoyé : accepté par le transport. |
| SENT_ERROR | Erreur : la dernière tentative a échoué. Le message est retenté après une panne du transport, et jamais lorsqu'il est illisible. |
| CANCELLED | Annulé par son émetteur avant que le relais le prenne ; il n'est jamais envoyé. |

### MSG/BL/VD02 — Résultat de la réception ou de l'annulation d'un message

| Code | Description |
|---|---|
| RECORDED | Enregistré par cet appel. |
| ALREADY_RECORDED | Déjà enregistré avec le même contenu : une reprise, qui est un succès comme le premier appel. |
| CANCELLED | Annulé par cet appel, ou déjà annulé. |
| NOT_FOUND | Annulation d'un message qui n'a jamais été enregistré : il n'y a rien à faire. |
| NOT_CANCELLABLE | Annulation arrivée trop tard : le relais a déjà pris ou envoyé le message. |

Ce domaine n'est pas stocké : il qualifie le résultat rendu pour chaque message d'une réception ou d'une
annulation.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| MSG/BL/BO01 | `OutboxEvent` (table `outbox_event`) | Message de la boîte d'envoi | (messageId), identifiant du message fixé par le service émetteur | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes, **TRA** traductions. Un tiret signifie qu'aucune capacité n'est
portée.

### MSG/BL/BO01 — Message de la boîte d'envoi

Un message est identifié par son **identifiant de message**, unique, que le service émetteur fixe à la
publication : l'identifiant de l'événement transporté, sinon un identifiant tiré au hasard une fois pour
toutes. Le message et son événement ont ainsi une seule identité de bout en bout. À l'enregistrement, le
message reçoit en outre un numéro croissant : c'est l'ordre d'envoi, et c'est par lui que la console désigne
un message.

Le message garde le nom du service émetteur, le topic et la clé facultative de l'événement (les messages
d'une même clé sont livrés dans l'ordre), l'événement tel que l'émetteur l'a encodé, et l'identifiant de
corrélation de la requête qui l'a publié, vide pour un traitement sans requête (consommateur d'événements,
tâche de fond, démarrage). Sa dernière erreur est celle de la dernière tentative en échec ou, pour un message
annulé, le motif de l'annulation.

Le **sujet** n'est pas un objet stocké : c'est le décompte, par statut, des messages présents dans la boîte
d'envoi pour un même topic.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| MSG/BL/VD01 | Statut | `OutboxStatus` | Statut du message, critère de recherche et ventilation des comptes par sujet. | — |
| MSG/BL/VD02 | Résultat | `OutboxIntakeOutcome` | Résultat rendu pour chaque message d'une réception ou d'une annulation. | — |
| Services de domaine | Événement transporté | — | Événement de domaine tel que l'émetteur l'a construit, spécifié par le service qui le publie. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine MSG/BL/VD01. Il est fixé par la réception, par l'annulation que
demande le service émetteur et par le relais, jamais par un utilisateur. Les dates sont prises à l'horloge de
la base.

```mermaid
stateDiagram-v2
    [*] --> PENDING: réception (XEP01)
    PENDING --> CANCELLED: annulation par l'émetteur (XEP02)
    SENT_ERROR --> CANCELLED: annulation par l'émetteur (XEP02)
    PENDING --> SENDING: prise par le relais (BT01/BR01)
    SENT_ERROR --> SENDING: prise par le relais (BT01/BR01)
    SENDING --> SENT_SUCCESS: accepté par le transport (BT01/BR02)
    SENDING --> SENT_ERROR: refusé ou illisible (BT01/BR03, BR04)
    SENDING --> PENDING: lot arrêté ou prise périmée (BT01/BR03, BR05)
    SENT_SUCCESS --> [*]: purge (BT02)
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | PENDING | Un service remet le message et son identifiant est inconnu de la boîte d'envoi (XEP01). | Aucune tentative ; le message est dû après le délai de publication (XEP01/BR04). |
| PENDING, SENT_ERROR | CANCELLED | Le service émetteur annule le message avant que le relais le prenne (XEP02). | Le message n'est jamais envoyé ; sa dernière erreur reçoit le motif de l'annulation. |
| PENDING, SENT_ERROR | SENDING | Le relais prend le message, qui est dû (BT01/BR01). | Date de prise renseignée. |
| SENDING | SENT_SUCCESS | Le transport accepte le message (BT01/BR02). | Date d'envoi, une tentative de plus, dernière erreur effacée. |
| SENDING | SENT_ERROR | Le transport refuse le message : indisponible, délai dépassé (BT01/BR03). | Une tentative de plus, dernière erreur ; le message est dû aussitôt, le relais arrête le lot et attend. |
| SENDING | SENT_ERROR | Le message est illisible (BT01/BR04). | Une tentative de plus, dernière erreur ; le message n'est jamais retenté. |
| SENDING | PENDING ou SENT_ERROR | Le relais a arrêté le lot sur une panne avant de tenter le message (BT01/BR03). | Le message retrouve son statut précédent, sans tentative de plus. |
| SENDING | PENDING | La prise du message est périmée (BT01/BR05). | Le message est dû aussitôt et peut être envoyé une seconde fois. |
| SENT_SUCCESS | — | Le délai de conservation est écoulé depuis l'envoi (BT02). | Le message est purgé. |

## Fonctionnalités

La vue d'ensemble liste les fonctionnalités de l'objet ; les spécificités en portent les règles.

### MSG/BL/BO01 — Message de la boîte d'envoi

#### Vue d'ensemble

| Ref | Description |
|---|---|
| MSG/BL/BO01/XEP01 | Recevoir les messages d'une transaction d'un service et les enregistrer. |
| MSG/BL/BO01/XEP02 | Annuler des messages reçus que le relais n'a pas encore pris. |
| MSG/BL/BO01/XEP03 | Écrire sur place un événement que le service Système publie lui-même. |
| MSG/BL/BO01/SEP05 | Rechercher les messages par service, statut, sujet et période d'enregistrement. |
| MSG/BL/BO01/SEP04 | Consulter un message en entier, avec son contenu. |
| MSG/BL/BO01/XEP04 | Lister les sujets, avec le nombre de messages par statut. |
| MSG/BL/BO01/BT01 | Relayer les messages dus vers le transport. |
| MSG/BL/BO01/BT02 | Purger les messages envoyés après le délai de conservation. |

BT01 et BT02 tournent en arrière-plan dans chaque instance du service. Dans l'application web, le compte d'un
sujet pour un statut ouvre la liste des messages filtrée sur ce sujet et ce statut.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes | MSG/BL/NR01 | Activation. La boîte d'envoi est tenue par le service dont la configuration nomme le schéma : le service Système seul. Ce nom doit être un simple nom de schéma (lettres minuscules, chiffres et soulignés, sans chiffre en tête), sinon le service ne démarre pas. Le transport est celui de Kafka lorsque le service a un producteur Kafka ; sans transport, rien n'est relayé et les messages attendent. |
| Toutes | MSG/BL/BR01 | Livraison au moins une fois. Un message enregistré et non annulé n'est jamais perdu, mais il peut être envoyé deux fois (relais arrêté entre l'envoi et son enregistrement, prise périmée libérée). Tout consommateur de la plateforme doit donc être idempotent. |
| MSG/BL/BO01/XEP01, XEP02 | MSG/BL/VR01 | Routes internes. Les services les appellent directement, sans jeton (un consommateur d'événements ou une tâche de fond publie sans utilisateur) ; la passerelle d'API les refuse à tous (Base, tab1). |
| MSG/BL/BO01/XEP01 | MSG/BL/BO01/XEP01/VR01 | La demande nomme le service émetteur et porte au moins un message, avec son identifiant, son topic, la classe et le contenu de l'événement tel que l'émetteur l'a encodé. La date de publication remise avec un message n'est pas conservée. Une demande mal formée est refusée et n'est pas reprise par l'émetteur. |
| MSG/BL/BO01/XEP01 | MSG/BL/BO01/XEP01/BR01 | Tout ou rien. Les messages d'une demande, qui sont les événements d'une transaction de l'émetteur, sont enregistrés dans une seule transaction : si l'un d'eux est refusé, aucun n'est enregistré. La réponse décide de la validation chez l'émetteur. |
| MSG/BL/BO01/XEP01 | MSG/BL/BO01/XEP01/BR02 | Idempotence. Un message dont l'identifiant est inconnu est enregistré au statut PENDING, sans tentative ; son résultat est RECORDED. Si l'identifiant est déjà enregistré, le message stocké est comparé au message remis : topic, clé, classe et contenu (l'ordre des champs étant indifférent). S'ils sont identiques, le résultat est ALREADY_RECORDED, avec le statut actuel du message et sa date d'enregistrement d'origine, et rien n'est écrit. La réponse porte un résultat par message, dans l'ordre reçu. |
| MSG/BL/BO01/XEP01 | MSG/BL/BO01/XEP01/BR03 | Conflit. Un identifiant déjà enregistré avec un autre topic, une autre clé, une autre classe ou un autre contenu est un identifiant réutilisé : la demande entière est refusée (MSG/BL/BO01/XEP01/MSG01) et l'erreur est journalisée ; l'émetteur ne reprend pas la demande et annule sa transaction. |
| MSG/BL/BO01/XEP01 | MSG/BL/BO01/XEP01/BR04 | Délai de publication. Un message reçu est dû 5 secondes après son enregistrement : le relais ne le prend pas avant, ce qui laisse à l'émetteur le temps de l'annuler si sa propre validation échoue. |
| MSG/BL/BO01/XEP01 | MSG/BL/BO01/XEP01/MSG01 | « Le message `{0}` a déjà été enregistré avec un autre contenu : un identifiant de message ne peut pas être réutilisé » (`error.system.outbox.messageConflict`). |
| MSG/BL/BO01/XEP02 | MSG/BL/BO01/XEP02/VR01 | La demande nomme le service émetteur et au moins un identifiant de message. |
| MSG/BL/BO01/XEP02 | MSG/BL/BO01/XEP02/BR01 | Un message au statut PENDING ou SENT_ERROR passe au statut CANCELLED ; le motif de l'annulation, qui nomme le service, est noté dans sa dernière erreur. L'annulation est idempotente et ne refuse jamais : le résultat est CANCELLED pour un message annulé par cet appel ou par un appel précédent, NOT_FOUND pour un identifiant jamais enregistré, NOT_CANCELLABLE, avec son statut, pour un message que le relais a déjà pris ou envoyé. Une annulation faite est journalisée en avertissement ; une annulation arrivée trop tard est journalisée en erreur, car le message est alors envoyé pour une modification qui n'a pas eu lieu. |
| MSG/BL/BO01/XEP03 | MSG/BL/BO01/XEP03/BR01 | Un événement publié par le service Système lui-même est écrit dans la boîte d'envoi dans la transaction en cours (dans une transaction propre s'il n'y en a aucune), avec l'identifiant de l'événement et le nom du service Système ; il est dû aussitôt, sans délai de publication, puisqu'il ne sera jamais annulé. Le service Système ne publie aujourd'hui aucun événement. |
| MSG/BL/BO01/SEP05, SEP04, XEP04 | MSG/BL/VR02 | La console exige `MESSAGE_READ` et ne modifie aucun message : un utilisateur ne peut ni renvoyer, ni modifier, ni effacer un message. |
| MSG/BL/BO01/SEP05 | MSG/BL/BO01/SEP05/NR01 | Critères, tous facultatifs et cumulés : service émetteur égal ; statut égal ; topic qui contient le texte saisi, sans tenir compte de la casse ; date d'enregistrement à partir du début de la période (inclus) et avant sa fin (exclue). |
| MSG/BL/BO01/SEP05 | MSG/BL/BO01/SEP05/NR02 | Les messages sont rendus par date d'enregistrement décroissante (puis par numéro), avec le nombre total de messages qui répondent aux critères. |
| MSG/BL/BO01/SEP05 | MSG/BL/BO01/SEP05/NR03 | Chaque ligne est rendue sans le contenu de l'événement et avec le début seulement de la dernière erreur (300 caractères). |
| MSG/BL/BO01/SEP04 | MSG/BL/BO01/SEP04/NR01 | Le message est désigné par son numéro. Il est rendu avec sa dernière erreur entière et son contenu tel qu'il est stocké, sans être reconstruit : un message illisible se consulte aussi. |
| MSG/BL/BO01/XEP04 | MSG/BL/BO01/XEP04/BR01 | Pour chaque topic présent dans la boîte d'envoi, par ordre alphabétique : le nombre de messages de chaque statut, la date du dernier enregistrement et celle du dernier envoi, et la liste triée des services qui ont publié sur ce topic. Les comptes viennent de la boîte d'envoi seule : le courtier n'est pas interrogé, et un message purgé (BT02) n'est pas compté. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/NR01 | Le relais démarre avec le service et relève les messages à intervalle fixe (1 seconde) après la fin du relevé précédent. Chaque instance du service Système a son relais, sans verrou commun ni instance désignée. Une erreur pendant un relevé est journalisée et n'arrête pas le relais. Le relais n'est pas une tâche de fond du catalogue (fonction BGT). |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/BR01 | Prise des messages. Chaque relevé prend les messages dus (statut PENDING ou SENT_ERROR et date de prochaine tentative atteinte), par numéro croissant, au plus 100, en ignorant ceux qu'un autre relais tient. Il les passe au statut SENDING et valide aussitôt : deux relais prennent ainsi des messages différents. Un message annulé n'est jamais pris. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/BR02 | Envoi. Les messages pris sont reconstruits à partir de la classe de leur événement (les propriétés inconnues sont ignorées), puis remis au transport un par un, dans l'ordre de leur enregistrement, en dehors de toute transaction. Un message accepté passe au statut SENT_SUCCESS ; un succès remet à zéro le compte des échecs successifs. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/BR03 | Panne du transport. Un message que le transport refuse (exception, délai dépassé) passe au statut SENT_ERROR et il est dû aussitôt. Le relais arrête le lot : les messages pris et non tentés retrouvent leur statut précédent. Il attend ensuite avant le relevé suivant, deux fois plus longtemps après chaque échec successif : 1 s, 2 s, 4 s… jusqu'à 5 minutes. Le relevé suivant repart du premier message dû, ce qui conserve l'ordre. Un message n'est jamais abandonné pour une panne. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/BR04 | Message illisible. Un message dont la classe est inconnue ou dont le contenu ne correspond pas à sa classe passe au statut SENT_ERROR sans date de prochaine tentative : il n'est jamais retenté et il est conservé pour analyse. L'erreur est journalisée et le lot continue. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/BR05 | Prises périmées. Au début de chaque relevé (hors attente), les messages restés au statut SENDING depuis plus de 5 minutes, laissés par un relais arrêté pendant l'envoi, repassent au statut PENDING. Leur nombre est journalisé. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/BR06 | Dernière erreur : le nom de la classe et le message de la cause de l'échec, tronqués à 2 000 caractères. |
| MSG/BL/BO01/BT01 | MSG/BL/BO01/BT01/ED01 | Transport. Le transport ne rend la main qu'une fois le message accepté, et signale une erreur sinon. Le transport Kafka envoie l'événement reconstruit sur le topic et avec la clé enregistrés, dans le format d'un envoi direct par le service émetteur, et attend l'accusé du courtier au plus 10 secondes ; un courtier absent fait échouer la tentative en 10 secondes. L'identifiant de corrélation enregistré accompagne le message, en en-tête, et la journalisation de l'envoi. |
| MSG/BL/BO01/BT02 | MSG/BL/BO01/BT02/BR01 | Toutes les heures (la première fois une heure après le démarrage), les messages SENT_SUCCESS envoyés depuis plus de 7 jours sont purgés. Les messages en erreur et les messages annulés ne sont jamais purgés. Une reprise tardive de l'identifiant d'un message purgé l'enregistre une seconde fois. |

:::warning[À valider]

- Les routes internes de réception et d'annulation ne vérifient pas le nom du service annoncé : tout
  programme qui atteint le service Système à l'intérieur de la grappe peut enregistrer un message au nom d'un
  service ou annuler les messages en attente d'un autre. Le refus de ces routes par la passerelle d'API
  suffit-il ?
- Un message que le transport refuse pour une raison qui lui est propre (message trop volumineux, topic
  refusé) est traité comme une panne : il bloque les messages suivants de tous les services, retentés jusqu'à
  toutes les 5 minutes, sans limite de tentatives ni autre alerte que le journal.
- L'ordre d'envoi n'est garanti que pour un relais ; avec plusieurs instances du service Système, deux
  messages d'une même clé peuvent arriver dans le désordre, et l'attente après une panne est propre à chaque
  instance.
- Les messages illisibles et les messages annulés sont conservés sans limite, sans moyen de les renvoyer ou
  de les effacer, et aucun indicateur ne mesure le nombre de messages en attente. Une prise périmée libérée
  repasse au statut PENDING, même si le message était au statut SENT_ERROR.
- Tout détenteur de `MESSAGE_READ` lit le contenu complet des événements de tous les services, sans filtre
  par site ni par le privilège de lecture de l'objet concerné.
- Chaque recherche compte toutes les lignes qui répondent aux critères ; le tri par date n'est servi par un
  index que lorsqu'un service est nommé, et le filtre sur le topic par aucun : sur une boîte d'envoi
  volumineuse, la console peut être lente. Un sujet dont tous les messages ont été purgés disparaît de la
  liste des sujets.

:::

## Événements

La fonction ne publie aucun événement qui lui soit propre et ne demande aucune notification : elle envoie au
courtier de messages les événements des autres services, sur leurs topics, tels qu'ils ont été remis ;
chacun est spécifié par le service qui le publie.
