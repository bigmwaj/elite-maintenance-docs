---
title: "RTN — Avis de retour"
sidebar_label: "RTN — Avis de retour"
sidebar_position: 4
description: "Couche métier de la fonction RTN du service Mise à disposition avancée : domaines de valeur, objets métier, fonctionnalités et règles."
---

# RTN — Avis de retour

Fonction du [service Mise à disposition avancée (DSA)](./index.md).

## Vue d'ensemble

Un **avis de retour** signale au dispatcheur que des instruments (kits et outils) peuvent être collectés dans
un magasin et ramenés, par exemple au magasin d'intervention à la fin d'une intervention. Volontairement
court, il n'indique que l'endroit où se trouvent les instruments, avec une description libre. Il est émis à la
main, par le requérant ou par le dispatcheur.

Le dispatcheur traite l'avis ouvert : il crée un ordre de retour à partir des avis ouverts d'un magasin,
magasin d'origine de l'ordre, ou rattache l'avis à un ordre de retour planifié qui part de ce magasin
(fonction TRF) ; il peut aussi le fermer sans suite quand rien n'est à collecter. Un ordre de retour peut
répondre à plusieurs avis, ou à aucun.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| RTN/BL/VD01 | `ReturnNoticeStatus` | Statut d'un avis de retour |

### RTN/BL/VD01 — Statut d'un avis de retour

| Code | Description |
|---|---|
| OPEN | Ouvert : l'avis est modifiable et attend d'être rattaché à un ordre de retour ou fermé. |
| ATTACHED | Rattaché : l'avis est repris par un ordre de retour qui part de son magasin. |
| CLOSED | Fermé : l'avis est fermé sans suite ; rien ne sera collecté pour lui. Statut final. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| RTN/BL/BO01 | `ReturnNotice` | Avis de retour | (siteCode, code) | SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### RTN/BL/BO01 — Avis de retour

L'avis est identifié par son code au sein de son site ; le code est saisi ou généré par la séquence RTN du
site. Il désigne le magasin où les instruments peuvent être collectés et, quand ce magasin a des emplacements
actifs, l'emplacement ; son émetteur est l'auteur de sa création. Il ne porte ni documents, ni notes, ni
historique des statuts. Il est imprimable depuis sa liste et sa fiche ; aucun modèle d'état d'avis de retour
n'est livré avec la plateforme.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TRF/BL/BO01 | Ordre de transfert | `TransferOrder` | Ordre de retour auquel l'avis est rattaché ; un ordre de retour a zéro, un ou plusieurs avis, un ordre d'envoi aucun. Vide tant que l'avis est ouvert ou s'il est fermé. | DOC, NOT, STA, SEQ |
| Service Inventaire | Magasin, Emplacement | — | Magasin où les instruments peuvent être collectés et son emplacement, référencés par leur code au sein du site. | — |
| Service Plateforme | Site | — | Site de l'avis, référencé par son code. | — |

#### Cycle de vie

Le statut de l'avis prend ses valeurs dans le domaine RTN/BL/VD01. Il est modifié par la fonctionnalité de
changement de statut (RTN/BL/BO01/SEP10), que réalisent la fermeture de l'avis, la création d'un ordre de
retour à partir d'avis (TRF/BL/BO01/SEP01), le rattachement d'avis à un ordre de retour (TRF/BL/BO01/XEP03) et
leur détachement (TRF/BL/BO01/XEP04).

