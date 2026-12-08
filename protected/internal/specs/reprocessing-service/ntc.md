---
title: "NTC — Avis de retraitement"
sidebar_label: "NTC — Avis de retraitement"
sidebar_position: 2
description: "Couche métier de la fonction NTC du service Retraitement : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# NTC — Avis de retraitement

Fonction du [service Retraitement (RPR)](./index.md).

## Vue d'ensemble

Un **avis de retraitement** signale que les instruments (outils et kits) d'un magasin doivent être retraités.
L'émetteur n'indique que l'endroit où ils se trouvent. L'avis est saisi à la main, par exemple à la fin d'une
intervention chirurgicale, émis depuis une tâche de mise à disposition, ou ouvert par le service à la
réception d'un ordre de transfert retour, le matériel qui revient ayant été utilisé.

Le préposé au retraitement traite l'avis ouvert : il le **rattache** à la prise en charge en collecte de son
magasin (fonction ORD), **crée une prise en charge** à partir de l'avis, ou le **ferme sans suite** quand rien
n'est à retraiter.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| NTC/BL/VD01 | `NoticeStatus` | Statut d'un avis |
| NTC/BL/VD02 | `NoticeOrigin` | Origine d'un avis |

### NTC/BL/VD01 — Statut d'un avis

| Code | Description |
|---|---|
| OPEN | Ouvert : l'avis est modifiable et attend d'être rattaché ou fermé. |
| ATTACHED | Rattaché à une prise en charge. Statut final. |
| CLOSED | Fermé sans suite. Statut final. |

### NTC/BL/VD02 — Origine d'un avis

| Code | Description |
|---|---|
| STANDARD | Standard : avis saisi à la main ; sa référence d'origine est libre et le plus souvent vide. |
| DISPATCH_TASK | Tâche de mise à disposition : avis émis depuis une tâche de mise à disposition (DSP, fonction TSK), par l'action « Émettre un avis de retraitement » de l'écran des tâches ; sa référence d'origine nomme la tâche. |
| RETURN_TRANSFER_ORDER | Ordre de transfert retour : avis ouvert par le service à la réception d'un ordre de transfert retour ; sa référence d'origine est le code de l'ordre. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| NTC/BL/BO01 | `ReprocessingNotice` | Avis de retraitement | (siteCode, code) | DOC, NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes, **TRA** traductions. Un tiret signifie qu'aucune capacité n'est
portée.

### NTC/BL/BO01 — Avis de retraitement

L'avis est identifié par son code au sein de son site. Il désigne le magasin où se trouvent les instruments
et, quand ce magasin a des emplacements actifs, l'emplacement ; son origine (NTC/BL/VD02) et sa référence
d'origine disent d'où il vient, et son émetteur est l'auteur de sa création. Une fois rattaché, il nomme sa
prise en charge. Il s'imprime par la fiche d'avis STD-RPT-RPR-NOTICE-SHEET, qui donne aussi le statut de sa
prise en charge et ses notes.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| ORD/BL/BO01 | Prise en charge | `ReprocessingOrder` | Prise en charge à laquelle l'avis est rattaché ; une prise en charge a zéro, un ou plusieurs avis. | DOC, NOT, STA, SEQ |
| Service Inventaire | Magasin, Emplacement | — | Magasin où se trouvent les instruments et son emplacement, référencés par leur code au sein du site. | — |
| Mise à disposition (DSA, DSP) | Ordre de transfert, Tâche | — | Ordre de transfert retour (DSA) dont la réception ouvre l'avis, ou tâche de mise à disposition (DSP) d'où il est émis, nommés par la référence d'origine. | — |
| Service Plateforme | Site | — | Site de l'avis, référencé par son code. | — |

#### Cycle de vie

Le statut de l'avis prend ses valeurs dans le domaine NTC/BL/VD01. Il est modifié par le changement de statut
(NTC/BL/BO01/SEP10), qu'emploient aussi la création d'une prise en charge à partir d'un avis
(NTC/BL/BO01/XEP02) et le rattachement des avis à une prise en charge (ORD/BL/BO01/SEP01, ORD/BL/BO01/XEP01),
sous le privilège `REPROCESSING_NOTICE_STATUS_<STATUT>` du statut cible. OPEN est le statut de la création ;
ATTACHED et CLOSED sont des statuts finaux.

