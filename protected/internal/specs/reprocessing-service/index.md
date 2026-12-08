---
title: "RPR — Service Retraitement"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Retraitement (reprocessing-service) : introduction, acteurs et fonctions."
---

# RPR — Service Retraitement

| Identifiant | Code | Fonctions |
|---|---|---|
| `reprocessing-service` | RPR | [NTC — Avis de retraitement](./ntc.md), [ORD — Prises en charge](./ord.md), [RTN — Gammes](./rtn.md), [FUP — Tâches de suivi](./fup.md) |

## Introduction

Le service Retraitement (reprocessing-service) organise le retraitement des instruments de la plateforme Elite
Maintenance : les outils et les kits utilisés, par exemple au retour d'une intervention, sont nettoyés avant
de resservir. Un **avis de retraitement** signale qu'un magasin contient des instruments à retraiter. Le
**préposé** le rattache à la **prise en charge** en collecte du magasin, crée une prise en charge à partir de
l'avis, ou le ferme sans suite.

La prise en charge assure les instruments d'un magasin de leur collecte à la fin de leur traitement. Le
préposé y collecte les outils et les kits, aussitôt retenus dans le service Inventaire ; la **gamme de
collecte** les répartit en **groupes**, et chaque groupe suit sa **gamme**, de partition ou de traitement.
Quand tous les groupes ont fini, la prise en charge est terminée et les instruments sont libérés ; les
**tâches de suivi** diligentent ce qui reste à faire jusqu'à la clôture. Les gammes sont communes à tous les
sites ; six gammes sont livrées.

Le service ne tient aucun stock : les articles, les magasins, les emplacements et les outils restent dans le
service Inventaire, qu'il référence par leurs clés d'affaires, et chaque effet d'un retraitement sur le stock
est un appel au service Inventaire sous le code de la prise en charge. Il a son propre schéma de base de
données, reprocessing, écoute sur le port 8087 et inclut le service de base, dont il utilise les capacités.

## Acteurs

