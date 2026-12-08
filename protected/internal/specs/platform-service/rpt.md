---
title: "RPT — États"
sidebar_label: "RPT — États"
sidebar_position: 8
description: "Couche métier de la fonction RPT du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# RPT — États

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

Un **état** est un document PDF mis en page par un modèle JasperReports. La fonction États tient le
**catalogue** des états ; le service qui détient les données les imprime, par la fonction PRT du service de
base. Un état est rattaché à un objet imprimable d'un service (PRT/BL/BO01) et sa **portée** (PRT/BL/VD01) dit
d'où il s'imprime : LIST depuis la page de liste de l'objet, avec la recherche en vigueur ; RECORD depuis la
page d'un enregistrement.

Un état est **système** (SYSTEM), livré avec la plateforme, ou **personnalisé** (CUSTOM), propre à
l'installation. Il est montré aux rôles qui le portent et se transporte d'une installation à l'autre sous
forme de **paquet** : une archive zip qui contient sa définition et ses fichiers. La conception exige
`REPORT_DESIGN_READ` et `REPORT_DESIGN_WRITE` ; la liste des états qu'un utilisateur peut imprimer et leur
définition d'exécution sont ouvertes à tout utilisateur connecté.

Les états livrés avec la plateforme sont des paquets dépliés dans le code du service Plateforme
(`reports/seed`) ; **rien ne les importe automatiquement** : un administrateur zippe le dossier et importe
l'archive. Vingt et un sont livrés, tous système, préfixés STD- et attribués au rôle STD-PLATFORM_ADMIN et aux
rôles des métiers qui les impriment. Les états d'advanced-dispatch-service valent pour le mode centre de
retraitement, celui de standard-dispatch-service pour le mode intra-hospitalier, ceux de common-dispatch pour
les deux : une installation importe ceux de son mode. Les mots des états de la mise à disposition et du
retraitement sont ceux du service qui imprime (fichiers `reports/messages` ; `reports/messages-module` pour la
bibliothèque common-dispatch).

