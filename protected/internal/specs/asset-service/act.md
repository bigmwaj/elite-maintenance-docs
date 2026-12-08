---
title: "ACT — Actifs"
sidebar_label: "ACT — Actifs"
sidebar_position: 2
description: "Couche métier de la fonction ACT du service Actifs : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# ACT — Actifs

Fonction du [service Actifs (AST)](./index.md).

## Vue d'ensemble

Un **actif** est un bien physique que l'organisation exploite et entretient : un équipement, un véhicule, un
bâtiment ou un outil. Il appartient à un **site**, se trouve dans un **emplacement** (fonction LOC) de ce site
et peut être rattaché à un **actif parent** du même site, ce qui forme une hiérarchie : une pompe et son
réducteur, une ligne de production et ses machines. Il est numéroté par site, et le service Maintenance le
référence par le couple (site, numéro) sur ses ordres de travail et ses plans.

L'emplacement et le parent d'un actif se changent par un **déplacement**, qui emporte ses sous-actifs et
laisse une trace. Le site d'un actif ne change jamais : un **déplacement vers un autre site** laisse l'actif
source à son site, au statut MOVED, et le **continue** par un actif du site cible. L'actif suit un **cycle de
vie** et n'est jamais supprimé : le retirer consiste à le rendre inactif. Un actif de type TOOL peut être
l'**enregistrement d'un outil** du service Inventaire, et tout actif peut lister ses **pièces de rechange**,
les articles à garder en stock pour lui.

**Indicateurs** (privilège `ASSET_READ`, par site) : actifs au statut ACTIVE (`active_assets`) ; actifs en
réparation (`assets_under_repair`) et, parmi eux, ceux de criticité HIGH ou CRITICAL
(`critical_assets_under_repair`) ; actifs ACTIVE ou UNDER_REPAIR dont la garantie expire dans les 30 jours
(`warranties_expiring_30d`) ; somme des coûts d'achat (`asset_purchase_value`) et nombre d'actifs sans
classement (`unclassified_assets`), ces deux derniers hors actifs DECOMMISSIONED, DISPOSED et MOVED : un actif
déplacé est compté à son site d'arrivée, par sa continuation.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| ACT/BL/VD01 | `AssetStatus` | Statut d'un actif |
| ACT/BL/VD02 | `AssetType` | Type d'actif |
| ACT/BL/VD03 | `AssetCriticality` | Criticité d'un actif |
| ACT/BL/VD04 | `DepreciationMethod` | Méthode d'amortissement |
| ACT/BL/VD05 | `CrossSiteTarget` | Continuation d'un déplacement vers un autre site |

### ACT/BL/VD01 — Statut d'un actif

| Code | Description |
|---|---|
| ACTIVE | Actif : en service. |
| INACTIVE | Inactif : hors service. |
| UNDER_REPAIR | En réparation. |
| DECOMMISSIONED | Déclassé : sorti définitivement de l'exploitation. |
| DISPOSED | Cédé : l'actif est sorti de l'organisation. |
| MOVED | Déplacé vers un autre site : l'actif reste à son site et il est continué par un actif du site cible. Statut réservé au système. |

### ACT/BL/VD02 — Type d'actif

| Code | Description |
|---|---|
| EQUIPMENT | Équipement. |
| VEHICLE | Véhicule. |
| BUILDING | Bâtiment. |
| TOOL | Outil. Seul type qui peut être lié à un outil du service Inventaire. |

### ACT/BL/VD03 — Criticité d'un actif

| Code | Description |
|---|---|
| LOW | Faible. |
| MEDIUM | Moyenne. |
| HIGH | Élevée. |
| CRITICAL | Critique. |

### ACT/BL/VD04 — Méthode d'amortissement

| Code | Description |
|---|---|
| STRAIGHT_LINE | Amortissement linéaire. |
| DECLINING_BALANCE | Amortissement dégressif. |
| NONE | Pas d'amortissement. |

La méthode d'amortissement, le coût d'achat, la valeur résiduelle et la durée de vie sont enregistrés sur
l'actif ; aucun calcul d'amortissement n'est fait par le service.

### ACT/BL/VD05 — Continuation d'un déplacement vers un autre site

