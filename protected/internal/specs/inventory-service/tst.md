---
title: "TST — Gestion du stock des outils"
sidebar_label: "TST — Gestion du stock des outils"
sidebar_position: 4
description: "Couche métier de la fonction TST du service Inventaire : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TST — Gestion du stock des outils

Fonction du [service Inventaire (INV)](./index.md).

## Vue d'ensemble

La fonction tient le parc et le stock des **outils** (articles de type TOOL) et des **kits physiques**
(articles de type KIT). Chaque exemplaire fait l'objet d'une fiche Outil, propre à un site, qui porte son
statut, son magasin et son emplacement ; un kit physique est une fiche Outil qui porte en plus un contenu, un
plan de préparation et un contenant.

Le stock des outils suit le modèle du stock du matériel (fonction MST) : un solde par site, article et
magasin, des quantités par emplacement, un registre des mouvements et des réservations. Un mouvement nomme les
outils déplacés et sa quantité est leur nombre : une sortie les range dans le magasin virtuel du site, un
retour les en fait revenir, un transfert relie deux magasins réels du site, ou deux emplacements d'un même
magasin. Une réservation porte toujours sur une période.

Un outil ou un kit peut être **immobilisé** sous la référence d'une prise en charge du service Retraitement,
qui lève les immobilisations qu'il a posées. Les outils reçus dans le service Achats entrent en stock par la
fonction TIR, qui enregistre une réception d'outil (TST/BL/BO02/XEP02) pour chacun.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| TST/BL/VD01 | `ToolStatus` | Statut d'un outil |
| TST/BL/VD02 | `KitPlanAction` | Action d'une ligne de plan de kit |

Les types de mouvement, les statuts de réservation et les méthodes de valorisation sont ceux de la fonction
MST (MST/BL/VD01, MST/BL/VD02 et MST/BL/VD03).

### TST/BL/VD01 — Statut d'un outil

| Code | Description |
|---|---|
| OPERATIONAL | Opérationnel : l'outil peut être sorti. Statut d'un outil reçu, et d'un kit qu'un opérateur met en service. |
| NOT_OPERATIONAL | Non opérationnel : l'outil peut être transféré ou retourné, mais pas sorti. Un kit à ce statut reste préparable. |
| TO_BE_SCRAPPED | À mettre au rebut : l'outil est condamné (usé, expiré, hors limites d'usage) et attend sa mise au rebut. Il peut être transféré ou retourné, mais pas sorti. Jamais pour un kit. |
| SCRAPPED | Mis au rebut, statut final : l'outil ne figure dans aucun mouvement. Jamais pour un kit ; le contenant d'un kit démantelé prend ce statut. |
| RETIRED | Retiré, statut final : l'outil ne figure dans aucun mouvement. |
| NOT_ASSEMBLED | Non assemblé, propre aux kits : statut d'un kit à sa création, vide. Le kit peut être préparé et déplacé, mais pas sorti. |
| ASSEMBLED | Assemblé, propre aux kits : le plan du kit est exécuté mais le kit n'est pas encore mis en service. Il peut être déplacé, mais pas sorti. |
| DISASSEMBLED | Désassemblé, propre aux kits : le contenu du kit, sauf son contenant, est retourné en stock. Le kit reste préparable et peut être déplacé, mais pas sorti. |
| DISMANTLED | Démantelé, propre aux kits, statut final : tout le contenu est retourné en stock et le contenant est mis au rebut ; le kit ne figure dans aucun mouvement et n'est pas préparable. |

### TST/BL/VD02 — Action d'une ligne de plan de kit

| Code | Description |
|---|---|
| ISSUE | Mettre un outil ou une quantité de matériel du magasin du kit dans le kit. Seule action acceptée dans un plan. |
| RETURN | Sortir un outil ou une quantité de matériel du kit. Valeur refusée dans un plan (`error.kit.planIssueOnly`) : le contenu d'un kit en sort par TST/BL/BO01/XEP07 à XEP10. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TST/BL/BO01 | `Tool` | Outil | (site, numéro d'outil) | DOC, STA, SEQ, NOT |
| TST/BL/BO02 | `ToolStock` | Stock d'outils | (site, numéro d'article, code du magasin) | — |
| TST/BL/BO03 | `ToolStockReservation` | Réservation d'outils | (numéro d'article, magasin, numéro de référence, période), unique parmi les réservations ouvertes | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TST/BL/BO01 — Outil

L'outil est un exemplaire physique, identifié par la paire (site, numéro d'outil). Le numéro, toujours fourni
par l'appelant (saisi, ou proposé par la séquence TOL du site : préfixe TOL, six chiffres), est unique au sein
du site et n'est jamais modifié. Le site est celui du magasin de réception : un outil ne quitte jamais son
site. La fiche porte ce qui est propre à l'exemplaire ; ce qui est commun au type d'outil (réparable ou non,
limites d'usage) est lu sur l'article. Le service Actifs référence par la même paire l'outil pour lequel un
actif est enregistré. L'outil est imprimable.

Un **kit physique** est une fiche Outil dont l'article est de type KIT. Elle porte en plus le contenu du kit
(outils rattachés et quantités de matériel), son plan de préparation et son contenant. Le contenu est rangé
dans le magasin des kits (ADDED_TO_KIT) du site, où un outil fait référence à son kit et où un matériel est
compté par kit ; seules l'exécution d'un plan et les sorties du contenu d'un kit écrivent dans ce magasin. La
provenance de chaque outil et de chaque matériel du kit est lue dans le registre des mouvements
(TST/BL/BO01/XEP03/BR02).

Un outil immobilisé porte la référence de son immobilisation et celui qui la détient. Un statut précisé par un
opérateur porte une valeur du domaine système ToolStatus du service Plateforme, avec son libellé ; cette
valeur ne décide de rien : le cycle de vie, les privilèges et les événements ne lisent que le statut.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| REF/BL/BO01 | Article | `Item` | Type de l'outil : article de type TOOL, ou KIT pour un kit physique. Fixé à la création. | DOC, CLS, SEQ, IMP |
| REF/BL/BO03 | Magasin | `StoreRoom` | Magasin où l'outil se trouve : le magasin virtuel du site quand il est sorti, le magasin des kits quand il est dans un kit. | SEQ, IMP |
| REF/BL/BO03/R01 | Emplacement | `Bin` | Emplacement courant de l'outil dans son magasin, facultatif. | IMP |
| TST/BL/BO01 | Kit | `Tool` | Pour un outil placé dans un kit : le kit physique qui le contient. | DOC, STA, SEQ, NOT |
| TST/BL/BO01 | Contenant | `Tool` | Pour un kit physique : l'outil de l'article contenant du kit (REF/BL/BO01). Il est retenu quand il entre dans le kit et conservé quand il en sort. | DOC, STA, SEQ, NOT |
| TST/BL/BO01/R01 | Ligne de plan de kit | `KitPlanLine` | Pour un kit : une ligne du plan de préparation, qui met dans le kit un outil ou une quantité de matériel. Un outil figure au plus une fois dans le plan d'un kit. | — |
| TST/BL/BO01/R02 | Matériel d'un kit | `KitMaterial` | Pour un kit : la quantité d'un matériel que contient le kit, dans l'unité du matériel. Unique par (kit, article) ; effacée quand la quantité tombe à zéro. | — |
| Service Plateforme | Fournisseur | — | Entreprise auprès de laquelle l'outil a été acheté, désignée par le code du contact, avec son nom copié. Contrôlé à la réception seulement. | — |
| Service Plateforme | Propriétaire | — | Entreprise qui possède l'outil, désignée par le code du contact, avec son nom copié. Facultatif, enregistré tel que saisi. | — |
| Service Plateforme | Valeur de statut | — | Valeur du domaine système ToolStatus qui précise le statut, prise dans le groupe du statut. Facultative ; effacée par un changement du système. | — |
| Service Actifs | Actif | — | Actif enregistré pour l'outil, qui le référence par la paire (site, numéro d'outil). | — |
| Service Retraitement | Ordre de retraitement | — | Ordre qui immobilise l'outil ou le kit. Ses mouvements, ses démontages et ses levées d'immobilisation portent son code pour référence. | — |
| Capacité STA | Historique des statuts | `StatusChange` | Changements de statut de l'outil, avec leur motif et leur valeur (Base, STA ; conservation : Plateforme, ATT). | — |
| Capacité DOC | Document | `Document` | Documents rattachés à l'outil : certificats d'étalonnage, notices (Base, DOC). | — |
| Capacité NOT | Note | `Note` | Notes sur l'outil (Base, NOT). | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine TST/BL/VD01. Un outil ordinaire et un kit physique ont chacun leur
table de transitions (TST/BL/BO01/SEP10/VR03). NOT_ASSEMBLED et ASSEMBLED ne sont posés que par le système ;
RETIRED, SCRAPPED et DISMANTLED sont des statuts finaux. Aucun mouvement ne change le statut : il est modifié
par le changement de statut (TST/BL/BO01/SEP10) et, pour un kit, par sa création (TST/BL/BO01/SEP01), par
l'exécution de son plan (TST/BL/BO01/XEP06), par les sorties de son contenu (TST/BL/BO01/XEP07 à XEP10) et par
son démontage (TST/BL/BO01/XEP13).

