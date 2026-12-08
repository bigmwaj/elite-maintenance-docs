---
title: "MTR — Compteurs"
sidebar_label: "MTR — Compteurs"
sidebar_position: 4
description: "Couche métier de la fonction MTR du service Actifs : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# MTR — Compteurs

Fonction du [service Actifs (AST)](./index.md).

## Vue d'ensemble

Un **compteur** est un instrument sur lequel on relève une valeur : un compteur d'heures de marche sur une
pompe, un compteur électrique sur un bâtiment, un indicateur d'état. Il est rattaché à un **actif**, à un
**emplacement** ou aux deux : un compteur monté sur une machine la suit, un compteur d'eau dessert une zone
quel que soit l'équipement qui s'y trouve. Ses fonctionnalités sont accessibles directement ou depuis la page
de l'actif ou de l'emplacement qui le porte. Il est numéroté par site, et le service Maintenance le référence
par le couple (site, code) pour les plans de maintenance fondés sur l'usage.

Le **type de relevé** détermine ce que l'on relève : un nombre dans une unité, ou une valeur choisie dans un
**domaine plateforme** du service Plateforme. Chaque **relevé** est historisé et publié, et le compteur
conserve la valeur de son relevé le plus récent par date.

**Indicateurs** (privilège `METER_READ`, par site du compteur) : relevés datés des 7 derniers jours
(`meter_readings_7d`) ; compteurs sans relevé daté des 30 derniers jours, y compris ceux qui n'ont jamais été
relevés (`meters_without_reading_30d`).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| MTR/BL/VD01 | `MeterReadingType` | Type de relevé |

### MTR/BL/VD01 — Type de relevé

| Code | Description |
|---|---|
| CONTINUOUS | Continu : un nombre qui croît avec l'usage, par exemple des heures de marche. |
| GAUGE | Jauge : un nombre mesuré à un instant, par exemple une température. |
| CHARACTERISTIC | Caractéristique : une valeur choisie parmi les valeurs actives d'un domaine plateforme personnalisé (CUSTOM). |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| MTR/BL/BO01 | `Meter` | Compteur | (siteCode, code) | SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### MTR/BL/BO01 — Compteur

Le compteur est identifié par le couple (site, code) ; son code est figé et son nom n'est pas unique. Un
compteur continu ou à jauge porte une unité et peut porter une valeur de remise à zéro ; un compteur de
caractéristique désigne son domaine plateforme par son code. L'écran présente le domaine et ses valeurs sous
leur libellé traduit, tenu par le service Plateforme ; le compteur et ses relevés conservent la valeur du
domaine elle-même. Le compteur est imprimable : fiche du compteur et liste des compteurs.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| MTR/BL/BO01/R01 | Relevé | `MeterReading` | Valeur relevée sur le compteur à une date, avec un commentaire : un nombre ou une valeur du domaine plateforme, selon le type de relevé. Ni modifié ni supprimé, sauf avec le compteur. | — |
| ACT/BL/BO01 | Actif | `Asset` | Actif qui porte le compteur, du même site. Facultatif si un emplacement est indiqué. | DOC, NOT, CLS, STA, SEQ, IMP |
| LOC/BL/BO01 | Emplacement | `Location` | Emplacement qui porte le compteur, du même site. Facultatif si un actif est indiqué. | DOC, CLS, SEQ, IMP |
| Service Plateforme | Site | — | Site du compteur, référencé par son code. Fait partie de la clé d'affaires. | — |
| Service Plateforme | Domaine plateforme | — | Pour un compteur de caractéristique : domaine personnalisé (CUSTOM) dont les valeurs actives sont les relevés possibles, référencé par son code. | — |
| Service Maintenance | Plan de maintenance | — | Référence le compteur par son code, au site du plan, pour une maintenance fondée sur l'usage. | — |

#### Cycle de vie

Sans objet : le compteur ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### MTR/BL/BO01 — Compteur

#### Vue d'ensemble

