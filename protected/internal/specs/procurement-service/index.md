---
title: "PRC — Service Achats"
sidebar_label: "Spécification du service"
sidebar_position: 1
description: "Spécification fonctionnelle du service Achats (procurement-service) : introduction, acteurs et fonctions."
---

# PRC — Service Achats

| Identifiant | Code | Fonctions |
|---|---|---|
| `procurement-service` | PRC | [VND — Fournisseurs](./vnd.md), [PRQ — Demandes d'achat](./prq.md), [POR — Bons de commande](./por.md), [RCV — Réceptions](./rcv.md), [SIV — Factures fournisseurs](./siv.md) |

## Introduction

Le service Achats (procurement-service) gère le cycle d'approvisionnement de la plateforme Elite Maintenance :
les fournisseurs, les demandes d'achat, les bons de commande, les réceptions et les factures des fournisseurs.
Il transforme un besoin exprimé par un demandeur en une commande passée à un fournisseur, constate ce qui a
été livré, puis rapproche ce que le fournisseur facture de ce qui a été commandé et reçu. Il sert les
demandeurs, les acheteurs, les approbateurs et les magasiniers.

Chaque demande, bon de commande, réception et facture fournisseur appartient à un site, au sein duquel son
numéro est attribué. Le service s'appuie sur le catalogue du service Inventaire et sur les contacts et les
sites du service Plateforme : les références d'une demande ou d'un bon de commande sont vérifiées à
l'approbation, une ligne de bon de commande et une réception interrogent le catalogue dès leur saisie, et une
facture fournisseur n'interroge aucun autre service.

L'acceptation d'une réception est publiée pour que le service Inventaire crédite le stock. L'approbation d'une
demande d'achat, celle d'un bon de commande, l'acceptation d'une réception et l'approbation d'une facture
fournisseur donnent chacune lieu à une demande de notification (PRC-PR-APPROVE, PRC-PO-APPROVE,
PRC-RCP-ACCEPT, PRC-INV-APPROVE) ; un refus n'est pas notifié.

## Acteurs

| Ref | Intitulé |
|---|---|
| PRC | [Service Achats](#prc) |
| WEB | [Application web Elite Maintenance](#web) |
| GTW | [Passerelle d'API](#gtw) |
| PLT | [Service Plateforme](#plt) |
| INV | [Service Inventaire](#inv) |
| SYS | [Service Système](#sys) |
| BAS | [Service de base](#bas) |

### PRC — Service Achats {#prc}

Système spécifié. Il détient les fournisseurs, les demandes d'achat, les bons de commande, les réceptions et
les factures fournisseurs. Il publie la création et les changements de statut d'un bon de commande, la
réception acceptée (`procurement.reception.posted`), la facture fournisseur approuvée
(`procurement.invoice.approved`), la suppression d'une facture et ses quatre demandes de notification ; il ne
consomme aucun événement et ne déclare aucune tâche de fond. Seule une facture fournisseur en brouillon ou
rejetée se supprime (SIV/BL/BO01/SEP03) ; un fournisseur, une demande, un bon et une réception ne se
suppriment pas.

Il fournit aux tableaux de bord ses indicateurs : demandes et bons en attente d'approbation, bons ouverts ou
en retard, livraisons attendues, valeur à recevoir, réceptions en brouillon, fournisseurs actifs.

### WEB — Application web Elite Maintenance {#web}

Interface par laquelle les demandeurs, les acheteurs, les approbateurs et les magasiniers saisissent et
approuvent les demandes d'achat et les bons de commande, enregistrent les réceptions, puis saisissent,
rapprochent et approuvent les factures des fournisseurs.

### GTW — Passerelle d'API {#gtw}

Point d'entrée des appels de l'application web : elle authentifie l'utilisateur et transmet ses appels au
service, avec un délai allongé pour les changements de statut, l'impression et les exports.

Privilèges du service cités par cette spécification : lecture `VENDOR_READ`, `PURCHASE_REQUEST_READ`,
`PURCHASE_ORDER_READ`, `RECEPTION_READ` et `INVOICE_READ` ; écriture d'une facture `INVOICE_WRITE` ;
changement de statut `PURCHASE_REQUEST_STATUS_<statut cible>`, `PURCHASE_ORDER_STATUS_<statut cible>`,
`RECEPTION_STATUS_<statut cible>` et `INVOICE_STATUS_<statut cible>` (SUBMITTED, APPROVED, REJECTED, PAID,
CANCELLED) ; entrée de menu des factures `MENU_INVOICE`.

### PLT — Service Plateforme {#plt}

Il détient les contacts et les sites que le service référence par leur code : un fournisseur est un contact
de type entreprise, le demandeur, le réceptionnaire et le livreur sont des contacts. Il détient aussi les
systèmes de classification dans lesquels une demande d'achat est classée, dont il fournit les libellés, et
les domaines système où un changement de statut choisit une valeur.

Il conserve pour le service les documents, les notes et l'historique des statuts de ses objets, ses requêtes
enregistrées, ses exports et la configuration des séquences PR, PO, RC et IV. Il consomme les demandes de
notification du service et tient le catalogue des privilèges et leur attribution aux rôles.

### INV — Service Inventaire {#inv}

Il détient le catalogue : articles, unités de mesure, magasins et emplacements. Une ligne d'achat référence un
article par son numéro et une unité par son code ; un magasin est désigné par son site et son code, un
emplacement par son code au sein du magasin. L'ajout de lignes en lot y lit aussi la composition des kits. Il
consomme l'événement `procurement.reception.posted` : il crédite le stock de matériel et ouvre, pour les
outils reçus, une demande de prise en charge d'outils.

### SYS — Service Système {#sys}

Il reçoit les événements que le service publie. S'il ne répond pas, une modification qui publie un événement
(création d'un bon de commande, changement de statut, acceptation d'une réception, approbation ou suppression
d'une facture) est refusée.

### BAS — Service de base {#bas}

Bibliothèque partagée qui apporte au service ses capacités communes : documents, notes, classification, suivi
de statut, génération des codes, import et export, requêtes enregistrées, indicateurs, impression des états,
inclusion des dépendances, demandes de notification et publication des événements. Ce document ne décrit pas
leur comportement.

## Fonctions

| Ref | Intitulé |
|---|---|
| VND | [Fournisseurs](./vnd.md) |
| PRQ | [Demandes d'achat](./prq.md) |
| POR | [Bons de commande](./por.md) |
| RCV | [Réceptions](./rcv.md) |
| SIV | [Factures fournisseurs](./siv.md) |

### VND — Fournisseurs

**Description.** Tenir la liste des fournisseurs auprès desquels l'organisation achète, chacun étant un
contact de type entreprise du service Plateforme.

**Périmètre.** La fonction couvre la création d'un fournisseur à partir d'un contact, son activation et sa
désactivation, sa recherche, son import et son export. Les coordonnées du fournisseur sont tenues sur le
contact, hors de la fonction.

### PRQ — Demandes d'achat

**Description.** Exprimer et faire approuver un besoin d'achat, décrit par des lignes.

**Périmètre.** La fonction couvre la saisie d'une demande et de ses lignes, sa copie, sa classification, sa
soumission, son approbation ou son rejet et son annulation. Elle définit les domaines et les règles communs
aux lignes d'achat. La commande elle-même relève de la fonction POR : l'approbation crée le bon de commande,
que la demande suit ensuite.

### POR — Bons de commande

**Description.** Passer commande auprès d'un fournisseur et suivre les quantités reçues et facturées de
chaque ligne.

**Périmètre.** La fonction couvre la saisie d'un bon de commande et de ses lignes, sa copie, son cycle
d'approbation, sa passation, sa clôture et son annulation, ainsi que le bon créé à l'approbation d'une
demande d'achat. Ce qui est livré relève de la fonction RCV et ce qui est facturé de la fonction SIV.

### RCV — Réceptions

**Description.** Constater ce qui a été livré contre un bon de commande commandé, avec la destination de
chaque quantité reçue.

**Périmètre.** La fonction couvre la création d'une réception, la saisie de ses lignes et des informations
de livraison, son acceptation ou son annulation. Le crédit du stock et l'identification des outils reçus
(numéro, numéro de série) relèvent du service Inventaire.

### SIV — Factures fournisseurs

**Description.** Enregistrer la facture d'un fournisseur contre un bon de commande commandé et la rapprocher
de ce qui a été commandé et reçu.

**Périmètre.** La fonction couvre la saisie d'une facture et de ses lignes, leur préremplissage par ce qui
est reçu et pas encore facturé, sa soumission, son approbation ou son rejet, son paiement, son annulation et
sa suppression. Le paiement lui-même, la comptabilisation et les avoirs sont hors périmètre : le statut PAID
est seulement constaté, et une facture approuvée ne se corrige ni ne s'annule.

## Suivi des modifications

| Date | Auteur | Description |
|---|---|---|
| 2026-11-21 | Claude | Version initiale. |
| 2026-12-07 | Claude | Reprise dans la documentation interne, depuis le document Drive « 3-Procurement-service ». |