```mermaid
stateDiagram-v2
    [*] --> OPERATIONAL: réception d'outil (TST/BL/BO02/XEP02)
    [*] --> NOT_ASSEMBLED: création d'un kit (SEP01)
    OPERATIONAL --> NOT_OPERATIONAL: anomalie, ou kit sous ses quantités acceptées
    OPERATIONAL --> TO_BE_SCRAPPED: outil ordinaire
    NOT_OPERATIONAL --> TO_BE_SCRAPPED: outil ordinaire
    OPERATIONAL --> RETIRED: outil ordinaire
    NOT_OPERATIONAL --> RETIRED: outil ordinaire
    NOT_OPERATIONAL --> OPERATIONAL: outil ordinaire, ou kit mis en service
    TO_BE_SCRAPPED --> OPERATIONAL: outil ordinaire
    TO_BE_SCRAPPED --> NOT_OPERATIONAL: outil ordinaire
    TO_BE_SCRAPPED --> SCRAPPED: outil ordinaire
    NOT_ASSEMBLED --> RETIRED: kit vide
    NOT_ASSEMBLED --> ASSEMBLED: exécution du plan (XEP06)
    DISASSEMBLED --> ASSEMBLED: exécution du plan (XEP06)
    NOT_OPERATIONAL --> ASSEMBLED: exécution du plan (XEP06)
    ASSEMBLED --> OPERATIONAL: kit mis en service
    ASSEMBLED --> NOT_OPERATIONAL: anomalie
    ASSEMBLED --> DISASSEMBLED: désassemblage ou démontage (XEP13)
    OPERATIONAL --> DISASSEMBLED: désassemblage ou démontage (XEP13)
    NOT_OPERATIONAL --> DISASSEMBLED: désassemblage ou démontage (XEP13)
    ASSEMBLED --> DISMANTLED: démantèlement
    OPERATIONAL --> DISMANTLED: démantèlement
    NOT_OPERATIONAL --> DISMANTLED: démantèlement
    DISASSEMBLED --> DISMANTLED: démantèlement
    RETIRED --> [*]
    SCRAPPED --> [*]
    DISMANTLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| OPERATIONAL | NOT_OPERATIONAL | Outil ordinaire ou kit : anomalie constatée par un opérateur. | Pas de sortie. |
| OPERATIONAL ou NOT_OPERATIONAL | TO_BE_SCRAPPED | Outil ordinaire seulement. | Pas de sortie ; transfert et retour possibles. |
| OPERATIONAL ou NOT_OPERATIONAL | RETIRED | Outil ordinaire seulement. | Statut final. |
| NOT_OPERATIONAL ou TO_BE_SCRAPPED | OPERATIONAL | Outil ordinaire. | Sortie possible. |
| TO_BE_SCRAPPED | NOT_OPERATIONAL | Outil ordinaire. | Pas de sortie. |
| TO_BE_SCRAPPED | SCRAPPED | Outil ordinaire. | Statut final. |
| (création d'un kit) | NOT_ASSEMBLED | Création d'un kit physique (TST/BL/BO01/SEP01) ; changement du système. | Motif historisé : « Kit créé ». |
| NOT_ASSEMBLED | RETIRED | Kit qui ne contient ni outil ni matériel (TST/BL/BO01/SEP10/VR02). | Statut final. |
| NOT_ASSEMBLED, DISASSEMBLED ou NOT_OPERATIONAL | ASSEMBLED | Kit : exécution de son plan (TST/BL/BO01/XEP06) ; changement du système. | Motif historisé : « Kit préparé ». |
| ASSEMBLED ou NOT_OPERATIONAL | OPERATIONAL | Kit mis en service par un opérateur (TST/BL/BO01/SEP10/VR01). | Sortie possible. |
| ASSEMBLED | NOT_OPERATIONAL | Kit : anomalie constatée par un opérateur. | Pas de sortie ; le kit reste préparable. |
| OPERATIONAL | NOT_OPERATIONAL | Kit : une sortie de son contenu laisse un composant sous sa quantité minimale acceptée (TST/BL/BO01/XEP07/PC02) ; changement du système. | Motif historisé : « Kit sous ses quantités acceptées ». |
| ASSEMBLED, OPERATIONAL ou NOT_OPERATIONAL | DISASSEMBLED | Kit, par un opérateur (TST/BL/BO01/SEP10/VR04), ou démontage sous la référence d'une prise en charge (TST/BL/BO01/XEP13), changement du système au motif « Kit désassemblé ». | Les outils sauf le contenant et le matériel retournent en stock (TST/BL/BO01/SEP10/PC01, TST/BL/BO01/XEP13/PC01). Le kit reste préparable. |
| ASSEMBLED, OPERATIONAL, NOT_OPERATIONAL ou DISASSEMBLED | DISMANTLED | Kit, par un opérateur (TST/BL/BO01/SEP10/VR04). | Tout le contenu retourne en stock et le contenant passe au statut SCRAPPED (TST/BL/BO01/SEP10/PC02). Statut final. |

### TST/BL/BO02 — Stock d'outils

Le solde d'outils est unique par (site, article, magasin) ; son site est celui de son magasin. Il compte les
fiches d'un même article rangées dans le magasin et ne change que par un mouvement, sans jamais être négatif :
un mouvement nomme des outils qui existent. Dans le magasin virtuel d'un site, il compte les outils sortis ;
dans le magasin des kits, les outils placés dans un kit. Il ne porte ni quantité réservée ni point de commande :
la disponibilité est calculée (TST/BL/BO02/SEP05/BR01). Sa valorisation est celle d'un solde de matériel
(MST/BL/BO01) ; son dernier coût est écrit par l'entrée des outils réceptionnés (fonction TIR). La liste des
soldes d'outils est imprimable, et l'état de préparation des kits (STD-RPT-INV-KIT-PREP) s'imprime depuis
elle.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TST/BL/BO02/R01 | Quantité par emplacement | `ToolStockBinQuantity` | Part du solde rangée dans un emplacement du magasin. Unique par (solde, emplacement). | — |
| TST/BL/BO02/R02 | Mouvement d'outils | `ToolStockMovement` | Objet support : ligne du registre, qui nomme les outils concernés. Immuable une fois enregistrée. | — |
| TST/BL/BO03 | Réservation d'outils | `ToolStockReservation` | Réservations portant sur l'article dans ce magasin. | — |
| REF/BL/BO01 | Article | `Item` | Article compté, de type TOOL ou KIT. | DOC, CLS, SEQ, IMP |
| REF/BL/BO03 | Magasin | `StoreRoom` | Magasin qui porte le solde ; il fixe le site du solde. | SEQ, IMP |

#### Cycle de vie

Sans objet : le solde ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### TST/BL/BO03 — Réservation d'outils

La réservation d'outils suit les règles de la réservation de matériel (MST/BL/BO02) : elle naît d'un mouvement
RESERVATION, auquel elle reste liée. Elle porte en plus une période : une même référence peut réserver le même
article sur plusieurs périodes. Elle porte sur une quantité ou sur des outils nommés ; dans ce dernier cas,
seuls ces outils peuvent être sortis sous elle. Chaque réservation est prolongée d'un délai de remise en état
(deux heures par défaut, paramètre `elite.tool-stock.reservation-turnaround`) : la disponibilité, sur un
instant ou une période, retire de la quantité en stock le plus fort cumul des réservations ouvertes qui se
chevauchent.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TST/BL/BO02/R02 | Mouvement d'outils | `ToolStockMovement` | Mouvement RESERVATION qui a créé la réservation, un et un seul ; il porte les outils nommés, le cas échéant. | — |
| REF/BL/BO01 | Article | `Item` | Article réservé. | DOC, CLS, SEQ, IMP |
| REF/BL/BO03 | Magasin | `StoreRoom` | Magasin dans lequel les outils sont réservés. | SEQ, IMP |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine MST/BL/VD02. Il est modifié par les sorties effectuées sous la
référence et la période de la réservation, et par l'annulation, l'expiration et la clôture ; il n'y a pas de
changement de statut direct.

```mermaid
stateDiagram-v2
    [*] --> PENDING: mouvement RESERVATION
    PENDING --> ISSUING: sortie partielle
    ISSUING --> ISSUING: sortie partielle
    PENDING --> ISSUED: quantité entièrement sortie ou clôture (XEP05)
    ISSUING --> ISSUED: quantité entièrement sortie ou clôture (XEP05)
    PENDING --> CANCELED: annulation (XEP04) ou expiration (XEP03)
    ISSUED --> [*]
    CANCELED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| PENDING ou ISSUING | ISSUING | Une sortie est enregistrée sous la référence et la période sans épuiser la quantité réservée. | La quantité sortie augmente. |