| Code | Description |
|---|---|
| EXISTING | Réutiliser un actif du site cible déjà au statut MOVED : c'est le retour d'un actif parti de ce site. |
| NEW | Ouvrir au site cible une copie de l'actif, sous un numéro libre de ce site. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| ACT/BL/BO01 | `Asset` | Actif | (siteCode, assetNumber) | DOC, NOT, CLS, STA, SEQ, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### ACT/BL/BO01 — Actif

L'actif est identifié par le couple (site, numéro) ; le numéro est saisi par l'utilisateur ou généré à partir
de la séquence AST du site (par exemple AST00001), et le même numéro peut exister sur deux sites. Il porte un
type (ACT/BL/VD02), une criticité (ACT/BL/VD03), des données financières (ACT/BL/VD04) et un statut
(ACT/BL/VD01), que peut préciser une valeur de statut. Il est imprimable : fiche de l'actif et liste des
actifs.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| ACT/BL/BO01/R01 | Pièce de rechange | `AssetSparePart` | Article du service Inventaire à garder en stock pour l'actif, désigné par son numéro, avec la quantité voulue. Propre à l'actif : les pièces d'un sous-actif sont listées sur le sous-actif. | — |
| ACT/BL/BO01/R02 | Déplacement | `AssetMove` | Objet support : historique des déplacements de l'actif. Une ligne par actif déplacé, avec l'origine et la destination (site, emplacement, parent) à la date du déplacement, le motif et l'actif dont le déplacement a été demandé ; pour un déplacement entre sites, l'actif à l'autre bout. Immuable une fois enregistré. | — |
| ACT/BL/BO01 | Actif parent | `Asset` | Actif auquel l'actif est rattaché, du même site. Facultatif. | DOC, NOT, CLS, STA, SEQ, IMP |
| ACT/BL/BO01 | Actif continué | `Asset` | Pour la continuation d'un déplacement entre sites : l'actif source, au statut MOVED, désigné par son site et son numéro. | DOC, NOT, CLS, STA, SEQ, IMP |
| LOC/BL/BO01 | Emplacement | `Location` | Emplacement où se trouve l'actif, obligatoire et du même site que l'actif. | DOC, CLS, SEQ, IMP |
| MTR/BL/BO01 | Compteur | `Meter` | Compteurs rattachés à l'actif, du même site. | SEQ |
| Service Plateforme | Site | — | Site de l'actif, référencé par son code. Fait partie de la clé d'affaires. | — |
| Service Plateforme | Valeur de statut | `StatusValueLabel` | Valeur du domaine système AssetStatus qui précise le statut de l'actif (Base, STA). Facultative. | — |
| Service Inventaire | Outil | — | Pour un actif de type TOOL : l'outil physique dont l'actif est l'enregistrement, désigné par le couple (site de l'outil, numéro d'outil). Fixé à la création ; le site de l'outil est distinct du site de l'actif. | — |
| Service Maintenance | Ordre de travail, plan de maintenance | — | Référencent l'actif par son numéro, au site de l'ordre ou du plan. | — |
| Capacité CLS | Classement | `ClassificationRef` | Classifications de l'actif, au plus une par racine d'un système de classification, et valeurs de leurs attributs (Base, CLS). | — |

#### Cycle de vie

Un actif est créé au statut ACTIVE, sans date ni motif de changement. Son statut change par la fonctionnalité
de changement de statut (ACT/BL/BO01/SEP10), par l'opération DELETE de l'import (ACT/BL/BO01/CEP01) et, hors
des transitions permises à l'utilisateur, par le déplacement vers un autre site (ACT/BL/BO01/XEP01). Le cycle
de vie, les privilèges et les événements ne lisent que le statut, jamais la valeur de statut.