| Ref | Description |
|---|---|
| MTR/BL/BO01/CEP02 | Exporter des compteurs. |
| MTR/BL/BO01/SEP01 | Créer un compteur, directement ou depuis un actif ou un emplacement. |
| MTR/BL/BO01/SEP02 | Modifier un compteur, directement ou depuis l'actif ou l'emplacement qui le porte. |
| MTR/BL/BO01/SEP03 | Supprimer un compteur, directement ou depuis l'actif ou l'emplacement qui le porte. |
| MTR/BL/BO01/SEP04 | Consulter un compteur. |
| MTR/BL/BO01/SEP05 | Rechercher des compteurs. |
| MTR/BL/BO01/XEP01 | Rattacher un compteur à un actif, à un emplacement ou aux deux. |
| MTR/BL/BO01/XEP02 | Consulter les compteurs d'un actif ou d'un emplacement. |
| MTR/BL/BO01/XEP03 | Enregistrer un relevé, directement ou depuis l'actif ou l'emplacement qui porte le compteur. |
| MTR/BL/BO01/R01/SEP04 | Consulter les relevés d'un compteur. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| MTR/BL/BO01/CEP02 | MTR/BL/BO01/CEP02/NR01 | Chaque compteur exporté est accompagné de ses relevés. |
| MTR/BL/BO01/SEP01 | MTR/BL/BO01/SEP01/VR01 | Le compteur doit être rattaché à un actif, à un emplacement ou aux deux, et ceux-ci doivent exister. Créé depuis un actif ou un emplacement, il est rattaché à celui-ci quoi que dise la demande ; l'autre porteur est lu dans la demande. |
| MTR/BL/BO01/SEP01 | MTR/BL/BO01/SEP01/VR03 | L'actif et l'emplacement qui portent le compteur doivent être du site du compteur ; sinon la création est refusée. |
| MTR/BL/BO01/SEP01 | MTR/BL/BO01/SEP01/NR01 | Sans code indiqué, le code est généré à partir de la séquence MTR du site du compteur (par exemple MTR00001). |
| MTR/BL/BO01/SEP01 | MTR/BL/BO01/SEP01/NR02 | Sans site indiqué, le compteur prend le site de son actif ou, à défaut, celui de son emplacement. |
| MTR/BL/BO01/SEP01, SEP02 | MTR/BL/BO01/SEP01/VR02 | Un compteur continu ou à jauge doit avoir une unité ; un compteur de caractéristique doit indiquer un domaine plateforme. |
| MTR/BL/BO01/SEP01, SEP02 | MTR/BL/BO01/SEP01/NR03 | Pour un compteur de caractéristique, l'unité et la valeur de remise à zéro sont effacées ; pour un compteur numérique, le domaine plateforme est effacé. |
| MTR/BL/BO01/SEP01, SEP02 | MTR/BL/BO01/SEP01/ED01 | Quand un domaine plateforme est indiqué pour la première fois ou changé, le service Plateforme est interrogé : le domaine doit exister et ne pas être un domaine système (`error.meter.systemDomain` : « Le domaine système `{0}` ne peut pas fournir les relevés d'un compteur ») ; aucun autre contrôle n'est fait, un domaine étant permanent (CFG/BL/BO02/SEP01/BR01 du service Plateforme). Si le service Plateforme ne répond pas, la demande échoue. |
| MTR/BL/BO01/SEP02 | MTR/BL/BO01/SEP02/VR01 | Un compteur qui a déjà des relevés ne peut ni passer de relevés numériques à des relevés de caractéristique, ni l'inverse, ni changer de domaine plateforme. |
| MTR/BL/BO01/SEP02 | MTR/BL/BO01/SEP02/VR02 | Le site ne peut pas être changé : une modification directe qui indique un autre site est refusée ; sans site indiqué, le site reste celui du compteur. |
| MTR/BL/BO01/SEP02 | MTR/BL/BO01/SEP02/NR01 | La modification ne change pas l'actif ni l'emplacement qui portent le compteur (voir MTR/BL/BO01/XEP01). Faite depuis un actif ou un emplacement, elle exige que le compteur lui soit rattaché et ignore le site reçu. |
| MTR/BL/BO01/SEP03 | MTR/BL/BO01/SEP03/PC01 | Les relevés du compteur sont supprimés avec lui. |
| MTR/BL/BO01/XEP01 | MTR/BL/BO01/XEP01/VR01 | Au moins un actif ou un emplacement doit être indiqué, et chacun doit exister. |
| MTR/BL/BO01/XEP01 | MTR/BL/BO01/XEP01/VR02 | L'actif et l'emplacement indiqués doivent être du site du compteur. |
| MTR/BL/BO01/XEP01 | MTR/BL/BO01/XEP01/NR01 | Les deux porteurs prennent les valeurs de la demande : un porteur non indiqué est détaché. Le site du compteur n'est pas modifié. |
| MTR/BL/BO01/XEP02 | MTR/BL/BO01/XEP02/NR01 | Depuis un actif ou un emplacement, celui-ci doit exister. Une seconde consultation, propre aux actifs, renvoie la liste complète en une fois. |
| MTR/BL/BO01/XEP03 | MTR/BL/BO01/XEP03/VR01 | La date du relevé est obligatoire. Un compteur continu ou à jauge exige une valeur numérique ; un compteur de caractéristique exige une valeur de caractéristique. L'autre valeur reçue est ignorée. |
| MTR/BL/BO01/XEP03 | MTR/BL/BO01/XEP03/ED01 | Pour un compteur de caractéristique, le service Plateforme est interrogé à chaque relevé : le domaine doit exister et la valeur faire partie de ses valeurs actives. Si le service Plateforme ne répond pas, le relevé est refusé. |
| MTR/BL/BO01/XEP03 | MTR/BL/BO01/XEP03/PC01 | Si aucun relevé du compteur ne porte une date postérieure, la valeur du relevé est enregistrée comme valeur courante du compteur ; un relevé antérieur est seulement historisé. |
| MTR/BL/BO01/XEP03 | MTR/BL/BO01/XEP03/PC02 | Chaque relevé publie l'événement MTR/BL/BO01/XEP03/EV01. |
| MTR/BL/BO01/R01/SEP04 | MTR/BL/BO01/R01/SEP04/NR01 | Depuis un actif ou un emplacement, le compteur doit lui être rattaché. |

:::warning[À valider]

- L'événement de relevé porte l'instant de saisie et non la date du relevé, et ne porte pas le code du
  compteur ; il est publié aussi pour un relevé antérieur qui n'est pas la valeur courante. La valeur de remise
  à zéro n'est utilisée par aucune règle, et une valeur inférieure à la précédente est acceptée pour un
  compteur continu.
- La consultation des relevés n'a pas d'ordre par défaut, alors que la description de l'API les annonce « du
  plus récent au plus ancien ». La modification directe d'un compteur vérifie l'unicité d'un code différent
  puis l'ignore. La consultation des compteurs d'un actif existe en double, la liste complète ne vérifiant pas
  que l'actif existe.
- La liste des relevés et la valeur courante d'un compteur de caractéristique affichent la valeur brute du
  domaine, alors que la saisie présente son libellé traduit.
- Découpage : les compteurs ont leur propre écran, leur propre clé d'affaires et leurs propres privilèges
  (`METER_READ`, `METER_WRITE`), mais les fonctionnalités appelées depuis un actif ou un emplacement exigent
  les privilèges de l'actif (`ASSET_READ`, `ASSET_WRITE`) ou de l'emplacement (`LOCATION_READ`,
  `LOCATION_WRITE`). Faut-il exiger ceux des compteurs ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| MTR/BL/BO01/XEP03 | MTR/BL/BO01/XEP03/EV01 | `asset.meter.reading-recorded` : publié à chaque relevé de tout compteur, avec le compteur et son site, l'actif qui le porte (vide pour un compteur d'emplacement seul), la valeur relevée, l'unité et l'instant de saisie. Aucun service ne le consomme. |