| PENDING ou ISSUING | ISSUED | La quantité réservée est entièrement sortie, ou la clôture est demandée (TST/BL/BO03/XEP05). | La réservation est terminée et ne retient aucune quantité. |
| PENDING | CANCELED | Annulation demandée (TST/BL/BO03/XEP04) ou expiration d'une réservation échue (TST/BL/BO03/XEP03), rien n'ayant été sorti. | La quantité réservée est libérée ; le motif est enregistré. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; celles des autres capacités (documents, notes, classification, génération du
code) ne sont pas reprises. Les spécificités en portent les règles.

### TST/BL/BO01 — Outil

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TST/BL/BO01/CEP02 | Exporter la liste des outils, avec leurs mouvements. |
| TST/BL/BO01/SEP01 | Créer un kit physique. |
| TST/BL/BO01/SEP02 | Modifier un outil. |
| TST/BL/BO01/SEP04 | Consulter un outil. |
| TST/BL/BO01/SEP05 | Rechercher des outils. |
| TST/BL/BO01/SEP10 | Changer le statut d'un outil, avec un motif, y compris mettre un kit en service, le désassembler ou le démanteler ; consulter l'historique des statuts et les statuts possibles. |
| TST/BL/BO01/XEP01 | Générer plusieurs numéros d'outil en une fois pour un site, afin de préparer une réception ou la création de kits. |
| TST/BL/BO01/XEP03 | Consulter le contenu d'un kit : outils, matériel, provenance de chacun et état de chaque composant. |
| TST/BL/BO01/XEP06 | Exécuter le plan de préparation d'un kit. |
| TST/BL/BO01/XEP07 | Retourner un outil d'un kit dans un magasin. |
| TST/BL/BO01/XEP08 | Remplacer un outil d'un kit par un autre outil du même article. |
| TST/BL/BO01/XEP09 | Retourner une quantité d'un matériel d'un kit dans un magasin. |
| TST/BL/BO01/XEP10 | Mettre au rebut une quantité d'un matériel d'un kit, avec un motif. |
| TST/BL/BO01/XEP11 | Immobiliser des outils ou des kits sous une référence. |
| TST/BL/BO01/XEP12 | Lever les immobilisations posées sous une référence sur une liste d'outils. |
| TST/BL/BO01/XEP13 | Démonter un kit sous une référence. |
| TST/BL/BO01/XEP14 | Lister les outils et les kits d'un magasin qui ne sont dans aucun kit. |
| TST/BL/BO01/R01/SEP04 | Consulter le plan de préparation d'un kit. |
| TST/BL/BO01/R01/XEP01 | Enregistrer le plan de préparation d'un kit ; l'enregistrement vaut validation. |
| TST/BL/BO01/R01/XEP02 | Proposer les lignes qui compléteraient un kit à partir du stock de son magasin, sans rien enregistrer. |