```mermaid
stateDiagram-v2
    [*] --> OPEN: émission (SEP01)
    OPEN --> ATTACHED: création d'un ordre de retour ou rattachement
    ATTACHED --> OPEN: détachement (TRF XEP04)
    OPEN --> CLOSED: fermeture sans suite
    CLOSED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | OPEN | Émission de l'avis (RTN/BL/BO01/SEP01). | L'avis apparaît au dispatcheur parmi les avis ouverts de son magasin et dans l'indicateur des retours à collecter. |
| OPEN | ATTACHED | Création d'un ordre de retour à partir de l'avis, ou rattachement à un ordre de retour (RTN/BL/BO01/SEP10/VR02). | L'avis nomme l'ordre de retour (RTN/BL/BO01/SEP10/PC01). |
| ATTACHED | OPEN | Détachement de l'avis d'un ordre de retour encore planifié (TRF/BL/BO01/XEP04). | L'avis ne nomme aucun ordre ; il peut être rattaché à un autre ordre ou fermé (RTN/BL/BO01/SEP10/PC01). |
| OPEN | CLOSED | Décision de fermer l'avis sans suite (RTN/BL/BO01/SEP02/VR01). | L'avis cesse d'être proposé pour un ordre de retour. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux fonctionnalités de
la vue d'ensemble.

### RTN/BL/BO01 — Avis de retour

#### Vue d'ensemble

| Ref | Description |
|---|---|
| RTN/BL/BO01/CEP02 | Exporter des avis de retour. |
| RTN/BL/BO01/SEP01 | Émettre un avis. |
| RTN/BL/BO01/SEP02 | Modifier l'emplacement et la description d'un avis ouvert. |
| RTN/BL/BO01/SEP04 | Consulter un avis, avec l'ordre de retour auquel il est rattaché. |
| RTN/BL/BO01/SEP05 | Rechercher des avis ; les avis d'un ordre se filtrent sur son code. |
| RTN/BL/BO01/SEP10 | Changer le statut d'un avis : le fermer sans suite ; son rattachement à un ordre de retour et son détachement passent par les ordres de transfert (TRF/BL/BO01/SEP01, XEP03, XEP04). |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| RTN/BL/BO01/SEP01 | RTN/BL/BO01/SEP01/NR01 | L'avis est créé au statut OPEN, à la date du jour. Son code, saisi ou généré, est unique au sein du site. La description est libre. |
| RTN/BL/BO01/SEP01 | RTN/BL/BO01/SEP01/VR01 | Le magasin est un magasin réel et actif du site dans le service Inventaire (Mise à disposition commune (DSP), DRQ/BL/BO01/SEP01/VR01). |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/VR02 | Quand le magasin a au moins un emplacement actif, l'emplacement est obligatoire (`error.dispatch.binRequired`) et doit être l'un d'eux (`error.dispatch.binNotInStoreRoom`) ; quand il n'en a aucun, un emplacement est refusé (`error.dispatch.binNotExpected`). |
| RTN/BL/BO01/SEP01, SEP02 | RTN/BL/BO01/SEP01/ED01 | L'émission et la modification de l'emplacement interrogent le service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`). Un refus du service Inventaire est renvoyé avec son message ; s'il ne répond pas, l'enregistrement est refusé. |
| RTN/BL/BO01/SEP02, SEP10 | RTN/BL/BO01/SEP02/VR01 | Seul un avis au statut OPEN est modifié, rattaché ou fermé (`error.dispatch.returnNoticeNotOpen`, qui cite son statut). |
| RTN/BL/BO01/SEP02 | RTN/BL/BO01/SEP02/VR02 | Le site et le magasin ne changent jamais (`error.dispatch.returnNoticeSiteImmutable`, `error.dispatch.returnNoticeStoreRoomImmutable`) ; reçus inchangés, ils sont ignorés. |
| RTN/BL/BO01/SEP02 | RTN/BL/BO01/SEP02/NR01 | Le code reçu est ignoré ; l'emplacement n'est recontrôlé (SEP01/VR02) que s'il change. |
| RTN/BL/BO01/SEP10 | RTN/BL/BO01/SEP10/BR01 | L'avis ne porte pas le suivi de statut du service de base : aucun privilège de statut n'existe, aucun motif n'est demandé et aucun historique n'est tenu. La fermeture exige `RETURN_NOTICE_WRITE` ; le rattachement et le détachement exigent `TRANSFER_ORDER_WRITE`. |
| RTN/BL/BO01/SEP10 | RTN/BL/BO01/SEP10/VR02 | Rattachement : l'ordre est un ordre de retour planifié (TRF/BL/BO01/XEP03/VR01) qui part du magasin de l'avis, au même site (`error.dispatch.returnNoticeOtherRoom`). |
| RTN/BL/BO01/SEP10 | RTN/BL/BO01/SEP10/PC01 | Chaque changement de statut enregistre la date du jour. Le rattachement nomme l'ordre de retour sur l'avis ; le détachement l'efface. |
| RTN/BL/BO01/SEP10 | RTN/BL/BO01/SEP10/BR02 | Aucun avis n'est ouvert, rattaché ou fermé automatiquement. Un avis rattaché reste ATTACHED une fois son ordre parti, arrivé ou reçu. |
| RTN/BL/BO01/SEP05, CEP02 | RTN/BL/BO01/SEP05/NR01 | La liste et l'export exigent `RETURN_NOTICE_READ` ; la liste est triée par défaut par code décroissant, puis par site. |

:::warning[À valider]

-  Le requérant détient `RETURN_NOTICE_WRITE` et peut donc fermer sans suite un avis ouvert, même émis par un
  autre utilisateur, alors que la fermeture est une décision du dispatcheur. Faut-il la réserver au
  dispatcheur ou à l'émetteur de l'avis ?
-  L'émission d'un avis ne demande aucune notification ; le dispatcheur ne l'apprend que par l'indicateur «
  Retours à collecter » et la liste des avis, alors qu'un avis de retraitement demande la notification
  RPR-NOTICE-OPEN. Faut-il une notification à l'émission d'un avis de retour ?

:::

## Événements

La fonction ne publie ni ne consomme aucun événement et ne demande aucune notification.
