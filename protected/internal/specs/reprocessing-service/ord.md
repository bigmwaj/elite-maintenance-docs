---
title: "ORD — Prises en charge"
sidebar_label: "ORD — Prises en charge"
sidebar_position: 3
description: "Couche métier de la fonction ORD du service Retraitement : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# ORD — Prises en charge

Fonction du [service Retraitement (RPR)](./index.md).

## Vue d'ensemble

Une **prise en charge** (ordre de retraitement) assure le retraitement des instruments d'un magasin, de leur
collecte à la fin de leur traitement. Les instruments sont des **outils** et des **kits** du service
Inventaire, jamais du matériel ; un kit est pris en charge avec les outils qu'il contient.

Elle traverse quatre phases. Pendant la **collecte**, le préposé réunit les instruments du magasin dans le
groupe de collecte G1 et choisit la gamme de collecte (fonction RTN). Pendant la **préparation**, cette gamme
a réparti G1 en **groupes**, que le préposé ajuste. Pendant le **traitement**, chaque groupe suit sa gamme,
indépendamment des autres. Pendant le **suivi**, les tâches de suivi (fonction FUP) diligentent ce qui reste à
faire jusqu'à la clôture.

Le service ne tient aucun stock : chaque effet sur le stock (blocage, statut d'un kit, désassemblage,
transfert) est un appel au service Inventaire sous le code de la prise en charge, qui sert de référence aux
mouvements.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| ORD/BL/VD01 | `ReprocessingOrderStatus` | Statut d'une prise en charge |
| ORD/BL/VD02 | `GroupStatus` | Statut d'un groupe |
| ORD/BL/VD03 | `InstrumentKind` | Nature d'un instrument |
| ORD/BL/VD04 | `InstrumentState` | État d'un instrument |

Le type d'une opération de groupe prend ses valeurs dans le domaine RTN/BL/VD04 et la valeur de partition d'un
groupe dans le domaine RTN/BL/VD03.

### ORD/BL/VD01 — Statut d'une prise en charge

| Code | Description |
|---|---|
| COLLECTING | En collecte : les avis du magasin s'y rattachent et les instruments s'ajoutent dans le groupe de collecte G1. |
| IN_PREPARATION | En préparation : G1 est réparti en groupes ; les groupes, leurs gammes et la place des instruments sont modifiables. |
| STARTED | Démarrée : les groupes exécutent leurs gammes. |
| COMPLETED | Terminée : tous les groupes ont fini ; les instruments sont libérés. Période du suivi. |
| CLOSED | Clôturée. Statut final. |
| CANCELLED | Annulée ; les instruments sont libérés. Statut final. |

### ORD/BL/VD02 — Statut d'un groupe

| Code | Description |
|---|---|
| PENDING | En attente : aucune opération n'est faite ; le groupe reçoit et perd des instruments, et sa gamme peut changer. |
| IN_PROGRESS | En cours : au moins une opération de sa gamme de traitement est faite. |
| DONE | Terminé : toutes les opérations de sa gamme de traitement sont faites. Statut final. |
| PARTITIONED | Partitionné : sa gamme de partition est appliquée ; ses groupes enfants prennent le relais. Statut final. |

Les quatre statuts sont fixés par le système : aucun utilisateur ne les choisit.

### ORD/BL/VD03 — Nature d'un instrument

| Code | Description |
|---|---|
| KIT | Kit : outil physique d'un article de type KIT. |
| TOOL | Outil : outil physique d'un article de type TOOL, seul ou contenu dans un kit pris en charge. |

### ORD/BL/VD04 — État d'un instrument

| Code | Description |
|---|---|
| ASSEMBLED | Assemblé : kit pris en charge, avec ses outils. |
| DISASSEMBLED | Désassemblé : kit démonté pendant la prise en charge ; il n'est dans aucun groupe et reste dans l'historique, son contenant le représentant. |
| IN_KIT | Dans un kit : outil contenu dans un kit assemblé de la prise en charge ; il suit son kit. |
| LOOSE | Libre : outil pris en charge seul, ou sorti d'un kit désassemblé. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| ORD/BL/BO01 | `ReprocessingOrder` | Prise en charge | (siteCode, code) | DOC, NOT, STA, SEQ |
| ORD/BL/BO02 | `ReprocessingGroup` | Groupe | (prise en charge, number) | NOT |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes, **TRA** traductions. Un tiret signifie qu'aucune capacité n'est
portée.

### ORD/BL/BO01 — Prise en charge

