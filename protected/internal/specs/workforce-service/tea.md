---
title: "TEA — Équipes"
sidebar_label: "TEA — Équipes"
sidebar_position: 4
description: "Couche métier de la fonction TEA du service Main-d'œuvre : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# TEA — Équipes

Fonction du [service Main-d'œuvre (WFC)](./index.md).

## Vue d'ensemble

Une **équipe** regroupe des travailleurs sous un chef d'équipe ; un travailleur y est affecté depuis sa fiche
(WRK). Elle peut suivre un **profil d'équipe** (SKL), qui dit ce qu'elle doit savoir faire.

La **couverture** de l'équipe compare ce que le profil requiert avec ce que détiennent les travailleurs qui lui
sont affectés, quel que soit leur statut. Elle est calculée à chaque consultation, sans être enregistrée, et ne
se modifie pas : les exigences se modifient sur le profil.

L'équipe a un code saisi ou généré, se classe, porte des documents, s'importe, s'exporte et s'imprime ; la vue
de ses états est celle de la liste des équipes (`workforce.teams`). L'indicateur `teams` (privilège
`TEAM_READ`) donne le nombre d'équipes.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| TEA/BL/BO01 | `Team` | Équipe | code | DOC, SEQ, IMP, CLS |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### TEA/BL/BO01 — Équipe

L'équipe est identifiée par son code, saisi ou généré (préfixe TEA, cinq chiffres), et porte un nom unique.
Aucun autre service ne la référence.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SKL/BL/BO03 | Profil d'équipe | `Crew` | Profil suivi par l'équipe, s'il y en a un. | DOC, SEQ, IMP |
| WRK/BL/BO01 | Membres | `Worker` | Travailleurs affectés à l'équipe. | DOC, STA, IMP, CLS |
| WRK/BL/BO01 | Chef d'équipe | `Worker` | Travailleur désigné comme chef d'équipe, sans contrainte en base. | DOC, STA, IMP, CLS |
| Capacité CLS | Classement | `ClassificationRef` | Classements de l'équipe et valeurs d'attributs (service de base, CLS). | — |
| Capacité DOC | Documents | — | Documents de l'équipe, par exemple sa charte (service de base, DOC). | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; celles des autres capacités (documents, notes, classification, génération du
code) sont décrites dans le service de base. Les spécificités portent les règles propres à ces
fonctionnalités.

### TEA/BL/BO01 — Équipe

#### Vue d'ensemble

| Ref | Description |
|---|---|
| TEA/BL/BO01/CEP01 | Importer des équipes. |
| TEA/BL/BO01/CEP02 | Exporter la liste des équipes, avec au choix leurs membres. |
| TEA/BL/BO01/SEP01 | Créer une équipe. |
| TEA/BL/BO01/SEP02 | Modifier une équipe. |
| TEA/BL/BO01/SEP03 | Supprimer une équipe. |
| TEA/BL/BO01/SEP04 | Consulter une équipe. |
| TEA/BL/BO01/SEP05 | Rechercher des équipes. |
| TEA/BL/BO01/XEP01 | Désigner le chef d'une équipe. |
| TEA/BL/BO01/XEP02 | Consulter la couverture des qualifications d'une équipe. |
| TEA/BL/BO01/XEP03 | Consulter la couverture des certifications d'une équipe. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| TEA/BL/BO01/SEP01, SEP02 | SKL/BL/BO01/SEP01/VR01 | Règle d'unicité du nom, appliquée aux équipes. |
| TEA/BL/BO01/SEP01, SEP02 | TEA/BL/BO01/SEP01/VR01 | Le profil d'équipe, s'il est indiqué, doit exister. |
| TEA/BL/BO01/SEP02 | TEA/BL/BO01/SEP02/NR01 | Un profil absent de la demande détache l'équipe de son profil. |
| TEA/BL/BO01/SEP05 | TEA/BL/BO01/SEP05/NR01 | La liste des équipes se filtre par classification et par valeur d'attribut de classification (service de base, CLS). |
| TEA/BL/BO01/CEP01 | TEA/BL/BO01/CEP01/NR01 | Le code identifie la ligne ; le nom est obligatoire. Le profil est désigné par son code ; une cellule vide détache l'équipe de son profil, y compris en mise à jour. Le chef d'équipe n'est pas une colonne. Une mise à jour garde les classements et les valeurs d'attributs de l'équipe. |
| TEA/BL/BO01/CEP01 | TEA/BL/BO01/CEP01/MSG01 | `error.import.noMatch.crew` : « `{0}` « `{1}` » ne correspond à aucun corps de métier ». |
| TEA/BL/BO01/XEP01 | TEA/BL/BO01/XEP01/NR01 | Le chef d'équipe est un travailleur ; une équipe n'en a qu'un, le dernier désigné. |
| TEA/BL/BO01/XEP02 | TEA/BL/BO01/XEP02/NR01 | Pour chaque qualification requise par le profil, la couverture donne le nombre minimal, le nombre de membres qui la détiennent et si le minimum est atteint. Une qualification détenue mais non requise n'apparaît pas. Les lignes sont triées par nom. |
| TEA/BL/BO01/XEP03 | TEA/BL/BO01/XEP03/NR01 | Pour chaque certification requise par le profil, la couverture donne le nombre de membres qui la détiennent en cours de validité et le nombre de ceux dont elle a expiré (WRK/BL/BO01/R01/SEP04/NR01). La certification est couverte dès qu'un membre la détient en cours de validité. Les lignes sont triées par nom. |
| TEA/BL/BO01/XEP02, XEP03 | TEA/BL/BO01/XEP02/NR02 | Une équipe sans profil d'équipe ne requiert rien : sa couverture est vide. |

:::warning[À valider]

- Le chef d'équipe désigné n'est pas vérifié (existence, appartenance à l'équipe, statut) et le reste s'il
  quitte l'équipe ; la suppression d'une équipe qui a des membres n'est refusée que par la base de données,
  sans message propre ; la couverture compte les membres de tout statut. Faut-il des règles ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| TEA/BL/BO01/SEP03 | TEA/BL/BO01/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'une équipe, y compris par import. Le service Plateforme le consomme et supprime les documents de l'équipe. |
