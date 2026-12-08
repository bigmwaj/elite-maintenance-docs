---
title: "REF — Référentiel"
sidebar_label: "REF — Référentiel"
sidebar_position: 2
description: "Couche métier de la fonction REF du service Inventaire : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# REF — Référentiel

Fonction du [service Inventaire (INV)](./index.md).

## Vue d'ensemble

La fonction regroupe les données de référence sur lesquelles reposent les stocks de matériel et d'outils. Un
**article** décrit ce que l'on stocke, achète ou prête : un matériel, un service, un type d'outil ou un kit ;
son type détermine le stock qui le tient. Un **kit** se définit par sa composition et peut nommer son
contenant ; un outil ou un kit peut porter des **exigences** de qualification et de certification.

Chaque article est exprimé dans une **unité de mesure**. Les unités sont regroupées par famille et se
convertissent au sein d'une famille ; les unités usuelles sont livrées par les données de référence.

Un **magasin** appartient à un site et contient éventuellement des emplacements. Il est le seul objet qui
choisit un site : les soldes de stock, les outils et les lignes de demande d'entrée d'outils qui y sont rangés
en héritent. Chaque site reçoit à sa création un magasin virtuel et un magasin des kits.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| REF/BL/VD01 | `ItemType` | Type d'article |
| REF/BL/VD02 | `UnitFamily` | Famille d'unités |
| REF/BL/VD03 | `StoreRoomType` | Type de magasin |
| REF/BL/VD04 | `RequirementKind` | Type d'exigence |

### REF/BL/VD01 — Type d'article

| Code | Description |
|---|---|
| STANDARD_MATERIAL | Matériel standard, tenu dans le stock du matériel (fonction MST). Seul type dont l'unité est librement choisie. |
| STANDARD_SERVICE | Service, tenu dans aucun stock. |
| TOOL | Type d'outil. Chaque exemplaire physique a sa fiche Outil dans le stock des outils (fonction TST). Seul type qui porte les caractéristiques d'outil et la recommandation de lavage manuel. |
| KIT | Kit. Sa composition est définie dans le référentiel ; ses exemplaires physiques sont tenus dans le stock des outils (fonction TST). Seul type qui nomme un contenant. |

### REF/BL/VD02 — Famille d'unités

| Code | Description |
|---|---|
| COUNT | Comptage (unité de base livrée : EA). |
| MASS | Masse (unité de base livrée : KG). |
| VOLUME | Volume (unité de base livrée : L). |
| LENGTH | Longueur (unité de base livrée : M). |
| AREA | Surface (unité de base livrée : M2). |
| TIME | Durée (unité de base livrée : S, la seconde). |

### REF/BL/VD03 — Type de magasin

| Code | Description |
|---|---|
| FIXED | Magasin fixe : bâtiment, cage, mezzanine. |
| MOBILE | Magasin mobile, par exemple un véhicule d'intervention. |
| VIRTUAL | Magasin virtuel, au plus un par site : il compte les outils sortis. Une sortie d'outils y range les outils, un retour les en sort. Aucun mouvement de matériel ne peut le viser. |
| ADDED_TO_KIT | Magasin des kits, au plus un par site : il porte le contenu des kits physiques du site. Seuls l'exécution du plan de préparation d'un kit et les sorties du contenu d'un kit y écrivent ; tout autre mouvement le visant est refusé. |

### REF/BL/VD04 — Type d'exigence

| Code | Description |
|---|---|
| QUALIFICATION | Qualification du service Main-d'œuvre (SKL/BL/BO01), désignée par son code. |
| CERTIFICATION | Certification du service Main-d'œuvre (SKL/BL/BO02), désignée par son code. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| REF/BL/BO01 | `Item` | Article | itemNumber | DOC, CLS, SEQ, IMP |
| REF/BL/BO02 | `UnitOfMeasure` | Unité de mesure | code | — |
| REF/BL/BO03 | `StoreRoom` | Magasin | (siteCode, code) | SEQ, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### REF/BL/BO01 — Article

