---
title: "Spécifications fonctionnelles"
sidebar_label: "Spécifications fonctionnelles"
sidebar_position: 1
description: "Les spécifications fonctionnelles des services backend d'Elite Maintenance."
---

# Spécifications fonctionnelles

Une spécification par service backend d'Elite Maintenance. Toutes suivent le même
[modèle](./modele.md) : une page principale (introduction, acteurs, fonctions), puis une page par fonction
(domaines de valeur, objets métier, fonctionnalités, règles et événements).

| Code | Service | Identifiant |
|---|---|---|
| BAS | [Service de base](./base-service/index.md) | `base-service` (bibliothèque incluse dans chaque service) |
| PLT | [Service Plateforme](./platform-service/index.md) | `platform-service` |
| INV | [Service Inventaire](./inventory-service/index.md) | `inventory-service` |
| PRC | [Service Achats](./procurement-service/index.md) | `procurement-service` |
| WFC | [Service Main-d'œuvre](./workforce-service/index.md) | `workforce-service` |
| AST | [Service Actifs](./asset-service/index.md) | `asset-service` |
| MNT | [Service Maintenance](./maintenance-service/index.md) | `maintenance-service` |
| DSP | [Mise à disposition commune](./common-dispatch/index.md) | `common-dispatch` (bibliothèque hébergée par DSA et DSS) |
| RPR | [Service Retraitement](./reprocessing-service/index.md) | `reprocessing-service` |
| SYS | [Service Système](./system-service/index.md) | `system-service` |
| DSA | [Service Mise à disposition avancée](./advanced-dispatch-service/index.md) | `advanced-dispatch-service` (mode centre de retraitement) |
| DSS | [Service Mise à disposition standard](./standard-dispatch-service/index.md) | `standard-dispatch-service` (mode intra-hospitalier) |

## Lire une référence

Une règle se lit de gauche à droite : `DOR/BL/BO01/SEP10/VR01` est la règle de validation 01 du
changement de statut (SEP10) de l'objet métier 01 de la fonction DOR. Une référence courte comme
« Base, STA » renvoie à la capacité STA du [service de base](./base-service/index.md) ; « spécification
DSP, fonction DRQ », à la fonction DRQ de la [Mise à disposition commune](./common-dispatch/index.md).

Les questions encore ouvertes sont signalées par un encadré **À valider**.

:::note[Diagrammes]
Les diagrammes de package et de classes restent dans les fichiers draw.io de chaque service, dans le
dossier Drive « 92 - Elite Maintenance › 1 - Fonctionnalités › backend ». Les cycles de vie sont redessinés
ici.
:::