| Ref | Intitulé |
|---|---|
| RPR | [Service Retraitement](#rpr) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| PLT | [Service Plateforme](#plt) |
| INV | [Service Inventaire](#inv) |
| DSA | [Service Mise à disposition avancée](#dsa) |
| SYS | [Service Système](#sys) |
| BAS | [Service de base](#bas) |

### RPR — Service Retraitement {#rpr}

Système spécifié. Il détient les avis de retraitement, les prises en charge avec leurs groupes, leurs
instruments, les opérations de leurs groupes et leurs tâches de suivi, et les gammes avec leurs opérations,
leurs gammes suivantes et leurs traductions.

Il consomme la réception d'un ordre de transfert (`dispatch.transfer-order.received`), qui ouvre un avis pour
un ordre de retour (NTC/BL/BO01/XEP01). Il publie trois demandes de notification (RPR-NOTICE-OPEN,
RPR-ORDER-START, RPR-ORDER-COMPLETE), l'événement `platform.status.changed` à chaque changement de statut d'un
avis ou d'une prise en charge, et l'événement `platform.carrier.deleted` à la suppression d'un groupe ou d'une
tâche de suivi ; il ne publie aucun autre événement.

Il fournit aux tableaux de bord cinq indicateurs : avis ouverts, prises en charge en préparation (en collecte
ou en préparation), prises en charge démarrées, groupes en cours (en attente ou en cours, d'une prise en
charge démarrée) et tâches de suivi ouvertes.

### WEB — Application web Elite Maintenance {#web}

Interface des émetteurs, qui émettent et suivent leurs avis, et des préposés, qui traitent les avis, mènent
les prises en charge et leurs tâches de suivi et administrent les gammes. L'écran des tâches de la Mise à
disposition commune (DSP) offre l'action « Émettre un avis de retraitement », qui émet un avis d'origine
DISPATCH_TASK. Les écrans lisent les gammes et les opérations dans la langue de l'utilisateur, sinon par leur
libellé. Chaque entrée du menu demande, outre le privilège de lecture, son privilège de menu (acteur GTW).
Tous les appels passent par la passerelle d'API.

### GTW — Passerelle d'API {#gtw}

Point d'entrée unique : elle authentifie l'utilisateur et transmet ses appels au service avec ses privilèges.
Le service exige le privilège de lecture pour une consultation et le privilège d'écriture pour toute autre
demande : `REPROCESSING_NOTICE_READ` et `REPROCESSING_NOTICE_WRITE` pour les avis ; `REPROCESSING_ORDER_READ`
et `REPROCESSING_ORDER_WRITE` pour les prises en charge, leurs groupes, leurs instruments, leurs opérations et
leurs tâches de suivi, ainsi que pour la création d'une prise en charge à partir d'un avis ;
`REPROCESSING_ROUTINE_READ` et `REPROCESSING_ROUTINE_WRITE` pour les gammes. Une demande qu'aucune de ces
règles ne couvre est refusée à tous. Un changement de statut exige en outre le privilège du statut cible :
`REPROCESSING_NOTICE_STATUS_ATTACHED` et `_CLOSED` pour un avis ; `REPROCESSING_ORDER_STATUS_IN_PREPARATION`,
`_STARTED`, `_COMPLETED`, `_CLOSED` et `_CANCELLED` pour une prise en charge.

Les rôles livrés par le service Plateforme répartissent ces privilèges :

- **STD-REPROCESSING_OPERATOR** (préposé) : tous les privilèges `REPROCESSING_*`, les privilèges du service
  Inventaire que ses appels exigent (`ITEM_READ`, `STORE_ROOM_READ`, `TOOL_READ`, `TOOL_WRITE`,
  `TOOL_STATUS_NOT_OPERATIONAL`, `TOOL_STOCK_READ`, `TOOL_STOCK_WRITE`), `TOOL_STATUS_DISASSEMBLED` (que le
  désassemblage par le service n'exige pas), `UNIT_OF_MEASURE_READ`, `SITE_READ` et `CONTACT_READ` ;
  privilèges de menu `MENU_REPROCESSING_ORDER`, `MENU_REPROCESSING_NOTICE`, `MENU_REPROCESSING_TASK` et
  `MENU_REPROCESSING_ROUTINE` ;
- **STD-REPROCESSING_REQUESTER** (émetteur) : `REPROCESSING_NOTICE_READ`, `REPROCESSING_NOTICE_WRITE`,
  `REPROCESSING_NOTICE_STATUS_CLOSED`, `SITE_READ`, `STORE_ROOM_READ` et `CONTACT_READ` ; privilège de menu
  `MENU_REPROCESSING_NOTICE` ;
- **STD-DISPATCHER** (dispatcheur) : `REPROCESSING_NOTICE_READ` et `REPROCESSING_NOTICE_WRITE` ; privilège de
  menu `MENU_REPROCESSING_NOTICE` ;
- **STD-PLATFORM_ADMIN** : tous les privilèges de la plateforme ;
- **STD-CORE_USER** : la lecture d'un domaine système, qu'exige une valeur de statut, donnée à tous.

:::warning[À valider]

- Les appels au service Inventaire sont faits avec les droits de l'utilisateur. L'émetteur et le dispatcheur,
  sans `REPROCESSING_ORDER_READ`, ne voient pas la prise en charge à laquelle leur avis est rattaché, et seul
  un rôle qui détient aussi les privilèges du service Inventaire peut mener une prise en charge. Ces limites
  sont-elles voulues ?

:::

### PLT — Service Plateforme {#plt}

Il détient les sites, que le service référence par leur code, les privilèges et les rôles du service, les
domaines système NoticeStatus et ReprocessingOrderStatus, dont les valeurs précisent un statut, et la
configuration des séquences RPN, RPO et RRT. Il conserve les documents, les notes et l'historique des statuts
des objets du service (Plateforme, ATT), ainsi que les requêtes enregistrées, les modèles d'export et les
exports personnalisés de ses écrans (Plateforme, SHR). Il consomme les demandes de notification, les
changements de statut et les suppressions que le service publie.

Il livre pour le service :

- le tableau de bord Retraitement (STD-RPR-OPERATOR, des rôles STD-REPROCESSING_OPERATOR et
  STD-PLATFORM_ADMIN) : les cinq indicateurs, les ordres terminés sur trente jours, les avis à prendre en
  charge, les prises en charge en cours et à clôturer, les tâches de suivi à faire ;
- le tableau de bord Mes signalements de retraitement (STD-RPR-REQUESTER, du rôle
  STD-REPROCESSING_REQUESTER) ;
- le tableau de bord Instruments (STD-RPR-INSTRUMENTS, du rôle STD-REPROCESSING_OPERATOR) : les kits à
  préparer et les outils hors service que rend le retraitement, par des widgets du service Inventaire ; les
  widgets de ces tableaux de bord sont codés STD-RPR- ;
- les modèles des trois notifications RPR-, destinées au groupe STD-NOTIF_REPROCESSING ; chaque détenteur du
  rôle STD-PLATFORM_ADMIN les reçoit aussi ;
- trois états de nature SYSTEM, importés par un administrateur : la fiche de prise en charge
  STD-RPT-RPR-ORDER-SHEET et la liste des prises en charge STD-RPT-RPR-ORDER-LIST, dont le paramètre de statut
  offre les valeurs du domaine système ReprocessingOrderStatus, attribuées aux rôles STD-PLATFORM_ADMIN et
  STD-REPROCESSING_OPERATOR ; la fiche d'avis STD-RPT-RPR-NOTICE-SHEET, attribuée aussi à
  STD-REPROCESSING_REQUESTER.

:::warning[À valider]

- Les tableaux de bord et leurs widgets nomment les avis « signalements » et les prises en charge « ordres »,
  alors que l'application web et les notifications disent « avis de retraitement » et « prise en charge ».
  Quel vocabulaire retenir ?

:::

### INV — Service Inventaire {#inv}

Il détient le catalogue (un article TOOL recommande ou non le lavage manuel, un article KIT nomme son
contenant), les outils et les kits physiques, avec le contenant de chaque kit et leur blocage, les magasins
avec leurs emplacements, et les stocks. Le service y lit les magasins et leurs emplacements, les articles, les
outils du site, les outils et kits libres d'un magasin et le contenu d'un kit ; sous le code de la prise en
charge, il y retient et libère les outils, passe un kit en service au statut NOT_OPERATIONAL, désassemble un
kit et transfère les outils et les kits.

Un outil retenu n'accepte que les mouvements qui portent sa référence. Un magasin VIRTUAL ou ADDED_TO_KIT
n'est jamais un magasin de retraitement. Chaque appel est fait avec les droits de l'utilisateur et refuse
plutôt que de se dégrader : un refus de droit reste un refus de droit, une clé inconnue est introuvable, tout
autre refus est renvoyé avec le message du service Inventaire et une indisponibilité refuse l'opération.

### DSA — Service Mise à disposition avancée {#dsa}

Service de mise à disposition du mode centre de retraitement. Il publie la réception d'un ordre de transfert
(`dispatch.transfer-order.received`), que le service consomme pour ouvrir un avis quand l'ordre est un ordre
de retour ; le dispatcheur crée un ordre de retour à partir des avis de retour d'un magasin ou à la main. En
mode intra-hospitalier, où ce service n'est pas déployé, aucun avis n'est ouvert de cette façon. Les tâches de
la Mise à disposition commune (DSP, fonction TSK), qu'il héberge, sont l'origine des avis DISPATCH_TASK, émis
depuis l'application web.

### SYS — Service Système {#sys}

Il reçoit les événements que le service publie et les envoie (Base, OBX ; Système, MSG) ; les messages du
service se consultent dans sa console Messages. Aucune tâche de fond du service Système (fonction BGT) ne
s'exécute dans le service.

### BAS — Service de base {#bas}

Bibliothèque incluse dans le service. Elle fournit les capacités de ses objets (documents, notes, suivi de
statut, génération du code, traductions, export, impression), la recherche et les requêtes enregistrées des
écrans de liste, les indicateurs et les données des widgets, les demandes de notification et la publication
des événements. Ces mécanismes sont décrits dans la spécification du service de base.

## Fonctions

| Ref | Intitulé |
|---|---|
| NTC | [Avis de retraitement](./ntc.md) |
| ORD | [Prises en charge](./ord.md) |
| RTN | [Gammes](./rtn.md) |
| FUP | [Tâches de suivi](./fup.md) |

### NTC — Avis de retraitement

**Description.** Signaler que les instruments d'un magasin doivent être retraités, et traiter ce signalement.

**Périmètre.** La fonction couvre l'émission des avis, à la main ou à la réception d'un ordre de transfert
retour, leur modification, leur consultation, leur rattachement, leur fermeture sans suite et la création
d'une prise en charge à partir d'un avis.

Elle ne couvre pas la prise en charge elle-même (fonction ORD), ni les ordres de transfert (service Mise à
disposition avancée, DSA) et les tâches de mise à disposition (Mise à disposition commune, DSP).

### ORD — Prises en charge

**Description.** Mener le retraitement des instruments d'un magasin, de leur collecte à la fin de leur
traitement.

**Périmètre.** La fonction couvre les prises en charge et leur cycle de vie, le rattachement des avis, la
collecte des instruments, les groupes, l'exécution des opérations et des partitions.

Elle ne couvre pas la définition des gammes (fonction RTN), les tâches de suivi (fonction FUP), la tenue du
stock, dont le service Inventaire exécute les mouvements, ni la reconstitution des kits désassemblés, faite
hors du module.

### RTN — Gammes

**Description.** Définir, pour tous les sites, ce que subissent les groupes d'une prise en charge.

**Périmètre.** La fonction couvre les gammes de partition et de traitement, avec leurs opérations, leurs
gammes suivantes et leurs traductions, et les six gammes livrées.

Elle ne couvre pas l'exécution des gammes par les groupes (fonction ORD).

### FUP — Tâches de suivi

**Description.** Expliquer une situation d'une prise en charge (instrument perdu ou endommagé, incident,
contrôle) et diligenter ce qui reste à faire jusqu'à sa clôture.

**Périmètre.** La fonction couvre les tâches d'une prise en charge, avec leurs documents et leurs notes, et
leur liste à travers les prises en charge.

Elle ne couvre pas la clôture de la prise en charge (fonction ORD), que bloque une tâche à faire.

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 8-Reprocessing-service ». |