Hors kit physique, une fiche Outil n'est créée que par une réception d'outil (TST/BL/BO02/XEP02).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TST/BL/BO01/SEP01 | TST/BL/BO01/SEP01/VR01 | L'article doit être un kit actif dont la composition compte au moins un composant (`error.kit.notAPreparableKit`). |
| TST/BL/BO01/SEP01 | TST/BL/BO01/SEP01/VR02 | Le magasin ne peut être ni le magasin virtuel ni le magasin des kits ; l'emplacement, s'il est donné, appartient au magasin. |
| TST/BL/BO01/SEP01 | TST/BL/BO01/SEP01/VR03 | Le numéro d'outil est obligatoire et doit être libre sur le site du magasin (`error.tool.numberExists`). |
| TST/BL/BO01/SEP01 | TST/BL/BO01/SEP01/PC01 | Le kit est historisé par un mouvement RECEIPT et le solde d'outils de l'article kit (et l'emplacement, s'il est donné) augmente de un. |
| TST/BL/BO01/SEP01 | TST/BL/BO01/SEP01/PC02 | Le kit prend le statut NOT_ASSEMBLED ; ce changement du système est historisé avec le motif « Kit créé ». |
| TST/BL/BO01/SEP02 | TST/BL/BO01/SEP02/BR01 | Sont modifiables : numéro de série, taux horaire, coûts d'achat et d'acquisition, date d'acquisition, fournisseur, date d'expiration, compteurs d'usage (heures et nombre), prolongations (mois après expiration, heures, utilisations) et propriétaire. L'article, le numéro, le site, le magasin, l'emplacement, le statut, le fabricant, le modèle et la date de fabrication ne le sont pas. |
| TST/BL/BO01/SEP02 | TST/BL/BO01/SEP02/ED01 | Le nom du fournisseur et celui du propriétaire sont copiés à côté de leur code. Un code saisi ou changé est nommé par le service Plateforme ; s'il ne répond pas ou ne donne pas de nom, le code lui-même est enregistré comme nom, sans faire échouer la modification. Un code inchangé garde son nom ; un code effacé efface son nom. |
| TST/BL/BO01/SEP04 | TST/BL/BO01/SEP04/BR01 | La date d'expiration prolongée est calculée : date d'expiration plus le nombre de mois de prolongation, un mois comptant trente jours. La consultation donne aussi ce qui est lu sur l'article (réparable ou non, limites d'usage) et le kit qui contient l'outil. |
| TST/BL/BO01/SEP04 | TST/BL/BO01/SEP04/BR02 | Sur demande, la consultation renvoie aussi l'article dont l'outil est un exemplaire, avec ses classements ; elle exige alors le privilège `ITEM_READ`. |
| TST/BL/BO01/SEP04 | TST/BL/BO01/SEP04/BR03 | La consultation donne aussi la recommandation de lavage manuel de l'article, l'immobilisation de l'outil et, pour un kit, son contenant, en indiquant s'il est actuellement dans le kit. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/VR01 | Un kit ne peut passer au statut OPERATIONAL tant qu'un de ses composants est sous sa quantité minimale acceptée (`error.kit.belowAcceptedForOperational`). |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/VR02 | Un kit ne peut passer au statut RETIRED tant qu'il contient des outils ou du matériel (`error.kit.notEmptyForRetirement`). |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/VR03 | Le changement doit figurer dans la table de l'outil (Cycle de vie de TST/BL/BO01), sinon il est refusé comme une transition invalide (STA/BL/BO01/XEP01/VR04), et seuls les statuts de cette table sont proposés : un outil ordinaire ne prend jamais NOT_ASSEMBLED, ASSEMBLED, DISASSEMBLED ni DISMANTLED, un kit jamais TO_BE_SCRAPPED ni SCRAPPED, et NOT_ASSEMBLED et ASSEMBLED ne sont jamais la cible d'un changement demandé. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/VR04 | Un kit ne passe au statut DISASSEMBLED ou DISMANTLED que si son contenant est dans le kit (`error.kit.containerMissing`) et si ni le kit ni aucun outil qui en sort (tous sauf le contenant pour DISASSEMBLED, tous pour DISMANTLED) n'est immobilisé sous une autre référence que le numéro du kit (`error.tool.held`) ; tout est contrôlé avant le moindre changement. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/VR05 | La valeur qui précise le statut est facultative. Nommée, elle est contrôlée après le cycle de vie auprès du service Plateforme, avec les droits de l'utilisateur : elle doit être une valeur active du groupe du statut visé dans le domaine système ToolStatus (`error.status.valueUnknown`), et un service Plateforme injoignable fait échouer le changement. Sans valeur, le statut change même si le service Plateforme est indisponible. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/BR02 | Comme pour tout statut visé (STA/BL/BO01/XEP01/VR05), DISASSEMBLED et DISMANTLED exigent les privilèges `TOOL_STATUS_DISASSEMBLED` et `TOOL_STATUS_DISMANTLED`, donnés aux rôles STD-PLATFORM_ADMIN, STD-INVENTORY_MANAGER et STD-STORE_KEEPER, et le premier aussi au rôle STD-REPROCESSING_OPERATOR. NOT_ASSEMBLED et ASSEMBLED, posés par le système, n'en ont pas. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/PC01 | DISASSEMBLED : dans la transaction du changement, chaque outil du kit sauf son contenant passe du magasin des kits du site au magasin et à l'emplacement du kit par un mouvement TRANSFER, avec le numéro du kit pour référence et le motif du changement pour notes ; il est détaché du kit et son statut ne change pas. Chaque matériel du kit y retourne en stock de la même façon, et la quantité de matériel du kit est effacée. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/PC02 | DISMANTLED : comme en TST/BL/BO01/SEP10/PC01, contenant compris, qui quitte le kit tout en restant son contenant ; il prend ensuite le statut SCRAPPED par un changement du système, historisé avec le motif « Contenant d'un kit démantelé », et reste rangé dans le magasin et l'emplacement du kit. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/PC03 | La valeur et son libellé dans toutes les langues, copié au moment du changement, sont enregistrés sur l'outil et dans l'historique ; un libellé renommé ensuite ne change pas le texte copié. Tout changement du système efface la valeur. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/PC04 | Chaque changement de statut, demandé ou posé par le système, publie dans sa transaction l'événement `platform.status.changed` (TST/BL/BO01/SEP10/EV01). L'historique est tenu par le service Plateforme (Base, STA) : sa consultation échoue si ce service est injoignable. |
| TST/BL/BO01/XEP01 | TST/BL/BO01/XEP01/BR01 | Les numéros, 200 au plus par demande, sont tirés de la séquence TOL du site (Base, SEQ) ; un numéro déjà pris sur le site est écarté. Rien n'est créé et l'utilisateur peut leur substituer ses propres numéros. |
| TST/BL/BO01/XEP03 | TST/BL/BO01/XEP03/BR01 | Pour chaque composant de la composition du kit, la consultation donne la quantité prévue, la quantité minimale acceptée et la quantité incluse : nombre d'outils de cet article rattachés au kit, ou quantité de matériel du kit. |
| TST/BL/BO01/XEP03 | TST/BL/BO01/XEP03/BR02 | La provenance d'un outil ou d'un matériel du kit est le magasin et l'emplacement source du dernier mouvement TRANSFER qui l'a mis dans le magasin des kits du site sous le numéro du kit. Elle est vide quand le registre ne connaît aucun tel transfert ; l'emplacement l'est quand le transfert n'en nommait pas ou qu'il est inactif. |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/VR01 | Le kit doit être rangé dans un magasin réel et au statut NOT_ASSEMBLED, DISASSEMBLED ou NOT_OPERATIONAL, ou au statut OPERATIONAL avec au moins un composant dont la quantité incluse est sous la quantité prévue (sinon `error.kit.alreadyComplete`). Tout autre statut, dont ASSEMBLED, est refusé (`error.kit.notPreparable`). |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/VR02 | Chaque ligne a l'action ISSUE (`error.kit.planIssueOnly`) et nomme soit un outil, soit un matériel. L'article doit être un composant du kit et du bon genre (outil ou matériel). Une ligne d'outil porte la quantité 1 et un outil figure au plus une fois dans le plan. |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/VR03 | Outil : il est du même site que le kit, OPERATIONAL, dans aucun kit et rangé dans le magasin du kit (`error.kit.lineToolNotInKitRoom`). |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/VR04 | Matériel : le magasin source est obligatoire et doit être le magasin du kit (`error.kit.lineSourceRoomNotKitRoom`), avec un emplacement s'il a des emplacements actifs. |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/VR05 | Pour chaque composant, la quantité projetée (incluse, plus les ajouts du plan) ne dépasse pas la quantité prévue (`error.kit.capExceeded`). |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/VR06 | Ni le kit ni l'outil d'une ligne ne peuvent être immobilisés sous une autre référence que le numéro du kit (`error.tool.held`, TST/BL/BO01/XEP11/BR02). |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/BR01 | Un composant dont la quantité projetée est sous sa quantité minimale acceptée est signalé sans être refusé : le plan est enregistré, mais ne peut pas être exécuté tant qu'il en reste. Un magasin qui ne détient pas la quantité d'une ligne de matériel n'est pas signalé : la sortie vers le kit est un transfert, que le stock logique du matériel ne refuse jamais (MST/BL/BO01/R02/SEP01/BR01). |
| TST/BL/BO01/R01/XEP01 | TST/BL/BO01/R01/XEP01/PC01 | Le plan enregistré se substitue entièrement à celui du kit. Une ligne refusée fait refuser tout le plan, qui reste inchangé. |
| TST/BL/BO01/R01/XEP02 | TST/BL/BO01/R01/XEP02/VR01 | Le brouillon reçu est contrôlé comme un plan enregistré (TST/BL/BO01/R01/XEP01/VR01 à VR04). |
| TST/BL/BO01/R01/XEP02 | TST/BL/BO01/R01/XEP02/BR01 | Pour chaque composant que le brouillon laisse sous sa quantité prévue : un outil est complété par autant d'outils du magasin du kit, OPERATIONAL, dans aucun kit et absents du brouillon, par numéro d'outil ; un matériel l'est par la quantité que le magasin peut donner (quantité en stock moins quantité réservée, moins ce que le brouillon y prend déjà), prise dans les emplacements actifs les plus remplis d'abord si le magasin a des emplacements. Seul le magasin du kit est consulté. |
| TST/BL/BO01/R01/XEP02 | TST/BL/BO01/R01/XEP02/BR02 | La proposition donne des lignes ISSUE et, pour chaque composant que le magasin ne peut pas compléter, la quantité encore manquante. Rien n'est enregistré : l'utilisateur reprend les lignes dans le plan, les modifie, puis enregistre le plan (TST/BL/BO01/R01/XEP01). |
| TST/BL/BO01/R01/XEP02 | TST/BL/BO01/R01/XEP02/BR03 | Un outil immobilisé n'est jamais proposé, et n'est pas compté parmi les outils que le magasin peut donner. |
| TST/BL/BO01/R01/SEP04 | TST/BL/BO01/R01/SEP04/BR01 | La consultation donne, avec les lignes, l'état projeté de chaque composant (quantités prévue, acceptée, incluse, planifiée, projetée et encore attribuable), les problèmes signalés et si le plan est exécutable. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/VR01 | Le kit doit être préparable et le site doit avoir un magasin des kits. Chaque ligne est revérifiée sur les données du moment (TST/BL/BO01/R01/XEP01/VR01 à VR06), et le premier problème signalé (TST/BL/BO01/R01/XEP01/BR01) fait refuser l'exécution. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/PC01 | Chaque ligne est historisée par un mouvement TRANSFER du magasin du kit vers le magasin des kits du site, avec le numéro du kit pour référence et le commentaire de la ligne pour notes. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/PC02 | Outil ajouté : il quitte son magasin et son emplacement pour le magasin des kits, sans emplacement, et il est rattaché au kit ; sa localisation est effacée et son statut ne change pas. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/PC03 | Matériel ajouté : la quantité passe du magasin du kit au magasin des kits dans le stock du matériel, même si le solde source passe sous zéro, et la quantité de matériel du kit augmente. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/PC04 | Les soldes de matériel débités ou crédités suivent les règles d'alerte de la fonction MST : stock bas (MST/BL/BO01/R02/SEP01/PC08) et solde passé sous zéro (MST/BL/BO01/R02/SEP01/PC09). |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/PC05 | Les lignes du plan sont effacées et le kit prend le statut ASSEMBLED ; ce changement du système est historisé avec le motif « Kit préparé ». Un kit OPERATIONAL que le plan complète le reste, sans changement historisé. Un kit assemblé n'est mis en service que par un changement de statut vers OPERATIONAL (TST/BL/BO01/SEP10). |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/PC06 | Un outil ajouté de l'article contenant du kit (REF/BL/BO01) est retenu comme contenant du kit ; il le reste quand il quitte le kit. Il en va de même de l'outil qui en remplace un autre (TST/BL/BO01/XEP08). |
| TST/BL/BO01/XEP07 | TST/BL/BO01/XEP07/VR01 | Le kit est un kit physique, quel que soit son statut ; l'outil doit être dans ce kit. |
| TST/BL/BO01/XEP07 | TST/BL/BO01/XEP07/VR02 | Sans magasin désigné, l'outil retourne à sa provenance (TST/BL/BO01/XEP03/BR02), sur l'emplacement désigné ou, à défaut, celui de provenance ; si la provenance n'est pas connue, un magasin doit être désigné (`error.kit.returnDestinationRequired`). Avec un magasin désigné, l'outil y retourne, sur l'emplacement désigné. |
| TST/BL/BO01/XEP07 | TST/BL/BO01/XEP07/VR03 | Le magasin de destination est un magasin du même site que le kit, ni virtuel ni des kits (`error.kit.returnRoomRestricted`) ; l'emplacement désigné appartient au magasin, et un emplacement est obligatoire si le magasin a des emplacements actifs. |
| TST/BL/BO01/XEP07 | TST/BL/BO01/XEP07/VR04 | Un kit immobilisé, ou un outil du kit immobilisé, est refusé (`error.tool.held`) : l'opération a pour référence le numéro du kit (TST/BL/BO01/XEP11/BR02). La même règle s'applique à TST/BL/BO01/XEP08 à XEP10. |
| TST/BL/BO01/XEP07 | TST/BL/BO01/XEP07/PC01 | L'outil passe du magasin des kits du site au magasin et à l'emplacement de destination par un mouvement TRANSFER, avec le numéro du kit pour référence et le commentaire saisi pour notes ; il est détaché du kit et son statut ne change pas. |
| TST/BL/BO01/XEP07 | TST/BL/BO01/XEP07/PC02 | Si le kit est OPERATIONAL et qu'un de ses composants a alors une quantité incluse sous sa quantité minimale acceptée, le kit prend le statut NOT_OPERATIONAL ; ce changement du système est historisé avec le motif « Kit sous ses quantités acceptées ». Un kit d'un autre statut le garde. La même règle s'applique à TST/BL/BO01/XEP08 à XEP10. |
| TST/BL/BO01/XEP08 | TST/BL/BO01/XEP08/VR01 | Le kit est un kit physique, quel que soit son statut ; l'outil remplacé doit être dans ce kit. Le magasin de destination, qui suit TST/BL/BO01/XEP07/VR03, et l'outil remplaçant sont obligatoires ; la provenance n'est pas utilisée. |
| TST/BL/BO01/XEP08 | TST/BL/BO01/XEP08/VR02 | Le remplaçant est un outil du même article (`error.kit.replacementWrongItem`), rangé dans le magasin de destination (`error.kit.replacementNotInRoom`), du même site que le kit, OPERATIONAL et dans aucun kit (`error.tool.inKit`). Tout est contrôlé avant le moindre mouvement. |
| TST/BL/BO01/XEP08 | TST/BL/BO01/XEP08/PC01 | Dans la même transaction, l'outil remplacé est retourné comme en TST/BL/BO01/XEP07/PC01, puis le remplaçant passe de son magasin et de son emplacement au magasin des kits du site, sans emplacement, par un mouvement TRANSFER avec le numéro du kit pour référence et le même commentaire, et il est rattaché au kit. |
| TST/BL/BO01/XEP09 | TST/BL/BO01/XEP09/VR01 | Le kit est un kit physique, quel que soit son statut. La quantité, dans l'unité du matériel, est positive et ne dépasse pas celle que contient le kit (`error.kit.lineReturnExceedsHeld`). |
| TST/BL/BO01/XEP09 | TST/BL/BO01/XEP09/VR02 | La destination se détermine comme pour un outil (TST/BL/BO01/XEP07/VR02 et VR03). |
| TST/BL/BO01/XEP09 | TST/BL/BO01/XEP09/PC01 | La quantité retourne comme un outil (TST/BL/BO01/XEP07/PC01) ; la quantité de matériel du kit diminue d'autant et est effacée à zéro. Aucun événement `inventory.stock.low` n'est publié. |
| TST/BL/BO01/XEP10 | TST/BL/BO01/XEP10/VR01 | Mêmes contrôles qu'en TST/BL/BO01/XEP09/VR01 ; le motif est obligatoire. |
| TST/BL/BO01/XEP10 | TST/BL/BO01/XEP10/PC01 | Un mouvement SCRAP (MST/BL/VD01) est historisé depuis le magasin des kits du site, sans magasin cible, avec le numéro du kit pour référence et le motif pour notes ; le solde de matériel du magasin des kits est débité et la quantité de matériel du kit diminue comme en TST/BL/BO01/XEP09/PC01. Le matériel quitte la plateforme. Aucun événement `inventory.stock.low` n'est publié. |
| TST/BL/BO01/XEP11 | TST/BL/BO01/XEP11/VR01 | La référence, le détenteur et au moins un outil sont obligatoires ; chaque outil nommé doit être un outil ou un kit existant, sans quoi la demande est refusée. |
| TST/BL/BO01/XEP11 | TST/BL/BO01/XEP11/VR02 | Tout ou rien : un outil immobilisé sous une autre référence fait refuser toute la demande (`error.tool.held`), avant la moindre écriture. |
| TST/BL/BO01/XEP11 | TST/BL/BO01/XEP11/BR01 | Immobiliser un outil déjà immobilisé sous la même référence est accepté, et peut changer le détenteur. Ni le statut, ni le magasin, ni le kit de l'outil ne sont contrôlés : un outil d'un kit peut être immobilisé. |
| TST/BL/BO01/XEP11 | TST/BL/BO01/XEP11/BR02 | Tant qu'un outil est immobilisé, tout mouvement d'outils, toute réservation qui le nomme et toute opération de kit qui le touche, comme outil déplacé ou comme kit, est refusé (`error.tool.held`) si sa référence n'est pas celle de l'immobilisation ; l'exécution du plan d'un kit, les sorties de son contenu et le passage d'un kit à DISASSEMBLED ou DISMANTLED ont pour référence le numéro du kit. Un outil immobilisé n'est jamais compté disponible. Un autre changement de statut (TST/BL/BO01/SEP10) n'est pas bloqué. |
| TST/BL/BO01/XEP11 | TST/BL/BO01/XEP11/PC01 | Chaque outil prend la référence et le détenteur de l'immobilisation. |
| TST/BL/BO01/XEP12 | TST/BL/BO01/XEP12/VR01 | La référence et au moins un outil existant sont obligatoires, comme en TST/BL/BO01/XEP11/VR01. |
| TST/BL/BO01/XEP12 | TST/BL/BO01/XEP12/PC01 | Seuls les outils immobilisés sous cette référence sont libérés. Un outil non immobilisé ou immobilisé sous une autre référence est laissé tel quel, sans erreur : la levée peut être répétée. |
| TST/BL/BO01/XEP13 | TST/BL/BO01/XEP13/VR01 | Le kit est un kit physique, quel que soit son statut ; la référence est obligatoire, le commentaire facultatif. |
| TST/BL/BO01/XEP13 | TST/BL/BO01/XEP13/VR02 | Mêmes contrôles que pour un passage à DISASSEMBLED (TST/BL/BO01/SEP10/VR04), la référence admise pour une immobilisation étant celle du démontage et non le numéro du kit. |
| TST/BL/BO01/XEP13 | TST/BL/BO01/XEP13/PC01 | Dans une seule transaction, le contenu du kit sauf son contenant retourne en stock comme en TST/BL/BO01/SEP10/PC01, avec la référence du démontage et le commentaire pour notes. Un outil non immobilisé qui quitte un kit immobilisé hérite de l'immobilisation du kit. |
| TST/BL/BO01/XEP13 | TST/BL/BO01/XEP13/PC03 | Le contenant reste dans le kit, et le kit reste dans son magasin et son emplacement, avec sa composition. Le kit prend le statut DISASSEMBLED s'il ne l'a pas déjà ; ce changement du système, sans contrôle de privilège de statut, est historisé avec le motif « Kit désassemblé ». Un kit déjà démonté ne déplace rien et garde son statut : le démontage peut être répété. |
| TST/BL/BO01/XEP14 | TST/BL/BO01/XEP14/BR01 | Le site et le code du magasin sont obligatoires ; le code est mis en majuscules. La liste donne les outils et les kits rangés dans le magasin et dans aucun kit, quels que soient leur statut et leur immobilisation, triés par numéro d'outil ; l'appelant filtre sur l'immobilisation. Elle exige le privilège `TOOL_READ`. |