```mermaid
stateDiagram-v2
    [*] --> OPEN: émission (SEP01) ou ordre de transfert retour (XEP01)
    OPEN --> ATTACHED: rattachement à la prise en charge en collecte
    OPEN --> CLOSED: fermeture sans suite
    ATTACHED --> [*]
    CLOSED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | OPEN | Émission à la main (NTC/BL/BO01/SEP01) ou réception d'un ordre de transfert retour (NTC/BL/BO01/XEP01). | Demande de notification RPR-NOTICE-OPEN. |
| OPEN | ATTACHED | Le magasin de l'avis a une prise en charge en collecte ; si elle nomme un emplacement, l'avis en nomme un aussi (NTC/BL/BO01/SEP10/VR01, VR02). | L'avis est rattaché à cette prise en charge (NTC/BL/BO01/SEP10/PC01). |
| OPEN | CLOSED | Un motif est donné (NTC/BL/BO01/SEP10/VR03). | L'avis est fermé sans suite. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code, traductions) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### NTC/BL/BO01 — Avis de retraitement

#### Vue d'ensemble

| Ref | Description |
|---|---|
| NTC/BL/BO01/CEP02 | Exporter des avis. |
| NTC/BL/BO01/SEP01 | Émettre un avis. |
| NTC/BL/BO01/SEP02 | Modifier un avis ouvert. |
| NTC/BL/BO01/SEP04 | Consulter un avis, avec sa prise en charge. |
| NTC/BL/BO01/SEP05 | Rechercher des avis. |
| NTC/BL/BO01/SEP10 | Changer le statut d'un avis : le rattacher à la prise en charge en collecte de son magasin ou le fermer sans suite ; consulter l'historique des statuts. |
| NTC/BL/BO01/XEP01 | Ouvrir un avis à la réception d'un ordre de transfert retour. |
| NTC/BL/BO01/XEP02 | Créer une prise en charge à partir d'un avis ouvert. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| NTC/BL/BO01/SEP01 | NTC/BL/BO01/SEP01/NR01 | L'avis est créé au statut OPEN. Son code est saisi ou généré par la séquence RPN du site (préfixe RPN, six chiffres) ; il est unique au sein du site. L'origine est obligatoire ; la référence d'origine et la description sont libres. |
| NTC/BL/BO01/SEP01 | NTC/BL/BO01/SEP01/VR01 | Le magasin est un magasin du site dans le service Inventaire, actif, ni VIRTUAL ni ADDED_TO_KIT. La règle vaut pour tout magasin que nomme le service. |
| NTC/BL/BO01/SEP01, SEP02 | NTC/BL/BO01/SEP01/VR02 | Règle de l'emplacement, commune à l'avis et à la prise en charge : quand le magasin a au moins un emplacement actif, l'emplacement est obligatoire et doit être l'un d'eux ; quand il n'en a aucun, un emplacement est refusé. |
| NTC/BL/BO01/SEP01, SEP02 | NTC/BL/BO01/SEP01/ED01 | L'émission et la modification interrogent le service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`). Un refus du service Inventaire est renvoyé avec son message ; s'il ne répond pas, l'enregistrement est refusé. |
| NTC/BL/BO01/SEP02 | NTC/BL/BO01/SEP02/VR01 | Seul un avis au statut OPEN est modifiable. |
| NTC/BL/BO01/SEP02 | NTC/BL/BO01/SEP02/VR02 | Le site et le magasin sont immuables. |
| NTC/BL/BO01/SEP02 | NTC/BL/BO01/SEP02/NR01 | Le code et l'origine sont immuables. L'emplacement, la description et la référence d'origine sont modifiables, l'emplacement sous la règle SEP01/VR02 ; la référence d'origine d'un avis RETURN_TRANSFER_ORDER est immuable. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et si l'utilisateur détient le privilège du statut cible. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/VR01 | Rattachement (ATTACHED) : le magasin de l'avis, au sein de son site, a une prise en charge au statut COLLECTING. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/VR02 | Rattachement (ATTACHED) : quand cette prise en charge nomme un emplacement, l'avis doit en nommer un. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/PC01 | Une fois le statut changé, l'avis est rattaché à la prise en charge en collecte de son magasin. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/VR03 | Fermeture sans suite (CLOSED) : un motif est obligatoire. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/BR02 | Aucun avis n'est fermé ni rattaché automatiquement : seul l'utilisateur change le statut d'un avis. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/NR01 | Le changement peut être précisé par une valeur de statut : une valeur du groupe du statut cible dans le domaine système NoticeStatus du service Plateforme (Base, STA). Un changement fait par le service lui-même n'en nomme aucune. |
| NTC/BL/BO01/SEP10 | NTC/BL/BO01/SEP10/ED01 | Chaque changement de statut, à la main ou par le service, publie `platform.status.changed` (NTC/BL/BO01/SEP10/EV01) ; l'historique des statuts relève de la capacité STA (Base, STA). |
| NTC/BL/BO01/XEP01 | NTC/BL/BO01/XEP01/NR01 | Seul un ordre de type RETURN ouvre un avis ; un ordre SEND est ignoré. L'avis est créé sous l'acteur système KAFKA, au statut OPEN, au site de l'ordre, avec un code de la séquence RPN de ce site, pour le magasin de destination de l'ordre, avec l'origine RETURN_TRANSFER_ORDER et le code de l'ordre comme référence d'origine. Il ne nomme aucun emplacement et le magasin n'est pas contrôlé auprès du service Inventaire. |
| NTC/BL/BO01/XEP01 | NTC/BL/BO01/XEP01/BR01 | Un ordre n'ouvre qu'un avis : l'ordre est inscrit comme traité dans la transaction de l'avis, et un événement reçu une seconde fois est ignoré. |
| NTC/BL/BO01/XEP01 | NTC/BL/BO01/XEP01/BR02 | Le service ne rattrape pas les événements publiés avant son premier démarrage. Un message qui échoue est repris quatre fois avec un délai croissant, puis publié sur `dispatch.transfer-order.received.DLT` ; un message illisible y part sans reprise. Chaque traitement est journalisé à son début, à sa réussite et à son échec. |
| NTC/BL/BO01/XEP02 | NTC/BL/BO01/XEP02/VR01 | L'avis doit être au statut OPEN. |
| NTC/BL/BO01/XEP02 | NTC/BL/BO01/XEP02/NR01 | La prise en charge est créée comme par ORD/BL/BO01/SEP01, avec le site, le magasin et l'emplacement de l'avis et sans gamme de collecte, puis l'avis lui est rattaché (SEP10) : toutes les règles de la création s'appliquent. La fonctionnalité exige `REPROCESSING_ORDER_WRITE` et `REPROCESSING_NOTICE_STATUS_ATTACHED`. |

