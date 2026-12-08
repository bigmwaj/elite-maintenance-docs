---
title: "TRA — Traductions"
sidebar_label: "TRA — Traductions"
sidebar_position: 12
description: "Couche métier de la fonction TRA du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TRA — Traductions

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Les objets configurables que les utilisateurs lisent (un tableau de bord, un widget, un système de
classification, une classification, un attribut, une option, un domaine personnalisé, un état…) portent leurs
textes dans chaque langue de la plateforme : un **titre**, une **description** et, pour certains, une
**unité**. Le nom et la documentation de l'objet restent ceux du concepteur ; les traductions sont ce que les
utilisateurs lisent.

Le service de base fournit le mécanisme commun aux services qui l'utilisent (Plateforme et Retraitement) :
chaque **porteur de traductions** possède ses traductions comme une collection, échangée et enregistrée avec
lui. Le choix de la langue à afficher se fait le plus souvent dans l'application web ; le serveur l'applique
lui-même lorsqu'il rédige un message ou imprime un état (par exemple le libellé d'un attribut dans un refus de
valeur, CLS/BL/VR02).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| TRA/BL/VD01 | `Langue` | Langue de la plateforme |
| TRA/BL/VD02 | Champ traduisible | Champ traduit d'un porteur |

### TRA/BL/VD01 — Langue de la plateforme

| Code | Description |
|---|---|
| en | Anglais. |
| fr | Français. |

### TRA/BL/VD02 — Champ traduit d'un porteur

| Code | Description |
|---|---|
| title | Titre : ce que l'utilisateur lit comme nom de l'objet. |
| description | Description ou aide. |
| unitLabel | Unité affichée après une valeur (par exemple sur un widget KPI). |

Chaque porteur déclare ceux de ces champs qu'il traduit.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TRA/BL/BO01 | `AbstractTranslation` | Traduction | (type de porteur, identifiant du porteur, langue, champ) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TRA/BL/BO01 — Traduction

La traduction est la valeur d'un champ (TRA/BL/VD02) d'un porteur dans une langue (TRA/BL/VD01). Le porteur,
la langue et le champ ne changent jamais ; seule la valeur est modifiée en place. Un service range les
traductions de tous ses porteurs ensemble, rattachées comme les notes par le type et l'identifiant du porteur,
sans clé étrangère ; un porteur et ses traductions peuvent être créés dans la même écriture.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Services de domaine | Porteur de traductions | `TranslationCarrier` | Objet qui déclare son type de porteur, les champs qu'il traduit et sa collection de traductions. | — |
| Services de domaine | Entrée de traduction | `DisplayTranslation` | Forme échangée avec les écrans : une entrée par langue, avec titre (obligatoire), description et unité. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### TRA/BL/BO01 — Traduction

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TRA/BL/BO01/XEP01 | Enregistrer les traductions d'un porteur telles que la demande les donne, avec sa création ou sa modification. |
| TRA/BL/BO01/SEP04 | Consulter les traductions d'un porteur, une entrée par langue, avec sa consultation. |
| TRA/BL/BO01/XEP02 | Copier les traductions d'un porteur sur sa copie. |
| TRA/BL/BO01/XEP03 | Choisir le texte à afficher d'un porteur dans la langue de l'utilisateur. |

Ces fonctionnalités n'ont pas de route propre : elles accompagnent celles du porteur.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TRA/BL/BO01/XEP01 | TRA/BL/BO01/XEP01/VR01 | Chaque entrée doit nommer une langue de la plateforme, sans tenir compte de la casse ; sinon « Langue non prise en charge », avec la liste des langues. |
| TRA/BL/BO01/XEP01 | TRA/BL/BO01/XEP01/VR02 | Une langue ne peut figurer qu'une fois dans la demande ; sinon « La langue … est traduite plus d'une fois ». |
| TRA/BL/BO01/XEP01 | TRA/BL/BO01/XEP01/NR01 | Seuls les champs que le porteur traduit sont retenus ; une valeur vide n'est pas conservée. Les valeurs sont débarrassées des espaces autour, sauf l'unité, gardée telle que saisie (son espace initial sépare le chiffre de l'unité). |
| TRA/BL/BO01/XEP01 | TRA/BL/BO01/XEP01/PC01 | La liste reçue fait foi en entier : les lignes existantes sont mises à jour en place, la demande supprime celles qu'elle omet et crée celles qu'elle ajoute, dans la même écriture que le porteur ; une demande sans traduction supprime toutes celles du porteur. |
| TRA/BL/BO01/SEP04 | TRA/BL/BO01/SEP04/NR01 | Une entrée est rendue par langue qui a un titre, dans l'ordre des langues ; une langue sans titre n'est pas rendue. |
| TRA/BL/BO01/XEP02 | TRA/BL/BO01/XEP02/NR01 | La copie reçoit une ligne pour chaque ligne de l'original (même langue, même champ, même valeur). |
| TRA/BL/BO01/XEP03 | TRA/BL/BO01/XEP03/BR01 | Texte affiché = le titre dans la langue de l'utilisateur ; à défaut, le premier titre non vide d'une autre langue ; à défaut, le nom de l'objet. |
| Suppression d'un porteur (services de domaine) | TRA/BL/PC01 | Le service qui supprime un porteur supprime ses traductions avec lui ; une suppression faite directement en base les laisse, faute de clé étrangère. |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