:::warning[À valider]

- les limites d'usage de l'article, les compteurs d'usage et la date d'expiration de l'outil sont enregistrés
  mais aucune règle ne les contrôle : un outil expiré ou hors limites reste opérationnel et peut être sorti.
  Est-ce voulu ?
- le fournisseur n'est contrôlé qu'à la réception ; la modification d'un outil (TST/BL/BO01/SEP02)
  l'enregistre tel que saisi, comme le propriétaire, qui n'est jamais contrôlé.
- les noms du fournisseur et du propriétaire sont copiés quand le code change et ne sont jamais rafraîchis :
  un contact renommé ensuite garde sur l'outil le nom copié.
- un kit peut être créé sans emplacement dans un magasin qui a des emplacements, alors qu'une réception
  d'outil l'exige.
- le remplacement d'un outil (TST/BL/BO01/XEP08) prend le remplaçant dans le magasin où l'outil retourne, qui
  peut être n'importe quel magasin réel du site, alors qu'un plan ne puise que dans le magasin du kit. Est-ce
  voulu ?
- la provenance est lue dans le registre et non enregistrée : un matériel mis dans le kit depuis plusieurs
  emplacements ne retourne par défaut que vers le plus récent, et un kit rempli sans son numéro pour référence
  n'a pas de provenance. Une mise au rebut ne publie aucune alerte et ne valorise pas la quantité perdue.
