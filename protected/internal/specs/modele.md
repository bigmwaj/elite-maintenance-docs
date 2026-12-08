---
title: "Écrire une spécification fonctionnelle"
sidebar_label: "Modèle de spécification"
sidebar_position: 2
description: "Le modèle des spécifications fonctionnelles d'Elite Maintenance : structure d'une spec, codes des objets, des fonctionnalités et des règles, règles de rédaction."
---

# Écrire une spécification fonctionnelle

Chaque service d'Elite Maintenance (le **système**) a une spécification fonctionnelle, précise et concise,
qui sert de support à son évolution. Elle peut être rédigée par une personne ou par une IA, en suivant ce
modèle. Les spécifications existantes en sont les exemples : la plus courte est celle du
[service Mise à disposition standard](./standard-dispatch-service/index.md).

## Paramètres du système

| Paramètre | Description | Exemple |
|---|---|---|
| Identifiant | identifiant technique du système | `inventory-service` |
| Nom | nom du système | Service Inventaire |
| Code | code à 3 caractères | INV |

Le titre de la spec est `<Code> — <Nom>`.

## Structure

Une spec compte une page principale, puis une page par fonction (la **couche métier**, BL : *Business
Layer*).

### Page principale

1. **Introduction** : l'objectif du système, en deux paragraphes au plus (une demi-page).
2. **Acteurs** : tous les systèmes, internes et externes, qui interagissent avec lui, lui compris. Chaque
   acteur a un code (6 caractères au plus, unique dans tout le projet) et un intitulé. Un tableau
   Ref / Intitulé, puis une section par acteur qui décrit son rôle dans le contexte du système.
3. **Fonctions** : chaque fonction a un code à 3 caractères, unique dans le système, et un intitulé. Un
   tableau Ref / Intitulé (chaque intitulé renvoie à la page de la fonction), un diagramme de package qui
   place les fonctions dans le système global, puis, par fonction, sa **description** (une phrase) et son
   **périmètre** (ce qu'elle couvre, ce qu'elle ne couvre pas).
4. **Suivi des modifications** : Date / Auteur / Description.

### Page d'une fonction

1. **Vue d'ensemble** : la fonction décrite de façon exhaustive.
2. **Domaines de valeur** : un tableau Ref / Nom (classe Java) / Intitulé, puis, par domaine, le tableau
   Code / Description de ses valeurs.