La prise en charge est identifiée par son code au sein de son site. Elle désigne le magasin dont elle traite
les avis et les instruments et, quand ce magasin a des emplacements actifs, l'emplacement d'où les instruments
sont collectés, ainsi que sa gamme de collecte. Elle garde les instants de son démarrage, de sa fin et de sa
clôture.

Elle s'imprime par la fiche STD-RPT-RPR-ORDER-SHEET (en-tête, avis, arbre des groupes avec leurs instruments
et leurs opérations, dont le magasin et l'emplacement atteints par un déplacement fait, kits désassemblés,
tâches de suivi) et figure dans la liste STD-RPT-RPR-ORDER-LIST.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| ORD/BL/BO01/R01 | Instrument | `ReprocessingInstrument` | Outil ou kit pris en charge, référencé par sa clé d'affaires (site, numéro d'outil). Il a une nature (ORD/BL/VD03) et un état (ORD/BL/VD04), se trouve dans un groupe et, pour un outil de kit, nomme son kit. Il garde un instantané de son article pris à l'ajout, qui sert à l'affichage et à la partition sans appel au service Inventaire, et le magasin et l'emplacement où le service Inventaire l'a accepté en dernier. Il est actif tant que la prise en charge le retient ; un outil n'est actif que dans une prise en charge de la plateforme à la fois. | — |
| ORD/BL/BO02 | Groupe | `ReprocessingGroup` | Groupes de la prise en charge, qui forment un arbre ; le premier, G1, est créé avec elle et reçoit les instruments collectés. | NOT |
| NTC/BL/BO01 | Avis de retraitement | `ReprocessingNotice` | Avis du magasin rattachés à la prise en charge pendant sa collecte. | DOC, NOT, STA, SEQ |
| FUP/BL/BO01 | Tâche de suivi | `ReprocessingFollowUpTask` | Tâches qui expliquent une situation de la prise en charge. | DOC, NOT |
| RTN/BL/BO01 | Gamme | `ReprocessingRoutine` | Gamme de collecte, une gamme de partition référencée par son code. | SEQ, TRA |
| Service Inventaire | Magasin, Emplacement, Outil, Article | — | Magasin et emplacement de la prise en charge ; outils et kits du magasin, leur contenu, leur blocage, leur statut et leurs transferts ; articles lus pour l'instantané. | — |
| Service Plateforme | Site | — | Site de la prise en charge, référencé par son code. | — |

#### Cycle de vie

Le statut de la prise en charge prend ses valeurs dans le domaine ORD/BL/VD01. Il est modifié par le
changement de statut (ORD/BL/BO01/SEP10), sous le privilège `REPROCESSING_ORDER_STATUS_<STATUT>` du statut
cible. COLLECTING est le statut de la création ; CLOSED et CANCELLED sont des statuts finaux.