- un kit n'est retiré qu'au statut NOT_ASSEMBLED ; à tout autre statut, il ne peut qu'être démantelé, ce qui
  met son contenant au rebut. Est-ce voulu ?
- le contenant d'un kit démantelé passe au statut SCRAPPED sans le privilège `TOOL_STATUS_SCRAPPED` ni le
  passage par TO_BE_SCRAPPED qu'exige un outil ordinaire, et reste compté dans le stock du magasin du kit.
  L'exécution du plan d'un kit NOT_OPERATIONAL le rend ASSEMBLED et non OPERATIONAL. Un kit ASSEMBLED qu'une
  sortie de son contenu laisse sous une quantité minimale acceptée garde son statut.
- un kit immobilisé par une prise en charge ne peut être désassemblé ni démantelé par un changement de statut
  (`error.tool.held`) ; seul le démontage sous la référence de la prise en charge (TST/BL/BO01/XEP13) le
  désassemble, sans contrôle de privilège de statut. Le privilège `TOOL_STATUS_DISASSEMBLED` du rôle
  STD-REPROCESSING_OPERATOR ne sert donc qu'aux kits qu'aucune prise en charge n'immobilise.
- n'importe quel détenteur de `TOOL_WRITE` peut immobiliser un outil ou lever une immobilisation sous
  n'importe quelle référence, sans contrôle du statut, du magasin ou du kit ; rien ne lève les immobilisations
  d'une prise en charge disparue. La liste des outils d'un magasin (TST/BL/BO01/XEP14) renvoie tout le
  magasin, sans pagination.

:::

