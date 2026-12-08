---
title: "TIR — Entrée des outils réceptionnés"
sidebar_label: "TIR — Entrée des outils réceptionnés"
sidebar_position: 5
description: "Couche métier de la fonction TIR du service Inventaire : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TIR — Entrée des outils réceptionnés

Fonction du [service Inventaire (INV)](./index.md).

## Vue d'ensemble

La fonction fait entrer en stock les outils d'une réception acceptée dans le service Achats. Une réception dit
combien d'outils d'un article sont arrivés, mais pas lesquels : chaque réception qui contient des outils ouvre
donc une **demande d'entrée d'outils**. Le magasinier **prépare** chaque ligne, à l'écran ou au moyen d'un
classeur pré-rempli, en nommant les outils un par un, puis la **valide**, ce qui crée les fiches des outils et
crédite le stock.

Les fonctionnalités de la demande exigent les privilèges du stock des outils : `TOOL_STOCK_READ` et
`TOOL_STOCK_WRITE`.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| TIR/BL/VD01 | `ToolIntakeRequestStatus` | Statut d'une demande d'entrée d'outils |
| TIR/BL/VD02 | `ToolIntakeRequestLineStatus` | Statut d'une ligne de demande d'entrée d'outils |

### TIR/BL/VD01 — Statut d'une demande d'entrée d'outils

| Code | Description |
|---|---|
| OPEN | Ouverte : aucune ligne n'est encore validée. Statut à la création. |
| PARTIALLY_POSTED | Partiellement validée : au moins une ligne est validée et au moins une est encore en attente. |
| POSTED | Validée : toutes les lignes sont validées. Statut final. |

### TIR/BL/VD02 — Statut d'une ligne de demande d'entrée d'outils

| Code | Description |
|---|---|
| PENDING | En attente : la ligne peut être préparée et validée. |
| POSTED | Validée : ses outils sont créés et en stock ; la ligne est figée. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TIR/BL/BO01 | `ToolIntakeRequest` | Demande d'entrée d'outils | (siteCode, receptionNumber) ; une seule demande par réception | STA, DOC, NOT |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TIR/BL/BO01 — Demande d'entrée d'outils

La demande est désignée par le numéro de la réception dont elle provient, sur son site ; l'identifiant de la
réception, unique, garantit qu'une réception n'ouvre qu'une demande. Elle n'a pas de numéro propre, et
l'utilisateur ne peut ni la créer ni l'effacer. Son en-tête, recopié de la réception, n'est pas modifiable.
Son site est celui des magasins de ses lignes, tous du même site. Elle est imprimable.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TIR/BL/BO01/R01 | Ligne | `ToolIntakeRequestLine` | Une ligne par ligne d'outils de la réception : article, nombre entier d'outils reçus, prix d'un outil, destination et caractéristiques communes des outils, pré-remplies avec la date de réception et le prix unitaire. Statut : TIR/BL/VD02. | — |
| TIR/BL/BO01/R02 | Outil préparé | `ToolIntakeRequestTool` | Outil physique nommé sur une ligne, dans l'ordre de saisie, avec au besoin un emplacement et une date de fabrication propres. | — |
| REF/BL/BO01 | Article | `Item` | Article reçu sur une ligne ; tenu dans le stock des outils. | DOC, CLS, SEQ, IMP |
| REF/BL/BO03 | Magasin | `StoreRoom` | Magasin de destination d'une ligne ; il fixe le site de la ligne et de la demande. | SEQ, IMP |
| REF/BL/BO03/R01 | Emplacement | `Bin` | Emplacement de destination d'une ligne ou d'un outil préparé, toujours dans le magasin de la ligne. | IMP |
| TST/BL/BO01 | Outil | `Tool` | Outil créé par la validation d'un outil préparé. | DOC, STA, SEQ, NOT |
| Service Achats | Réception, bon de commande | — | Réception d'origine et numéro du bon de commande. | — |
| Service Plateforme | Fournisseur, réceptionnaire, site | — | Fournisseur et réceptionnaire, par le code du contact ; site par son code. | — |
| Capacité NOT | Note | `Note` | Notes du magasinier sur la demande (service de base, fonction NOT). | — |
| Capacité DOC | Document | `Document` | Documents rattachés à la demande, par exemple bordereau et certificats (service de base, fonction DOC). | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine TIR/BL/VD01. Il est fixé par le système seulement : à l'ouverture
par le crédit des réceptions, puis à chaque validation de ligne. Aucune valeur ne le précise : son domaine n'a
pas de domaine système.