```mermaid
stateDiagram-v2
    [*] --> COLLECTING: création (SEP01, NTC/BL/BO01/XEP02)
    COLLECTING --> IN_PREPARATION: passage en préparation
    IN_PREPARATION --> STARTED: démarrage
    STARTED --> COMPLETED: fin
    COMPLETED --> CLOSED: clôture
    COLLECTING --> CANCELLED: annulation
    IN_PREPARATION --> CANCELLED: annulation
    CLOSED --> [*]
    CANCELLED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | COLLECTING | Création à la main (ORD/BL/BO01/SEP01) ou à partir d'un avis (NTC/BL/BO01/XEP02) ; aucune autre prise en charge du magasin n'est en collecte. | Le groupe de collecte G1 est créé ; les avis désignés sont rattachés. |
| COLLECTING | IN_PREPARATION | Au moins un instrument et une gamme de collecte active de sorte PARTITION (ORD/BL/BO01/SEP10/VR01). | Si la gamme répartit selon le lavage manuel, les kits assemblés de G1 sont désassemblés ; G1 est partitionné en groupes (ORD/BL/BO01/SEP10/PC01). |
| IN_PREPARATION | STARTED | Au moins un instrument ; chaque groupe qui contient un instrument suit une gamme active (ORD/BL/BO01/SEP10/VR02). | Les groupes vides disparaissent et chaque groupe d'une gamme de traitement reçoit la copie de ses opérations (ORD/BL/BO01/SEP10/PC02) ; demande de notification RPR-ORDER-START. |
| STARTED | COMPLETED | Chaque groupe est DONE ou PARTITIONED (ORD/BL/BO01/SEP10/VR03). | Les blocages sont levés et les instruments libérés (ORD/BL/BO01/SEP10/PC03) ; demande de notification RPR-ORDER-COMPLETE. |
| COMPLETED | CLOSED | Aucune tâche de suivi au statut TODO (ORD/BL/BO01/SEP10/VR04). | L'instant de clôture est enregistré. |
| COLLECTING, IN_PREPARATION | CANCELLED | Un motif est donné (ORD/BL/BO01/SEP10/VR05). | Les blocages sont levés et les instruments libérés ; chaque kit garde le statut où l'a laissé la prise en charge (ORD/BL/BO01/SEP10/PC04). |

### ORD/BL/BO02 — Groupe

Le groupe est identifié par son numéro au sein de sa prise en charge, présenté G1, G2…, attribué dans l'ordre
de création. Tous ses instruments subissent les mêmes opérations, celles de la gamme qu'il suit ; le
parallélisme se fait par les groupes. Il garde son emplacement courant, mis à jour à chaque déplacement du
groupe. Un groupe né d'une partition nomme son groupe parent et la valeur du critère (RTN/BL/VD03) qui l'a
formé ; ni l'un ni l'autre ne change.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| ORD/BL/BO02/R01 | Opération du groupe | `ReprocessingGroupOperation` | Copie d'une opération de la gamme de traitement du groupe, traductions comprises, identifiée par son rang dans le groupe : elle fige ce que le groupe exécute, même si la gamme change ensuite. Elle enregistre l'instant et l'auteur de sa réalisation et, pour un déplacement, le magasin et l'emplacement choisis. | TRA |
| ORD/BL/BO02 | Groupe parent | `ReprocessingGroup` | Groupe dont la partition a formé le groupe ; un groupe partitionné a un groupe enfant par valeur rencontrée. | NOT |
| ORD/BL/BO01 | Prise en charge | `ReprocessingOrder` | Prise en charge du groupe. | DOC, NOT, STA, SEQ |
| ORD/BL/BO01/R01 | Instrument | `ReprocessingInstrument` | Instruments du groupe ; les outils d'un kit assemblé sont dans le groupe de leur kit. | — |
| RTN/BL/BO01 | Gamme | `ReprocessingRoutine` | Gamme que suit le groupe, référencée par son code. | SEQ, TRA |
| Service Inventaire | Magasin, Emplacement, Outil | — | Magasin de destination d'un déplacement et ses emplacements ; transferts des instruments et désassemblage des kits. | — |

#### Cycle de vie

Le statut du groupe prend ses valeurs dans le domaine ORD/BL/VD02 ; il est fixé par le système, sans privilège
de statut. Un groupe naît PENDING ; DONE et PARTITIONED sont des statuts finaux.

```mermaid
stateDiagram-v2
    [*] --> PENDING: création (G1, SEP01 ou partition)
    PENDING --> IN_PROGRESS: opération faite, non la dernière (R01/XEP01)
    PENDING --> DONE: dernière opération faite
    IN_PROGRESS --> DONE: dernière opération faite
    PENDING --> PARTITIONED: partition (XEP01)
    DONE --> [*]
    PARTITIONED --> [*]