```mermaid
stateDiagram-v2
    [*] --> ACTIVE: création
    ACTIVE --> INACTIVE: changement de statut, ou copie ouverte (NEW)
    ACTIVE --> UNDER_REPAIR
    ACTIVE --> DECOMMISSIONED
    INACTIVE --> ACTIVE
    INACTIVE --> UNDER_REPAIR
    INACTIVE --> DECOMMISSIONED
    UNDER_REPAIR --> ACTIVE
    UNDER_REPAIR --> INACTIVE
    UNDER_REPAIR --> DECOMMISSIONED
    DECOMMISSIONED --> DISPOSED
    ACTIVE --> MOVED: déplacement vers un autre site (XEP01)
    INACTIVE --> MOVED: déplacement vers un autre site (XEP01)
    UNDER_REPAIR --> MOVED: déplacement vers un autre site (XEP01)
    DECOMMISSIONED --> MOVED: déplacement vers un autre site (XEP01)
    DISPOSED --> MOVED: déplacement vers un autre site (XEP01)
    MOVED --> INACTIVE: continuation réutilisée (EXISTING)
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| ACTIVE | INACTIVE, UNDER_REPAIR ou DECOMMISSIONED | Changement de statut, ou opération DELETE de l'import pour INACTIVE. | Date et motif du changement enregistrés sur l'actif ; événements ACT/BL/BO01/SEP10/EV01 et EV02. |
| INACTIVE | ACTIVE, UNDER_REPAIR ou DECOMMISSIONED | Changement de statut. | Idem. |
| UNDER_REPAIR | ACTIVE, INACTIVE ou DECOMMISSIONED | Changement de statut, ou opération DELETE de l'import pour INACTIVE. | Idem. |
| DECOMMISSIONED | DISPOSED | Changement de statut. | Idem ; DISPOSED est final pour les changements de statut. |
| Tout statut sauf MOVED | MOVED | Déplacement vers un autre site (système) ; aucun contrôle du statut d'origine. | Date et motif du déplacement ; événements ACT/BL/BO01/XEP01/EV02 et ACT/BL/BO01/SEP10/EV02. |
| MOVED | INACTIVE | Réutilisation de l'actif comme continuation d'un déplacement vers son site (EXISTING, système). | Idem. |
| ACTIVE | INACTIVE | Copie ouverte comme continuation d'un déplacement vers un autre site (NEW, système). | Idem. |

:::warning[À valider]

- Le statut n'a aucun effet sur les autres fonctionnalités. Un actif DECOMMISSIONED, DISPOSED ou MOVED peut
  encore être modifié, servir de parent, recevoir des pièces de rechange et des compteurs, et ses compteurs
  des relevés ; un actif DECOMMISSIONED ou DISPOSED peut encore être déplacé, et un déplacement vers un autre
  site le fait sortir de DISPOSED pour MOVED.

:::

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### ACT/BL/BO01 — Actif

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ACT/BL/BO01/CEP01 | Importer des actifs. |
| ACT/BL/BO01/CEP02 | Exporter des actifs. |
| ACT/BL/BO01/SEP01 | Créer un actif, y compris l'enregistrement d'un outil du service Inventaire comme actif. |
| ACT/BL/BO01/SEP02 | Modifier un actif. |
| ACT/BL/BO01/SEP04 | Consulter un actif. |
| ACT/BL/BO01/SEP05 | Rechercher des actifs. |
| ACT/BL/BO01/SEP10 | Changer le statut d'un actif ; consulter son statut, les statuts possibles et l'historique des statuts. |
| ACT/BL/BO01/XEP01 | Déplacer un actif, au sein de son site ou vers un autre site. |
| ACT/BL/BO01/XEP03 | Consulter les sous-actifs d'un actif, à toute profondeur, par exemple avant un déplacement. |
| ACT/BL/BO01/XEP04 | Lister les numéros des outils d'un site déjà enregistrés comme actifs, pour ne proposer que les outils restant à enregistrer. |
| ACT/BL/BO01/R01/SEP01 | Ajouter une pièce de rechange à un actif. |
| ACT/BL/BO01/R01/SEP02 | Modifier la quantité d'une pièce de rechange. |
| ACT/BL/BO01/R01/SEP03 | Retirer une pièce de rechange d'un actif. |
| ACT/BL/BO01/R01/SEP04 | Consulter les pièces de rechange d'un actif. |
| ACT/BL/BO01/R02/SEP04 | Consulter l'historique des déplacements d'un actif. |

Les compteurs d'un actif sont gérés par la fonction MTR.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ACT/BL/BO01/CEP01 | ACT/BL/BO01/CEP01/NR01 | La clé d'une ligne est le couple (site, numéro). Le classeur désigne l'emplacement par son code et le parent par son numéro d'actif, tous deux cherchés au site de la ligne ; le parent peut figurer sur une ligne précédente du même classeur. Un type vide vaut EQUIPMENT, sauf pour un actif lié à un outil, qui reste TOOL. Le classeur n'a pas de colonne de numéro d'outil ni de classement : un outil s'enregistre depuis l'écran, et le classement se renseigne sur la fiche de l'actif. |
| ACT/BL/BO01/CEP01 | ACT/BL/BO01/CEP01/NR02 | En mise à jour, l'emplacement et le parent de la ligne sont ignorés sans erreur : un import ne déplace jamais un actif. Le classement et les valeurs d'attributs de l'actif sont conservés, sans appel au service Plateforme. |
| ACT/BL/BO01/CEP01 | ACT/BL/BO01/CEP01/PC01 | L'opération DELETE fait passer l'actif au statut INACTIVE, à la date du jour et avec le motif « Deactivated by spreadsheet import », avec les effets de ACT/BL/BO01/SEP10. Un actif DECOMMISSIONED, DISPOSED ou MOVED ne peut pas passer à INACTIVE : la ligne est en erreur. |
| ACT/BL/BO01/CEP01 | ACT/BL/BO01/CEP01/PC02 | Chaque ligne mise à jour publie l'événement ACT/BL/BO01/SEP02/EV01. |
| ACT/BL/BO01/CEP02 | ACT/BL/BO01/CEP02/NR01 | Chaque actif exporté est accompagné de ses compteurs, de ses pièces de rechange et de son historique de déplacements. |
| ACT/BL/BO01/SEP01 | ACT/BL/BO01/SEP01/VR01 | Le code du site est obligatoire. Son existence dans le service Plateforme n'est pas vérifiée. |
| ACT/BL/BO01/SEP01 | ACT/BL/BO01/SEP01/VR02 | L'emplacement est obligatoire ; il doit exister et appartenir au site de l'actif. |
| ACT/BL/BO01/SEP01 | ACT/BL/BO01/SEP01/VR03 | Le parent, s'il est indiqué, doit exister et appartenir au site de l'actif. |
| ACT/BL/BO01/SEP01 | ACT/BL/BO01/SEP01/VR04 | Un numéro d'outil n'est accepté que pour un actif de type TOOL, et doit être accompagné du site de l'outil, car un numéro d'outil n'identifie un outil qu'au sein de son site. Un même outil (site, numéro) ne peut être enregistré que comme un seul actif. L'existence de l'outil dans le service Inventaire n'est pas vérifiée. |
| ACT/BL/BO01/SEP01 | ACT/BL/BO01/SEP01/NR01 | Un numéro d'outil vide vaut absence de lien. |
| ACT/BL/BO01/SEP02 | ACT/BL/BO01/SEP02/VR01 | Le site, l'emplacement et le parent d'un actif ne peuvent pas être changés par une modification : la demande est refusée ; l'emplacement et le parent se changent par un déplacement (ACT/BL/BO01/XEP01). Un actif ne peut pas non plus être son propre parent. Seule exception : un actif sans emplacement peut en recevoir un, qui doit appartenir à son site. |
| ACT/BL/BO01/SEP02 | ACT/BL/BO01/SEP02/VR02 | Un actif lié à un outil reste de type TOOL : une modification qui indique un autre type est refusée (`error.asset.toolTypeImmutable` : « L'actif `{0}` est l'enregistrement d'un outil et reste de type TOOL ») ; une demande sans type le laisse TOOL. |
| ACT/BL/BO01/SEP02 | ACT/BL/BO01/SEP02/NR01 | Pour un actif lié à un outil, le nom, le fabricant, le modèle et le numéro de série reçus sont ignorés : les valeurs copiées de l'outil à la création sont conservées. |
| ACT/BL/BO01/SEP02 | ACT/BL/BO01/SEP02/PC01 | Chaque modification publie l'événement ACT/BL/BO01/SEP02/EV01. |
| ACT/BL/BO01/SEP05 | ACT/BL/BO01/SEP05/NR01 | La valeur de statut est un critère de filtre de la recherche, comme le statut. |
| ACT/BL/BO01/SEP05 | ACT/BL/BO01/SEP05/NR02 | La recherche accepte les critères de filtre par classification et par attribut de classification (Base, CLS et QRY). |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/VR01 | Seules les transitions du cycle de vie sont permises ; MOVED ne peut être ni choisi ni quitté. |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/VR02 | Une valeur de statut, si elle est indiquée, doit être une valeur active du groupe du statut cible dans le domaine système AssetStatus du service Plateforme, interrogé une fois la transition acceptée ; sinon le changement est refusé (`error.status.valueUnknown` : « `{0}` n'est pas une valeur active du statut `{1}` »). Si le service Plateforme ne répond pas, un changement qui nomme une valeur échoue ; un changement sans valeur ne l'interroge pas. |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/NR01 | Le statut courant, les statuts possibles et l'historique des statuts se consultent comme pour tout porteur de statut (Base, STA) ; le domaine des valeurs de statut d'un actif est AssetStatus. |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/PC01 | Le changement publie l'événement ACT/BL/BO01/SEP10/EV01. |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/PC02 | La valeur de statut est enregistrée sur l'actif ; un changement qui n'en nomme pas, notamment un changement fait par le système, efface la valeur précédente. Le changement est historisé par l'événement ACT/BL/BO01/SEP10/EV02. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR01 | L'emplacement de destination doit exister et appartenir au site de destination. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR02 | Le parent de destination, s'il est indiqué, doit se trouver dans l'emplacement de destination et au site de destination. Il ne peut être ni l'actif déplacé (ou, vers un autre site, l'actif réutilisé) ni l'un de ses sous-actifs. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR03 | Au sein du site, l'emplacement ou le parent doit changer ; sinon le déplacement est refusé. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR04 | Au sein du site, un déplacement emporte au plus 500 sous-actifs ; au-delà, il est refusé. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR05 | Un actif au statut MOVED ne peut pas être déplacé : il est déjà continué sur un autre site. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR06 | Vers un autre site, le mode de continuation (ACT/BL/VD05) est obligatoire. EXISTING exige un actif du site cible au statut MOVED. NEW exige un numéro, libre au site cible. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/VR07 | Vers un autre site, le déplacement est refusé pour un actif lié à un outil, et pour un actif dont un sous-actif direct n'est pas au statut MOVED : les sous-actifs doivent partir d'abord, un par un. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/NR01 | Sans parent indiqué, l'actif (ou sa continuation) est détaché de son parent et placé au premier niveau de la hiérarchie. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/NR02 | Le numéro de la copie (NEW) est saisi par l'utilisateur ou généré à partir de la séquence AST du site cible. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC01 | Au sein du site, tous les sous-actifs, à toute profondeur, prennent l'emplacement de destination ; ils gardent leur parent. Seul l'actif désigné change de parent. Le site de l'outil lié à un actif n'est pas modifié. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC02 | Au sein du site, un déplacement (ACT/BL/BO01/R02) est enregistré pour l'actif et pour chacun de ses sous-actifs, avec la même date, le même motif et l'actif désigné comme origine. Ils sont restitués, l'actif désigné en premier. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC03 | Chaque déplacement enregistré publie l'événement ACT/BL/BO01/XEP01/EV01, au site de son actif. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC04 | Vers un autre site, l'actif source garde son site, son emplacement et son parent et passe au statut MOVED, à la date et avec le motif du déplacement. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC05 | Avec NEW, une copie est créée au site cible : les données descriptives et financières, le classement et les valeurs d'attributs sont repris tels quels (sans appel au service Plateforme), ainsi que les pièces de rechange. Les compteurs, les documents, les notes et les historiques restent sur l'actif source. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC06 | La continuation (copie ou actif réutilisé) prend l'emplacement et le parent demandés, enregistre le site et le numéro de l'actif source et passe au statut INACTIVE, à la date et avec le motif du déplacement. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/PC07 | Vers un autre site, deux déplacements sont enregistrés, l'un sur l'actif source, l'autre sur la continuation ; tous deux décrivent le passage de l'emplacement et du parent source vers l'emplacement et le parent cibles, et chacun nomme l'actif à l'autre bout. Ils sont restitués, celui de la source en premier. |
| ACT/BL/BO01/XEP03 | ACT/BL/BO01/XEP03/NR01 | Les sous-actifs sont listés en profondeur d'abord, chaque actif suivi de ses propres sous-actifs, les frères triés par numéro ; la liste est complète et l'actif lui-même n'y figure pas. |
| ACT/BL/BO01/XEP04 | ACT/BL/BO01/XEP04/NR01 | La liste porte sur le site de l'outil, pas sur le site de l'actif ; elle est complète. |
| ACT/BL/BO01/R01/SEP01 | ACT/BL/BO01/R01/SEP01/VR01 | Un article ne peut figurer qu'une fois parmi les pièces de rechange d'un actif ; il faut modifier la quantité de la pièce existante. |
| ACT/BL/BO01/R01/SEP01 | ACT/BL/BO01/R01/SEP01/NR01 | L'existence de l'article dans le service Inventaire n'est pas vérifiée ; la description fournie par l'écran à l'ajout est conservée telle quelle et n'est jamais mise à jour. |
| ACT/BL/BO01/R01/SEP02 | ACT/BL/BO01/R01/SEP02/NR01 | Seule la quantité est modifiable ; une autre pièce se traite en retirant puis en ajoutant une pièce de rechange. |
| ACT/BL/BO01/R02/SEP04 | ACT/BL/BO01/R02/SEP04/NR01 | Les déplacements sont présentés du plus récent au plus ancien selon la date du déplacement, puis selon la date de saisie. |

:::warning[À valider]

- L'écran fait reprendre à l'actif le site et le numéro de l'outil, mais le service ne l'impose pas. Le refus
  d'un changement de type cite le numéro de l'outil et non celui de l'actif.
- L'événement de modification annonce toujours un changement du nom, sans valeur précédente ni auteur, même si
  un autre champ a changé ou si rien n'a changé ; l'événement de déplacement porte, pour un sous-actif, le
  numéro de l'actif désigné et non le sien, et le champ « location » même quand seul le parent change.
- À la création, le parent doit seulement appartenir au même site ; lors d'un déplacement, il doit en plus se
  trouver dans l'emplacement de destination. Un actif peut donc être créé sous un parent situé dans un autre
  emplacement.
- Avec EXISTING, l'actif réutilisé peut être n'importe quel actif MOVED du site cible, pas forcément une
  continuation antérieure de l'actif déplacé ; il garde son propre classement et ses pièces de rechange, sans
  reprendre ceux de la source.
- Après un déplacement vers un autre site, les compteurs restent sur l'actif source MOVED, qui peut encore
  recevoir des relevés, et le service Maintenance continue de référencer le couple (site, numéro) de la
  source ; la continuation n'a ni compteur ni document.
- La consultation des sous-actifs (ACT/BL/BO01/XEP03) d'un actif qui en a plus de 500 échoue sur une erreur
  technique, au lieu du message clair renvoyé par le déplacement.
- Le tri par défaut de la recherche porte sur le numéro seul, qui n'est pas unique d'un site à l'autre ; deux
  pages successives peuvent alors répéter ou omettre un actif. Il en va de même pour le code des emplacements
  et des compteurs.
- Un commentaire du code indique qu'un actif dont le lien d'outil est erroné doit être « supprimé et recréé »,
  alors qu'aucune fonctionnalité ne supprime un actif.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| ACT/BL/BO01/SEP02 | ACT/BL/BO01/SEP02/EV01 | `asset.asset.updated`, champ « name » : publié à chaque modification d'un actif et pour chaque ligne mise à jour par l'import, avec le nom de l'actif comme valeur, sans valeur précédente ni auteur. Aucun service ne le consomme. |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/EV01 | `asset.asset.updated`, champ « status » : publié à chaque changement de statut, y compris par l'opération DELETE de l'import, avec le statut de départ, le statut d'arrivée et l'auteur. Aucun service ne le consomme. |
| ACT/BL/BO01/SEP10 | ACT/BL/BO01/SEP10/EV02 | `platform.status.changed` : publié à chaque changement de statut, y compris par l'opération DELETE de l'import et, pour l'actif source et pour la continuation, par le déplacement vers un autre site. Le service Plateforme le consomme et l'ajoute à l'historique des statuts (Base, STA). |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/EV01 | `asset.asset.updated`, champ « location » : publié une fois par déplacement enregistré, avec le code d'emplacement de départ et d'arrivée, le numéro de l'actif désigné et l'auteur. Aucun service ne le consomme. |
| ACT/BL/BO01/XEP01 | ACT/BL/BO01/XEP01/EV02 | `asset.asset.updated`, champ « status », sans auteur : publié par un déplacement vers un autre site, pour l'actif source (statut MOVED) et pour la continuation (statut INACTIVE). Aucun service ne le consomme. |