| Code | Service et objet | Portée | Paramètres | Fichiers |
|---|---|---|---|---|
| STD-RPT-MNT-WO-SHEET | maintenance-service, WorkOrder | RECORD | phase (ENUM), signatures (BOOLEAN) | Modèle et trois sous-états (tâches, articles, travailleurs) |
| STD-RPT-MNT-WO-LIST | maintenance-service, WorkOrder | LIST | dueFrom, dueTo (DATE), status (ENUM) | Modèle |
| STD-RPT-PRC-PO-SHEET | procurement-service, PurchaseOrder | RECORD | showPrices, signature (BOOLEAN) | Modèle et un sous-état (lignes) |
| STD-RPT-INV-KIT-PREP | inventory-service, ToolStock | LIST | siteCode (STRING, obligatoire, `{mySite}`), storeRoomCode (STRING, obligatoire), provisionStoreRoomCodes (STRING) | Modèle et quatre sous-états (kits, composants, besoins, magasins d'approvisionnement) ; source de données `inventory.kit-preparation` |
| STD-RPT-DSP-TRO-SHEET | advanced-dispatch-service, TransferOrder | RECORD | signature (BOOLEAN, obligatoire, vrai par défaut) ; impression directe | Modèle et un sous-état (lignes avec outils et casiers) : bon de transfert qui accompagne l'ordre, avec les signatures de remise |
| STD-RPT-DSP-TRO-PICK | advanced-dispatch-service, TransferOrder | RECORD | — | Modèle et un sous-état (lignes, triées par casier d'origine) : bon de préparation, les lignes sans outil ou sans casier étant signalées |
| STD-RPT-DSP-TRO-PLANNING | advanced-dispatch-service, TransferOrder | LIST | departureFrom (`{today}`), departureBefore (`{today+8}`) (DATE), orderType (ENUM) | Modèle : planning des départs et retours, jour par jour, retards signalés |
| STD-RPT-DSP-EQUIP-OUT | advanced-dispatch-service, TransferOrder | LIST | siteCode (STRING, obligatoire, `{mySite}`), interventionStoreRoomCode (STRING) | Modèle : kits et outils mis à disposition qu'aucun ordre de retour reçu depuis leur livraison n'a rapportés, suivis par leur numéro d'outil, les ordres de retour n'appartenant à aucune demande, retours en retard signalés ; source de données `dispatch.equipment-out` |
| STD-RPT-DSP-OPEN-TASKS | common-dispatch, DispatchTask | LIST | siteCode (STRING, obligatoire, `{mySite}`), taskType (ENUM) | Modèle : tâches des ordres de transfert ou des ordres de mise à disposition, à faire ou en cours, retards signalés ; source de données `dispatch.open-tasks` |
| STD-RPT-DSP-DRQ-SHEET | common-dispatch, DispatchRequest | RECORD | — ; impression directe | Modèle et trois sous-états (lignes et leur couverture, réservations, ordres de la demande) ; la priorité de la demande et le motif d'une urgence sont imprimés, en rouge pour une demande urgente |
| STD-RPT-DSP-DRQ-LIST | common-dispatch, DispatchRequest | LIST | status (ENUM), priority (ENUM), periodFrom, periodBefore (DATE) | Modèle : colonne de la priorité, en rouge pour une demande urgente |
| STD-RPT-DSP-ROUTE-SHEET | advanced-dispatch-service, Route | RECORD | — | Modèle et un sous-état (arrêts dans l'ordre, avec les minutes indicatives) |
| STD-RPT-DSP-RUN-ROADMAP | advanced-dispatch-service, Run | RECORD | — ; impression directe | Modèle et un sous-état (arrêts) : feuille de route du chauffeur, ce qu'il faut charger au premier arrêt et livrer aux suivants |
| STD-RPT-DSP-RUN-MANIFEST | advanced-dispatch-service, Run | RECORD | — | Modèle et deux sous-états (lignes chargées, services standards) : manifeste de chargement au premier arrêt, avec les signatures |
| STD-RPT-DSP-RUN-EXEC | advanced-dispatch-service, Run | RECORD | — | Modèle et deux sous-états (arrêts, groupages) : exécution de la tournée, prévu face au réalisé |
| STD-RPT-DSP-RUN-DAY | advanced-dispatch-service, Run | LIST | departureFrom (`{today}`), departureBefore (`{today+1}`) (DATE), status (ENUM) | Modèle : tournées du jour, avec itinéraire, véhicule, agent et horaires |
| STD-RPT-DSP-PUNCTUALITY | advanced-dispatch-service, Run | LIST | siteCode (STRING, obligatoire, `{mySite}`), periodFrom (`{today-30}`), periodTo (`{today}`) (DATE, obligatoires), toleranceMinutes (NUMBER, obligatoire, 15) | Modèle et deux sous-états (taux, arrêts) : ponctualité des arrêts de livraison, au total, par itinéraire et par agent ; source de données `dispatch.punctuality` |
| STD-RPT-DSS-DOR-SHEET | standard-dispatch-service, DispatchOrder | RECORD | signature (BOOLEAN, obligatoire, vrai par défaut) ; impression directe | Modèle et un sous-état (lignes avec outils et casiers) : fiche qui accompagne l'ordre de mise à disposition, du magasin de stockage à la salle d'intervention, avec les signatures de remise |
| STD-RPT-RPR-NOTICE-SHEET | reprocessing-service, ReprocessingNotice | RECORD | — ; impression directe | Modèle et un sous-état (notes) : l'avis, son origine, la prise en charge à laquelle il est rattaché |
| STD-RPT-RPR-ORDER-SHEET | reprocessing-service, ReprocessingOrder | RECORD | — ; impression directe | Modèle et cinq sous-états (avis, groupes, instruments, opérations, tâches de suivi) ; une opération est imprimée avec son type seul, sans type d'emplacement |
| STD-RPT-RPR-ORDER-LIST | reprocessing-service, ReprocessingOrder | LIST | status (ENUM), createdFrom, createdBefore (DATE) | Modèle |

Les paramètres à choix des états livrés tirent leurs options des domaines système WorkOrderPhase (phase),
WorkOrderStatus, DispatchRequestStatus, RunStatus et ReprocessingOrderStatus (status), DispatchPriority
(priority), TransferOrderType (orderType) et TransferTaskType (taskType) ; RunStatus et TransferOrderType sont
des domaines du mode centre de retraitement, créés par le script de mode du service Plateforme (`db/mode`).
Les rôles qui portent les états livrés, outre STD-PLATFORM_ADMIN, sont : STD-MAINTENANCE_TECHNICIAN,
STD-MAINTENANCE_SUPERVISOR, STD-MAINTENANCE_PLANNER, STD-MAINTENANCE_MANAGER et STD-RELIABILITY_ENGINEER pour
la fiche du bon de travail, les mêmes sauf le technicien pour sa liste ; STD-BUYER, STD-PROCUREMENT_MANAGER,
STD-STORE_KEEPER et STD-INVENTORY_MANAGER pour le bon de commande ; STD-STORE_KEEPER, STD-INVENTORY_MANAGER,
STD-DISPATCHER et STD-REPROCESSING_OPERATOR pour la préparation des kits ; STD-DISPATCHER pour les quatorze
états de la mise à disposition (trois de common-dispatch, dix d'advanced-dispatch-service, un de
standard-dispatch-service), avec STD-DISPATCH_REQUESTER pour la fiche de la demande, le bon de transfert et
la fiche de l'ordre de mise à disposition ; STD-REPROCESSING_OPERATOR pour les trois états du service
Retraitement, avec STD-REPROCESSING_REQUESTER pour la fiche de l'avis.

:::warning[À valider]

- Les paquets des deux modes sont livrés ensemble et rien n'empêche d'importer un état du service de mise à
  disposition de l'autre mode, qui n'est pas déployé ; un état dont un paramètre tire ses options de
  RunStatus ou de TransferOrderType désigne un domaine absent en mode intra-hospitalier. La fiche de la
  demande (STD-RPT-DSP-DRQ-SHEET) est documentée avec « ses ordres d'envoi et de retour », alors qu'en mode
  intra-hospitalier la demande porte un ordre de mise à disposition. Faut-il filtrer les paquets par mode et
  corriger ce texte ?

:::

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

La portée d'un état, le type d'un paramètre et la nature d'un fichier sont les domaines PRT/BL/VD01,
PRT/BL/VD02 et PRT/BL/VD03 du service de base.

Spécification des domaines de valeur : sans objet.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| RPT/BL/BO01 | `Report` | État | code | SEQ, DOC |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### RPT/BL/BO01 — État

L'état est identifié par son code, saisi par l'utilisateur ou généré à partir de la séquence RPT ; les
services qui impriment le désignent par son identifiant, le paquet par son code. Il est rattaché à un objet
imprimable, désigné par le nom du service et le nom de l'objet. Son nom et sa documentation sont ceux du
concepteur ; son titre et sa description sont traduits. Une position le range parmi les états de la même
page.

Sa nature, fixée à la création, distingue l'état système, qui se désactive sans jamais se supprimer et dont
le rattachement, les paramètres et les fichiers ne changent que par l'import de son paquet, de l'état
personnalisé. Un état à **impression directe** s'imprime d'un clic, sans dialogue, par un bouton qui porte
son icône.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| RPT/BL/BO01/R01 | Paramètre | `ReportParameter` | Ce que le dialogue d'impression demande, dans l'ordre du dialogue : un nom, identifiant que le modèle reçoit, un type (PRT/BL/VD02), une valeur par défaut, un motif pour un texte, le domaine d'un choix et, pour un état de liste, le critère de filtre par lequel la valeur restreint les lignes. Son libellé et son aide sont traduits. | — |
| RPT/BL/BO01/R02 | Fichier | `ReportFile` | Modèle principal (nommé main), sous-état (nommé comme le paramètre qui le reçoit) ou fichier de mots (default ou une langue), selon sa nature (PRT/BL/VD03). Un seul fichier par nature et par nom ; son contenu est un document porté par l'état. | — |
| RPT/BL/BO01/R03 | Rôle autorisé | `AppRole.reports` | Rôle (SEC/BL/BO03) dont les titulaires peuvent imprimer l'état. Le lien est géré depuis l'état ; il disparaît avec le rôle ou avec l'état. | — |
| ATT/BL/BO01 | Document | `Document` | Document qui contient un fichier de l'état, conservé par la fonction ATT ; l'état n'a pas d'onglet Documents. | DOC |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description de l'état, libellé et aide de chaque paramètre, par langue. | — |
| Services de domaine | Objet imprimable | `ReportCarrier` | Objet (PRT/BL/BO01) que l'état imprime ; c'est le service qui le détient qui imprime. Un état dont les lignes ne sont pas celles de l'écran nomme une source de données de ce service (PRT/BL/BO01/R01). | — |
| CFG/BL/BO02 | Domaine de plateforme | `PlatformDomain` | Domaine d'où un paramètre à choix tire ses options, lues chaque fois que l'état est préparé ou imprimé : un domaine personnalisé propose ses valeurs actives ; un domaine système propose un choix par groupe, c'est-à-dire par membre de l'énumération (par exemple APPROVED), sous le libellé de sa valeur par défaut, de sorte qu'une valeur ajoutée pour préciser un statut n'ajoute aucun choix. Les libellés viennent des traductions du domaine. | IMP |

#### Cycle de vie

Sans objet : l'état ne porte pas de statut ; il est actif ou inactif, et seul un état actif qui a un modèle
peut être imprimé.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### RPT/BL/BO01 — État

#### Vue d'ensemble

| Ref | Description |
|---|---|
| RPT/BL/BO01/SEP01 | Créer un état personnalisé, avec ses paramètres et ses traductions ; ses fichiers et ses rôles sont ajoutés ensuite. |
| RPT/BL/BO01/SEP02 | Modifier la définition d'un état et ses paramètres ; pour un état système, seulement ce qui n'est pas verrouillé. |
| RPT/BL/BO01/SEP03 | Supprimer un état personnalisé, ses fichiers et ses attributions de rôles. |
| RPT/BL/BO01/SEP04 | Consulter un état, avec ses paramètres et ses fichiers. |
| RPT/BL/BO01/SEP05 | Rechercher des états. |
| RPT/BL/BO01/XEP01 | Exporter un état sous forme de paquet. |
| RPT/BL/BO01/XEP02 | Importer un paquet : créer l'état, ou mettre à jour celui qui a le même code. |
| RPT/BL/BO01/XEP03 | Lister les états que l'utilisateur connecté peut imprimer depuis une page (un service, un objet, une portée) ; l'application web en tire le bouton d'impression et les boutons d'impression directe. |
| RPT/BL/BO01/XEP04 | Lire la définition d'exécution d'un état que l'utilisateur peut imprimer, pour le service qui l'imprime. |
| RPT/BL/BO01/XEP05 | Lire un fichier d'un état que l'utilisateur peut imprimer, pour le service qui l'imprime. |
| RPT/BL/BO01/R02/XEP01 | Déposer un fichier de l'état (modèle, sous-état ou fichier de mots), à la place de celui de même nature et de même nom. |
| RPT/BL/BO01/R02/XEP02 | Télécharger un fichier de l'état. |
| RPT/BL/BO01/R02/SEP03 | Enlever un fichier de l'état. |
| RPT/BL/BO01/R03/SEP01 | Autoriser un rôle à imprimer l'état. |
| RPT/BL/BO01/R03/SEP03 | Ôter à un rôle l'impression de l'état. |
| RPT/BL/BO01/R03/SEP05 | Lister les rôles qui peuvent imprimer l'état. |

Les états ne s'importent pas par classeur et ne s'exportent pas en tableur : ils voyagent par paquet (XEP01,
XEP02). L'impression elle-même est une fonctionnalité du service qui détient l'objet (PRT/BL/BO01/XEP01, XEP02
du service de base) ; il lit la définition et les fichiers de l'état avec le jeton de l'utilisateur. Le
service Plateforme imprime ses propres objets (le contact) en lisant directement son catalogue.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/VR01 | Le service doit être un nom de service, fait d'un ou de plusieurs mots en minuscules séparés par des tirets et suivis de « -service » (maintenance-service, advanced-dispatch-service), ou le nom de la bibliothèque common-dispatch (RPT/BL/BO01/SEP01/MSG01) et l'objet un nom d'objet (une majuscule suivie de lettres et de chiffres, comme WorkOrder) (RPT/BL/BO01/SEP01/MSG02). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/BR01 | Le service et l'objet ne sont pas vérifiés auprès du service désigné : un état qui nomme un objet que ce service n'imprime pas est refusé à l'impression (PRT/BL/BO01/XEP01/VR01 du service de base). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/VR02 | Le nom d'un paramètre est un identifiant (une lettre, puis des lettres, des chiffres ou des soulignés) (MSG03), unique dans l'état (MSG04). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/VR03 | Un paramètre ENUM doit nommer le domaine de plateforme d'où viennent ses options (MSG05) ; un domaine inconnu est introuvable. Le domaine est ignoré pour un autre type. Un motif doit être une expression régulière valide (MSG06). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/VR04 | Un critère de filtre n'est admis que sur un état de liste et s'écrit `champ:opérateur`, l'opérateur étant eq, ne, gt, lt, ge, le, like, in ou ni (MSG07). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/VR05 | Une valeur par défaut doit être acceptable à l'impression (MSG08) : une expression `#{…}`, évaluée à l'impression, doit être lisible ; pour un texte, une valeur dynamique (`{me}`, `{mySite}`, `{today±N}`) ou une valeur qui respecte le motif ; pour une date, `{today±N}` ou une date ISO ; pour un nombre, un booléen ou un choix, une valeur que le type accepte (pour un choix, une des options que son domaine propose à ce moment, sauf une expression), lue par la même règle que l'impression (PRT/BL/BO01/XEP02/VR03 du service de base). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/VR06 | Un état à impression directe doit donner une valeur par défaut à chaque paramètre obligatoire qui n'est pas un booléen (MSG09). |
| RPT/BL/BO01/SEP01 | RPT/BL/BO01/SEP01/NR01 | Le code et le nom sont débarrassés de leurs espaces de début et de fin ; les textes facultatifs vides ne sont pas conservés. |
| RPT/BL/BO01/SEP01 | RPT/BL/BO01/SEP01/NR03 | Un état créé par cette fonctionnalité est personnalisé (CUSTOM) ; seul l'import d'un paquet crée un état système. |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/NR02 | La liste de paramètres reçue se substitue en bloc à celle de l'état, les paramètres étant rapprochés par leur nom : un paramètre conservé garde ses traductions, les autres sont ajoutés ou disparaissent ; l'ordre est celui de la demande. Les traductions de l'état et de chaque paramètre prennent les valeurs reçues. |
| RPT/BL/BO01/SEP02 | RPT/BL/BO01/SEP02/NR01 | Le code et la nature restent ceux de la création. Les fichiers et les rôles ne changent pas. |
| RPT/BL/BO01/SEP02 | RPT/BL/BO01/SEP02/BR01 | Pour un état système, le service, l'objet, la portée et les paramètres reçus sont ignorés sans erreur : seuls le nom, la documentation, les traductions, la position, l'activité, l'impression directe et son icône changent ; une impression directe demandée doit encore respecter VR06 sur les paramètres enregistrés. |
| RPT/BL/BO01/SEP03 | RPT/BL/BO01/SEP03/PC01 | La suppression emporte les paramètres, toutes les traductions et les attributions de rôles de l'état ; les documents de ses fichiers disparaissent avec leur porteur (ATT/BL/BO01/BT01). |
| RPT/BL/BO01/SEP03 | RPT/BL/BO01/SEP03/VR01 | La suppression d'un état système est refusée : il se désactive (RPT/BL/BO01/SEP03/MSG17). |
| RPT/BL/BO01/SEP05 | RPT/BL/BO01/SEP05/NR01 | Par défaut, la liste est triée par service, objet, position puis code ; elle n'offre pas de requêtes enregistrées. |
| RPT/BL/BO01/XEP01 | RPT/BL/BO01/XEP01/NR01 | L'archive, nommée d'après le code de l'état, contient `report.json` (format 1 : définition, traductions, paramètres, noms des rôles, liste des fichiers avec leur chemin) et chaque fichier sous `files/<nature>-<nom>.jrxml` ou `.properties`. |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/VR01 | L'utilisateur doit détenir le rôle STD-PLATFORM_ADMIN parmi ses rôles effectifs, en plus de `REPORT_DESIGN_WRITE` ; sinon l'accès est refusé. |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/VR02 | L'archive doit être un zip lisible d'au plus 100 fichiers et 50 Mo en tout, contenir `report.json` au format 1 (MSG10) et chaque fichier qu'il nomme (MSG11). La définition est contrôlée comme une demande de création (MSG12, puis RPT/BL/BO01/SEP01/VR01 à VR06) ; chaque rôle nommé doit exister (MSG13), sinon rien n'est importé. |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/BR01 | L'état qui a le code du paquet est mis à jour en entier, verrous compris, sa nature restant celle qu'il a ; sinon il est créé avec la nature que déclare le paquet (personnalisé s'il n'en déclare aucune). Ses fichiers sont ensuite ceux du paquet : ceux que le paquet ne contient pas sont enlevés (R02/SEP03), les autres déposés (R02/XEP01, mêmes contrôles). Ses rôles sont exactement ceux du paquet. |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/PC01 | L'import est inscrit au journal d'audit (SEC/BL/BO05 : REPORT_PACKAGE_IMPORTED, avec le nombre de fichiers et la taille de l'archive), en plus des inscriptions de chaque fichier et de chaque rôle. L'import est une seule transaction : un refus n'enregistre rien, hormis les documents déjà déposés, qui restent sans référence. L'application web importe plusieurs paquets l'un après l'autre, chacun dans sa propre transaction : un paquet refusé n'empêche pas les suivants. |
| RPT/BL/BO01/XEP03 | RPT/BL/BO01/XEP03/BR01 | Sont listés les états actifs qui ont un modèle et que porte au moins un rôle effectif de l'utilisateur (fonction SEC), chacun une fois ; un titulaire de STD-PLATFORM_ADMIN les voit tous, ce qui permet d'essayer un état avant de l'attribuer. La liste est triée par position puis par code. |
| RPT/BL/BO01/XEP03 | RPT/BL/BO01/XEP03/NR01 | Chaque état est rendu sans sa documentation ni ses paramètres. |
| RPT/BL/BO01/XEP04, XEP05 | RPT/BL/BO01/XEP04/VR01 | L'état doit faire partie de ceux que donne RPT/BL/BO01/XEP03 pour l'utilisateur, les rôles étant relus à chaque demande ; sinon il est introuvable, comme un état qui n'existe pas. Demander la définition est ainsi le contrôle du droit d'imprimer. |
| RPT/BL/BO01/XEP04 | RPT/BL/BO01/XEP04/NR01 | La définition d'exécution donne ce que le service qui imprime utilise (PRT/BL/BO01 du service de base) : l'état, ses paramètres complets, dont les options de chaque choix, résolues dans son domaine avec leurs libellés traduits, et ses fichiers. |
| RPT/BL/BO01/XEP05 | RPT/BL/BO01/XEP05/VR01 | Le document doit être un fichier de cet état ; sinon il est introuvable. |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/VR01 | Comme les expressions d'un modèle sont du code exécuté par le service qui imprime, déposer un modèle ou un sous-état exige le rôle STD-PLATFORM_ADMIN parmi les rôles effectifs de l'utilisateur, en plus du privilège de conception ; un fichier de mots ne l'exige pas. |
| RPT/BL/BO01/R02/XEP01, R02/SEP03 | RPT/BL/BO01/R02/XEP01/VR04 | Les fichiers d'un état système ne se déposent ni ne s'enlèvent un à un : seul l'import de son paquet les change (RPT/BL/BO01/R02/XEP01/MSG18). |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/VR02 | Le nom d'un sous-état doit être un identifiant ; celui d'un fichier de mots, default ou une langue de la plateforme (en, fr) (MSG14). Le nom d'un modèle est toujours main. |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/VR03 | Un modèle ou un sous-état ne doit contenir ni scriptlet ni expression interdite, c'est-à-dire qui atteint le système, les fichiers, le réseau ou la réflexion (PRT/BL/BO01/XEP02/VR05 du service de base), puis doit compiler (MSG15). Un fichier de mots doit se lire comme un fichier de propriétés (MSG16). |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/ED01 | Le fichier est enregistré comme un document porté par l'état (fonction ATT), sous les règles de dépôt de la fonction DOC (DOC/BL/BO01/XEP01 du service de base). |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/PC01 | Le fichier de même nature et de même nom, s'il existe, cède sa place, et son document n'est effacé qu'une fois l'état enregistré ; si l'enregistrement échoue, c'est le document déposé qui est effacé. Le dépôt est inscrit au journal d'audit (REPORT_FILE_UPLOADED, avec les deux documents). |
| RPT/BL/BO01/R02/XEP02 | RPT/BL/BO01/R02/XEP02/NR01 | Le fichier est désigné par sa nature et son nom ; il est rendu en pièce jointe sous le nom de son document. |
| RPT/BL/BO01/R02/SEP03 | RPT/BL/BO01/R02/SEP03/PC01 | Le fichier quitte l'état et son document est effacé ; un document déjà effacé par ailleurs ne fait pas échouer l'opération, qui est inscrite au journal d'audit (REPORT_FILE_DELETED). Un état sans modèle ne peut pas être imprimé. |
| RPT/BL/BO01/R03/SEP01, SEP03 | RPT/BL/BO01/R03/SEP01/NR01 | Autoriser un rôle qui porte déjà l'état, ou ôter un rôle qui ne le porte pas, n'a pas d'effet ; un changement effectif est inscrit au journal d'audit (REPORT_ROLE_ADDED, REPORT_ROLE_REMOVED). |
| RPT/BL/BO01/R03/SEP05 | RPT/BL/BO01/R03/SEP05/NR01 | Les rôles sont triés par nom. |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG01 | « « `{0}` » n'est pas un nom de service : attendu le nom Eureka du service, comme maintenance-service » (`error.platform.report.invalidService`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG02 | « « `{0}` » n'est pas un nom d'objet : attendu un nom comme WorkOrder » (`error.platform.report.invalidCarrierType`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG03 | « « `{0}` » n'est pas un nom de paramètre : lettres, chiffres et soulignés, en commençant par une lettre » (`error.platform.report.invalidParameterName`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG04 | « Le paramètre « `{0}` » est déclaré deux fois » (`error.platform.report.duplicateParameter`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG05 | « Le paramètre à choix « `{0}` » doit nommer le domaine de plateforme d'où viennent ses options. » (`error.platform.report.choiceNeedsDomain`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG06 | « Le format de « `{0}` » n'est pas une expression régulière : `{1}` » (`error.platform.report.invalidPattern`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG07 | « Le paramètre « `{0}` » ne peut pas filtrer les lignes par « `{1}` » : attendu `<champ>:<opérateur>` (eq, ne, gt, lt, ge, le, like, in, ni), sur un rapport de liste seulement » (`error.platform.report.invalidFilterCriterion`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG08 | « « `{1}` » n'est pas une valeur par défaut valide pour « `{0}` » » (`error.platform.report.invalidDefault`) ; une expression illisible est refusée par « L'expression « `{0}` » est illisible : `{1}` » (`error.report.invalidExpression`). |
| RPT/BL/BO01/SEP01, SEP02, XEP02 | RPT/BL/BO01/SEP01/MSG09 | « Un rapport à impression directe ne peut rien demander, et le paramètre obligatoire « `{0}` » n'a pas de valeur par défaut » (`error.platform.report.quickPrintNeedsDefault`). |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/MSG10 | « Ce fichier n'est pas un paquet de rapport (`{0}`) » (`error.platform.report.notAPackage`). |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/MSG11 | « Le paquet nomme le fichier « `{0}` » mais ne le contient pas » (`error.platform.report.packageFileMissing`). |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/MSG12 | « La définition du paquet est invalide en `{0}` : `{1}` » (`error.platform.report.invalidDefinition`). |
| RPT/BL/BO01/XEP02 | RPT/BL/BO01/XEP02/MSG13 | « Le paquet attribue le rapport au rôle « `{0}` », qui n'existe pas ici » (`error.platform.report.unknownRole`). |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/MSG14 | « « `{1}` » n'est pas un nom valide pour un fichier `{0}` » (`error.platform.report.invalidFileName`). |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/MSG15 | « Le modèle « `{0}` » ne compile pas : `{1}` » (`error.platform.report.templateDoesNotCompile`). |
| RPT/BL/BO01/R02/XEP01 | RPT/BL/BO01/R02/XEP01/MSG16 | « Le fichier de traduction « `{0}` » n'est pas lisible comme propriétés : `{1}` » (`error.platform.report.bundleUnreadable`). |
| RPT/BL/BO01/SEP03 | RPT/BL/BO01/SEP03/MSG17 | « Un rapport livré avec la plateforme ne peut pas être supprimé : désactivez-le. » (`error.platform.report.systemPermanent`). |
| RPT/BL/BO01/R02/XEP01, R02/SEP03 | RPT/BL/BO01/R02/XEP01/MSG18 | « Les fichiers d'un rapport livré avec la plateforme ne peuvent pas être modifiés : importez son paquet. » (`error.platform.report.systemLocked`). |

:::warning[À valider]

- Un import de paquet refusé laisse les documents déjà déposés sans référence et aucun traitement ne les
  efface ; faut-il un nettoyage ? Une valeur par défaut statique d'un choix n'est contrôlée contre les options
  du domaine qu'à l'enregistrement : une valeur ensuite désactivée dans le domaine fait échouer l'impression.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