L'article est identifié par son numéro, saisi ou généré par la séquence ITM, numérotée sur tout le catalogue
et non par site. Son type (REF/BL/VD01) et son unité de mesure sont fixés à la création, car tout le stock et
tout le registre sont exprimés dans cette unité. Les services Achats, Maintenance et Actifs le référencent par
son numéro. Il est imprimable.

Un article de type TOOL porte trois caractéristiques communes à tous les outils du type : s'il vaut la peine
d'être réparé (maintainable), et ses limites d'usage en heures et en nombre d'utilisations. Elles sont fixées
à la création, puisque chaque outil du type y est rapporté. La **recommandation de lavage manuel** (lavage à
la main de préférence à la machine) reste modifiable, car rien de ce qui est enregistré ne lui est rapporté.

La composition d'un kit est une définition : les exemplaires physiques du kit, leur contenu réel et leur
préparation relèvent de la fonction TST.

Chaque article porte un **indicateur de synchronisation** en lecture seule, qui dit si sa copie dans un
système externe est à jour (service de base, onglet système).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| REF/BL/BO02 | Unité de mesure | `UnitOfMeasure` | Unité dans laquelle toutes les quantités de l'article sont exprimées. | — |
| REF/BL/BO01 | Contenant | `Item` | Pour un kit, facultatif : l'outil (article actif de type TOOL) dans lequel le kit est rangé et qui l'identifie une fois démonté. Il est toujours un composant du kit, à quantité prévue et quantité minimale acceptée 1. | DOC, CLS, SEQ, IMP |
| REF/BL/BO01/R01 | Composant de kit | `KitComponent` | Pour un kit : un matériel ou un outil actif, avec sa quantité prévue, exprimée dans l'unité du composant, et sa quantité minimale acceptée, en deçà de laquelle le kit est inutilisable. Unique par (kit, composant) ; sa clé d'affaires est la paire (numéro du kit, numéro du composant). | IMP |
| REF/BL/BO01/R02 | Exigence | `ItemRequirement` | Pour un outil ou un kit : une qualification ou une certification (REF/BL/VD04) que doit détenir celui qui le manipule, désignée par son code. Unique par (article, type, code) ; elle s'ajoute ou s'enlève avec la liste, sans jamais être modifiée. | — |
| Capacité CLS | Classification | `ClassificationRef` | Classements de l'article, au plus un par racine d'un système de classification, et valeurs de ses attributs (service de base, fonction CLS). Chaque classement garde le libellé copié du service Plateforme à sa création ou tant qu'il n'en a pas : un nœud renommé ensuite garde sur l'article le libellé copié. Si le service Plateforme ne répond pas, le classement est enregistré sans libellé. | — |
| Capacité DOC | Document | `Document` | Documents rattachés à l'article, par exemple fiches techniques et plans (service de base, fonction DOC). | — |
| Service Main-d'œuvre | Qualification, certification | — | Compétence désignée par une exigence, par son code. | — |

#### Cycle de vie

Sans objet : l'article ne porte pas de statut ; il est seulement actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### REF/BL/BO02 — Unité de mesure

L'unité de mesure est identifiée par son code (EA, KG, LB). Au sein de sa famille (REF/BL/VD02), elle porte un
facteur vers l'unité de base, ce qui permet de convertir une quantité d'une unité à l'autre. Seul son nom est
modifiable : une unité mal définie est désactivée puis recréée. Le service Achats la référence par son code.
Une unité inactive UNSPECIFIED est livrée par les données de référence.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| REF/BL/BO01 | Article | `Item` | Articles exprimés dans cette unité. | DOC, CLS, SEQ, IMP |
| Service Achats | Lignes d'achat | — | Unité d'une ligne de demande d'achat ou de bon de commande, par son code. | — |

#### Cycle de vie

Sans objet : l'unité de mesure ne porte pas de statut ; elle est seulement active ou inactive.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### REF/BL/BO03 — Magasin