:::warning[À valider]

- Un avis ouvert à la réception d'un ordre de transfert retour ne nomme aucun emplacement ; si son magasin en
  a, il ne peut être ni rattaché à une prise en charge qui en nomme un ni servir à en créer une tant que le
  préposé ne lui en a pas donné. Faut-il reprendre l'emplacement de destination des lignes de l'ordre ?
- L'origine d'un avis émis à la main est libre, RETURN_TRANSFER_ORDER et DISPATCH_TASK compris, et la
  référence d'origine n'est contrôlée ni contre l'ordre de transfert ni contre la tâche. Faut-il réserver
  RETURN_TRANSFER_ORDER au service et contrôler la référence d'une tâche ?
- L'emplacement d'un avis rattaché n'est pas comparé à celui de la prise en charge, et un avis rattaché à une
  prise en charge annulée reste ATTACHED. Faut-il exiger le même emplacement et rouvrir les avis d'une prise
  en charge annulée ?
- Chaque ordre de retour reçu ouvre un avis, quels que soient les outils qu'il ramène et son magasin de
  destination, alors que le dispatcheur crée ces ordres à partir des avis de retour ou à la main. Faut-il
  n'ouvrir un avis que pour certains ordres de retour (issus d'avis de retour, vers un magasin de
  retraitement) ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| NTC/BL/BO01/XEP01 | NTC/BL/BO01/XEP01/EV01 | `dispatch.transfer-order.received`, consommé : publié par le service Mise à disposition avancée (DSA) à la réception d'un ordre de transfert (TRF/BL/BO01/XEP02/EV01). |
| NTC/BL/BO01/SEP01, XEP01 | NTC/BL/BO01/SEP01/EV01 | Demande de notification RPR-NOTICE-OPEN (NTR/BL/BO01/XEP01) : publiée pour chaque avis créé, émis à la main ou ouvert par le service, une fois sa création validée ; consommée par le service Plateforme. |
| NTC/BL/BO01/SEP10, XEP02 | NTC/BL/BO01/SEP10/EV01 | `platform.status.changed` : publié à chaque changement de statut d'un avis ; consommé par le service Plateforme, qui l'inscrit dans l'historique des statuts. |