```mermaid
stateDiagram-v2
    [*] --> OPEN: crédit d'une réception contenant des outils
    OPEN --> PARTIALLY_POSTED: ligne validée, d'autres en attente
    PARTIALLY_POSTED --> PARTIALLY_POSTED: ligne validée, d'autres en attente
    OPEN --> POSTED: dernière ligne validée
    PARTIALLY_POSTED --> POSTED: dernière ligne validée
    POSTED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| (création) | OPEN | Une réception contenant des outils est traitée (MST/BL/BO01/R02/BT01). | Les lignes sont créées au statut PENDING. La notification INV-TIR-OPEN est demandée (MST/BL/BO01/R02/BT01/EV03). |
| OPEN ou PARTIALLY_POSTED | PARTIALLY_POSTED | Une ligne est validée et au moins une autre reste en attente. | Le changement est historisé (TIR/BL/BO01/R01/XEP01/PC03). |
| OPEN ou PARTIALLY_POSTED | POSTED | La dernière ligne en attente est validée. | Tous les outils de la réception sont en stock ; la demande est figée. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les spécificités en précisent les règles. Les fonctionnalités des autres
capacités (documents, notes, classification, génération du code) sont décrites dans la spécification du
service de base.

### TIR/BL/BO01 — Demande d'entrée d'outils

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TIR/BL/BO01/CEP02 | Exporter la liste des demandes d'entrée d'outils, avec leurs lignes. |
| TIR/BL/BO01/SEP04 | Consulter une demande, avec les problèmes signalés et les lignes validables. |
| TIR/BL/BO01/SEP05 | Rechercher des demandes, avec pour chacune le nombre de lignes et de lignes en attente. |
| TIR/BL/BO01/SEP10 | Consulter l'historique des statuts d'une demande. |
| TIR/BL/BO01/XEP01 | Télécharger le classeur de préparation des outils, pré-rempli avec les lignes en attente. |
| TIR/BL/BO01/XEP02 | Importer le classeur de préparation complété. |
| TIR/BL/BO01/R01/SEP02 | Préparer une ligne. |
| TIR/BL/BO01/R01/XEP01 | Valider une ligne. |

La demande est créée par le crédit des réceptions (MST/BL/BO01/R02/BT01/PC02).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TIR/BL/BO01/SEP04 | TIR/BL/BO01/SEP04/BR01 | Pour chaque ligne en attente, les problèmes qui empêchent la validation sont recalculés sur les données du moment (TIR/BL/BO01/R01/SEP02/BR01) ; une ligne est validable lorsqu'elle est en attente et sans problème. |
| TIR/BL/BO01/SEP10 | TIR/BL/BO01/SEP10/BR01 | Le cycle de la demande n'a aucune transition manuelle : toute demande de changement de statut est refusée. |
| TIR/BL/BO01/XEP01 | TIR/BL/BO01/XEP01/BR01 | Le classeur compte une feuille d'instructions, une feuille Lines (une ligne par ligne en attente, avec ses caractéristiques modifiables) et une feuille Tools (une ligne par outil déjà préparé, puis des lignes vides jusqu'au nombre d'outils de la ligne, 500 au maximum par ligne). Les colonnes qui rattachent une ligne à la demande sont grisées. |
| TIR/BL/BO01/XEP02 | TIR/BL/BO01/XEP02/VR01 | La demande doit avoir au moins une ligne en attente et le classeur une feuille Tools. Chaque ligne du classeur désigne une ligne en attente de la demande ; une ligne de la demande figure une seule fois sur la feuille Lines ; une ligne d'outil qui porte un numéro de série, un emplacement ou une date doit porter un numéro d'outil ; un emplacement est désigné par son code dans le magasin de la ligne. Une erreur nomme la feuille et la ligne du classeur, et rien n'est enregistré. |
| TIR/BL/BO01/XEP02 | TIR/BL/BO01/XEP02/PC01 | Chaque ligne nommée par le classeur est préparée comme en TIR/BL/BO01/R01/SEP02, avec les caractéristiques de la feuille Lines (ou ses caractéristiques actuelles si elle n'y figure pas) et les outils de la feuille Tools ; une ligne d'outil sans numéro est ignorée. Aucune ligne n'est validée. |
| TIR/BL/BO01/R01/SEP02 | TIR/BL/BO01/R01/SEP02/VR01 | La ligne doit être en attente (`error.toolIntake.lineNotPending`). Le nombre d'outils nommés est limité au nombre d'outils reçus (`error.toolIntake.tooManyTools`), et un numéro n'y figure qu'une fois (`error.toolIntake.duplicateNumber`). Tout emplacement, de la ligne ou d'un outil, appartient au magasin de la ligne (`error.toolIntake.binNotInRoom`). |
| TIR/BL/BO01/R01/SEP02 | TIR/BL/BO01/R01/SEP02/NR01 | Les textes sont débarrassés de leurs espaces et un texte vide est effacé ; une ligne enregistrée sans emplacement prend l'emplacement par défaut de son magasin. |
| TIR/BL/BO01/R01/SEP02 | TIR/BL/BO01/R01/SEP02/PC01 | Les caractéristiques de la ligne et la liste de ses outils préparés sont enregistrées en bloc : elles se substituent aux précédentes. |
| TIR/BL/BO01/R01/SEP02 | TIR/BL/BO01/R01/SEP02/BR01 | Ce qui ne pourra jamais être validé est refusé (VR01) ; ce qui empêche encore la validation est enregistré et signalé comme problème : un outil sans numéro, un numéro déjà utilisé sur le site (`error.tool.numberExists`), moins d'outils nommés que d'outils reçus, et un magasin qui a des emplacements alors que ni la ligne ni l'outil n'en nomment. |
| TIR/BL/BO01/R01/XEP01 | TIR/BL/BO01/R01/XEP01/VR01 | La ligne doit être en attente ; ses problèmes (TIR/BL/BO01/R01/SEP02/BR01) sont recalculés et le premier fait refuser la validation. Les contrôles de la réception d'un outil s'appliquent à chaque outil, y compris celui du fournisseur (TST/BL/BO02/XEP02/ED01). |
| TIR/BL/BO01/R01/XEP01 | TIR/BL/BO01/R01/XEP01/PC01 | Chaque outil préparé est reçu par la réception d'outil (TST/BL/BO02/XEP02), qui crée sa fiche et crédite le stock : article, magasin et caractéristiques de la ligne, emplacement et date de fabrication de l'outil ou, à défaut, de la ligne, fournisseur de la demande, et numéro de réception pour référence. Tous les outils de la ligne sont reçus dans la même transaction : un refus n'en crée aucun. |
| TIR/BL/BO01/R01/XEP01 | TIR/BL/BO01/R01/XEP01/PC02 | Chaque outil préparé garde l'outil créé ; la ligne passe au statut POSTED avec la date et l'auteur de la validation. |
| TIR/BL/BO01/R01/XEP01 | TIR/BL/BO01/R01/XEP01/PC03 | La demande passe au statut POSTED si toutes ses lignes sont validées, sinon au statut PARTIALLY_POSTED ; le changement est historisé à chaque validation comme changement du système, avec un motif. |
| TIR/BL/BO01/R01/XEP01 | TIR/BL/BO01/R01/XEP01/PC04 | Si la ligne porte un prix unitaire, il est enregistré comme dernier coût unitaire du solde d'outils crédité (article et magasin de la ligne), daté de la validation. |

:::warning[À valider]

- rien ne permet d'abandonner une ligne ni de clore une demande dont un outil manque ou a été refusé ; la
  demande reste alors PARTIALLY_POSTED, ou OPEN, sans fin.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| TIR/BL/BO01/R01/XEP01 | TIR/BL/BO01/R01/XEP01/EV01 | Événement `platform.status.changed`, publié à chaque changement de statut de la demande et consommé par le service Plateforme pour l'historique des statuts. |
