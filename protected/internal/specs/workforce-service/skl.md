---
title: "SKL — Compétences"
sidebar_label: "SKL — Compétences"
sidebar_position: 2
description: "Couche métier de la fonction SKL du service Main-d'œuvre : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# SKL — Compétences

Fonction du [service Main-d'œuvre (WFC)](./index.md).

## Vue d'ensemble

La fonction tient trois catalogues. Une **qualification** est une compétence que l'organisation reconnaît à un
travailleur, par exemple une habilitation interne à intervenir sur une installation. Une **certification** est
attestée par une autorité extérieure et peut expirer. Un **profil d'équipe** énonce ce qu'une équipe d'un
certain type doit savoir faire ; chaque équipe peut suivre un profil, au regard duquel sa couverture est
mesurée (TEA).

Ce sont des entrées de référentiel : ce qu'un travailleur détient est tenu sur le travailleur (WRK). Les trois
objets ont un code saisi ou généré, portent des documents, s'importent et s'exportent.

Deux indicateurs portent sur les certifications détenues (privilège `QUALIFICATION_READ`) :
`certifications_expiring_30d`, le nombre de certifications détenues qui expirent dans les 30 jours, et
`certifications_expired`, le nombre de certifications expirées détenues par un travailleur actif.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| SKL/BL/BO01 | `Qualification` | Qualification | code | DOC, SEQ, IMP |
| SKL/BL/BO02 | `Certification` | Certification | code | DOC, SEQ, IMP |
| SKL/BL/BO03 | `Crew` | Profil d'équipe | code | DOC, SEQ, IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### SKL/BL/BO01 — Qualification

La qualification est identifiée par son code, saisi ou généré (préfixe QUA, cinq chiffres), et porte un nom
unique. Aucun autre service ne la référence.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SKL/BL/BO03/R01 | Qualification requise | `CrewQualification` | Profils d'équipe qui requièrent la qualification, avec leur nombre minimal. | — |
| WRK/BL/BO01/R02 | Qualification détenue | — | Travailleurs qui détiennent la qualification. | — |
| Capacité DOC | Documents | — | Documents de la qualification, par exemple son programme de formation (service de base, DOC). | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SKL/BL/BO02 — Certification

La certification est identifiée par son code, saisi ou généré (préfixe CRT, cinq chiffres), et porte un nom
unique, par exemple « Habilitation électrique B2V ». L'autorité, les dates et le numéro du certificat sont
propres à chaque titulaire et tenus sur la certification détenue (WRK/BL/BO01/R01).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SKL/BL/BO03/R02 | Certification requise | — | Profils d'équipe qui requièrent la certification. | — |
| WRK/BL/BO01/R01 | Certification détenue | `WorkerCertification` | Travailleurs qui détiennent la certification, avec leurs pièces. | — |
| Capacité DOC | Documents | — | Documents de la certification, par exemple le référentiel de l'organisme (service de base, DOC). | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### SKL/BL/BO03 — Profil d'équipe

Le profil d'équipe est identifié par son code, saisi ou généré (préfixe CRW, cinq chiffres), et porte un nom
unique. Ses exigences sont toujours rendues avec lui.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SKL/BL/BO03/R01 | Qualification requise | `CrewQualification` | Qualification requise par le profil, avec le nombre minimal de membres de l'équipe qui doivent la détenir. Unique par couple profil-qualification. | — |
| SKL/BL/BO03/R02 | Certification requise | — | Certification requise par le profil. Simple lien, sans nombre minimal. | — |
| TEA/BL/BO01 | Équipe | `Team` | Équipes qui suivent le profil. | DOC, SEQ, IMP, CLS |
| Capacité DOC | Documents | — | Documents du profil, par exemple un mode opératoire (service de base, DOC). | — |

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

### SKL/BL/BO01 — Qualification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SKL/BL/BO01/CEP01 | Importer des qualifications. |
| SKL/BL/BO01/CEP02 | Exporter la liste des qualifications. |
| SKL/BL/BO01/SEP01 | Créer une qualification. |
| SKL/BL/BO01/SEP02 | Modifier le nom et la description d'une qualification. |
| SKL/BL/BO01/SEP03 | Supprimer une qualification. |
| SKL/BL/BO01/SEP04 | Consulter une qualification. |
| SKL/BL/BO01/SEP05 | Rechercher des qualifications. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SKL/BL/BO01/SEP01, SEP02 | SKL/BL/BO01/SEP01/VR01 | Le nom doit être unique parmi les enregistrements du même type. En modification, il n'est revérifié que s'il change. Cette règle s'applique aussi aux certifications, aux profils d'équipe et aux équipes. |
| SKL/BL/BO01/SEP01, SEP02 | SKL/BL/BO01/SEP01/MSG01 | `error.alreadyExists.name` : « `{0}` : ce nom existe déjà (`{1}`) ». |
| SKL/BL/BO01/SEP03 | SKL/BL/BO01/SEP03/VR01 | La suppression d'une qualification détenue par un travailleur ou requise par un profil d'équipe est refusée. |
| SKL/BL/BO01/SEP03 | SKL/BL/BO01/SEP03/MSG01 | `error.inUse` : « Suppression impossible de `{0}` : au moins un enregistrement de type `{1}` y fait encore référence ». |
| SKL/BL/BO01/CEP01 | SKL/BL/BO01/CEP01/NR01 | Le code identifie la ligne ; le nom est obligatoire. Une ligne suit les mêmes règles que la saisie à l'écran, dont SKL/BL/BO01/SEP03/VR01 pour une suppression. Les travailleurs qui détiennent la qualification ne sont pas une colonne : on les affecte depuis la fiche du travailleur. |

### SKL/BL/BO02 — Certification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SKL/BL/BO02/CEP01 | Importer des certifications. |
| SKL/BL/BO02/CEP02 | Exporter la liste des certifications. |
| SKL/BL/BO02/SEP01 | Créer une certification. |
| SKL/BL/BO02/SEP02 | Modifier le nom et la description d'une certification. |
| SKL/BL/BO02/SEP03 | Supprimer une certification. |
| SKL/BL/BO02/SEP04 | Consulter une certification. |
| SKL/BL/BO02/SEP05 | Rechercher des certifications. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SKL/BL/BO02/SEP01, SEP02 | SKL/BL/BO01/SEP01/VR01 | Règle d'unicité du nom, appliquée aux certifications. |
| SKL/BL/BO02/SEP03 | SKL/BL/BO02/SEP03/VR01 | La suppression d'une certification détenue par un travailleur ou requise par un profil d'équipe est refusée, pour préserver les certifications détenues, leurs dates et leurs numéros (message SKL/BL/BO01/SEP03/MSG01). |
| SKL/BL/BO02/CEP01 | SKL/BL/BO02/CEP01/NR01 | Le code identifie la ligne ; le nom est obligatoire. L'autorité, les dates et le numéro du certificat ne sont pas des colonnes : ils sont saisis sur la fiche de chaque travailleur titulaire. |

### SKL/BL/BO03 — Profil d'équipe

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SKL/BL/BO03/CEP01 | Importer des profils d'équipe. |
| SKL/BL/BO03/CEP02 | Exporter la liste des profils d'équipe, avec leurs qualifications et leurs certifications requises. |
| SKL/BL/BO03/SEP01 | Créer un profil d'équipe. |
| SKL/BL/BO03/SEP02 | Modifier le nom et la description d'un profil d'équipe. |
| SKL/BL/BO03/SEP03 | Supprimer un profil d'équipe. |
| SKL/BL/BO03/SEP04 | Consulter un profil d'équipe, avec ses exigences. |
| SKL/BL/BO03/SEP05 | Rechercher des profils d'équipe. |
| SKL/BL/BO03/R01/SEP01 | Définir une qualification requise : l'ajouter au profil avec son nombre minimal, ou modifier ce nombre. |
| SKL/BL/BO03/R01/SEP03 | Retirer une qualification requise. |
| SKL/BL/BO03/R01/SEP04 | Consulter les qualifications requises d'un profil. |
| SKL/BL/BO03/R02/SEP01 | Ajouter une certification requise. |
| SKL/BL/BO03/R02/SEP03 | Retirer une certification requise. |
| SKL/BL/BO03/R02/SEP04 | Consulter les certifications requises d'un profil. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SKL/BL/BO03/SEP01, SEP02 | SKL/BL/BO01/SEP01/VR01 | Règle d'unicité du nom, appliquée aux profils d'équipe. |
| SKL/BL/BO03/SEP02 | SKL/BL/BO03/SEP02/NR01 | La modification du profil ne touche pas à ses exigences : elles s'ajoutent, se modifient et se retirent une à une (R01, R02). |
| SKL/BL/BO03/SEP03 | SKL/BL/BO03/SEP03/VR01 | La suppression d'un profil suivi par une équipe est refusée, pour que l'équipe garde sa couverture (message SKL/BL/BO01/SEP03/MSG01). |
| SKL/BL/BO03/SEP03 | SKL/BL/BO03/SEP03/PC01 | La suppression du profil emporte ses qualifications et ses certifications requises. |
| SKL/BL/BO03/R01/SEP01 | SKL/BL/BO03/R01/SEP01/NR01 | Si le profil requiert déjà la qualification, seul son nombre minimal est modifié ; sinon elle doit exister et elle est ajoutée. |
| SKL/BL/BO03/R01/SEP01 | SKL/BL/BO03/R01/SEP01/BR01 | Le nombre minimal est le nombre de membres de l'équipe qui doivent détenir la qualification. Zéro signifie « souhaitée, sans minimum » : l'exigence est alors toujours satisfaite. |
| SKL/BL/BO03/R01/SEP03, R02/SEP03 | SKL/BL/BO03/R01/SEP03/VR01 | La qualification ou la certification retirée doit être requise par le profil ; sinon la demande est refusée comme introuvable. |
| SKL/BL/BO03/R01/SEP04, R02/SEP04 | SKL/BL/BO03/R01/SEP04/NR01 | Les exigences sont rendues triées par nom de la qualification ou de la certification. |
| SKL/BL/BO03/R02/SEP01 | SKL/BL/BO03/R02/SEP01/NR01 | La certification doit exister. Ajouter une certification déjà requise ne change rien et n'est pas une erreur. |
| SKL/BL/BO03/CEP01 | SKL/BL/BO03/CEP01/NR01 | Le code identifie la ligne ; le nom est obligatoire. Les exigences ne sont pas des colonnes : une mise à jour par import les laisse inchangées, et on les ajoute depuis la fiche du profil après avoir importé les deux catalogues. Une suppression suit SKL/BL/BO03/SEP03/VR01. |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| SKL/BL/BO01/SEP03 | SKL/BL/BO01/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'une qualification, y compris par import. Le service Plateforme le consomme et supprime les documents de l'objet. |
| SKL/BL/BO02/SEP03 | SKL/BL/BO02/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'une certification, comme SKL/BL/BO01/SEP03/EV01. |
| SKL/BL/BO03/SEP03 | SKL/BL/BO03/SEP03/EV01 | `platform.carrier.deleted` : publié à la suppression d'un profil d'équipe, comme SKL/BL/BO01/SEP03/EV01. |
