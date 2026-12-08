---
title: "INV — Service Inventaire"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Inventaire (inventory-service) : introduction, acteurs et fonctions."
---

# INV — Service Inventaire

| Identifiant | Code | Fonctions |
|---|---|---|
| `inventory-service` | INV | [REF — Référentiel](./ref.md), [MST — Gestion du stock du matériel](./mst.md), [TST — Gestion du stock des outils](./tst.md), [TIR — Entrée des outils réceptionnés](./tir.md) |

## Introduction

Le service Inventaire (inventory-service) tient le catalogue des articles de la plateforme Elite Maintenance
(matériel, services, outils et kits), les unités de mesure, les magasins et leurs emplacements, ainsi que deux
stocks disjoints : le stock du matériel, tenu en quantités, qui est un stock logique et peut passer sous zéro,
et le stock des outils, où chaque outil physique et chaque kit préparé a sa propre fiche. Tout ce qui est en
stock appartient au site de son magasin. Chaque variation de stock est inscrite dans un registre de mouvements
immuable.

Il sert les magasiniers, les planificateurs et les acheteurs, et fournit aux services Achats, Maintenance,
Actifs et Retraitement et à la mise à disposition (DSP, DSA, DSS) une source unique pour identifier un article
par son numéro, un magasin par la paire (site, code) et un outil par la paire (site, numéro d'outil).

Il crédite les réceptions acceptées dans le service Achats : le matériel aussitôt, les outils au moyen d'une
demande d'entrée d'outils que le magasinier prépare puis valide ligne par ligne. Il ouvre les magasins virtuel
et des kits de chaque site créé dans le service Plateforme, alerte lorsqu'un solde de matériel atteint son
point de commande et demande les notifications de stock bas, de stock négatif et d'ouverture d'une demande
d'entrée d'outils.

## Acteurs

| Ref | Intitulé |
|---|---|
| INV | [Service Inventaire](#inv) |
| WEB | [Application web Elite Maintenance](#web) |
| PLT | [Service Plateforme](#plt) |
| SYS | [Service Système](#sys) |
| PRC | [Service Achats](#prc) |
| MNT | [Service Maintenance](#mnt) |
| AST | [Service Actifs](#ast) |
| DSP | [Mise à disposition commune](#dsp) |
| DSA | [Service Mise à disposition avancée](#dsa) |
| DSS | [Service Mise à disposition standard](#dss) |
| RPR | [Service Retraitement](#rpr) |

### INV — Service Inventaire {#inv}

Système spécifié. Il publie l'événement `inventory.stock.low`, les demandes de notification INV-STOCK-LOW,
INV-STOCK-NEGATIVE et INV-TIR-OPEN, et un événement `platform.status.changed` par changement de statut d'un
outil ou d'une demande d'entrée d'outils. Il consomme les événements `procurement.reception.posted` et
`platform.site.created`, et n'applique qu'une fois une réception ou un site reçus deux fois ; un message que
ses consommateurs rejettent est placé sur le topic `.DLT` correspondant. Ses porteurs de documents, de notes et
de statut (articles, outils, demandes d'entrée d'outils) ne s'effacent jamais : il n'annonce aucune
suppression de porteur.

Il fournit aux tableaux de bord quatorze indicateurs, la plupart par site : articles actifs, articles de
matériel sans coût unitaire, soldes de matériel sous le point de commande, en rupture, en stock négatif ou
sans point de commande, valeur du stock de matériel, réservations de matériel ouvertes, sorties de matériel
des sept derniers jours, outils opérationnels, outils non opérationnels, kits en préparation (kits qui ne sont
pas en service : non assemblés, assemblés en attente de mise en service, désassemblés ou non opérationnels),
réservations d'outils ouvertes et demandes d'entrée d'outils ouvertes. Le tableau de bord des magasins
(STD-INV-STORES) présente les soldes en stock négatif dans le widget STD-INV-NEGATIVE-STOCK ; les widgets
STD-INV-KITS-PREPARING et STD-INV-KITS-LIST comptent et listent les kits en préparation.

### WEB — Application web Elite Maintenance {#web}

Interface des magasiniers, des planificateurs et des acheteurs : ils y administrent le catalogue, les unités
et les magasins, enregistrent les mouvements de stock et les réservations, préparent les kits et les demandes
d'entrée d'outils, et impriment les états des articles, des magasins, des outils et des demandes d'entrée
d'outils.

### PLT — Service Plateforme {#plt}

Détient les sites et les contacts, que le service Inventaire référence par leur code : le site d'un magasin,
le fournisseur d'un outil et l'entreprise qui le possède, dont le nom est copié à côté du code quand celui-ci
change. Seul le fournisseur est contrôlé, à la réception d'un outil. Il fournit les libellés des systèmes de
classification, copiés sur chaque classement d'un article, tient le domaine système ToolStatus, dont les
valeurs précisent le statut d'un outil, et distribue les numéros des séquences ITM, STR et TOL.

Il publie l'événement `platform.site.created` à la création d'un site, que le service Inventaire consomme pour
ouvrir les magasins virtuel et des kits du site. Il consomme les demandes de notification et les changements
de statut que le service publie, et conserve les documents, les notes, l'historique des statuts, les requêtes
enregistrées et les exports des objets du service ; ses tableaux de bord lisent les indicateurs du service.

### SYS — Service Système {#sys}

Reçoit les événements que le service Inventaire publie et les envoie (service de base, fonction OBX ; service
Système, fonction MSG). Le service Inventaire ne déclare aucune tâche de fond.

### PRC — Service Achats {#prc}

Lit le catalogue (articles, unités de mesure, magasins et emplacements) pour ses demandes d'achat, ses bons de
commande et ses réceptions ; il référence un magasin par la paire (site, code) et un emplacement par la paire
(magasin, code). Il lit aussi la composition d'un kit (REF/BL/BO01/R01/SEP04) pour ajouter en une fois à une
demande d'achat ou à un bon de commande une ligne par composant, à la quantité que contient un kit, avec les
droits de l'utilisateur. Il publie l'événement `procurement.reception.posted`, que le service Inventaire
consomme.

### MNT — Service Maintenance {#mnt}

Référence les articles par leur numéro sur les lignes des bons de travail, sans appeler le service Inventaire.
Les réservations, les sorties et les retours liés à une intervention portent en général le numéro du bon de
travail comme référence.

### AST — Service Actifs {#ast}

Référence les articles comme pièces de rechange d'un actif, par leur numéro, et l'outil pour lequel un actif
est enregistré, par la paire (site de l'outil, numéro d'outil). Il n'appelle pas le service Inventaire.

### DSP — Mise à disposition commune {#dsp}

Module hébergé par le service de mise à disposition du mode. Sous le numéro de la demande de mise à
disposition comme référence, elle enregistre comme des mouvements ordinaires (fonctions MST et TST) les
réservations de matériel et d'outils d'une demande et leur annulation, après avoir lu les articles et les
magasins que la demande nomme.

Les appels de la mise à disposition (DSP, DSA, DSS) sont faits avec les droits de l'utilisateur : le rôle
STD-DISPATCH_REQUESTER (requérant) détient `ITEM_READ`, `STORE_ROOM_READ`, `TOOL_READ`, `ITEM_STOCK_READ`,
`ITEM_STOCK_WRITE`, `TOOL_STOCK_READ` et `TOOL_STOCK_WRITE`.

### DSA — Service Mise à disposition avancée {#dsa}

Service de mise à disposition du mode centre de retraitement. Il lit les articles, les magasins, leurs
emplacements avec l'indicateur d'emplacement d'investigation, les quantités par emplacement d'un solde de
matériel et les outils, avec leur magasin, leur emplacement et leur kit ; il ne lit pas les exigences des
articles. Il enregistre deux transferts par ligne d'un ordre de transfert : de l'emplacement d'origine nommé
sur la ligne vers le magasin mobile de l'ordre au départ, puis de ce magasin vers l'emplacement de destination
nommé sur la ligne à la réception. Un outil immobilisé par le service Retraitement ne peut pas être transféré
sous le numéro d'une demande.

### DSS — Service Mise à disposition standard {#dss}

Service de mise à disposition du mode intra-hospitalier. Il lit les magasins, dont il copie le nom sur l'ordre
de mise à disposition qu'il génère, et enregistre, à la livraison de l'ordre, un transfert par ligne, de
l'emplacement d'origine vers l'emplacement de destination nommés sur la ligne.

### RPR — Service Retraitement {#rpr}

Lit les articles, avec la recommandation de lavage manuel, les magasins et leurs emplacements
(REF/BL/BO03/R01/SEP05), les outils et les kits, le contenu d'un kit, ainsi que les outils et les kits d'un
magasin qui ne sont dans aucun kit (TST/BL/BO01/XEP14), parmi lesquels il choisit les instruments d'une prise
en charge.

Sous le code de la prise en charge comme référence, il immobilise les outils et les kits qu'il prend en charge
(TST/BL/BO01/XEP11) et lève ces immobilisations à la fin, à l'annulation de l'ordre ou lorsqu'un instrument en
est enlevé (TST/BL/BO01/XEP12), passe au statut NOT_OPERATIONAL un kit pris en charge qui est en service,
ASSEMBLED ou OPERATIONAL (TST/BL/BO01/SEP10), démonte les kits (TST/BL/BO01/XEP13) et transfère les outils et
les kits vers un emplacement (TST/BL/BO02/R02/SEP01). Il n'échange aucun événement avec le service Inventaire.

Ses appels sont faits avec les droits de l'utilisateur : le rôle STD-REPROCESSING_OPERATOR détient
`ITEM_READ`, `STORE_ROOM_READ`, `TOOL_READ`, `TOOL_WRITE`, `TOOL_STOCK_READ`, `TOOL_STOCK_WRITE`,
`UNIT_OF_MEASURE_READ`, `TOOL_STATUS_NOT_OPERATIONAL` et `TOOL_STATUS_DISASSEMBLED`, et le rôle
STD-REPROCESSING_REQUESTER `STORE_ROOM_READ`.

## Fonctions

| Ref | Intitulé |
|---|---|
| REF | [Référentiel](./ref.md) |
| MST | [Gestion du stock du matériel](./mst.md) |
| TST | [Gestion du stock des outils](./tst.md) |
| TIR | [Entrée des outils réceptionnés](./tir.md) |

### REF — Référentiel

**Description.** Gérer les données de référence du stock : le catalogue des articles, la composition des kits
et les exigences des outils et des kits, les unités de mesure et leurs conversions, les magasins et leurs
emplacements.

**Périmètre.** La fonction couvre les articles, les kits et leur contenant, les exigences, les unités de
mesure, les magasins et leurs emplacements, ainsi que l'ouverture automatique des magasins virtuel et des kits
d'un site créé.

Elle ne couvre pas la synchronisation d'un article avec un système externe, qu'aucun traitement de la
plateforme ne réalise, les quantités en stock et leurs mouvements (fonctions MST et TST), les kits physiques
(fonction TST), les sites et les contacts (service Plateforme), les qualifications et les certifications
elles-mêmes (service Main-d'œuvre), ni les prix négociés avec les fournisseurs (service Achats).

### MST — Gestion du stock du matériel

**Description.** Tenir le stock du matériel (articles de type STANDARD_MATERIAL) par site et par magasin :
soldes, quantités par emplacement, registre des mouvements et réservations.

**Périmètre.** La fonction couvre les soldes et leur valorisation, les mouvements, les réservations, le suivi
de ce qui est sorti sous une référence, le crédit des réceptions publiées par le service Achats, l'alerte de
stock bas et les demandes de notification du service.

Elle ne couvre pas les outils et les kits (fonction TST), les services, qui ne sont tenus dans aucun stock, le
catalogue (fonction REF), ni le réapprovisionnement lui-même (service Achats).

### TST — Gestion du stock des outils

**Description.** Tenir le parc et le stock des outils (articles de type TOOL) et des kits physiques (articles
de type KIT) : fiches outils et leur statut, soldes, registre des mouvements, réservations sur une période,
immobilisations, préparation, désassemblage et démantèlement des kits.

**Périmètre.** La fonction couvre les fiches des outils et des kits physiques et leur statut, y compris la
mise au rebut, le stock des outils, ses mouvements et ses réservations, les immobilisations sous une
référence, ainsi que la préparation, le contenu, la mise en service et le démontage des kits.

Elle ne couvre pas la composition d'un kit (fonction REF), la préparation des outils reçus du service Achats
(fonction TIR), le matériel (fonction MST), ni la maintenance ou l'étalonnage des outils (service Actifs et
service Maintenance).

### TIR — Entrée des outils réceptionnés

**Description.** Faire entrer en stock, outil par outil, les outils d'une réception acceptée dans le service
Achats, au moyen d'une demande d'entrée d'outils préparée puis validée ligne par ligne.

**Périmètre.** La fonction couvre la consultation des demandes, la préparation de leurs lignes, à l'écran ou
par classeur, et leur validation.

Elle ne couvre pas la réception elle-même (service Achats), l'ouverture de la demande, faite par le crédit des
réceptions (fonction MST), ni la réception d'un outil hors commande (fonction TST).

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 2-Inventory-service ». |