```

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | PENDING | Création du groupe G1 avec la prise en charge, d'un groupe par le préposé (ORD/BL/BO02/SEP01) ou d'un groupe enfant par une partition. | Le groupe reçoit des instruments et sa gamme peut changer. |
| PENDING | IN_PROGRESS | Une opération de la copie, qui n'est pas la dernière, est faite (ORD/BL/BO02/R01/XEP01). | Les instruments et la gamme du groupe sont figés. |
| PENDING, IN_PROGRESS | DONE | La dernière opération de la copie est faite. | Le groupe a fini sa gamme. |
| PENDING | PARTITIONED | Sa gamme de partition est appliquée (ORD/BL/BO02/XEP01). | Un groupe enfant est créé par valeur rencontrée, avec la gamme suivante de cette valeur ; les instruments y passent. |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes, classification,
génération du code, traductions) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### ORD/BL/BO01 — Prise en charge

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ORD/BL/BO01/CEP02 | Exporter des prises en charge avec leurs groupes, leurs instruments et leurs tâches de suivi. |
| ORD/BL/BO01/SEP01 | Créer une prise en charge, en collecte, en lui rattachant au besoin des avis. |
| ORD/BL/BO01/SEP02 | Modifier une prise en charge. |
| ORD/BL/BO01/SEP04 | Consulter une prise en charge, avec ses avis, ses groupes, ses instruments et ses tâches de suivi. |
| ORD/BL/BO01/SEP05 | Rechercher des prises en charge. |
| ORD/BL/BO01/SEP10 | Changer le statut d'une prise en charge : la passer en préparation, la démarrer, la terminer, la clôturer ou l'annuler ; consulter l'historique des statuts. |
| ORD/BL/BO01/XEP01 | Rattacher des avis ouverts du magasin à une prise en charge en collecte ; consulter ses avis. |
| ORD/BL/BO01/R01/SEP01 | Ajouter un outil ou un kit du magasin, par son numéro. |
| ORD/BL/BO01/R01/SEP03 | Retirer un instrument. |
| ORD/BL/BO01/R01/SEP04 | Consulter les instruments d'une prise en charge : outils, kits et outils des kits. |
| ORD/BL/BO01/R01/XEP01 | Ajouter tous les outils et kits du magasin qu'aucune autre prise en charge ne retient. |
| ORD/BL/BO01/R01/XEP02 | Faire passer des instruments dans un autre groupe en attente. |
| ORD/BL/BO01/R01/XEP03 | Désassembler un kit à la main. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ORD/BL/BO01/SEP01 | ORD/BL/BO01/SEP01/NR01 | La prise en charge est créée au statut COLLECTING. Son code est saisi ou généré par la séquence RPO du site (préfixe RPO, six chiffres) ; il est unique au sein du site. |
| ORD/BL/BO01/SEP01 | ORD/BL/BO01/SEP01/VR01 | Un magasin a au plus une prise en charge au statut COLLECTING ; le refus nomme la prise en charge existante. |
| ORD/BL/BO01/SEP01, SEP02 | ORD/BL/BO01/SEP01/VR02 | Le magasin et l'emplacement suivent les règles de l'avis (NTC/BL/BO01/SEP01/VR01 et VR02), contrôlées auprès du service Inventaire avec les droits de l'utilisateur (`STORE_ROOM_READ`). |
| ORD/BL/BO01/SEP01, SEP02 | ORD/BL/BO01/SEP01/VR03 | La gamme de collecte est facultative à la création ; indiquée, elle existe, est active et est de sorte PARTITION. |
| ORD/BL/BO01/SEP01 | ORD/BL/BO01/SEP01/PC01 | Le groupe de collecte G1 est créé avec la prise en charge, avec le libellé « All instruments » et la gamme de collecte pour gamme. Les avis désignés sont ensuite rattachés un à un, comme par ORD/BL/BO01/XEP01. |
| ORD/BL/BO01/SEP02 | ORD/BL/BO01/SEP02/VR01 | Une prise en charge CLOSED ou CANCELLED n'est pas modifiable. |
| ORD/BL/BO01/SEP02 | ORD/BL/BO01/SEP02/VR02 | Le site et le magasin sont immuables. |
| ORD/BL/BO01/SEP02 | ORD/BL/BO01/SEP02/VR03 | L'emplacement et la gamme de collecte ne changent que pendant la collecte, sous les règles SEP01/VR02 et SEP01/VR03 ; la gamme de collecte choisie est aussi celle de G1. |
| ORD/BL/BO01/SEP02 | ORD/BL/BO01/SEP02/NR01 | Le code est immuable et la description modifiable ; la modification ne rattache aucun avis (ORD/BL/BO01/XEP01). |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/BR01 | Les contrôles propres à une transition ne sont faits que si le flux la permet et si l'utilisateur détient le privilège du statut cible, avant tout appel à un autre service. Chaque transition contrôle tout avant de rien changer. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/VR01 | Passage en préparation (IN_PREPARATION) : la prise en charge a au moins un instrument et une gamme de collecte existante, active et de sorte PARTITION. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/PC01 | Passage en préparation : avant le changement de statut, si le critère de la gamme de collecte est MANUAL_CLEANING, chaque kit assemblé de G1 est désassemblé (R01/XEP03/PC01, PC02) ; une préparation refusée en cours de route, puis reprise, ne désassemble que les kits encore assemblés. Après le changement, G1 est partitionné (ORD/BL/BO02/XEP01). |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/VR02 | Démarrage (STARTED) : la prise en charge a au moins un instrument, et chaque groupe qui contient un instrument suit une gamme existante et active. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/PC02 | Démarrage : l'instant du démarrage est enregistré. Le service supprime chaque groupe vide qui n'est pas partitionné. Chaque autre groupe reçoit la copie des opérations de sa gamme si c'est une gamme de traitement (ORD/BL/BO02/R01) ; un groupe d'une gamme de partition n'en reçoit aucune et attend d'être partitionné. Demande de notification RPR-ORDER-START (EV01). |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/VR03 | Fin (COMPLETED) : chaque groupe est DONE ou PARTITIONED ; le refus nomme le premier groupe qui n'a pas fini. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/PC03 | Fin : l'instant de la fin est enregistré ; les blocages de tous les instruments actifs sont levés dans le service Inventaire, et les instruments, inactifs, sont éligibles à une autre prise en charge. Un refus du service Inventaire annule le changement de statut. Demande de notification RPR-ORDER-COMPLETE (EV02). |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/VR04 | Clôture (CLOSED) : aucune tâche de suivi n'est au statut TODO ; le refus donne leur nombre. L'instant de la clôture est enregistré. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/VR05 | Annulation (CANCELLED), depuis COLLECTING ou IN_PREPARATION : un motif est obligatoire. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/PC04 | Annulation : les blocages sont levés et les instruments libérés comme à la fin (PC03). Un kit garde le statut où l'a laissé la prise en charge, NOT_OPERATIONAL ou DISASSEMBLED ; la reconstitution d'un kit désassemblé, par la préparation du kit dans le service Inventaire, se fait hors du module. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/ED01 | Les transitions interrogent le service Inventaire avec les droits de l'utilisateur : outils (`TOOL_READ`), désassemblage et levée des blocages (`TOOL_WRITE`). Un refus est renvoyé avec le message du service Inventaire ; une indisponibilité refuse le changement. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/NR01 | Le changement peut être précisé par une valeur de statut : une valeur du groupe du statut cible dans le domaine système ReprocessingOrderStatus du service Plateforme (Base, STA). |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/ED02 | Chaque changement de statut publie `platform.status.changed` (ORD/BL/BO01/SEP10/EV03) ; l'historique des statuts relève de la capacité STA (Base, STA). |
| ORD/BL/BO01/XEP01 | ORD/BL/BO01/XEP01/VR01 | Les avis ne se rattachent qu'à une prise en charge au statut COLLECTING ; chacun est du site et du magasin de la prise en charge. |
| ORD/BL/BO01/SEP01, XEP01 | ORD/BL/BO01/XEP01/NR01 | Chaque avis est rattaché par un changement de son statut vers ATTACHED (NTC/BL/BO01/SEP10), avec ses règles et le privilège `REPROCESSING_NOTICE_STATUS_ATTACHED` ; un refus sur un avis refuse tout le rattachement. |
| ORD/BL/BO01/R01/SEP01, R01/XEP01 | ORD/BL/BO01/R01/SEP01/VR01 | Les instruments ne s'ajoutent qu'à une prise en charge au statut COLLECTING, dans un groupe en attente : le groupe désigné, ou G1 par défaut. |
| ORD/BL/BO01/R01/SEP01, R01/XEP01 | ORD/BL/BO01/R01/SEP01/VR02 | L'instrument est un outil ou un kit qui existe au site de la prise en charge, se trouve dans son magasin, n'est pas contenu dans un kit, n'est pas retenu sous une autre référence et n'est actif dans aucune autre prise en charge. |
| ORD/BL/BO01/R01/SEP01, R01/XEP01 | ORD/BL/BO01/R01/SEP01/VR03 | Un kit contient son contenant : le kit nomme son outil contenant, et celui-ci figure dans le contenu du kit lu dans le service Inventaire. Le refus invite à remettre le contenant par la préparation du kit. |
| ORD/BL/BO01/R01/SEP01, R01/XEP01 | ORD/BL/BO01/R01/SEP01/PC01 | Avant toute écriture, chaque outil et kit ajouté est retenu dans le service Inventaire sous le code de la prise en charge, tous ou aucun : il n'est alors éligible à aucun autre mouvement ni à aucune autre prise en charge. Puis chaque kit en service, au statut ASSEMBLED ou OPERATIONAL, passe au statut NOT_OPERATIONAL ; un kit hors service (NOT_ASSEMBLED, DISASSEMBLED ou NOT_OPERATIONAL) et un outil seul gardent leur statut. Si une étape suivante échoue, les blocages posés sont levés. |
| ORD/BL/BO01/R01/SEP01, R01/XEP01 | ORD/BL/BO01/R01/SEP01/NR01 | Un outil est ajouté LOOSE et un kit ASSEMBLED, avec son emplacement courant et l'instantané de son article : description, lavage manuel recommandé et libellés des classifications de l'article (chaque chemin joint par « > », les chemins séparés par « ; »). Un kit reçoit une ligne IN_KIT par outil qu'il contient, avec l'article du kit, l'instantané de l'article de l'outil et, pour son outil contenant, la marque du contenant ; un kit vide n'en a aucune. |
| ORD/BL/BO01/R01/SEP01, R01/XEP01 | ORD/BL/BO01/R01/SEP01/ED01 | L'ajout interroge le service Inventaire avec les droits de l'utilisateur : outils et contenu des kits (`TOOL_READ`), articles (`ITEM_READ`), blocage (`TOOL_WRITE`), statut d'un kit (`TOOL_STATUS_NOT_OPERATIONAL`). Un refus est renvoyé avec son message ; une indisponibilité refuse l'ajout. |
| ORD/BL/BO01/R01/XEP01 | ORD/BL/BO01/R01/XEP01/NR01 | Les candidats sont les outils et kits du magasin qui ne sont pas dans un kit. Un outil RETIRED ou SCRAPPED est écarté, comme un candidat refusé par R01/SEP01/VR02 ou VR03 ; les autres sont ajoutés ensemble, comme par R01/SEP01. Le résultat nomme les instruments ajoutés et ceux écartés, avec la raison. |
| ORD/BL/BO01/R01/SEP03 | ORD/BL/BO01/R01/SEP03/VR01 | Le retrait d'un instrument n'est permis que pendant la collecte ou la préparation. Il ne porte ni sur un outil d'un kit assemblé pris seul, ni sur un kit désassemblé. |
| ORD/BL/BO01/R01/SEP03 | ORD/BL/BO01/R01/SEP03/PC01 | Un kit quitte la prise en charge avec ses outils ; le blocage de l'outil ou du kit est levé dans le service Inventaire. Le kit garde son statut (NOT_OPERATIONAL pour un kit qui était en service). |
| ORD/BL/BO01/R01/XEP02 | ORD/BL/BO01/R01/XEP02/VR01 | Les instruments changent de groupe pendant la préparation ou le traitement, d'un groupe en attente vers un autre groupe en attente de la même prise en charge. Le changement ne porte ni sur un outil d'un kit assemblé pris seul, ni sur un kit désassemblé. |
| ORD/BL/BO01/R01/XEP02 | ORD/BL/BO01/R01/XEP02/NR01 | Un kit assemblé change de groupe avec ses outils. Rien ne bouge physiquement : aucune règle d'emplacement ne s'applique et le service Inventaire n'est pas appelé. |
| ORD/BL/BO01/R01/XEP03 | ORD/BL/BO01/R01/XEP03/VR01 | Un kit ne se désassemble à la main que pendant la préparation, dans un groupe en attente. Il est un kit assemblé, il existe encore au site et il contient encore son contenant (R01/SEP01/VR03). |
| ORD/BL/BO01/R01/XEP03, ORD/BL/BO02/R01/XEP01, ORD/BL/BO02/XEP01 | ORD/BL/BO01/R01/XEP03/PC01 | Désassemblage : un appel au service Inventaire par kit, sous le code de la prise en charge. Le service Inventaire sort chaque outil du kit, sauf son contenant, vers le magasin et l'emplacement du kit, où il remet aussi le matériel en stock ; les outils héritent du blocage du kit ; le kit garde son contenant, son emplacement et sa composition et passe au statut DISASSEMBLED. Une reprise sur un kit déjà désassemblé est sans effet. Le service Inventaire refuse un kit qui ne contient pas son contenant ou qui est retenu sous une autre référence. |
| ORD/BL/BO01/R01/XEP03, ORD/BL/BO02/R01/XEP01, ORD/BL/BO02/XEP01 | ORD/BL/BO01/R01/XEP03/PC02 | Dans une transaction propre à chaque kit, le kit passe DISASSEMBLED et quitte les groupes ; ses outils passent LOOSE dans le groupe du kit, à l'emplacement du kit, et le contenant nomme le kit qu'il représente. Le désassemblage est irréversible dans le module. |

:::warning[À valider]

- L'emplacement de la prise en charge ne limite pas les instruments : l'ajout contrôle seulement que l'outil
  ou le kit est dans le magasin, et l'ajout de tous les instruments du magasin reprend ceux de tous ses
  emplacements. Faut-il ne collecter que les instruments de l'emplacement de la prise en charge ?
- L'annulation d'une prise en charge en préparation laisse au statut DISASSEMBLED les kits démontés au passage
  en préparation, et leurs outils libres dans le magasin. Faut-il ouvrir une tâche de reconstitution ou
  refuser l'annulation après un désassemblage ?

:::

### ORD/BL/BO02 — Groupe

#### Vue d'ensemble

| Ref | Description |
|---|---|
| ORD/BL/BO02/SEP01 | Créer un groupe vide dans une prise en charge. |
| ORD/BL/BO02/SEP02 | Modifier un groupe en attente : son libellé, sa gamme. |
| ORD/BL/BO02/SEP03 | Supprimer un groupe vide. |
| ORD/BL/BO02/SEP04 | Consulter un groupe, ou les groupes d'une prise en charge, avec leurs avertissements. |
| ORD/BL/BO02/XEP01 | Partitionner un groupe qui suit une gamme de partition. |
| ORD/BL/BO02/R01/SEP04 | Consulter les opérations d'un groupe. |
| ORD/BL/BO02/R01/XEP01 | Faire l'opération suivante d'un groupe. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| ORD/BL/BO02/SEP01 | ORD/BL/BO02/SEP01/VR01 | Un groupe se crée pendant la préparation ou le traitement : pendant la collecte, G1 est le seul groupe ; après le traitement, les groupes sont figés. |
| ORD/BL/BO02/SEP01 | ORD/BL/BO02/SEP01/NR01 | Le groupe est créé vide, PENDING, sans parent, avec le numéro qui suit le plus grand de la prise en charge ; le libellé est obligatoire. La gamme est facultative ; indiquée, elle existe et est active, de l'une ou l'autre sorte. |
| ORD/BL/BO02/SEP01, SEP02 | ORD/BL/BO02/SEP02/PC01 | Sur une prise en charge démarrée, le groupe prend la copie des opérations de la gamme qui lui est donnée, à la place de toute copie précédente : celle de ses opérations pour une gamme de traitement, aucune pour une gamme de partition ou sans gamme. |
| ORD/BL/BO02/SEP02 | ORD/BL/BO02/SEP02/VR01 | Seul un groupe PENDING d'une prise en charge en collecte, en préparation ou démarrée est modifiable. |
| ORD/BL/BO02/SEP02 | ORD/BL/BO02/SEP02/NR01 | Un groupe peut être laissé sans gamme. Pendant la collecte, seul le libellé change : G1 suit la gamme de collecte de la prise en charge (ORD/BL/BO01/SEP02/VR03). |
| ORD/BL/BO02/SEP03 | ORD/BL/BO02/SEP03/VR01 | Un groupe ne se supprime que pendant la préparation, s'il est PENDING, vide et sans groupe enfant. |
| ORD/BL/BO02/SEP03 | ORD/BL/BO02/SEP03/PC01 | La suppression du groupe est annoncée au service Plateforme (ORD/BL/BO02/SEP03/EV01), qui supprime ses notes ; il en va de même pour les groupes vides que le démarrage supprime (ORD/BL/BO01/SEP10/PC02). |
| ORD/BL/BO02/SEP04 | ORD/BL/BO02/SEP04/NR01 | Quand la gamme du groupe compte une opération de désassemblage (d'après la copie une fois la prise en charge démarrée, d'après la gamme avant) et que le groupe contient des kits assemblés, le groupe porte l'avertissement KITS_WILL_BE_DISASSEMBLED, qui nomme ces kits, et chacun de ces kits est signalé. L'avertissement est recalculé à chaque lecture. |
| ORD/BL/BO02/XEP01 | ORD/BL/BO02/XEP01/VR01 | Le préposé partitionne un groupe d'une prise en charge démarrée ; le passage en préparation partitionne G1 (ORD/BL/BO01/SEP10/PC01). Le groupe est PENDING et suit une gamme de sorte PARTITION qui nomme son critère. |
| ORD/BL/BO02/XEP01 | ORD/BL/BO02/XEP01/PC01 | Quand le critère est MANUAL_CLEANING, les kits assemblés du groupe sont d'abord désassemblés (ORD/BL/BO01/R01/XEP03/PC01, PC02). |
| ORD/BL/BO02/XEP01 | ORD/BL/BO02/XEP01/BR01 | Valeur de chaque kit assemblé et outil libre actif du groupe. Pour MANUAL_CLEANING : TRUE si l'instantané de son article recommande le lavage manuel, FALSE sinon, y compris quand la recommandation est inconnue ; un kit encore assemblé est refusé. Pour INSTRUMENT_KIND : KIT pour un kit assemblé, TOOL pour un outil libre. |
| ORD/BL/BO02/XEP01 | ORD/BL/BO02/XEP01/VR02 | Avant toute écriture, chaque valeur rencontrée a une gamme suivante dans la gamme de partition, existante et active. |
| ORD/BL/BO02/XEP01 | ORD/BL/BO02/XEP01/PC02 | Un groupe enfant est créé par valeur rencontrée, dans l'ordre des valeurs du critère (TRUE puis FALSE, KIT puis TOOL) ; une valeur qu'aucun instrument ne porte ne crée pas de groupe. Chaque enfant prend le numéro suivant, le libellé du groupe suivi de la valeur entre parenthèses, le groupe pour parent, la valeur, l'emplacement courant du groupe, la gamme suivante de la valeur et la copie de ses opérations (ORD/BL/BO02/R01). Les instruments passent dans leur groupe, un kit avec ses outils. Le groupe passe PARTITIONED. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/VR01 | Une opération ne se fait que sur une prise en charge démarrée, dans un groupe qui n'est ni DONE ni PARTITIONED, si elle n'est pas déjà faite et si elle est la première qui reste à faire dans l'ordre des rangs ; le refus nomme celle-ci. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/PC01 | Opération STANDARD : rien ne bouge ; elle est faite, horodatée et signée. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/VR02 | Opération MOVE : le magasin de destination est obligatoire. C'est un magasin du site de la prise en charge et, s'il a des emplacements actifs, l'emplacement indiqué est l'un d'eux (NTC/BL/BO01/SEP01/VR01 et VR02). Rien d'autre ne restreint le choix ; l'application web propose par défaut le magasin courant du groupe. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/PC02 | Opération MOVE : chaque outil libre et chaque kit assemblé actifs du groupe qui ne sont pas déjà à ce magasin et à cet emplacement sont transférés dans le service Inventaire, un mouvement TRANSFER par instrument, sous le code de la prise en charge, que le blocage laisse passer ; les outils d'un kit assemblé le suivent. Le contenant d'un kit désassemblé reste dans son kit : le transfert porte sur le kit qui le contient, qui l'emmène. Chaque transfert accepté est marqué aussitôt sur l'instrument, dans une transaction propre, si bien qu'une opération refusée en cours de route, puis reprise, ne transfère que ce qui reste. Le groupe prend le magasin et l'emplacement pour emplacement courant et l'opération les enregistre. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/PC03 | Opération DISASSEMBLY : chaque kit assemblé actif du groupe est désassemblé (ORD/BL/BO01/R01/XEP03/PC01, PC02) ; une reprise ne désassemble que les kits encore assemblés. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/PC04 | L'opération faite enregistre son instant et son auteur, l'utilisateur connecté. Le groupe passe IN_PROGRESS, ou DONE si c'était la dernière opération. |
| ORD/BL/BO02/R01/XEP01 | ORD/BL/BO02/R01/XEP01/ED01 | L'exécution interroge le service Inventaire avec les droits de l'utilisateur : magasin de destination et ses emplacements (`STORE_ROOM_READ`), outils et kits qui portent un contenant (`TOOL_READ`), transferts (`TOOL_STOCK_WRITE`), désassemblage (`TOOL_WRITE`). Les écritures du service Inventaire et les marques ne forment pas une transaction : un refus en cours de route annule la transaction de l'opération et garde les marques. |

:::warning[À valider]

- La suppression d'un groupe n'est offerte que pendant la préparation : un groupe créé pendant le traitement,
  s'il reste vide ou sans gamme, empêche la fin de la prise en charge. Faut-il permettre de supprimer un
  groupe vide en attente d'une prise en charge démarrée ?
- Le groupe G1 n'a pas d'emplacement courant avant son premier déplacement, et ses enfants héritent de ce
  vide : l'application web ne peut pas proposer au premier déplacement le magasin où se trouvent les
  instruments. Faut-il initialiser l'emplacement courant de G1 avec le magasin et l'emplacement de la prise en
  charge ?
- Un déplacement peut viser n'importe quel magasin réel et actif du site et n'importe lequel de ses
  emplacements, y compris un magasin de stockage ou d'un autre service, sans rien qui désigne les lieux de
  retraitement (zone de tri, laveur, autoclave). Faut-il restreindre les magasins ou les emplacements qu'un
  déplacement peut viser ?
- Le libellé de G1 est toujours anglais (« All instruments ») et celui d'un groupe enfant ajoute la valeur
  brute du critère (« All instruments (TRUE) ») au lieu de son libellé (Lavage manuel, Kits…). Faut-il
  traduire ces libellés dans la langue de l'utilisateur ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/EV01 | Demande de notification RPR-ORDER-START (NTR/BL/BO01/XEP01) : publiée au démarrage d'une prise en charge, une fois le changement validé ; consommée par le service Plateforme. Le nombre d'instruments qu'elle annonce compte toutes les lignes, outils des kits compris. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/EV02 | Demande de notification RPR-ORDER-COMPLETE : publiée à la fin d'une prise en charge, dans les mêmes conditions et avec le même contenu. |
| ORD/BL/BO01/SEP10 | ORD/BL/BO01/SEP10/EV03 | `platform.status.changed` : publié à chaque changement de statut d'une prise en charge ; consommé par le service Plateforme, qui l'inscrit dans l'historique des statuts. |
| ORD/BL/BO02/SEP03 | ORD/BL/BO02/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'un groupe, par le préposé ou au démarrage de la prise en charge ; consommé par le service Plateforme, qui supprime les notes du groupe. |
