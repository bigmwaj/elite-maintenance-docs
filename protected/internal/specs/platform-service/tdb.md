---
title: "TDB — Tableaux de bord"
sidebar_label: "TDB — Tableaux de bord"
sidebar_position: 12
description: "Couche métier de la fonction TDB du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TDB — Tableaux de bord

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Tableaux de bord sert à concevoir les tableaux de bord de la page d'accueil de l'application web
et à les montrer à des rôles. Elle tient la bibliothèque des **widgets**, la **disposition** de chaque tableau
de bord (sections et placements de widgets) et les rôles auxquels il est montré ; elle donne à l'utilisateur
connecté les tableaux de bord qui lui reviennent.

Elle ne détient aucune des valeurs affichées. L'application web lit chaque widget, au nom de l'utilisateur,
auprès du service qu'il nomme, par la fonction IND du service de base : la valeur de son indicateur pour un
widget METRIC (IND/BL/BO01/SEP04), une page de lignes pour un widget LIST (IND/BL/BO01/XEP02), un compte
(IND/BL/BO01/XEP01) ou un agrégat (IND/BL/BO01/XEP03) pour un widget KPI, deux comptes pour la mesure RATIO.
Cette lecture exige `WIDGET_DATA_READ`, que tout compte détient par le rôle STD-CORE_USER, et le privilège de
lecture de l'indicateur ou de l'écran lu ; sans ce dernier, le widget affiche une mention « pas d'accès », et
toute autre erreur s'affiche aussi à sa place.

Le verdict d'un KPI est établi par l'application web, le service lu ne donnant que le chiffre. Un seuil est
atteint lorsque la valeur lui est inférieure ou égale si une valeur haute est meilleure, supérieure ou égale
sinon ; le seuil critique est examiné avant le seuil d'alerte, et un KPI sans seuil ne donne pas de verdict.
L'écart à la cible est compté positivement dans le sens favorable. Pour RATIO, un dénominateur nul ne donne
aucune valeur.

**Les indicateurs.** Chaque service déclare ses indicateurs dans sa vue `metric_value` (fonction IND du
service de base), avec le privilège qui les lit et leur icône ; ceux de la bibliothèque common-dispatch sont
déclarés dans la vue `common_dispatch_metric_value` du schéma du service de mise à disposition du mode, et lus
sous le nom common-dispatch. Les indicateurs déclarés sont les suivants ; ceux du service Plateforme et du
service Main-d'œuvre ne sont rattachés à aucun site et valent pour toute la plateforme. Une installation
déclare les indicateurs d'un seul des deux services de mise à disposition, celui de son mode.

| Service | Indicateurs | Privilèges de lecture |
|---|---|---|
| platform-service (9) | enabled_users, disabled_users, active_users_7d, users_never_signed_in, sign_ins_today, refused_sign_ins_7d, audit_events_24h, sites, contacts | `USER_READ`, `AUDIT_READ`, `SITE_READ`, `CONTACT_READ` |
| asset-service (9) | active_assets, assets_under_repair, critical_assets_under_repair, warranties_expiring_30d, asset_purchase_value, unclassified_assets, locations, meter_readings_7d, meters_without_reading_30d | `ASSET_READ`, `LOCATION_READ`, `METER_READ` |
| common-dispatch (6) | requests_submitted, requests_in_revision, requests_approved, interventions_next_7d, requests_completed_30d, tasks_overdue | `DISPATCH_REQUEST_READ`, `DISPATCH_TASK_READ` |
| advanced-dispatch-service (8), mode centre de retraitement | return_notices_open, send_orders_planned, orders_in_transit, send_orders_late, returns_overdue, shipments_open, shipments_in_transit, runs_today | `RETURN_NOTICE_READ`, `TRANSFER_ORDER_READ`, `SHIPMENT_READ` |
| standard-dispatch-service (3), mode intra-hospitalier | orders_planned, orders_prepared, orders_delivered_today | `DISPATCH_ORDER_READ` |
| inventory-service (14) | stock_below_reorder_point, stock_outs, negative_stock, balances_without_reorder_point, stock_value, open_item_reservations, item_issues_7d, tools_operational, tools_not_operational, kits_in_preparation, open_tool_reservations, open_tool_intake_requests, active_items, items_without_unit_cost | `ITEM_STOCK_READ`, `ITEM_READ`, `TOOL_READ`, `TOOL_STOCK_READ` |
| maintenance-service (17) | open_work_orders, overdue_work_orders, emergency_work_orders_open, work_orders_awaiting_approval, work_orders_on_hold, work_orders_ready, work_orders_in_progress, work_orders_due_7d, backlog_hours, ready_backlog_hours, breakdowns_90d, completed_work_orders_30d, actual_hours_30d, active_plans, plans_due_7d, plans_overdue, pm_work_orders_generated_30d | `WORK_ORDER_READ`, `MAINTENANCE_PLAN_READ` |
| procurement-service (11) | purchase_requests_awaiting_approval, urgent_requests_awaiting_approval, purchase_orders_awaiting_approval, open_purchase_orders, purchase_orders_late, deliveries_due_7d, value_to_receive, ordered_value_30d, draft_receptions, receptions_30d, active_vendors | `PURCHASE_REQUEST_READ`, `PURCHASE_ORDER_READ`, `RECEPTION_READ`, `VENDOR_READ` |
| reprocessing-service (5) | notices_open, orders_in_preparation, orders_started, groups_in_progress, follow_up_tasks_open | `REPROCESSING_NOTICE_READ`, `REPROCESSING_ORDER_READ` |
| workforce-service (11) | active_workers, workers_on_leave, active_contractors, workers_without_team, teams, workers_on_vacation_today, scheduled_hours_today, scheduled_hours_7d, overtime_hours_7d, certifications_expiring_30d, certifications_expired | `WORKER_READ`, `TEAM_READ`, `SCHEDULE_READ`, `QUALIFICATION_READ` |

