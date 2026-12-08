---
title: "SHP — Groupage et routes"
sidebar_label: "SHP — Groupage et routes"
sidebar_position: 3
description: "Couche métier de la fonction SHP du service Mise à disposition avancée : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# SHP — Groupage et routes

Fonction du [service Mise à disposition avancée (DSA)](./index.md).

## Vue d'ensemble

Le **groupage** exécute la phase de livraison des ordres de transfert. C'est un tronçon de route : il réunit
des ordres de même type (envoi ou retour) qui vont d'un même magasin d'origine vers un même magasin de
destination, les emplacements restant ceux de chaque ligne. Il a un plan et une exécution, et ses ordres
partent, arrivent et sont reçus avec lui. Il porte les **services standards** employés pour la livraison
(transport, manutention…), articles de type STANDARD_SERVICE du service Inventaire.

Une **route** est un modèle réutilisable : une liste ordonnée de magasins à desservir. Une **tournée** est
l'exécution datée d'une route par un véhicule, c'est-à-dire un magasin mobile conduit par un agent mobile,
prévus puis réels, qu'elle impose à ses groupages et à leurs ordres. Elle charge tous ses groupages à son
premier arrêt, au démarrage, puis livre aux arrêts suivants, où elle arrive puis qu'elle dessert. Le
dispatcheur planifie ainsi la mise à disposition du matériel comme les retours.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| SHP/BL/VD01 | `ShipmentStatus` | Statut d'un groupage |
| SHP/BL/VD02 | `RunStatus` | Statut d'une tournée |

Le type d'un groupage prend ses valeurs dans le domaine TRF/BL/VD01 (SEND ou RETURN).

### SHP/BL/VD01 — Statut d'un groupage

| Code | Description |
|---|---|
| DRAFT | En préparation : les ordres, le plan, les services et la tournée du groupage peuvent changer. |
| PLANNED | Planifié : le groupage a au moins un ordre et une heure d'arrivée prévue ; tout peut encore changer. |
| SCHEDULED | Ordonnancé : le plan et les ordres sont figés ; le groupage est prêt à partir. Statut exigé d'un groupage au démarrage de sa tournée. |
| IN_TRANSIT | En transit : le groupage est parti du magasin d'origine ; ses ordres sont partis. |
| ARRIVED | Arrivé : le groupage et ses ordres sont au magasin de destination ; le stock n'a pas bougé. |
| DELIVERED | Livré : chacun de ses ordres est reçu. Statut final. |
| CANCELLED | Annulé : le groupage n'a ni ordre ni tournée. Statut final. |

Des valeurs de statut peuvent préciser chaque statut ; elles sont définies dans le domaine système
ShipmentStatus du service Plateforme (Base, STA).

### SHP/BL/VD02 — Statut d'une tournée

| Code | Description |
|---|---|
| PLANNED | Planifiée : ses heures prévues, son véhicule et ses groupages peuvent changer. |
| IN_PROGRESS | En cours : la tournée a démarré, son véhicule est figé et ses groupages sont chargés ; ses arrivées et ses passages aux arrêts de livraison sont enregistrés. |
| COMPLETED | Terminée : tous les arrêts sont desservis. Statut final. |
| CANCELLED | Annulée : elle ne transporte aucun groupage. Statut final. |

Des valeurs de statut peuvent préciser chaque statut ; elles sont définies dans le domaine système RunStatus
du service Plateforme (Base, STA).

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| SHP/BL/BO01 | `Shipment` | Groupage | (siteCode, code) | DOC, NOT, STA, SEQ |
| SHP/BL/BO02 | `Route` | Route | (siteCode, code) | DOC, NOT |
| SHP/BL/BO03 | `Run` | Tournée | (siteCode, code) | NOT, STA, SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### SHP/BL/BO01 — Groupage