Le magasin est identifié par la paire (site, code) : son code, saisi ou généré par la séquence STR, numérotée
par site, est unique au sein de son site. Le site, référencé par son code dans le service Plateforme sans
contrôle de son existence, et le type (REF/BL/VD03) sont fixés à la création. Les services Achats et
Retraitement et la mise à disposition (DSP, DSA, DSS) référencent le magasin par la paire (site, code). Il est
imprimable.

Les données de référence ne livrent ni site ni magasin : le magasin virtuel et le magasin des kits de chaque
site, y compris le premier, sont ouverts par le traitement REF/BL/BO03/BT01.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| REF/BL/BO03/R01 | Emplacement | `Bin` | Emplacement de rangement du magasin (étagère, casier), facultatif. Son code est unique dans son magasin ; sa clé d'affaires est la paire (code du magasin, code de l'emplacement). Il porte deux indicateurs indépendants : **emplacement d'investigation**, où le service Mise à disposition avancée (DSA) range le matériel reçu avec un problème (perte, non-conformité, dommage) et dont la réception y exige une tâche d'investigation, et **emplacement de réception des transferts**, proposé en premier comme destination d'une ligne d'ordre de transfert, sans jamais être prérempli. | IMP |
| REF/BL/BO03/R01 | Emplacement par défaut | `Bin` | Emplacement où est rangé le crédit d'une réception qui ne nomme pas d'emplacement. C'est le premier emplacement créé ; un autre emplacement actif du magasin peut prendre sa place, mais le magasin en garde toujours un. | IMP |
| Service Plateforme | Site | — | Site auquel appartient le magasin, par son code. | — |
| Mise à disposition (DSP, DSA, DSS) | Demandes, ordres de transfert, groupages, ordres de mise à disposition | — | Une ligne d'ordre de transfert (DSA) ou d'ordre de mise à disposition (DSS) nomme son emplacement d'origine et son emplacement de destination par leur code. | — |
| Service Retraitement | Avis, ordres et opérations de retraitement | — | Référencent l'emplacement par son code. Pour une opération de déplacement, l'opérateur choisit un magasin du site et, s'il a des emplacements, l'un de ses emplacements actifs (REF/BL/BO03/R01/SEP05). | — |

#### Cycle de vie

Sans objet : le magasin ne porte pas de statut ; il est seulement actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les spécificités en précisent les règles. Les fonctionnalités des autres
capacités (documents, notes, classification, génération du code) sont décrites dans la spécification du
service de base.

### REF/BL/BO01 — Article

#### Vue d'ensemble