**Catalogue livré.** Trois scripts du service Plateforme livrent le catalogue. Le script
`db/dashboard/dashboard.sql` livre ce qui vaut dans les deux modes d'application : 160 widgets (84 METRIC, 56
LIST, 20 KPI) et 28 tableaux de bord, avec leurs 98 sections et leurs rôles destinataires. Un script par mode
livre les widgets et les tableaux de bord du service de mise à disposition du mode :
`dashboard-reprocessing-center.sql` (préfixe STD-DSA : 16 widgets, 3 tableaux de bord, 8 sections) et
`dashboard-intra-hospital.sql` (préfixe STD-DSS : 5 widgets, 2 tableaux de bord, 3 sections). Chaque texte que
lit l'utilisateur y est écrit en anglais et en français, chaque widget a une description, et un widget METRIC
prend l'icône de son indicateur. Tous les codes commencent par STD-, suivi pour un widget du préfixe du
service qu'il lit et pour un tableau de bord de celui du service dont il traite (STD-MNT-OPERATIONS) ; un
tableau de bord peut donc placer des widgets d'autres services. Les KPI livrés utilisent les mesures COUNT
(10), RATIO (8, et 1 en mode centre de retraitement), SUM (1) et AVG (1) ; deux indicateurs de maintenance
sont lus sur le site par défaut de l'utilisateur, tous les autres sur tous les sites.