3. **Principaux objets métier** : un tableau Ref / Nom / Intitulé / Clé d'affaires / Capacités, suivi de la
   légende des capacités, puis une section par objet (voir [Objets métier](#objets-métier)).
4. **Fonctionnalités** : par objet métier, une **vue d'ensemble** et des **spécificités** (voir
   [Fonctionnalités](#fonctionnalités)).
5. **Événements** : les événements produits par les fonctionnalités, repris dans un tableau Réf
   fonctionnalité / Réf événement / Description.

## Codes

| Élément | Format | Exemple |
|---|---|---|
| Domaine de valeur | `<CF>/BL/VD##` | DOR/BL/VD01 |
| Objet métier | `<CF>/BL/BO##` | DOR/BL/BO01 |
| Relation dépendante | `<BO>/R##` | DOR/BL/BO01/R01 |
| Fonctionnalité de base | `<BO>/CEP##` | DOR/BL/BO01/CEP02 |
| Fonctionnalité standard | `<BO>/SEP##` ou `<BO>/R##/SEP##` | DOR/BL/BO01/SEP10 |
| Fonctionnalité spécifique | `<BO>/XEP##` ou `<BO>/R##/XEP##` | DOR/BL/BO01/XEP01 |
| Tâche non interactive | `<BO>/BT##` ou `<BO>/R##/BT##` | |
| Règle | `<fonctionnalité>/VR##`, `/NR##`, `/BR##`, `/PC##`, `/MSG##` | DOR/BL/BO01/SEP10/VR01 |
| Événement | `<fonctionnalité>/EV##` | DOR/BL/BO01/SEP10/EV01 |

`<CF>` est le code de la fonction, `##` un numéro d'ordre sur deux chiffres. Sigles : **BL** *Business
Layer*, **CEP** *Core EndPoint*, **SEP** *Standard EndPoint*, **XEP** *eXtended EndPoint*, **BT**
*Background Task*, **EV** *Event*, **MSG** *Message*.

## Objets métier

Chaque objet métier a un code, sa classe Java, un intitulé, sa **clé d'affaires** et ses **capacités**.

- La **clé d'affaires** est toujours unique et non modifiable. Ce principe est décrit dans la spec du
  service de base et n'est pas répété dans les règles.
- Les **capacités** sont celles du service de base que l'objet porte : **DOC** documents, **CLS**
  classification, **STA** suivi de statut, **SEQ** génération du code, **IMP** import de données, **NOT**
  notes ; « — » s'il n'en porte aucune.
- Avec la capacité SEQ, le code est **saisi par l'utilisateur ou généré à partir de la séquence** : la
  génération n'est qu'une aide. On n'écrit qu'un code est toujours généré que si le système ne permet pas de
  le saisir.

La section d'un objet décrit sa clé d'affaires, ce qu'il porte et la façon dont les autres services le
référencent, puis :

- **Diagramme de classes**, centré sur l'objet, avec les seuls attributs utiles à sa compréhension, en
  premier lieu la clé d'affaires (notée `{clé d'affaires}`). Couleurs : l'objet en bleu, ses relations
  dépendantes en jaune, les objets d'autres fonctions ou services en gris, les domaines de valeur en vert.
  Le diagramme est aussi enregistré dans le fichier draw.io du service, une page par diagramme. Un objet
  déjà dessiné ailleurs renvoie à ce diagramme : « Voir le diagramme de classes de `<ref>` ».
- **Relations** : un tableau Ref / Nom / Java / Description / Capacités. Une relation entre deux objets du
  même service passe par l'identifiant (id) ; vers un objet d'un autre service, par sa clé d'affaires. Le
  code d'une relation est :
  - `<BO>/R##` si elle dépend de l'objet ;
  - le code de l'autre objet métier principal ;
  - « Capacité DOC », « Capacité NOT »… pour une capacité du service de base ;
  - le nom du service, pour un objet d'un autre service.
- **Cycle de vie**, si l'objet porte un statut : le diagramme d'états et un tableau Statut source / Statut
  cible / Conditions / Effets. L'historique des statuts est tenu par le service de base et n'est pas un
  effet. Sans statut : « Sans objet ».

## Fonctionnalités

Pour chaque objet métier, **toutes** les fonctionnalités métier, en quatre catégories :

| Catégorie | Code | Contenu |
|---|---|---|
| De base | CEP | l'import (01) et l'export (02) seulement ; les autres capacités (documents, notes, classification, génération du code) sont décrites dans la spec du service de base |
| Standards | SEP | les opérations CRUD et les changements de statut : 01 créer, 02 modifier, 03 supprimer ou désactiver, 04 consulter un élément ou ses objets dépendants, 05 rechercher, 10 changer de statut (variantes : 11, 12…). Une opération CRUD est toujours SEP, jamais XEP |
| Spécifiques | XEP | les extensions : ni CRUD, ni changement de statut |
| Non interactives | BT | la consommation d'un événement Kafka, ou une tâche planifiée |

Par objet, deux tableaux :

- **Vue d'ensemble** : Ref / Description, une ligne par fonctionnalité. Un court paragraphe peut suivre, par
  exemple pour dire où se trouve une fonctionnalité qu'on attendrait sur cet objet.
- **Spécificités** : Réf fonctionnalité / Réf règle / Description, dans l'ordre de la vue d'ensemble, puis
  par type de règle. Sans spécificité : « Aucune spécificité n'est décrite pour l'instant pour les
  fonctionnalités de cet objet. »

### Types de règles

| Code | Type |
|---|---|
| VR | règle de validation |
| NR | règle de normalisation |
| BR | règle métier |
| PC | postcondition |
| MSG | message |

### Règles de rédaction

- Ne pas reprendre ce que fait le service de base : rapport d'import, historique des statuts, mécanique des
  séquences, suppression des documents et des notes avec leur porteur, unicité et gel de la clé d'affaires,
  recherche et pagination génériques.
- Quand un traitement produit plus d'un changement, ajouter une postcondition par autre changement : objets
  créés, modifiés ou supprimés, soldes, statuts, événements publiés (topic, classe de l'événement, condition
  de publication).
- Ne décrire que ce que le système fait réellement ; ne pas décrire les validations de base déclarées par
  annotation.
- Une question encore ouverte se note dans un encadré **À valider**, à l'endroit qu'elle concerne.