### TST/BL/BO02 — Stock d'outils

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TST/BL/BO02/CEP02 | Exporter la liste des soldes d'outils, avec leurs quantités par emplacement, leurs réservations et leurs mouvements. |
| TST/BL/BO02/SEP02 | Modifier la valorisation d'un solde d'outils : méthode et coût standard. |
| TST/BL/BO02/SEP04 | Consulter un solde d'outils, avec sa valorisation. |
| TST/BL/BO02/SEP05 | Rechercher des soldes d'outils. |
| TST/BL/BO02/XEP02 | Réceptionner un outil : sa fiche est créée et le stock est crédité de un. |
| TST/BL/BO02/XEP03 | Fournir les données de l'état de préparation des kits (STD-RPT-INV-KIT-PREP, source de données `inventory.kit-preparation`) : les kits d'un magasin qui attendent d'être préparés et ce qui leur manque. |
| TST/BL/BO02/R01/SEP04 | Consulter les quantités d'un solde par emplacement. |
| TST/BL/BO02/R02/SEP01 | Enregistrer un mouvement d'outils : sortie, transfert, retour ou réservation. |
| TST/BL/BO02/R02/SEP04 | Consulter l'historique des mouvements d'un solde. |
| TST/BL/BO02/R02/XEP01 | Consulter l'historique des mouvements d'un article, tous magasins confondus. |
| TST/BL/BO02/R02/XEP02 | Lister les outils encore sortis sous une référence. |
| TST/BL/BO02/R02/XEP03 | Lister les dernières sorties d'un site dont des outils sont encore dehors. |
| TST/BL/BO02/R02/XEP04 | Consulter l'historique des mouvements d'un outil. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TST/BL/BO02/SEP02 | MST/BL/BO01/SEP02/BR01 | Seuls la méthode et le coût standard sont modifiables (règle de la fonction MST). |
| TST/BL/BO02/SEP02 | MST/BL/BO01/SEP02/VR01 | Le solde d'un kit physique (article de type KIT) n'a pas de valorisation propre : sa modification est refusée (`error.stock.costingKit`). |
| TST/BL/BO02/SEP05 | TST/BL/BO02/SEP05/BR01 | La quantité disponible d'un solde est sa quantité en stock moins les quantités restantes des réservations ouvertes dont la période, prolongée du délai de remise en état, couvre l'instant présent ; elle n'est jamais négative. Même calcul pour la consultation (TST/BL/BO02/SEP04). |
| TST/BL/BO02/XEP02 | TST/BL/BO02/XEP02/VR01 | Le magasin ne peut être ni le magasin virtuel ni le magasin des kits ; l'emplacement appartient au magasin et il est obligatoire si le magasin a des emplacements actifs. L'article doit être de type TOOL ou KIT. |
| TST/BL/BO02/XEP02 | TST/BL/BO02/XEP02/VR02 | Le numéro d'outil est obligatoire et doit être libre sur le site du magasin (`error.tool.numberExists`). |
| TST/BL/BO02/XEP02 | TST/BL/BO02/XEP02/ED01 | Le fournisseur, s'il est donné, doit être un contact de type COMPANY du service Plateforme (`error.tool.vendorNotACompany`). Si le service Plateforme est injoignable, la réception est acceptée sans contrôle. |
| TST/BL/BO02/XEP02 | TST/BL/BO02/XEP02/ED02 | Le nom du fournisseur est copié comme en TST/BL/BO01/SEP02/ED01 ; un outil reçu n'a pas de propriétaire. |
| TST/BL/BO02/XEP02 | TST/BL/BO02/XEP02/PC01 | L'outil est créé au statut OPERATIONAL avec le numéro fourni et les données propres à l'exemplaire (numéro de série, fabricant, modèle, dates de fabrication et d'acquisition, taux, coûts, fournisseur) ; aucune séquence n'est consommée. |
| TST/BL/BO02/XEP02 | TST/BL/BO02/XEP02/PC02 | L'outil est historisé par un mouvement RECEIPT, avec la référence et les notes de la demande ; le solde et la quantité de l'emplacement sont créés au besoin et augmentent de un. |
| TST/BL/BO02/XEP03 | TST/BL/BO02/XEP03/VR01 | Le site (par défaut celui de l'utilisateur) et le magasin sont obligatoires ; des magasins d'approvisionnement du même site peuvent être ajoutés (le magasin choisi et les doublons sont écartés). Un magasin virtuel ou des kits est refusé (`error.kitReport.roomRestricted`). |
| TST/BL/BO02/XEP03 | TST/BL/BO02/XEP03/VR02 | L'impression exige `TOOL_STOCK_READ`, privilège de la source de données. |
| TST/BL/BO02/XEP03 | TST/BL/BO02/XEP03/BR01 | Kits : les kits physiques NOT_ASSEMBLED, DISASSEMBLED ou NOT_OPERATIONAL rangés dans le magasin, par numéro d'outil, avec leur emplacement, leur motif de statut et, pour chaque composant, la quantité prévue, la quantité acceptée, la quantité incluse et la quantité manquante (prévue moins incluse, jamais négative). Le plan enregistré n'est pas compté. Un composant est complet s'il atteint sa quantité prévue, acceptable s'il atteint sa quantité acceptée, sinon sous le minimum ; un kit prend le plus mauvais état de ses composants. |
| TST/BL/BO02/XEP03 | TST/BL/BO02/XEP03/BR02 | Besoins : une ligne par article manquant à au moins un kit, par numéro d'article, avec le nombre de kits concernés, la quantité manquante cumulée, la quantité en stock et la quantité disponible dans le magasin, et le manque qu'il ne couvre pas. Disponible : quantité en stock moins quantité réservée pour un matériel ; outils OPERATIONAL dans aucun kit pour un outil. Pour chaque magasin d'approvisionnement : sa quantité disponible, puis le total et le manque restant. Le stock n'est pas réparti kit par kit. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR01 | Un mouvement porte sur un article de type TOOL ou KIT (`error.tool.notATool`). Seuls ISSUE, TRANSFER, RETURN et RESERVATION sont acceptés : une réception passe par TST/BL/BO02/XEP02 (`error.tool.receiveViaReception`) et il n'y a pas d'ajustement pour les outils. La référence est obligatoire pour une sortie, un retour et une réservation. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR02 | Une période a ses deux bornes et ne finit pas avant de commencer ; elle n'est admise que sur une sortie ou une réservation. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR03 | Sortie, transfert et retour nomment les outils, sans quantité. Les outils existent, sont nommés une seule fois, sont du même article et dans le même magasin, et aucun n'est dans un kit (`error.tool.inKit`). Un outil RETIRED ou SCRAPPED, ou un kit DISMANTLED (`error.tool.dismantled`), est refusé ; une sortie refuse aussi un outil NOT_OPERATIONAL ou TO_BE_SCRAPPED, et un kit NOT_ASSEMBLED, ASSEMBLED ou DISASSEMBLED, qui n'est pas en service (`error.tool.kitNotInService`). |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR04 | Sortie : les outils sont dans un magasin réel et le site a un magasin virtuel. Avec une période, une réservation ouverte de même article, magasin, référence et période doit exister (`error.tool.issueReferenceNotReserved`) ; si elle nomme des outils, seuls ceux-là peuvent sortir. Aucun outil sorti ne doit être nommé par une autre réservation ouverte qui couvre l'instant présent. Le nombre d'outils ne dépasse pas la quantité disponible augmentée du reste de la réservation citée. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR05 | Retour : les outils sont dans le magasin virtuel, le dernier mouvement de chacun est une sortie sous la référence donnée (`error.tool.toolNotOutUnderReference`), et le nombre d'outils ne dépasse pas ce qui reste sorti sous elle. Le magasin de retour est un magasin réel du même site (`error.stock.crossSiteReturn`), avec un emplacement s'il en a. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR06 | Transfert : les outils sont dans un magasin réel, la cible est un magasin réel du même site (`error.stock.crossSiteTransfer`), avec un emplacement s'il en a. Dans un même magasin, au moins un outil doit changer d'emplacement. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR07 | Réservation : un article TOOL ou KIT, un magasin réel et une période sont obligatoires, avec soit une quantité, soit une liste d'outils, et sans localisation. Les outils nommés ne sont nommés par aucune autre réservation ouverte sur une période qui chevauche, délai de remise en état compris. La quantité disponible sur toute la période couvre la quantité demandée, et aucune réservation ouverte n'existe déjà pour le même article, magasin, référence et période. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/VR08 | Un outil immobilisé, qu'il soit déplacé ou nommé par une réservation, n'est accepté que sous la référence de son immobilisation (`error.tool.held`, TST/BL/BO01/XEP11/BR02), contrôlé avant toute écriture. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/BR01 | La quantité disponible d'un article dans un magasin, pour une sortie ou une réservation, est calculée sur la quantité en stock diminuée du nombre d'outils immobilisés de cet article dans ce magasin. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/PC01 | Sortie, transfert et retour : un seul mouvement est historisé avec les outils concernés, leur nombre pour quantité, l'emplacement source s'ils le partagent et les quantités avant le mouvement. Le solde source et l'emplacement de chaque outil sont débités, chaque outil prend le magasin, l'emplacement et la localisation cibles (une localisation absente est effacée), puis le solde et l'emplacement cibles sont crédités. Le statut des outils ne change pas. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/PC02 | Sortie : les outils sont rangés dans le magasin virtuel du site, sans emplacement. Avec une période, la réservation citée est consommée : sa quantité sortie augmente et elle passe au statut ISSUING ou ISSUED. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/PC03 | Retour : le magasin virtuel du site est débité et le magasin de retour crédité. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/PC04 | Réservation : un mouvement RESERVATION, qui porte la période et les outils nommés, et une réservation d'outils (TST/BL/BO03) au statut PENDING sont créés ; aucun solde ni outil n'est modifié. |
| TST/BL/BO02/R02/SEP01 | TST/BL/BO02/R02/SEP01/PC05 | Transfert du contenant d'un kit alors qu'il est hors de ce kit : chaque kit dont l'outil transféré est le contenant le suit, dans le même magasin et le même emplacement, par un mouvement TRANSFER sous la même référence, dans la même transaction (un mouvement par article et magasin d'origine). Un kit ne suit pas quand son contenant est dans le kit (le kit se déplace alors lui-même), quand la cible est un magasin virtuel ou des kits, quand il est d'un autre site, déjà dans ce magasin et cet emplacement, ou RETIRED, SCRAPPED ou DISMANTLED. Les immobilisations des kits qui suivent sont contrôlées avec celles des outils avant tout mouvement. |
| TST/BL/BO02/R02/XEP02 | TST/BL/BO02/R02/XEP02/BR01 | Un outil est encore sorti sous une référence lorsque son dernier mouvement est une sortie sous cette référence. |
| TST/BL/BO02/R02/XEP03 | TST/BL/BO02/R02/XEP03/BR01 | Pour chaque référence sortie depuis un magasin du site pendant la fenêtre de retour (quatorze jours par défaut, paramètre `elite.tool-stock.return-window`) et dont des outils sont encore dehors : date de la dernière sortie et nombre d'outils dehors. Sert à choisir la référence d'un retour. |

:::warning[À valider]

- comme pour le matériel, la méthode de valorisation d'un solde d'outils n'a aucun effet et le coût moyen
  n'est jamais calculé. Le dernier coût n'est écrit que par la validation d'une ligne d'entrée d'outils qui
  porte un prix (TIR/BL/BO01/R01/XEP01/PC04) : une réception d'outil hors commande (TST/BL/BO02/XEP02) ne le
  change pas, même avec un coût d'achat.
- la réception d'un outil (TST/BL/BO02/XEP02) accepte aussi un article de type KIT. Elle crée alors un kit
  OPERATIONAL et vide, sans passer par la création de kit ni par son plan de préparation.

:::

### TST/BL/BO03 — Réservation d'outils

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TST/BL/BO03/CEP02 | Exporter la liste des réservations d'outils. |
| TST/BL/BO03/SEP05 | Rechercher des réservations d'outils ; lister les réservations ouvertes d'un article dans un magasin. |
| TST/BL/BO03/XEP01 | Consulter les réservations d'un solde. |
| TST/BL/BO03/XEP02 | Lister les réservations d'un article dans un magasin qui peuvent être annulées. |
| TST/BL/BO03/XEP03 | Expirer les réservations dont la période est échue. |
| TST/BL/BO03/XEP04 | Annuler une réservation, avec un motif. |
| TST/BL/BO03/XEP05 | Clôturer une réservation, avec un motif. |

Une réservation est créée par l'enregistrement d'un mouvement RESERVATION (TST/BL/BO02/R02/SEP01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TST/BL/BO03/SEP05 | TST/BL/BO03/SEP05/BR01 | Une réservation est ouverte au statut PENDING ou ISSUING ; elle peut être annulée tant que rien n'a été sorti sous elle (TST/BL/BO03/XEP02). |
| TST/BL/BO03/XEP03 | TST/BL/BO03/XEP03/BR01 | Traitement lancé par l'utilisateur, sans planification, sur tout le stock d'outils. Une réservation est échue lorsque la fin de sa période, prolongée du délai de remise en état, est passée. |
| TST/BL/BO03/XEP03 | TST/BL/BO03/XEP03/PC01 | Chaque réservation ouverte échue sans aucune sortie est annulée comme en TST/BL/BO03/XEP04, avec le motif « Expirée : la période est écoulée, rien n'a été sorti » ; une réservation échue déjà sortie en partie reste ouverte. Le traitement rend compte du nombre de réservations annulées et du nombre laissées ouvertes. |
| TST/BL/BO03/XEP04 | TST/BL/BO03/XEP04/VR01 | La réservation est désignée par l'article, le magasin, la référence et la période ; rien ne doit avoir été sorti sous elle (`error.tool.reservationNotCancellable`). |
| TST/BL/BO03/XEP04 | TST/BL/BO03/XEP04/PC01 | La réservation passe au statut CANCELED avec le motif ; un mouvement RESERVATION_CANCELLATION est historisé pour la quantité restante, avec la période et le motif pour notes. Aucun solde n'est modifié. |
| TST/BL/BO03/XEP05 | TST/BL/BO03/XEP05/PC01 | La réservation passe au statut ISSUED, même si elle n'a été sortie qu'en partie, avec le motif ; sa quantité sortie reste celle des sorties. Un mouvement RESERVATION_COMPLETION est historisé pour la quantité restante ; aucun solde n'est modifié. |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/EV01 | Alerte de stock bas : événement `inventory.stock.low`, publié à l'exécution du plan d'un kit pour un solde de matériel débité ou crédité, dans les conditions de MST/BL/BO01/R02/SEP01/PC08. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/EV02 | Demande de notification INV-STOCK-LOW (Base, NTR), chaque fois que l'exécution du plan publie l'alerte de stock bas (TST/BL/BO01/XEP06/EV01), avec les clés de MST/BL/BO01/R02/SEP01/EV02. |
| TST/BL/BO01/XEP06 | TST/BL/BO01/XEP06/EV03 | Demande de notification INV-STOCK-NEGATIVE (Base, NTR), lorsqu'un ajout de matériel fait passer le solde du magasin du kit sous zéro, dans les conditions et avec les clés de MST/BL/BO01/R02/SEP01/EV03. |
| TST/BL/BO01/SEP10 | TST/BL/BO01/SEP10/EV01 | Changement de statut d'un outil : événement `platform.status.changed` (Base, STA), publié à chaque changement demandé ou posé par le système. Le service Plateforme le consomme et l'enregistre dans l'historique des statuts. |