| Préfixe | Service lu | Widgets livrés | Tableaux de bord livrés (ordre d'affichage) et rôles destinataires |
|---|---|---|---|
| STD-PLT | platform-service | 15 : 9 METRIC, 4 LIST, 2 KPI (comptes, connexions, audit, sites, contacts) | STD-PLT-PLATFORM Platform administration (10) : STD-PLATFORM_ADMIN ; STD-PLT-AUDIT Audit trail (11) : STD-AUDITOR ; STD-PLT-ACCOUNTS Accounts review (12) : STD-AUDITOR, STD-PLATFORM_ADMIN |
| STD-MNT | maintenance-service | 43 : 19 METRIC, 16 LIST, 8 KPI (ordres de travail, demandes, maintenance préventive) | STD-MNT-OPERATIONS Maintenance operations (20) : STD-MAINTENANCE_MANAGER ; STD-MNT-PREVENTIVE Preventive maintenance (21) : STD-MAINTENANCE_MANAGER, STD-MAINTENANCE_PLANNER, STD-RELIABILITY_ENGINEER ; STD-MNT-MY-WORK My work (22) : STD-MAINTENANCE_TECHNICIAN ; STD-MNT-MY-REQUESTS My requests (23) : STD-REQUESTER ; STD-MNT-PLANNER Maintenance Planner (24) : STD-MAINTENANCE_PLANNER ; STD-MNT-MANAGER Maintenance Manager (25) : STD-PLATFORM_ADMIN, STD-MAINTENANCE_MANAGER ; STD-MNT-SUPERVISOR Maintenance Supervisor (26) : STD-MAINTENANCE_SUPERVISOR ; STD-MNT-EQUIPMENT Equipment to maintain (27) : STD-MAINTENANCE_TECHNICIAN |
| STD-AST | asset-service | 16 : 9 METRIC, 5 LIST, 2 KPI (actifs, garanties, emplacements, compteurs) | STD-AST-HEALTH Asset health (30) : STD-ASSET_MANAGER, STD-MAINTENANCE_MANAGER ; STD-AST-RELIABILITY Reliability Engineer (32) : STD-RELIABILITY_ENGINEER ; STD-AST-MANAGER Asset Manager (35) : STD-PLATFORM_ADMIN, STD-ASSET_MANAGER |
| STD-WFC | workforce-service | 18 : 11 METRIC, 5 LIST, 2 KPI (travailleurs, équipes, horaires, qualifications) | STD-WFC-WORKFORCE Workforce (40) : STD-MAINTENANCE_MANAGER, STD-MAINTENANCE_PLANNER, STD-MAINTENANCE_SUPERVISOR, STD-WORKFORCE_MANAGER ; STD-WFC-MANAGER Workforce Manager (45) : STD-PLATFORM_ADMIN, STD-WORKFORCE_MANAGER |
| STD-INV | inventory-service | 26 : 14 METRIC, 9 LIST, 3 KPI (stock de matériel, dont le stock négatif, outils, magasins) | STD-INV-STORES Stores (50) : STD-STORE_KEEPER, STD-INVENTORY_MANAGER, STD-BUYER ; STD-INV-TOOLS Tool crib (51) : STD-STORE_KEEPER, STD-INVENTORY_MANAGER ; STD-INV-MANAGER Inventory Manager (55) : STD-PLATFORM_ADMIN, STD-INVENTORY_MANAGER |
| STD-PRC | procurement-service | 21 : 11 METRIC, 8 LIST, 2 KPI (demandes d'achat, commandes, réceptions, fournisseurs) | STD-PRC-PURCHASING Purchasing (60) : STD-BUYER, STD-PROCUREMENT_MANAGER ; STD-PRC-RECEIVING Receiving (61) : STD-STORE_KEEPER, STD-BUYER, STD-PROCUREMENT_MANAGER, STD-INVENTORY_MANAGER ; STD-PRC-MANAGER Procurement Manager (65) : STD-PLATFORM_ADMIN, STD-PROCUREMENT_MANAGER |
| STD-DSP | common-dispatch | 10 : 6 METRIC, 4 LIST (demandes de mise à disposition, tâches en retard) | STD-DSP-DISPATCHER Dispatch (70) : STD-DISPATCHER, STD-PLATFORM_ADMIN ; STD-DSP-REQUESTER My dispatch requests (72) : STD-DISPATCH_REQUESTER ; STD-DSP-EQUIPMENT Equipment availability (73) : STD-DISPATCHER |
| STD-DSA (mode centre de retraitement) | advanced-dispatch-service | 16 : 8 METRIC, 7 LIST, 1 KPI (ordres de transfert, avis de retour, groupages et tournées) | STD-DSA-DISPATCHER Transfers (74) : STD-DISPATCHER, STD-PLATFORM_ADMIN ; STD-DSA-DELIVERY Delivery (75) : STD-DISPATCHER ; STD-DSA-REQUESTER Equipment on its way (76) : STD-DISPATCH_REQUESTER |
| STD-DSS (mode intra-hospitalier) | standard-dispatch-service | 5 : 3 METRIC, 2 LIST (ordres de mise à disposition) | STD-DSS-DISPATCHER Dispatch orders (74) : STD-DISPATCHER, STD-PLATFORM_ADMIN ; STD-DSS-REQUESTER Equipment on its way (76) : STD-DISPATCH_REQUESTER |
| STD-RPR | reprocessing-service | 11 : 5 METRIC, 5 LIST, 1 KPI (avis de retraitement, prises en charge et leurs groupes, tâches de suivi) | STD-RPR-OPERATOR Reprocessing (80) : STD-REPROCESSING_OPERATOR, STD-PLATFORM_ADMIN ; STD-RPR-REQUESTER My reprocessing notices (81) : STD-REPROCESSING_REQUESTER ; STD-RPR-INSTRUMENTS Instruments (82) : STD-REPROCESSING_OPERATOR |

Les rôles destinataires sont ceux que crée la migration de référence du service ; les privilèges du service
de mise à disposition du mode leur viennent du script de mode du service Plateforme (`db/mode`). Chacun
détient le privilège de lecture de chaque indicateur et de chaque écran que ses tableaux de bord livrés
affichent, ce qu'un test vérifie, de sorte qu'un tableau de bord livré s'ouvre avec des données ;
STD-PLATFORM_ADMIN détient tous les privilèges.

Quelques widgets livrés appellent une précision. Ceux du service Mise à disposition avancée (DSA) lisent
l'arrivée prévue des ordres de transfert, l'agent mobile prévu des tournées et le magasin mobile prévu des
ordres en chemin. STD-DSA-RETURN-NOTICES (« Retours à collecter », indicateur return_notices_open) compte les
avis de retour ouverts, qu'aucun ordre de retour ne porte, dans le bandeau de chiffres de STD-DSA-DISPATCHER ;
les retours en retard (STD-DSA-RETURNS-OVERDUE) sont les ordres de retour restés planifiés après leur départ
prévu. Ceux du service Mise à disposition standard (DSS) lisent les ordres de mise à disposition planifiés ou
préparés, triés par départ prévu ; STD-DSS-ARRIVING-LIST se limite au site par défaut de l'utilisateur, et
STD-DSS-ORDERS-DELIVERED-TODAY compte les ordres livrés depuis minuit UTC. Pour la Mise à disposition commune
(DSP), l'indicateur interventions_next_7d et la liste STD-DSP-UPCOMING-LIST comptent aussi les demandes
terminées ; la liste STD-DSP-MY-REQUESTS-LIST écarte les demandes livrées ; STD-DSP-TASKS-OVERDUE compte les
tâches à faire ou en cours dont l'échéance est dépassée, quel que soit l'ordre qui les porte.
STD-INV-KITS-PREPARING et STD-INV-KITS-LIST comptent et listent les kits qui ne sont pas en service :
NOT_ASSEMBLED, ASSEMBLED, DISASSEMBLED et NOT_OPERATIONAL.

Chaque script est exécuté à la main, une fois les migrations et les vues d'indicateurs des services déployés
passées, et sa réexécution est le moyen de mise à jour ; un script de mode s'applique en outre après le script
de mode du service Plateforme (`db/mode`), qui crée les privilèges du service de mise à disposition du mode.
Un script échoue en entier sur un indicateur que la vue de son service ne déclare pas, une clé de vue d'un
autre service, un KPI sans mesure, un widget sans description, un texte sans traduction française, un code
hors de son préfixe ou un rôle inexistant. Chaque exécution réécrit les widgets et les tableaux de bord
déclarés (définition, traductions, disposition complète, tableau de bord réactivé) et efface ceux de ses
préfixes qu'il ne déclare pas, sauf un widget resté placé sur un tableau de bord, conservé avec un
avertissement. Le script commun détient huit préfixes (STD-PLT, STD-MNT, STD-AST, STD-WFC, STD-INV, STD-PRC,
STD-DSP, STD-RPR) et ne touche pas aux deux autres ; chaque script de mode détient à la fois STD-DSA et
STD-DSS et ne déclare que les codes de son mode, de sorte qu'il efface les widgets et les tableaux de bord de
l'autre mode : une base ne porte que ceux d'un mode. Les rôles destinataires sont seulement ajoutés. Le
renommage d'un écran ou d'un indicateur par un service n'atteint pas les widgets conçus par les
administrateurs, qui désignent ces clés comme de simples données.

:::warning[À valider]

- Rien n'empêche un administrateur de créer, de copier ou d'importer un tableau de bord ou un widget sous un
  code des préfixes livrés (STD-PLT-, STD-AST-, STD-DSP-, STD-DSA-, STD-DSS-, STD-INV-, STD-MNT-, STD-PRC-,
  STD-RPR-, STD-WFC-), ni de modifier un élément livré ; la réexécution d'un script réécrit alors les éléments
  livrés et efface ceux de ses préfixes qu'il ne déclare pas. Faut-il protéger ces préfixes ?
- La description française du widget livré STD-DSA-RUNS-LIST (« Tournées à assurer ») parle du responsable de
  la tournée, alors que le widget montre son agent mobile prévu.
- Les descriptions des widgets livrés STD-DSP-INTERVENTIONS-7D et STD-DSP-UPCOMING-LIST parlent des demandes
  « approuvées ou livrées », alors qu'ils comptent aussi les demandes terminées.
- La description du widget livré STD-DSP-COMPLETED-30D dit d'une demande terminée que « son ordre d'envoi a
  été reçu », alors qu'en mode intra-hospitalier une demande se termine à la livraison de son ordre de mise à
  disposition. Le widget STD-DSS-ARRIVING-LIST s'intitule « Equipment on its way » en anglais et « Matériel en
  préparation » en français, sur un tableau de bord intitulé « Matériel en chemin ». Faut-il corriger ces
  textes ?
- Un widget de l'autre mode resté placé sur un tableau de bord conçu par un administrateur est conservé par le
  script de mode, alors que le service qu'il lit n'est pas déployé : il affiche une erreur à sa place. De
  même, un administrateur peut créer un widget sur advanced-dispatch-service ou standard-dispatch-service
  quel que soit le mode. Est-ce accepté ?

:::

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| TDB/BL/VD01 | `WidgetType` | Type de widget |
| TDB/BL/VD02 | `KpiMeasure` | Mesure d'un KPI |

La portée de sites d'un widget METRIC est une valeur du domaine IND/BL/VD01 (MetricScope) du service de base.

### TDB/BL/VD01 — Type de widget

| Code | Description |
|---|---|
| METRIC | Un indicateur (IND/BL/BO01) du service, désigné par sa clé et additionné sur la portée de sites du widget. Ne lit aucun écran de liste. |
| LIST | Les premières lignes d'un écran de liste (QRY/BL/BO02) du service, sélectionnées par les critères du widget, avec un tri et les colonnes choisies. |
| KPI | Une mesure (TDB/BL/VD02) calculée sur les lignes que les critères du widget sélectionnent dans un écran de liste, comparée à une cible et à des seuils d'alerte et critique. |

### TDB/BL/VD02 — Mesure d'un KPI

| Code | Description |
|---|---|
| COUNT | Nombre de lignes sélectionnées par les critères. |
| SUM | Somme d'un champ numérique sur les lignes sélectionnées. |
| AVG | Moyenne d'un champ numérique sur les lignes sélectionnées. |
| MIN | Minimum d'un champ numérique sur les lignes sélectionnées. |
| MAX | Maximum d'un champ numérique sur les lignes sélectionnées. |
| RATIO | Pourcentage : lignes sélectionnées par les critères rapportées aux lignes sélectionnées par les critères du dénominateur (toutes les lignes de l'écran si le dénominateur n'a pas de critère). |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TDB/BL/BO01 | `Dashboard` | Tableau de bord | code | SEQ, IMP |
| TDB/BL/BO02 | `Widget` | Widget | code | SEQ, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TDB/BL/BO01 — Tableau de bord

Le tableau de bord est un onglet de la page d'accueil, identifié par son code, saisi ou généré à partir de la
séquence DSH. Son nom et sa documentation sont ceux du concepteur ; l'utilisateur lit ses traductions (titre
de l'onglet, description). Sa disposition est faite de sections, qui contiennent les placements des widgets de
la bibliothèque ; sections et placements n'existent que dans leur tableau de bord. Il est montré aux rôles qui
le portent, à la place que fixe son ordre d'affichage. Un tableau de bord inactif reste attribué à ses rôles
mais n'est montré à personne : c'est un brouillon, ou un tableau en cours de retrait.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TDB/BL/BO01/R01 | Section | `DashboardSection` | Bloc de la page, ordonné par position, puis par date de création à position égale. Une section demande de 1 à 4 quarts de la largeur de la page : des sections étroites partagent une rangée, étirée ensuite sur toute la largeur. Elle peut porter un titre traduit et être compacte : ses widgets s'affichent alors sur une ligne, sans cadre, comme il convient à un bandeau de chiffres clés. Sur un écran étroit, chaque section et chaque widget occupent toute la largeur ; une section sans widget n'occupe aucune place. | — |
| TDB/BL/BO01/R02 | Placement de widget | `DashboardSectionWidget` | Widget de la bibliothèque placé dans une section, à une position et sur 1 à 4 quarts de la largeur de la section. Le placement dit seulement où le widget se trouve ; un même widget peut être placé plusieurs fois, sur un ou plusieurs tableaux de bord. | — |
| TDB/BL/BO01/R03 | Rôle destinataire | `AppRole.dashboards` | Lien entre le tableau de bord et un rôle (SEC/BL/BO03) qui le montre à ses titulaires. Le lien est porté par le rôle et se gère des deux côtés ; il disparaît avec le rôle ou avec le tableau de bord. | — |
| TDB/BL/BO02 | Widget | `Widget` | Widget de la bibliothèque qu'un placement affiche. | SEQ, IMP |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description du tableau de bord, titre de chaque section, par langue. | — |
| SEC/BL/BO01 | Utilisateur | `AppUser` | L'utilisateur connecté voit les tableaux de bord actifs de ses rôles effectifs. Aucun lien n'est enregistré entre l'utilisateur et le tableau de bord. | — |

#### Cycle de vie

Sans objet : le tableau de bord ne porte pas de statut ; il est seulement actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### TDB/BL/BO02 — Widget

Le widget est identifié par son code, saisi ou généré à partir de la séquence WGT. Il appartient à la
bibliothèque et à aucun tableau de bord : il est conçu une fois, le modifier le modifie partout où il est
placé, et une variante est un autre widget. Son type (TDB/BL/VD01) détermine ce qu'il lit : il désigne un
service par son nom puis une clé d'indicateur de ce service (METRIC) ou la clé de vue d'un de ses écrans de
liste (LIST, KPI), comme `asset.assets`. Son nom et sa documentation sont ceux du concepteur ; l'utilisateur
lit ses traductions : titre, description (montrée derrière un (i) à côté du titre) et, pour un KPI, unité (h,
%, CAD…). Un KPI indique en outre si sa valeur s'améliore en montant ou en descendant. Un widget porte une
icône et une couleur d'accent (primary, success, warn, error ou info) ; dans le concepteur, choisir un
indicateur donne au widget l'icône de l'indicateur, sauf si le concepteur en a choisi une.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| TDB/BL/BO02/R01 | Critère | `SavedQueryCriterion` | Critère d'un widget LIST ou KPI, dans la grammaire des requêtes enregistrées (service de base, fonction QRY), valeurs dynamiques comprises : ET à l'intérieur d'un groupe, OU entre groupes. Le concepteur peut partir d'une requête enregistrée de l'écran : ses critères sont copiés dans le widget, qui ne garde aucune référence à la requête et ne dépend donc pas de ce que son auteur en fait. | — |
| TDB/BL/BO02/R02 | Critère du dénominateur | `SavedQueryCriterion` | Critères qui sélectionnent les lignes du dénominateur, même grammaire. KPI de mesure RATIO seulement. | — |
| TDB/BL/BO02/R03 | Colonne | `String` | Champ affiché, dans l'ordre. LIST seulement ; sans colonne, tous les champs exportables de l'écran sont affichés. | — |
| TDB/BL/BO01/R02 | Placement de widget | `DashboardSectionWidget` | Places du widget sur les tableaux de bord. | — |
| TRA/BL/BO01 | Traduction | `Translation` | Titre, description et, pour un KPI, unité du widget, par langue. | — |
| IND/BL/BO01 | Indicateur | `metric_value` | Indicateur lu par un widget METRIC, sur la portée de sites choisie (tous les sites par défaut). | — |
| QRY/BL/BO02 | Vue de liste | `ExportView` | Écran de liste lu par un widget LIST ou KPI ; ses champs exportables fournissent les colonnes et les champs numériques des mesures. | — |

#### Cycle de vie

Sans objet : le widget ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les spécificités en précisent les règles.

### TDB/BL/BO01 — Tableau de bord

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TDB/BL/BO01/CEP01 | Importer des tableaux de bord, leurs sections et les widgets placés. |
| TDB/BL/BO01/CEP02 | Exporter des tableaux de bord, avec leurs sections. |
| TDB/BL/BO01/SEP01 | Créer un tableau de bord, avec ses traductions. |
| TDB/BL/BO01/SEP02 | Modifier un tableau de bord. |
| TDB/BL/BO01/SEP03 | Supprimer un tableau de bord. |
| TDB/BL/BO01/SEP04 | Consulter un tableau de bord. |
| TDB/BL/BO01/SEP05 | Rechercher des tableaux de bord (requêtes enregistrées ; tri par ordre d'affichage puis par code par défaut). |
| TDB/BL/BO01/XEP01 | Copier un tableau de bord et sa disposition sous un autre code. |
| TDB/BL/BO01/XEP02 | Lister les tableaux de bord de l'utilisateur connecté, sans leur disposition (onglets de la page d'accueil). |
| TDB/BL/BO01/XEP03 | Consulter un des tableaux de bord de l'utilisateur connecté, avec ses sections et ses widgets placés. |
| TDB/BL/BO01/R01/SEP01 | Ajouter une section à la disposition d'un tableau de bord. |
| TDB/BL/BO01/R01/SEP02 | Modifier une section. |
| TDB/BL/BO01/R01/SEP03 | Supprimer une section. |
| TDB/BL/BO01/R01/SEP05 | Lister les sections d'un tableau de bord dans l'ordre de la page, chacune avec ses widgets placés. |
| TDB/BL/BO01/R02/SEP01 | Placer un widget de la bibliothèque dans une section. |
| TDB/BL/BO01/R02/SEP02 | Modifier un placement. |
| TDB/BL/BO01/R02/SEP03 | Enlever un widget d'une section. |
| TDB/BL/BO01/R03/SEP01 | Montrer un tableau de bord à un rôle. |
| TDB/BL/BO01/R03/SEP03 | Cesser de montrer un tableau de bord à un rôle. |
| TDB/BL/BO01/R03/SEP05 | Lister les rôles auxquels un tableau de bord est montré. |

Ces fonctionnalités, comme celles du widget, exigent `DASHBOARD_READ` pour la lecture et `DASHBOARD_WRITE`
pour l'écriture, sauf TDB/BL/BO01/XEP02 et XEP03, ouvertes à tout utilisateur connecté. Les rôles
destinataires se gèrent aussi depuis le rôle (fonction SEC, SEC/BL/BO03), sous les privilèges des rôles, y
compris par le classeur d'import des rôles.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/NR01 | Onglet Dashboard, clé Code : Name, Documentation, Sort Order, Active et traductions (CFG/BL/NR01). Une ligne est l'état complet du tableau de bord : un ordre vide vaut 0 et une activité vide vaut actif. Les rôles ne sont pas des colonnes. Une suppression applique TDB/BL/BO01/SEP03. |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/NR02 | Onglet Dashboard Section, clé (Dashboard Code, Position) : Col Span, Compact, Name, Documentation et titres traduits. La position est comptée à partir de 1 dans le classeur (la section enregistrée en position 0 est la ligne 1) ; une largeur vide vaut 4 et un indicateur compact vide vaut non. Le serveur ne renumérote jamais les sections : un trou de position est sans effet et les lignes d'une suppression gardent leur sens dans n'importe quel ordre. |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/NR03 | Onglet Dashboard Widget, clé (Dashboard Code, Section Position, Position), positions comptées à partir de 1 : Widget Code (obligatoire, mais hors clé) et Col Span. La section doit exister à cette position (TDB/BL/BO01/CEP01/MSG04) et le widget dans la bibliothèque (TDB/BL/BO02/CEP01/MSG01) ; une modification peut changer le widget d'un placement, pas sa place. |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/VR01 | Un ordre d'affichage doit valoir au moins 0, une position au moins 1 (TDB/BL/BO01/CEP01/MSG01) ; une largeur doit être comprise entre 1 et 4 (TDB/BL/BO01/CEP01/MSG02). Le tableau de bord désigné doit exister (TDB/BL/BO01/CEP01/MSG03). |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/MSG01 | « `{0}` doit être au moins `{2}`, et non '`{1}`' » (`error.platform.import.belowMinimum`). |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/MSG02 | « `{0}` doit être compris entre `{2}` et `{3}`, et non '`{1}`' » (`error.platform.import.outOfRange`). |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/MSG03 | « `{0}` '`{1}`' ne correspond à aucun tableau de bord » (`error.platform.import.noMatch.dashboard`). |
| TDB/BL/BO01/CEP01 | TDB/BL/BO01/CEP01/MSG04 | « `{0}` `{1}` ne correspond à aucune section de ce tableau de bord » (`error.platform.import.noMatch.dashboardSection`). |
| TDB/BL/BO01/CEP02 | TDB/BL/BO01/CEP02/NR01 | Chaque tableau de bord exporté est accompagné de ses sections, dans un onglet dépendant ; les placements des widgets ne sont pas exportés. |
| TDB/BL/BO01/SEP01, SEP02 | TDB/BL/BO01/SEP01/NR01 | Le nom perd ses espaces de début et de fin ; une documentation vide n'est pas conservée. Les traductions fournies (titre, description) se substituent à celles du tableau de bord. L'ordre d'affichage est un entier positif ou nul. |
| TDB/BL/BO01/SEP02 | TDB/BL/BO01/SEP02/NR01 | Le code reçu est ignoré : il reste celui de la création. |
| TDB/BL/BO01/SEP03 | TDB/BL/BO01/SEP03/PC01 | Les sections du tableau de bord, leurs traductions et leurs placements disparaissent avec lui, ainsi que ses traductions. |
| TDB/BL/BO01/SEP03 | TDB/BL/BO01/SEP03/PC02 | Le tableau de bord est détaché de tous les rôles qui le montraient. Les widgets qu'il plaçait restent dans la bibliothèque. |
| TDB/BL/BO01/XEP01 | TDB/BL/BO01/XEP01/BR01 | La copie reprend la documentation, les traductions, l'ordre d'affichage et l'indicateur actif de l'original, et toutes ses sections avec leurs placements. Seuls le code, unique, et le nom sont fournis ; l'application web ne demande que le code et reprend le nom de l'original, à renommer ensuite. |
| TDB/BL/BO01/XEP01 | TDB/BL/BO01/XEP01/PC01 | Les widgets placés ne sont pas dupliqués : la copie place les mêmes widgets de la bibliothèque que l'original, et la modification d'un de ces widgets vaut pour les deux. |
| TDB/BL/BO01/XEP01 | TDB/BL/BO01/XEP01/PC02 | Les rôles destinataires ne sont pas copiés : la copie n'est montrée à personne tant qu'aucun rôle ne la porte. |
| TDB/BL/BO01/XEP02 | TDB/BL/BO01/XEP02/VR01 | Aucun privilège de tableau de bord n'est exigé : être destinataire d'un tableau de bord par un de ses rôles suffit pour le voir. L'utilisateur est toujours celui du jeton ; aucun autre compte ne peut être désigné. |
| TDB/BL/BO01/XEP02 | TDB/BL/BO01/XEP02/BR01 | Sont retenus les tableaux de bord actifs portés par au moins un rôle effectif de l'utilisateur (attribué directement ou par un groupe, dans sa période d'activation, voir la fonction SEC), chacun une seule fois, triés par ordre d'affichage puis par code. Il n'existe pas de tableau de bord par défaut. |
| TDB/BL/BO01/XEP02 | TDB/BL/BO01/XEP02/NR01 | Les tableaux de bord sont rendus avec leur nom et leurs traductions dans toutes les langues ; l'application web choisit la langue de l'utilisateur, à défaut une autre, à défaut le nom (TRA/BL/BO01/XEP03 du service de base). Elle ouvre le premier onglet à l'arrivée, charge la disposition de chaque autre à sa première ouverture, montre cinq onglets au maximum, les suivants étant proposés dans un menu « Plus », et n'affiche pas de barre d'onglets pour un seul tableau de bord. |
| TDB/BL/BO01/XEP03 | TDB/BL/BO01/XEP03/VR01 | Le tableau de bord doit faire partie de ceux que donne TDB/BL/BO01/XEP02, les rôles étant relus à chaque demande ; sinon il est introuvable, comme un tableau de bord inexistant. Un onglet ouvert après la perte d'un rôle est ainsi refusé. |
| TDB/BL/BO01/XEP03 | TDB/BL/BO01/XEP03/BR01 | Les sections sont rendues dans l'ordre de la page, chacune avec ses placements dans l'ordre de leur position et, pour chacun, la définition complète du widget avec ses traductions dans toutes les langues. La documentation du tableau de bord, des sections et des widgets n'est jamais rendue aux utilisateurs. |
| TDB/BL/BO01/R01/SEP01 | TDB/BL/BO01/R01/SEP01/NR01 | Sans position, la section est ajoutée après la dernière (position 0 pour la première). Sans largeur, elle occupe toute la page (4 quarts) ; sans traduction, elle n'affiche aucun titre ; sans indication, elle n'est pas compacte. |
| TDB/BL/BO01/R01/SEP02 | TDB/BL/BO01/R01/SEP02/NR01 | La section est réécrite entière : sans position, elle garde sa place ; sans largeur, elle reprend toute la largeur ; sans indication, elle n'est pas compacte ; les traductions fournies se substituent aux siennes. L'application web renumérote les sections après un déplacement et n'envoie que celles dont la position change. |
| TDB/BL/BO01/R01/SEP02, SEP03 ; TDB/BL/BO01/R02/SEP01, SEP02, SEP03 | TDB/BL/BO01/R01/VR01 | La section doit appartenir au tableau de bord désigné, et le placement à la section désignée ; sinon ils sont introuvables. La disposition d'un tableau de bord ne se modifie donc pas par un autre. |
| TDB/BL/BO01/R01/SEP03 | TDB/BL/BO01/R01/SEP03/PC01 | Les placements de la section disparaissent avec elle ; les widgets restent dans la bibliothèque. |
| TDB/BL/BO01/R02/SEP01 | TDB/BL/BO01/R02/SEP01/VR01 | Le widget doit exister dans la bibliothèque. |
| TDB/BL/BO01/R02/SEP01 | TDB/BL/BO01/R02/SEP01/NR01 | Sans position, le widget est placé après le dernier de la section (position 0 pour le premier). Sans largeur, il occupe toute la section (4 quarts). |
| TDB/BL/BO01/R02/SEP02 | TDB/BL/BO01/R02/SEP02/NR01 | Le placement est réécrit entier : il peut changer de widget ; sans position, il garde sa place ; sans largeur, il reprend toute la largeur de la section. |
| TDB/BL/BO01/R02/SEP03 | TDB/BL/BO01/R02/SEP03/PC01 | Seul le placement disparaît : le widget reste dans la bibliothèque et à ses autres places. |
| TDB/BL/BO01/R03/SEP01, SEP03 | TDB/BL/BO01/R03/SEP01/NR01 | Montrer un tableau de bord à un rôle qui le porte déjà, ou le détacher d'un rôle qui ne le porte pas, n'a pas d'effet. Un tableau de bord inactif peut être attribué ; il n'est montré qu'une fois activé. |
| TDB/BL/BO01/R03/SEP01, SEP03 | TDB/BL/BO01/R03/SEP01/PC01 | Un changement effectif est inscrit au journal d'audit (SEC/BL/BO05) sur le rôle : ROLE_DASHBOARD_ADDED ou ROLE_DASHBOARD_REMOVED, avec le code du tableau de bord. |
| TDB/BL/BO01/R03/SEP05 | TDB/BL/BO01/R03/SEP05/NR01 | Les rôles sont triés par nom. |

### TDB/BL/BO02 — Widget

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TDB/BL/BO02/CEP01 | Importer des widgets et leurs critères. |
| TDB/BL/BO02/CEP02 | Exporter des widgets. |
| TDB/BL/BO02/SEP01 | Créer un widget, avec ses critères, ses critères de dénominateur, ses colonnes et ses traductions. |
| TDB/BL/BO02/SEP02 | Modifier un widget, partout où il est placé. |
| TDB/BL/BO02/SEP03 | Supprimer un widget qu'aucun tableau de bord ne place. |
| TDB/BL/BO02/SEP04 | Consulter un widget. |
| TDB/BL/BO02/SEP05 | Rechercher des widgets (requêtes enregistrées ; tri par code par défaut). |
| TDB/BL/BO02/XEP01 | Lister les tableaux de bord qui placent un widget. Objet : TDB/BL/BO01. |

Les critères, les critères du dénominateur et les colonnes (TDB/BL/BO02/R01 à R03) n'ont pas de
fonctionnalité propre : ils sont écrits en bloc avec le widget, à chaque modification.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TDB/BL/BO02/CEP01 | TDB/BL/BO02/CEP01/NR01 | Onglet Widget, clé Code : Type, Name, Documentation, Icon, Color, Service Name, View Key, Metric Key, Site Scope, Sort, Columns (noms de champs séparés par des virgules), Row Limit (1 à 50, TDB/BL/BO01/CEP01/MSG02), Measure, Measure Field, Target, Warn Threshold, Critical Threshold, Higher Is Better et traductions avec l'unité (CFG/BL/NR01). La ligne est l'état complet du widget : une cellule facultative vide efface le champ (Higher Is Better vide vaut oui). Une création ne pose aucun critère ; une modification garde les critères du widget. Une suppression est soumise à TDB/BL/BO02/SEP03/VR01. |
| TDB/BL/BO02/CEP01 | TDB/BL/BO02/CEP01/NR02 | Onglet Widget Criterion : chaque ligne est un critère, et ses quatre colonnes forment la clé (Widget Code, Kind FILTER ou DENOMINATOR, Group, Filter). Une ligne déjà présente n'est pas modifiée, ce qui rend la réimportation sans effet. Le groupe est compté à partir de 1 parmi les groupes enregistrés du widget : une ligne peut nommer un groupe existant ou le suivant, qu'elle ouvre (TDB/BL/BO02/CEP01/MSG02). Supprimer le dernier critère d'un groupe ôte le groupe et renumérote les suivants : un classeur de suppression liste les groupes d'un widget du plus haut au plus bas. |
| TDB/BL/BO02/CEP01 | TDB/BL/BO02/CEP01/VR01 | Un critère FILTER n'est admis que sur un widget LIST ou KPI, un critère DENOMINATOR que sur un KPI de mesure RATIO (TDB/BL/BO02/CEP01/MSG03). Le widget désigné doit exister (TDB/BL/BO02/CEP01/MSG01). |
| TDB/BL/BO02/CEP01 | TDB/BL/BO02/CEP01/MSG01 | « `{0}` '`{1}`' ne correspond à aucun widget » (`error.platform.import.noMatch.widget`). |
| TDB/BL/BO02/CEP01 | TDB/BL/BO02/CEP01/MSG02 | « Le groupe `{0}` n'existe pas encore et on ne peut pas sauter de groupe : le widget en compte `{1}`, le prochain est le `{2}` » (`error.platform.import.criterionGroupGap`). |
| TDB/BL/BO02/CEP01 | TDB/BL/BO02/CEP01/MSG03 | « Le widget '`{0}`' n'accepte pas de critères `{1}` (seuls les widgets LIST et KPI acceptent des filtres, et seuls les KPI RATIO un dénominateur) » (`error.platform.import.criterionNotApplicable`). |
| TDB/BL/BO02/CEP02 | TDB/BL/BO02/CEP02/NR01 | Les critères, les critères du dénominateur et les colonnes ne sont pas exportés. |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/VR01 | Le service lu doit être un service qui sert des données de widget : platform-service ou un service de la liste AGG/BL/VD01 ; sinon le message cite les services connus (TDB/BL/BO02/SEP01/MSG01). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/VR02 | Un widget METRIC exige une clé d'indicateur (MSG02). Un widget LIST ou KPI exige une clé de vue (MSG03), qui doit appartenir au service lu : elle commence par le nom du service sans « -service », suivi d'un point (`asset.assets` pour asset-service) (MSG04). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/VR03 | Un widget KPI exige une mesure (MSG05) ; les mesures SUM, AVG, MIN et MAX exigent en outre le champ numérique qu'elles agrègent (MSG06). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/BR01 | Les clés d'indicateur et de vue et les champs des critères sont des données : le service Plateforme ne vérifie pas auprès du service lu qu'ils existent. Un widget qui désigne un élément inexistant affiche son erreur à sa place, où le concepteur la voit aussitôt. |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/NR01 | Les champs étrangers au type du widget sont effacés et non refusés. Un widget METRIC ne garde ni clé de vue, ni tri, ni critères, ni colonnes, ni nombre de lignes, ni champ de KPI ; sa portée vaut ALL_SITES par défaut. Un widget LIST ou KPI ne garde ni clé d'indicateur ni portée (ALL_SITES). Seul un widget LIST garde des colonnes et un nombre de lignes (10 par défaut, 50 au maximum). Seul un widget KPI garde mesure, cible, seuils, sens favorable (une valeur haute est meilleure par défaut) et unité traduite ; le champ numérique n'est gardé que pour SUM, AVG, MIN et MAX, et les critères du dénominateur que pour RATIO. |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/NR02 | Les critères vides et les groupes vides sont écartés : un groupe vide sélectionnerait toutes les lignes. |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/NR03 | Le nom perd ses espaces de début et de fin ; une documentation, une icône, une couleur ou un tri vides ne sont pas conservés. Les traductions fournies (titre, description, unité) se substituent à celles du widget. |
| TDB/BL/BO02/SEP02 | TDB/BL/BO02/SEP02/NR01 | Le code reçu est ignoré : il reste celui de la création. |
| TDB/BL/BO02/SEP02 | TDB/BL/BO02/SEP02/PC01 | La modification vaut sur tous les tableaux de bord qui placent le widget. |
| TDB/BL/BO02/SEP03 | TDB/BL/BO02/SEP03/VR01 | La suppression est refusée tant que le widget est placé sur un tableau de bord (MSG07) : il faut d'abord l'en enlever (TDB/BL/BO01/R02/SEP03), TDB/BL/BO02/XEP01 donnant les tableaux de bord concernés. |
| TDB/BL/BO02/SEP03 | TDB/BL/BO02/SEP03/PC01 | Les critères, les colonnes et les traductions du widget disparaissent avec lui. |
| TDB/BL/BO02/XEP01 | TDB/BL/BO02/XEP01/NR01 | Chaque tableau de bord est donné une seule fois, actif ou non, trié par ordre d'affichage puis par code. |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/MSG01 | « Service inconnu : `{0}`. Services connus : `{1}` » (`error.platform.dashboard.unknownService`). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/MSG02 | « Un widget métrique a besoin de la clé de la métrique qu'il affiche » (`error.platform.dashboard.metricKeyRequired`). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/MSG03 | « Un widget `{0}` a besoin de l'écran de liste qu'il lit » (`error.platform.dashboard.viewKeyRequired`). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/MSG04 | « La vue `{0}` n'appartient pas à `{1}` » (`error.platform.dashboard.viewNotOfService`). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/MSG05 | « Un widget KPI a besoin d'une mesure » (`error.platform.dashboard.measureRequired`). |
| TDB/BL/BO02/SEP01, SEP02 | TDB/BL/BO02/SEP01/MSG06 | « Une mesure `{0}` a besoin du champ numérique qu'elle agrège » (`error.platform.dashboard.measureFieldRequired`). |
| TDB/BL/BO02/SEP03 | TDB/BL/BO02/SEP03/MSG07 | « Suppression impossible de `{0}` : au moins un enregistrement de type `{1}` y fait encore référence » (`error.inUse`). |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