| Ref | Description |
|---|---|
| REF/BL/BO01/CEP01 | Importer des articles et la composition des kits à partir d'un même classeur : feuille Item (clé : numéro d'article), puis feuille Kit Component (clé : numéros du kit et du composant). |
| REF/BL/BO01/CEP02 | Exporter la liste des articles, avec leurs composants de kit et leurs soldes de matériel. |
| REF/BL/BO01/SEP01 | Créer un article. |
| REF/BL/BO01/SEP02 | Modifier un article : description, coût unitaire, fabricant et sa référence, recommandation de lavage manuel (outil), contenant (kit) et classement. |
| REF/BL/BO01/SEP03 | Désactiver un article. |
| REF/BL/BO01/SEP04 | Consulter un article. |
| REF/BL/BO01/SEP05 | Rechercher des articles. |
| REF/BL/BO01/XEP01 | Lire le réglage d'affichage de l'indicateur de synchronisation des articles. |
| REF/BL/BO01/R01/SEP01 | Ajouter un composant à un kit. |
| REF/BL/BO01/R01/SEP02 | Modifier la quantité prévue et la quantité minimale acceptée d'un composant de kit. |
| REF/BL/BO01/R01/SEP03 | Retirer un composant d'un kit. |
| REF/BL/BO01/R01/SEP04 | Consulter la composition d'un kit. |
| REF/BL/BO01/R02/SEP02 | Enregistrer la liste complète des exigences d'un outil ou d'un kit. |
| REF/BL/BO01/R02/SEP04 | Consulter les exigences d'un article. |
| REF/BL/BO01/R02/XEP01 | Lister les exigences de plusieurs articles désignés par leur numéro. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| REF/BL/BO01/CEP01 | REF/BL/BO01/CEP01/BR01 | La feuille Kit Component est traitée après la feuille Item, si bien qu'un kit et ses composants peuvent arriver dans le même fichier. Une quantité minimale acceptée laissée vide vaut la quantité prévue. |
| REF/BL/BO01/CEP01 | REF/BL/BO01/CEP01/PC01 | Mettre à jour un article par l'import conserve son classement ; retirer un article le désactive, comme REF/BL/BO01/SEP03. |
| REF/BL/BO01/CEP01 | REF/BL/BO01/CEP01/PC02 | Retirer un composant de kit (feuille Kit Component) l'efface définitivement, comme REF/BL/BO01/R01/SEP03. |
| REF/BL/BO01/CEP01 | REF/BL/BO01/CEP01/PC03 | La colonne Manual Cleaning Recommended de la feuille Item n'est retenue que pour un outil (vide : non). Le contenant d'un kit n'est pas importable : une création par l'import n'en nomme pas, et une mise à jour conserve le contenant enregistré. |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/VR01 | Une unité désignée inactive est refusée. |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/VR02 | Pour un outil, l'unité désignée doit appartenir à la famille COUNT (`error.item.toolUnitNotCountFamily`). |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/NR01 | L'unité d'un service ou d'un kit est l'unité de base de la famille COUNT, quelle que soit l'unité demandée ; un outil créé sans unité prend aussi cette unité. Seul un matériel doit nommer son unité. |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/NR02 | Les caractéristiques maintainable et limites d'usage ne sont retenues que pour un outil, et effacées pour tout autre type ; maintainable vaut faux par défaut. |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/NR03 | La recommandation de lavage manuel n'est retenue que pour un outil, faux par défaut, et effacée pour tout autre type. |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/VR03 | Le contenant n'est lu que pour un kit. Désigné par son numéro, il doit exister, être un outil (`error.kit.containerNotATool`) et être actif (`error.kit.containerInactive`). |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/PC01 | Le contenant est inscrit comme composant du kit à quantité prévue et quantité minimale acceptée 1 : la ligne de composition est créée si elle manque, ou ramenée à 1. Un kit physique ne peut donc pas être opérationnel sans son contenant (TST/BL/BO01/SEP10/VR01, TST/BL/BO01/R01/XEP01/BR01). |
| REF/BL/BO01/SEP01 | REF/BL/BO01/SEP01/PC02 | L'article est créé avec l'indicateur de synchronisation à faux ; ni la création, ni la modification, ni l'import ne le fixent. |
| REF/BL/BO01/SEP02 | REF/BL/BO01/SEP02/BR01 | Le numéro, le type, l'unité de mesure et les caractéristiques d'outil (maintainable, limites d'usage) restent ceux de la création, quelles que soient les valeurs soumises. |
| REF/BL/BO01/SEP02 | REF/BL/BO01/SEP02/BR02 | La recommandation de lavage manuel d'un outil et le contenant d'un kit sont modifiables, avec les règles de REF/BL/BO01/SEP01/NR03, VR03 et PC01. La modification donne l'état complet : un kit modifié sans contenant perd le sien. |
| REF/BL/BO01/SEP02 | REF/BL/BO01/SEP02/VR01 | Dès qu'un kit physique de l'article existe, quels que soient son statut et son site, le contenant désigné est figé (`error.kit.containerFrozen`) ; un premier contenant peut encore être désigné. |
| REF/BL/BO01/SEP02 | REF/BL/BO01/SEP02/PC01 | Un contenant changé ou enlevé laisse sa ligne de composition comme composant ordinaire, avec ses quantités. |
| REF/BL/BO01/SEP02 | REF/BL/BO01/SEP02/PC02 | Tout changement de l'article remet son indicateur de synchronisation à faux, quel que soit le traitement qui l'a fait (écran, import, traitement en masse) : une modification de l'un de ses champs, y compris sa désactivation (REF/BL/BO01/SEP03), un changement de son classement ou de ses valeurs d'attributs, l'ajout, la modification ou le retrait d'un composant du kit (REF/BL/BO01/R01) et l'ajout ou le retrait d'une exigence (REF/BL/BO01/R02). Cette remise à faux ne change ni la version ni la date de modification de l'article. |
| REF/BL/BO01/SEP03 | REF/BL/BO01/SEP03/PC01 | L'article est désactivé, jamais effacé ; ses soldes, ses outils et sa composition de kit restent inchangés. Un article inactif ne peut pas être ajouté comme composant de kit, et un kit inactif ne peut pas être créé physiquement. |
| REF/BL/BO01/SEP04 | REF/BL/BO01/SEP04/BR01 | La consultation donne, pour un outil, la recommandation de lavage manuel et, pour un kit, son contenant avec son numéro et sa description. |
| REF/BL/BO01/SEP04 | REF/BL/BO01/SEP04/BR02 | La consultation et la liste donnent l'indicateur de synchronisation de l'article. |
| REF/BL/BO01/SEP05 | REF/BL/BO01/SEP05/NR01 | La recherche accepte les critères de filtre par classification et par attribut de classification, communs à tous les porteurs de classification (service de base, fonctions CLS et QRY). |
| REF/BL/BO01/SEP05 | REF/BL/BO01/SEP05/NR02 | L'indicateur de synchronisation est un critère de filtre et de tri de la recherche. |
| REF/BL/BO01/XEP01 | REF/BL/BO01/XEP01/BR01 | Le réglage dit si l'application affiche l'indicateur de synchronisation des articles, dans la liste et sur la fiche. Il est lu dans la configuration du service (`elite.sync.item`, faux par défaut) et ne commande que l'affichage : l'indicateur est tenu à jour quelle que soit sa valeur. |
| REF/BL/BO01/XEP01 | REF/BL/BO01/XEP01/VR01 | La lecture est ouverte à tout utilisateur connecté, sans privilège particulier. |
| REF/BL/BO01/R01/SEP01 | REF/BL/BO01/R01/SEP01/VR01 | L'article modifié doit être de type KIT. Le composant, désigné par son numéro, doit être un matériel ou un outil actif (jamais un service, un autre kit ou le kit lui-même) et ne pas figurer déjà dans la composition. |
| REF/BL/BO01/R01/SEP01 | REF/BL/BO01/R01/SEP01/VR02 | La quantité minimale acceptée est comprise entre zéro et la quantité prévue ; pour un outil, les deux quantités sont entières. La même règle s'applique à la modification (REF/BL/BO01/R01/SEP02). |
| REF/BL/BO01/R01/SEP02 | REF/BL/BO01/R01/SEP02/BR01 | Le composant d'une ligne ne peut pas être changé : on retire la ligne et on en ajoute une autre. |
| REF/BL/BO01/R01/SEP02 | REF/BL/BO01/R01/SEP02/VR01 | La ligne du contenant du kit garde la quantité prévue et la quantité minimale acceptée 1 : toute autre valeur est refusée (`error.kit.containerComponentLocked`). Il faut d'abord changer le contenant du kit (REF/BL/BO01/SEP02). |
| REF/BL/BO01/R01/SEP03 | REF/BL/BO01/R01/SEP03/VR01 | La ligne du contenant du kit ne peut pas être enlevée (`error.kit.containerComponentLocked`). |
| REF/BL/BO01/R01/SEP03 | REF/BL/BO01/R01/SEP03/PC01 | Le composant est effacé définitivement de la composition ; les kits physiques déjà préparés ne sont pas modifiés. |
| REF/BL/BO01/R01/SEP04 | REF/BL/BO01/R01/SEP04/BR01 | Chaque composant indique s'il est le contenant du kit. |
| REF/BL/BO01/R02/SEP02 | REF/BL/BO01/R02/SEP02/NR01 | Les codes sont débarrassés de leurs espaces de début et de fin, puis enregistrés tels quels, sans contrôle auprès du service Main-d'œuvre. |
| REF/BL/BO01/R02/SEP02 | REF/BL/BO01/R02/SEP02/VR01 | Seul un article de type TOOL ou KIT peut porter des exigences (`error.item.requirementNotATool`) ; une liste vide est acceptée pour tout article. |
| REF/BL/BO01/R02/SEP02 | REF/BL/BO01/R02/SEP02/VR02 | Une même exigence (type et code) ne figure qu'une fois dans la liste (`error.item.requirementDuplicate`). |
| REF/BL/BO01/R02/SEP02 | REF/BL/BO01/R02/SEP02/PC01 | La liste se substitue entièrement aux exigences de l'article : celles qui n'y figurent pas sont effacées, celles qui manquaient sont ajoutées et les autres sont conservées. Les exigences sont rendues triées par type puis par code, comme à la consultation (REF/BL/BO01/R02/SEP04). |
| REF/BL/BO01/R02/XEP01 | REF/BL/BO01/R02/XEP01/BR01 | Seuls les articles nommés qui portent des exigences figurent dans la liste, triée par numéro d'article, type et code ; un numéro inconnu n'y figure pas. |

:::warning[À valider]

- aucun service ne lit les exigences, pas même par la liste REF/BL/BO01/R02/XEP01, et leurs codes ne sont pas
  contrôlés : un code qui ne désigne aucune qualification ni certification est enregistré.
- un premier contenant peut être désigné alors que des kits physiques de l'article existent déjà : ces kits,
  qui ne le contiennent pas, se retrouvent sous la quantité minimale acceptée du contenant sans changer de
  statut, et ne peuvent pas repasser à OPERATIONAL sans lui. Rien n'empêche non plus de désactiver ensuite
  l'outil contenant (REF/BL/BO01/SEP03), qui reste le contenant du kit.
- rien ne remet l'indicateur de synchronisation d'un article à vrai : aucun traitement de la plateforme ne le
  fait et aucune fonctionnalité ne l'expose. L'indicateur vaut donc faux pour tous les articles, et le système
  externe visé n'est pas défini.

:::

### REF/BL/BO02 — Unité de mesure

#### Vue d'ensemble

| Ref | Description |
|---|---|
| REF/BL/BO02/CEP02 | Exporter la liste des unités de mesure. |
| REF/BL/BO02/SEP01 | Créer une unité de mesure. |
| REF/BL/BO02/SEP02 | Modifier le nom d'une unité de mesure. |
| REF/BL/BO02/SEP03 | Désactiver une unité de mesure. |
| REF/BL/BO02/SEP04 | Consulter une unité de mesure. |
| REF/BL/BO02/SEP05 | Rechercher des unités de mesure. |
| REF/BL/BO02/XEP01 | Convertir une quantité d'une unité vers une autre unité de la même famille, les deux étant désignées par leur code. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| REF/BL/BO02/SEP01 | REF/BL/BO02/SEP01/NR01 | Le code est mis en majuscules et débarrassé de ses espaces : kg et KG désignent la même unité. |
| REF/BL/BO02/SEP01 | REF/BL/BO02/SEP01/VR01 | Une famille compte au plus une unité de base, dont le facteur vaut 1. |
| REF/BL/BO02/SEP02 | REF/BL/BO02/SEP02/BR01 | Seul le nom est modifié ; le code, la famille, le facteur et l'indicateur d'unité de base restent ceux de la création. |
| REF/BL/BO02/SEP03 | REF/BL/BO02/SEP03/VR01 | Une unité utilisée par au moins un article, actif ou non, ne peut pas être désactivée. |
| REF/BL/BO02/XEP01 | REF/BL/BO02/XEP01/VR01 | Les deux unités doivent appartenir à la même famille (`error.unitOfMeasure.crossFamily`). |
| REF/BL/BO02/XEP01 | REF/BL/BO02/XEP01/BR01 | La quantité convertie vaut quantité × facteur de l'unité de départ ÷ facteur de l'unité d'arrivée, arrondie à douze décimales. |

### REF/BL/BO03 — Magasin

#### Vue d'ensemble

| Ref | Description |
|---|---|
| REF/BL/BO03/CEP01 | Importer des magasins et leurs emplacements à partir d'un même classeur : feuille StoreRoom (clé : code et site), puis feuille Bin (clé : site, code du magasin et code de l'emplacement). |
| REF/BL/BO03/CEP02 | Exporter la liste des magasins, avec leurs emplacements. |
| REF/BL/BO03/SEP01 | Créer un magasin. |
| REF/BL/BO03/SEP02 | Modifier un magasin : nom, description et emplacement par défaut. |
| REF/BL/BO03/SEP03 | Désactiver un magasin. |
| REF/BL/BO03/SEP04 | Consulter un magasin. |
| REF/BL/BO03/SEP05 | Rechercher des magasins. |
| REF/BL/BO03/R01/SEP01 | Ajouter un emplacement à un magasin. |
| REF/BL/BO03/R01/SEP02 | Modifier le nom, la description et les indicateurs d'investigation et de réception des transferts d'un emplacement. |
| REF/BL/BO03/R01/SEP03 | Désactiver un emplacement. |
| REF/BL/BO03/R01/SEP05 | Lister les emplacements d'un magasin. |
| REF/BL/BO03/BT01 | Ouvrir le magasin virtuel et le magasin des kits d'un site créé dans le service Plateforme (événement `platform.site.created`). |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| REF/BL/BO03/CEP01 | REF/BL/BO03/CEP01/PC01 | Retirer un magasin ou un emplacement le désactive, avec les mêmes contrôles que REF/BL/BO03/SEP03 et REF/BL/BO03/R01/SEP03. Un emplacement importé dans un magasin sans emplacement par défaut est pris comme emplacement par défaut, comme en REF/BL/BO03/R01/SEP01. |
| REF/BL/BO03/CEP01 | REF/BL/BO03/CEP01/PC02 | La feuille Bin porte aussi les colonnes Investigation et Transfer Reception (oui ou non, vide : non) ; une mise à jour par l'import modifie le nom, la description et les deux indicateurs, comme REF/BL/BO03/R01/SEP02. |
| REF/BL/BO03/SEP01 | REF/BL/BO03/SEP01/NR01 | Le code est mis en majuscules et débarrassé de ses espaces ; il doit être libre sur le site (`error.storeRoom.codeExistsAtSite`). |
| REF/BL/BO03/SEP01 | REF/BL/BO03/SEP01/VR01 | Un site compte au plus un magasin VIRTUAL et au plus un magasin ADDED_TO_KIT : en créer un second est refusé. |
| REF/BL/BO03/SEP01 | REF/BL/BO03/SEP01/VR02 | En mode intra-hospitalier, le mode par défaut, la création d'un magasin FIXED est refusée tant qu'un magasin FIXED actif existe, sur quelque site que ce soit (`error.storeRoom.singleFixedRoom`). Un magasin désactivé n'est pas compté, si bien qu'un magasin saisi par erreur peut être refait. La règle s'applique aussi à l'import (REF/BL/BO03/CEP01) ; les magasins MOBILE, VIRTUAL et ADDED_TO_KIT ne sont pas concernés, et un centre de retraitement n'a pas de limite. |
| REF/BL/BO03/SEP02 | REF/BL/BO03/SEP02/VR01 | Le site ne peut pas être changé (`error.storeRoom.siteImmutable`) ; le code et le type restent ceux de la création. |
| REF/BL/BO03/SEP02 | REF/BL/BO03/SEP02/VR02 | L'emplacement par défaut désigné doit être un emplacement actif de ce magasin ; à défaut de désignation, l'emplacement par défaut actuel est conservé. |
| REF/BL/BO03/SEP03 | REF/BL/BO03/SEP03/VR01 | Le magasin virtuel et le magasin des kits d'un site ne peuvent pas être désactivés. Il en va de même d'un magasin qui porte un solde de matériel ou d'outils, ou un emplacement, même à quantité nulle ou inactif. |
| REF/BL/BO03/R01/SEP01 | REF/BL/BO03/R01/SEP01/NR01 | Le code est mis en majuscules ; il doit être libre dans le magasin. |
| REF/BL/BO03/R01/SEP01 | REF/BL/BO03/R01/SEP01/BR01 | Les indicateurs d'investigation et de réception des transferts sont indépendants : un emplacement peut porter l'un, l'autre ou les deux ; absents, ils valent faux. |
| REF/BL/BO03/R01/SEP01 | REF/BL/BO03/R01/SEP01/PC01 | Si le magasin n'a pas encore d'emplacement par défaut, l'emplacement ajouté est pris comme emplacement par défaut. |
| REF/BL/BO03/R01/SEP02 | REF/BL/BO03/R01/SEP02/BR01 | Le code et le magasin d'un emplacement restent ceux de la création. |
| REF/BL/BO03/R01/SEP02 | REF/BL/BO03/R01/SEP02/NR01 | Les deux indicateurs prennent les valeurs soumises. |
| REF/BL/BO03/R01/SEP03 | REF/BL/BO03/R01/SEP03/VR01 | L'emplacement par défaut ne peut pas être désactivé (`error.bin.defaultUndeactivatable`), ni un emplacement qui porte encore une quantité de matériel ou d'outils. |
| REF/BL/BO03/R01/SEP03 | REF/BL/BO03/R01/SEP03/PC01 | L'emplacement est désactivé, jamais effacé ; ses quantités par emplacement, toutes nulles, sont conservées. |
| REF/BL/BO03/BT01 | REF/BL/BO03/BT01/BR01 | Le traitement est attribué à l'acteur système KAFKA. Un événement sans code de site est ignoré. |
| REF/BL/BO03/BT01 | REF/BL/BO03/BT01/PC01 | Pour chacun des types VIRTUAL et ADDED_TO_KIT dont le site n'a pas encore de magasin, un magasin est créé sur le site : code OUT, nom « Out of stores », description « Tools currently issued to a job. Not a physical place. » pour le magasin virtuel ; code KIT, nom « Added to kit », description « Items issued into a kit. Not a physical place. » pour le magasin des kits. |
| REF/BL/BO03/BT01 | REF/BL/BO03/BT01/BR02 | Le traitement est idempotent par l'existence des magasins, sans trace d'événement appliqué : un événement reçu une seconde fois, ou reçu pour un site dont l'utilisateur a déjà créé les magasins, ne crée rien. Si le code OUT ou KIT est déjà pris sur le site par un autre magasin, le magasin système correspondant n'est pas créé et un avertissement est journalisé : l'utilisateur le crée sous un autre code (REF/BL/BO03/SEP01). |
| REF/BL/BO03/BT01 | REF/BL/BO03/BT01/BR03 | Si un utilisateur crée le même magasin pendant le traitement, la base refuse le second, la transaction est annulée et la reprise ne trouve rien à créer. Une erreur est retentée comme pour le crédit des réceptions (MST/BL/BO01/R02/BT01/BR02), puis l'événement part sur le topic `platform.site.created.DLT`. |

:::warning[À valider]

- rien ne surveille le topic `platform.site.created.DLT` : un site dont l'événement y part n'a ni magasin
  virtuel ni magasin des kits tant que l'utilisateur ne les crée pas (REF/BL/BO03/SEP01). Leurs nom et
  description sont fixés en anglais.
- un magasin qui a eu un jour un emplacement ou un solde, même vide ou inactif, ne peut jamais être désactivé,
  puisque les emplacements et les soldes sont conservés indéfiniment. Faut-il ne compter que les emplacements
  actifs et les soldes non nuls ?
- les indicateurs d'investigation et de réception des transferts ne sont lus que par le service Mise à
  disposition avancée (DSA).
- l'unicité du magasin fixe du mode intra-hospitalier (REF/BL/BO03/SEP01/VR02) n'est garantie par aucune
  contrainte de la base : deux créations simultanées peuvent passer toutes les deux. Elle n'est contrôlée qu'à
  la création : rien ne la vérifie si un magasin fixe désactivé est remis en service.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