Le groupage est identifié par son code au sein de son site, saisi ou généré à partir de la séquence SHP du
site (Base, SEQ). Son type, son magasin d'origine et son magasin de destination sont fixés à la création. Il
distingue son plan (heures de départ et d'arrivée, magasin mobile et agent prévus, avec lesquels voyage un
ordre qui n'en prévoit pas) de son exécution (ressources et heures réelles). Il porte des documents et des
notes (Base, DOC et NOT) et un statut suivi (Base, STA) ; aucun modèle d'état n'est livré pour lui.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SHP/BL/BO01/R01 | Service employé | `ShipmentServiceLine` | Service standard employé pour la livraison : article de type STANDARD_SERVICE, avec sa quantité. Unique par (groupage, article). | — |
| TRF/BL/BO01 | Ordre de transfert | `TransferOrder` | Ordres groupés : de même type, de même site et de mêmes magasins d'origine et de destination que le groupage. | DOC, NOT, STA, SEQ |
| SHP/BL/BO03 | Tournée | `Run` | Tournée qui transporte le groupage, le cas échéant. | NOT, STA, SEQ |
| Service Inventaire | Magasin, Article | — | Magasins d'origine et de destination ; magasins mobiles (type MOBILE, sans emplacement) ; services standards. | — |
| Service Plateforme | Contact, Domaine système | — | Agents, référencés par leur code, avec leur nom copié ; valeurs de statut du domaine système ShipmentStatus. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine SHP/BL/VD01. Il change par le changement de statut
(SHP/BL/BO01/SEP10), sous le privilège `SHIPMENT_STATUS_<STATUT>` du statut cible, et, pour un groupage
transporté par une tournée, par le démarrage de celle-ci, son arrivée à un arrêt et son passage à cet arrêt
(SHP/BL/BO03/SEP10/PC02, XEP03, XEP02).

```mermaid
stateDiagram-v2
    [*] --> DRAFT: création (SEP01)
    DRAFT --> PLANNED: planification
    PLANNED --> SCHEDULED: ordonnancement
    SCHEDULED --> PLANNED: retour à la planification
    SCHEDULED --> IN_TRANSIT: départ, seul ou au démarrage de la tournée
    IN_TRANSIT --> ARRIVED: arrivée
    ARRIVED --> DELIVERED: livraison
    DRAFT --> CANCELLED: annulation
    PLANNED --> CANCELLED: annulation
    SCHEDULED --> CANCELLED: annulation
    DELIVERED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| DRAFT | PLANNED | Au moins un ordre et une heure d'arrivée prévue (SHP/BL/BO01/SEP10/VR01). | — |
| PLANNED | SCHEDULED | Mêmes conditions (SHP/BL/BO01/SEP10/VR01). | Le plan et les ordres sont figés (SHP/BL/BO01/SEP02/NR01, XEP01/VR02). |
| SCHEDULED | PLANNED | Décision du dispatcheur. | Le plan et les ordres peuvent changer. |
| SCHEDULED | IN_TRANSIT | Départ d'un groupage sans tournée (SHP/BL/BO01/SEP10/VR02), ou démarrage de sa tournée (SHP/BL/BO03/SEP10/PC02) ; au moins un ordre, tous au statut PLANNED et prêts à partir (TRF/BL/BO01/SEP10/VR02, VR03). | Ressources réelles fixées (SHP/BL/BO01/SEP10/NR01) ; chaque ordre part (SHP/BL/BO01/SEP10/PC01) ; demandes de notification DSP-TRO-DEPART de chaque ordre et DSP-SHP-DEPART. |
| IN_TRANSIT | ARRIVED | Arrivée d'un groupage sans tournée, ou arrivée de sa tournée à l'arrêt de sa destination (SHP/BL/BO03/XEP03). | Ses ordres en transit arrivent ; le stock ne bouge pas (SHP/BL/BO01/SEP10/PC03). |
| ARRIVED | DELIVERED | Livraison d'un groupage sans tournée, ou passage de sa tournée à l'arrêt de sa destination (SHP/BL/BO03/XEP02) ; chaque ordre arrivé peut être reçu (TRF/BL/BO01/XEP02/VR02). | Chaque ordre arrivé est reçu (SHP/BL/BO01/SEP10/PC04). |
| DRAFT, PLANNED ou SCHEDULED | CANCELLED | Décision du dispatcheur. | Les ordres quittent le groupage et le groupage quitte sa tournée (SHP/BL/BO01/SEP10/PC02). |

### SHP/BL/BO02 — Route

La route est identifiée par son code, toujours saisi, au sein de son site ; ni l'un ni l'autre ne change. Elle
porte la liste ordonnée des magasins qu'elle dessert et sert de modèle aux tournées ; une route qu'une tournée
utilise peut être désactivée, pas effacée. Elle porte des documents et des notes (Base, DOC et NOT). Son état
imprimable (Base, PRT) est la fiche itinéraire, avec ses étapes et leurs minutes indicatives
(STD-RPT-DSP-ROUTE-SHEET).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SHP/BL/BO02/R01 | Étape | `RouteStop` | Magasin desservi, avec son rang dans la route, de 1 à n, et une durée indicative en minutes depuis l'étape précédente. Unique par (route, rang) et par (route, magasin). | — |
| SHP/BL/BO03 | Tournée | `Run` | Tournées exécutées sur la route. | NOT, STA, SEQ |
| Service Inventaire | Magasin | — | Magasins des étapes, au site de la route. | — |

### SHP/BL/BO03 — Tournée

La tournée est identifiée par son code au sein de son site, saisi ou généré à partir de la séquence RUN du
site (Base, SEQ) ; son site est celui de sa route, et ni le site ni la route ne changent. Elle distingue son
plan (heures de départ et d'arrivée, magasin mobile et agent mobile prévus) de son exécution (véhicule réel,
heures réelles), et ses arrêts sont repris des étapes de la route à la planification. Elle porte des notes
(Base, NOT) et un statut suivi (Base, STA).

Ses états imprimables (Base, PRT) sont la feuille de route (STD-RPT-DSP-RUN-ROADMAP), le manifeste de
chargement au premier arrêt (STD-RPT-DSP-RUN-MANIFEST), l'exécution de la tournée, le prévu face au réalisé
(STD-RPT-DSP-RUN-EXEC), les tournées du jour (STD-RPT-DSP-RUN-DAY) et la ponctualité des arrêts de livraison
sur une période, au total, par route et par agent (STD-RPT-DSP-PUNCTUALITY).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SHP/BL/BO03/R01 | Arrêt | `RunStop` | Arrêt de la tournée dans un magasin, à son rang : heure prévue de passage (le départ plus les durées indicatives cumulées de la route, modifiable), heure d'arrivée de la tournée et heure effective de passage. Le premier arrêt est l'arrêt de chargement, desservi au démarrage ; les suivants sont des arrêts de livraison. Unique par (tournée, rang). | — |
| SHP/BL/BO02 | Route | `Route` | Route exécutée par la tournée. | DOC, NOT |
| SHP/BL/BO01 | Groupage | `Shipment` | Groupages transportés : leur magasin d'origine est celui du premier arrêt et leur magasin de destination celui d'un arrêt suivant. | DOC, NOT, STA, SEQ |
| TRF/BL/BO01 | Ordre de transfert | `TransferOrder` | Ordres des groupages transportés, consultés depuis la tournée. | DOC, NOT, STA, SEQ |
| Service Plateforme | Contact, Domaine système | — | Agents mobiles, référencés par leur code, avec leur nom copié ; valeurs de statut du domaine système RunStatus. | — |
| Service Inventaire | Magasin | — | Magasins mobiles (type MOBILE, sans emplacement) ; magasins des arrêts. | — |

#### Cycle de vie

Le statut prend ses valeurs dans le domaine SHP/BL/VD02. Il change par le changement de statut
(SHP/BL/BO03/SEP10), sous le privilège `RUN_STATUS_<STATUT>` du statut cible.

```mermaid
stateDiagram-v2
    [*] --> PLANNED: planification (SEP01)
    PLANNED --> IN_PROGRESS: démarrage
    IN_PROGRESS --> COMPLETED: fin de la tournée
    PLANNED --> CANCELLED: annulation
    COMPLETED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| PLANNED | IN_PROGRESS | Démarrage : groupages ordonnancés, sur le trajet de la tournée, et véhicule connu (SHP/BL/BO03/SEP10/VR02). | Le véhicule est figé et imposé aux groupages et à leurs ordres ; le premier arrêt est desservi et chaque groupage en part (SHP/BL/BO03/SEP10/PC02). |
| IN_PROGRESS | COMPLETED | Tous les arrêts sont desservis (SHP/BL/BO03/SEP10/VR01). | L'heure d'arrivée réelle est enregistrée (SHP/BL/BO03/SEP10/PC03). |
| PLANNED | CANCELLED | Décision du dispatcheur. | Les groupages quittent la tournée (SHP/BL/BO03/SEP10/PC01). |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux fonctionnalités de
la vue d'ensemble.

### SHP/BL/BO01 — Groupage

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SHP/BL/BO01/CEP02 | Exporter des groupages avec leurs ordres de transfert et leurs services. |
| SHP/BL/BO01/SEP01 | Créer un groupage en préparation. |
| SHP/BL/BO01/SEP02 | Modifier le plan et les ressources réelles d'un groupage. |
| SHP/BL/BO01/SEP04 | Consulter un groupage, avec ses ordres et ses services. |
| SHP/BL/BO01/SEP05 | Rechercher des groupages. |
| SHP/BL/BO01/SEP10 | Changer le statut d'un groupage (le planifier, l'ordonnancer, le faire partir, arriver et livrer, l'annuler) et consulter l'historique de ses statuts. |
| SHP/BL/BO01/XEP01 | Ajouter des ordres de transfert à un groupage ou les en retirer. |
| SHP/BL/BO01/XEP02 | Proposer les ordres de transfert groupables. |
| SHP/BL/BO01/R01/SEP01 | Ajouter un service standard à un groupage. |
| SHP/BL/BO01/R01/SEP03 | Retirer un service standard d'un groupage. |
| SHP/BL/BO01/R01/SEP04 | Consulter les services standards d'un groupage. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SHP/BL/BO01/SEP01 | SHP/BL/BO01/SEP01/NR01 | Le groupage est créé au statut DRAFT, avec un code unique au sein du site. |
| SHP/BL/BO01/SEP01 | SHP/BL/BO01/SEP01/VR01 | Le magasin d'origine et le magasin de destination sont différents et sont des magasins réels et actifs du site (Mise à disposition commune (DSP), DRQ/BL/BO01/SEP01/VR01). |
| SHP/BL/BO01/SEP02 | SHP/BL/BO01/SEP02/VR01 | Le type, le site et les deux magasins sont figés ; un groupage livré ou annulé n'est pas modifiable. La tournée se change depuis la tournée (SHP/BL/BO03/XEP01). |
| SHP/BL/BO01/SEP01, SEP02 | SHP/BL/BO01/SEP02/NR01 | Une modification de ce qui est figé est ignorée. Le plan s'applique à la création et change tant que le groupage est au statut DRAFT ou PLANNED ; l'heure d'arrivée prévue suit l'heure de départ prévue. Le magasin mobile réel change jusqu'au départ, l'agent réel jusqu'à la livraison ; les ressources réelles d'un groupage transporté par une tournée sont celles de la tournée et ne se saisissent pas sur le groupage. Un magasin mobile indiqué ou changé est contrôlé (TRF/BL/BO01/SEP02/VR03) ; le nom d'un agent est copié depuis le service Plateforme quand son code change, le code en tenant lieu à défaut. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et que l'utilisateur détient le privilège du statut cible ; sinon, le changement est refusé avant tout appel à un autre service (Base, STA). |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/VR01 | La planification, l'ordonnancement et le départ exigent au moins un ordre de transfert ; la planification et l'ordonnancement exigent aussi l'heure d'arrivée prévue ; au départ, chaque ordre groupé est au statut PLANNED. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/VR02 | Un groupage transporté par une tournée part, arrive et est livré avec sa tournée, jamais par son propre changement de statut ; ces statuts ne lui sont pas proposés. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/NR01 | Au départ, le groupage fixe ses ressources réelles : son magasin mobile et son agent réels saisis, à défaut les prévus ; chaque ordre fixe ensuite les siennes (TRF/BL/BO01/SEP10/NR01). Sur une tournée, le véhicule réel de la tournée prévaut sur les ressources du groupage, qui prévalent sur celles de chacun de ses ordres : une tournée, ses groupages et leurs ordres partent dans un seul véhicule. Chaque ordre a un magasin mobile et un agent (TRF/BL/BO01/SEP10/VR02), contrôlés avant que le moindre ordre parte. Les heures de départ réelles du groupage et de ses ordres sont enregistrées. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/PC01 | Au départ, chaque ordre groupé part comme un ordre parti seul (TRF/BL/BO01/SEP10/VR03 et PC01) et passe au statut IN_TRANSIT par un changement du système. Si un ordre est refusé, aucun statut ne change, mais les lignes déjà transférées restent marquées : la tentative suivante ne transfère que ce qui reste. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/PC02 | À l'annulation, les ordres quittent le groupage et restent groupables, et le groupage quitte sa tournée. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/PC03 | À l'arrivée, chaque ordre en transit passe au statut ARRIVED par un changement du système et l'heure d'arrivée réelle est enregistrée sur l'ordre et sur le groupage ; le stock ne bouge pas. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/PC04 | À la livraison, chaque ordre arrivé est d'abord contrôlé comme pour sa réception (TRF/BL/BO01/XEP02/VR02) : un ordre qui ne peut pas être reçu arrête la livraison avant que rien ne bouge. Chaque ordre est ensuite reçu comme un ordre reçu seul (TRF/BL/BO01/XEP02/PC02, PC01), par un changement du système. L'heure de livraison réelle du groupage est enregistrée. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/ED01 | Le départ et la livraison agissent dans le service Inventaire avec les droits de l'utilisateur, comme le départ et la réception d'un ordre (TRF/BL/BO01/SEP10/ED01, XEP02/ED01). |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/NR02 | Le changement de statut peut nommer une valeur de statut, choisie parmi les valeurs actives du groupe du statut cible dans le domaine système ShipmentStatus (Base, STA). La valeur ne décide de rien : seul le statut est lu. |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/PC05 | Chaque changement de statut, d'un utilisateur ou du système, est publié (EV02) et figure dans l'historique des statuts du groupage (Base, STA). |
| SHP/BL/BO01/XEP01 | SHP/BL/BO01/XEP01/VR01 | Un ordre ajouté est au statut PLANNED, n'appartient à aucun autre groupage, est du même type et du même site que le groupage et a les mêmes magasins d'origine et de destination. Ajouter un ordre déjà dans le groupage ne change rien. |
| SHP/BL/BO01/XEP01 | SHP/BL/BO01/XEP01/VR02 | L'ajout et le retrait d'ordres exigent un groupage au statut DRAFT ou PLANNED : l'ordonnancement les fige. Un ordre à retirer appartient au groupage. |
| SHP/BL/BO01/XEP02 | SHP/BL/BO01/XEP02/NR01 | Les ordres groupables sont exactement ceux que l'ajout accepte (XEP01/VR01), présentés par heure de départ prévue, puis par code. |
| SHP/BL/BO01/R01/SEP01, SEP03 | SHP/BL/BO01/R01/SEP01/VR02 | L'ajout et le retrait de services exigent un groupage au statut DRAFT ou PLANNED. |
| SHP/BL/BO01/R01/SEP01 | SHP/BL/BO01/R01/SEP01/VR01 | L'article existe, est actif et est de type STANDARD_SERVICE ; un service n'apparaît qu'une fois dans un groupage. La quantité est positive, avec au plus deux décimales. |
| SHP/BL/BO01/R01/SEP01 | SHP/BL/BO01/R01/SEP01/NR01 | La description et l'unité de l'article sont copiées à l'ajout. L'article est lu dans le service Inventaire avec les droits de l'utilisateur (`ITEM_READ`). |

:::warning[À valider]

-  Un ordre d'envoi annulé avec sa demande quitte son groupage ; un groupage ordonnancé peut ainsi se trouver
  sans ordre, et son départ ou le démarrage de sa tournée est alors refusé. Faut-il le signaler au dispatcheur
  ?

:::

### SHP/BL/BO02 — Route

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SHP/BL/BO02/CEP02 | Exporter des routes avec leurs étapes. |
| SHP/BL/BO02/SEP01 | Créer une route. |
| SHP/BL/BO02/SEP02 | Modifier une route : nom, description, activité. |
| SHP/BL/BO02/SEP03 | Supprimer une route qu'aucune tournée n'utilise. |
| SHP/BL/BO02/SEP04 | Consulter une route, avec ses étapes. |
| SHP/BL/BO02/SEP05 | Rechercher des routes. |
| SHP/BL/BO02/R01/SEP01 | Ajouter une étape à une route, à la fin ou à un rang donné. |
| SHP/BL/BO02/R01/SEP02 | Modifier une étape : rang, durée indicative. |
| SHP/BL/BO02/R01/SEP03 | Retirer une étape d'une route. |
| SHP/BL/BO02/R01/SEP04 | Consulter les étapes d'une route, dans l'ordre. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SHP/BL/BO02/SEP01 | SHP/BL/BO02/SEP01/NR01 | Le code est saisi, unique au sein du site ; la route est créée active. |
| SHP/BL/BO02/SEP02 | SHP/BL/BO02/SEP02/VR01 | Le site et le code d'une route sont immuables. Une modification sans indicateur d'activité conserve la valeur enregistrée. |
| SHP/BL/BO02/SEP03 | SHP/BL/BO02/SEP03/VR01 | Une route utilisée par une tournée ne peut pas être effacée ; elle peut être désactivée. Ses étapes disparaissent avec elle. |
| SHP/BL/BO02/SEP03 | SHP/BL/BO02/SEP03/PC01 | La suppression est publiée (EV01) ; les documents et les notes de la route disparaissent avec elle (Plateforme, ATT). |
| SHP/BL/BO02/R01/SEP01 | SHP/BL/BO02/R01/SEP01/VR01 | Le magasin d'une étape est un magasin réel et actif du site de la route (Mise à disposition commune (DSP), DRQ/BL/BO01/SEP01/VR01) ; un magasin n'apparaît qu'une fois dans une route. |
| SHP/BL/BO02/R01/SEP01, SEP02, SEP03 | SHP/BL/BO02/R01/SEP01/NR01 | Les rangs sont tenus de 1 à n par le service : une étape sans rang est ajoutée à la fin ; un rang donné est compris entre 1 et le nombre d'étapes, plus un pour un ajout, et les autres étapes sont renumérotées autour d'elle, comme au retrait d'une étape. Le magasin d'une étape est immuable. |
| SHP/BL/BO02/R01/SEP01, SEP02, SEP03 | SHP/BL/BO02/R01/SEP01/BR01 | Modifier une route ne change aucune tournée déjà planifiée : une tournée copie les étapes de sa route. |

### SHP/BL/BO03 — Tournée

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SHP/BL/BO03/CEP02 | Exporter des tournées avec leurs arrêts et leurs groupages. |
| SHP/BL/BO03/SEP01 | Planifier une tournée sur une route. |
| SHP/BL/BO03/SEP02 | Modifier une tournée : heures prévues, véhicule, heure prévue d'un arrêt. |
| SHP/BL/BO03/SEP04 | Consulter une tournée, avec ses arrêts, ses groupages et les ordres de transfert de ses groupages. |
| SHP/BL/BO03/SEP05 | Rechercher des tournées. |
| SHP/BL/BO03/SEP10 | Changer le statut d'une tournée et consulter l'historique de ses statuts. |
| SHP/BL/BO03/XEP01 | Affecter des groupages à une tournée ou les en détacher. |
| SHP/BL/BO03/XEP02 | Enregistrer le passage à un arrêt de livraison, qui livre les groupages arrivés à cet arrêt. |
| SHP/BL/BO03/XEP03 | Enregistrer l'arrivée de la tournée à un arrêt de livraison, qui fait arriver les groupages qui y vont. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SHP/BL/BO03/SEP01 | SHP/BL/BO03/SEP01/NR01 | La tournée est créée au statut PLANNED, avec un code unique au sein du site. Ses arrêts reprennent les étapes de la route, chacun prévu à l'heure de départ plus les durées indicatives cumulées jusqu'à lui. Le nom d'un agent mobile, prévu ou réel, est copié depuis le service Plateforme quand son code change, le code en tenant lieu à défaut. |
| SHP/BL/BO03/SEP01 | SHP/BL/BO03/SEP01/VR01 | La route est du site de la tournée, active et a au moins une étape. |
| SHP/BL/BO03/SEP01, SEP02 | SHP/BL/BO03/SEP01/VR02 | L'heure d'arrivée prévue est obligatoire et suit l'heure de départ prévue. Un magasin mobile, prévu ou réel, indiqué ou changé est contrôlé (TRF/BL/BO01/SEP02/VR03). |
| SHP/BL/BO03/SEP02 | SHP/BL/BO03/SEP02/VR01 | Le site et la route sont figés ; une tournée terminée ou annulée n'est pas modifiable. Les heures prévues et le véhicule ne changent qu'au statut PLANNED ; une fois la tournée démarrée, un changement du magasin mobile ou de l'agent mobile réel est refusé, le reste est ignoré. |
| SHP/BL/BO03/SEP02 | SHP/BL/BO03/SEP02/NR01 | Un changement de l'heure de départ décale d'autant l'heure prévue de chaque arrêt, ainsi que l'heure d'arrivée prévue lorsqu'elle reste inchangée ; une heure d'arrivée changée en même temps est prise telle quelle. |
| SHP/BL/BO03/SEP02 | SHP/BL/BO03/SEP02/VR02 | L'heure prévue d'un arrêt est modifiable tant que la tournée n'est ni terminée ni annulée. |
| SHP/BL/BO03/SEP04 | SHP/BL/BO03/SEP04/NR01 | Les ordres d'une tournée sont ceux de ses groupages, présentés groupage par groupage puis par code ; un ordre rejoint et quitte la tournée avec son groupage, jamais seul. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et que l'utilisateur détient le privilège du statut cible (Base, STA). |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/VR01 | Une tournée n'est terminée que lorsque tous ses arrêts sont desservis ; le refus cite le nombre d'arrêts restants. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/VR02 | Démarrage : avant que rien ne soit enregistré, chaque groupage transporté respecte le trajet de la tournée (XEP01/VR01) et est au statut SCHEDULED ; la tournée a un magasin mobile et un agent mobile, réels ou, à défaut, prévus. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/PC01 | À l'annulation, les groupages quittent la tournée. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/PC02 | Au démarrage, le magasin mobile et l'agent mobile réels, à défaut les prévus, constituent le véhicule réel de la tournée, figé (SEP02/VR01) et imposé à chacun de ses groupages et à leurs ordres (SHP/BL/BO01/SEP10/NR01) ; l'heure de départ réelle est enregistrée. La tournée charge ensuite à son premier arrêt : l'arrêt est desservi à l'instant présent et chaque groupage en part comme un groupage parti seul (SHP/BL/BO01/SEP10/NR01, PC01), par un changement du système, avec sa demande de notification DSP-SHP-DEPART. Un refus du service Inventaire arrête le démarrage ; la tentative suivante ne transfère que ce qui reste. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/PC03 | À la fin de la tournée (COMPLETED), l'heure d'arrivée réelle est enregistrée. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/NR01 | Le changement de statut peut nommer une valeur de statut, choisie parmi les valeurs actives du groupe du statut cible dans le domaine système RunStatus (Base, STA). La valeur ne décide de rien : seul le statut est lu. |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/PC04 | Chaque changement de statut, d'un utilisateur ou du système, est publié (EV01) et figure dans l'historique des statuts de la tournée (Base, STA). |
| SHP/BL/BO03/XEP01 | SHP/BL/BO03/XEP01/VR01 | Une tournée charge à son premier arrêt seulement : un groupage affecté part du magasin du premier arrêt et va vers le magasin de l'un des arrêts suivants. |
| SHP/BL/BO03/XEP01 | SHP/BL/BO03/XEP01/VR02 | L'affectation et le détachement exigent une tournée au statut PLANNED. Un groupage affecté est au statut DRAFT ou PLANNED, du site de la tournée et sur aucune autre tournée ; l'affecter une seconde fois à la même tournée ne change rien. Un groupage à détacher est sur la tournée. |
| SHP/BL/BO03/XEP02 | SHP/BL/BO03/XEP02/VR01 | Un passage exige une tournée au statut IN_PROGRESS et un arrêt de livraison où la tournée est arrivée ; le premier arrêt est desservi au démarrage. |
| SHP/BL/BO03/XEP02 | SHP/BL/BO03/XEP02/NR01 | L'heure effective est celle qui est indiquée, à défaut l'instant présent. |
| SHP/BL/BO03/XEP02 | SHP/BL/BO03/XEP02/PC01 | Au premier passage à un arrêt, les groupages de la tournée arrivés à cet arrêt sont livrés comme un groupage livré seul (SHP/BL/BO01/SEP10/PC04), par un changement du système. Tout refus arrête le passage. |
| SHP/BL/BO03/XEP03 | SHP/BL/BO03/XEP03/VR01 | Une arrivée exige une tournée au statut IN_PROGRESS et un arrêt de livraison : rien n'arrive à l'arrêt de chargement. |
| SHP/BL/BO03/XEP03 | SHP/BL/BO03/XEP03/NR01 | L'heure d'arrivée est celle qui est indiquée, à défaut l'instant présent. |
| SHP/BL/BO03/XEP03 | SHP/BL/BO03/XEP03/PC01 | À la première arrivée à un arrêt, les groupages en transit de la tournée qui vont à son magasin arrivent comme un groupage arrivé seul (SHP/BL/BO01/SEP10/PC03), par un changement du système. |

:::warning[À valider]

-  Faut-il optimiser automatiquement les tournées (ordre des arrêts, regroupement proposé selon les heures de
  départ) ou laisser la planification entièrement au dispatcheur ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/EV01 | Demande de notification DSP-SHP-DEPART (Base, NTR) : émise lorsqu'un groupage part, seul ou au démarrage de sa tournée, une fois le départ validé, après les demandes DSP-TRO-DEPART de ses ordres (TRF/BL/BO01/SEP10/EV01). |
| SHP/BL/BO01/SEP10 | SHP/BL/BO01/SEP10/EV02 | `platform.status.changed` : publié à chaque changement de statut d'un groupage, d'un utilisateur ou du système. Consommé par le service Plateforme, qui tient l'historique des statuts (Base, STA). |
| SHP/BL/BO02/SEP03 | SHP/BL/BO02/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'une route. Consommé par le service Plateforme, qui efface les documents et les notes de la route (Plateforme, ATT). |
| SHP/BL/BO03/SEP10 | SHP/BL/BO03/SEP10/EV01 | `platform.status.changed` : publié à chaque changement de statut d'une tournée, d'un utilisateur ou du système. Consommé par le service Plateforme, qui tient l'historique des statuts (Base, STA). |
