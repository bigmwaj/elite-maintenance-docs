---
title: "CSY — Systèmes de classification"
sidebar_label: "CSY — Systèmes de classification"
sidebar_position: 7
description: "Couche métier de la fonction CSY du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# CSY — Systèmes de classification

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Systèmes de classification conçoit les **systèmes de classification**, leurs **classifications**
et les **attributs** qu'elles définissent, les traduit et les désactive. Un système est une hiérarchie offerte
à tous les types d'enregistrements classables de la plateforme : par exemple une classification technique des
équipements et une classification comptable. Le classement d'un enregistrement, le contrôle de ses valeurs et
la recherche par classification sont décrits dans la fonction CLS du service de base.

Les classifications d'un système forment un arbre. Un code de classification est unique **sous son parent** ;
une classification est donc désignée par le code de son système et son **chemin de codes**, de la racine à
elle (`POMPES/CENTRIFUGES`), dont le premier segment est la **racine**. Un enregistrement tient au plus une
classification par racine : il peut être classé dans plusieurs branches d'un même système et dans plusieurs
systèmes. Comme les enregistrements de tous les services conservent ces clés, elles sont figées, et un système
ou une classification se désactivent sans jamais se supprimer : un chemin enregistré reste valable.

Chaque classification définit des **attributs**, que ses descendantes héritent. Un enregistrement conserve une
valeur par (système, racine, code d'attribut) ; les branches ne sont jamais fusionnées : un même code
d'attribut dans deux branches donne deux champs et deux valeurs. Le service Plateforme **résout** les
classifications pour les autres services et pour l'application web, et en donne les libellés. La lecture
exige `CLASSIFICATION_READ`, que détient le rôle STD-CORE_USER ; la conception exige `CLASSIFICATION_WRITE`.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| — | — | Aucun domaine de valeur propre à cette fonction. |

Les types de saisie et de donnée d'un attribut défini sur une classification sont ceux du service de base :
CLS/BL/VD01 et CLS/BL/VD02.

Spécification des domaines de valeur : sans objet.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| CSY/BL/BO01 | `ClassificationSystem` | Système de classification | code | SEQ, IMP |
| CSY/BL/BO02 | `Classification` | Classification | (code du système, chemin de codes) | SEQ |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

Les classifications, leurs attributs et leurs options s'importent par le classeur des systèmes de
classification (CSY/BL/BO01/CEP01).

### CSY/BL/BO01 — Système de classification

Le système de classification est identifié par son code, saisi par l'utilisateur ou généré à partir de la
séquence CSY ; les enregistrements classés de tous les services le référencent par ce code. Son nom et sa
documentation sont ceux du concepteur, jamais montrés aux utilisateurs, qui lisent son titre et sa
description traduits. Un ordre d'affichage range les systèmes dans les listes.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| CSY/BL/BO02 | Classification | `Classification` | Classifications du système, en arbre ; une classification appartient à un seul système, pour toujours. | SEQ |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description du système, par langue. | — |
| Services de domaine | Classement d'un enregistrement | `ClassificationRef` | Classement d'un enregistrement (CLS/BL/BO01 du service de base), qui conserve le code du système, le chemin et la racine de la classification, et une copie de son libellé. | CLS |

#### Cycle de vie

Sans objet : le système ne porte pas de statut ; il est actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### CSY/BL/BO02 — Classification

La classification est un nœud de l'arbre d'un système. Son code est saisi par l'utilisateur ou généré à partir
de la séquence CLS. Son système, son parent et son code sont figés : elle ne change jamais de place. Son nom et
sa documentation sont ceux du concepteur ; son titre et sa description sont traduits.

Un attribut est de l'une de deux sortes : **fondé sur un modèle** de la bibliothèque (CFG/BL/BO01), dont il
lit la définition, ou **défini sur la classification**, avec sa propre définition. Dans les deux cas il a son
propre **code**, sous lequel les enregistrements conservent leur valeur.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| CSY/BL/BO02/R01 | Attribut de classification | `ClassificationAttribute` | Attribut défini par la classification et hérité par ses descendantes. Son code, sa sorte, son modèle et, sans modèle, ses deux types sont figés. Il disparaît avec la classification. | — |
| CSY/BL/BO02/R02 | Option d'attribut | `ClassificationAttributeOption` | Option d'un attribut défini sur la classification, de type SELECT ou MULTISELECT ; sa valeur est figée, son libellé et sa description sont traduits. | — |
| CSY/BL/BO02 | Classification parente | `parentId` | Parent dans le même système, fixé à la création ; une racine n'en a pas. | — |
| CSY/BL/BO01 | Système de classification | `ClassificationSystem` | Système auquel la classification appartient. | SEQ, IMP |
| CFG/BL/BO01 | Modèle d'attribut | `AttributeTemplate` | Modèle d'un attribut fondé sur un modèle, qui en prend la définition et les options ; sa suppression est refusée tant qu'il est attaché. | IMP |
| CFG/BL/BO02 | Domaine de plateforme | `PlatformDomain` | Domaine personnalisé (CUSTOM) dont les valeurs actives sont les options d'un attribut SELECT ou MULTISELECT défini sur la classification, à la place d'options propres. | IMP |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description de la classification, de chaque attribut défini sur elle et de chacune de leurs options. | — |
| Services de domaine | Classement et valeurs d'un enregistrement | `ClassificationRef`, `AttributeValue` | L'enregistrement classé conserve (système, chemin, racine), le libellé de la branche et une valeur par (système, racine, code d'attribut) (CLS/BL/BO01 et CLS/BL/BO01/R01 du service de base). | CLS |

#### Cycle de vie

Sans objet : la classification ne porte pas de statut ; elle est active ou inactive.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### CSY/BL/BO01 — Système de classification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| CSY/BL/BO01/CEP01 | Importer des systèmes de classification, avec leurs classifications, leurs attributs et les options de leurs attributs. |
| CSY/BL/BO01/SEP01 | Créer un système de classification, avec ses traductions. |
| CSY/BL/BO01/SEP02 | Modifier un système de classification. |
| CSY/BL/BO01/SEP03 | Désactiver un système de classification. |
| CSY/BL/BO01/SEP04 | Consulter un système de classification. |
| CSY/BL/BO01/SEP05 | Rechercher des systèmes de classification. |

Les systèmes ne s'exportent pas et n'ont pas de requêtes enregistrées.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/NR01 | Onglet Classification System, clé Code : Name, Documentation, Sort Order, Active et traductions (CFG/BL/NR01). Un ordre ou une activité vides gardent la valeur enregistrée. Une ligne de suppression désactive le système (CSY/BL/BO01/SEP03). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/NR02 | Onglet Classification, clé (System Code, Parent Path, Code), Parent Path étant le chemin du parent, vide pour une racine : Name, Documentation, Active et traductions. Les lignes sont lues dans l'ordre du fichier : un parent doit précéder ses enfants. Une création n'attache aucun attribut ; une modification laisse à la classification les attributs qu'elle détient. Une ligne de suppression désactive la classification (CSY/BL/BO02/SEP03). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/NR03 | Onglet Classification Attribute, clé (System Code, Classification Path, Attribute Code). Avec un Template Code, la ligne est un attribut fondé sur ce modèle dont seuls Required et Default Value sont lus. Sans Template Code, elle définit l'attribut par Name, Input Type, Attribute Type, Min Value, Max Value et ses traductions ; à la création seulement, Options (valeurs séparées par des virgules) donne ses premières options, les suivantes venant de l'onglet Classification Attribute Option. Chaque ligne ajoute un attribut à la classification ou met à jour celui de même code (CFG/BL/NR02), sous les règles de CSY/BL/BO02/SEP02 ; une ligne de suppression l'enlève. |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/NR04 | Onglet Classification Attribute Option, clé (System Code, Classification Path, Attribute Code, Value) : Label, Description et traductions, pour un attribut défini sur la classification dont le type de saisie propose une liste. Chaque ligne ajoute une option ou met à jour celle de même valeur ; une ligne de suppression l'enlève. |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/NR05 | Onglet Classification Attribute, colonne Platform Domain Code : sans Template Code, elle désigne le domaine personnalisé d'où viennent les options d'un attribut SELECT ou MULTISELECT (CSY/BL/BO02/SEP01/VR07), et la colonne Options est alors ignorée. Une cellule vide fait de l'attribut un attribut à options propres : il garde celles qu'il a ou, s'il prenait celles d'un domaine, reçoit ses premières options de la colonne Options. |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/VR01 | Une option ne peut pas être importée sur un attribut fondé sur un modèle (CSY/BL/BO01/CEP01/MSG05), sur un attribut dont le type de saisie ne propose pas de liste (CFG/BL/BO01/CEP01/MSG01), ni sur un attribut qui prend ses options d'un domaine personnalisé (CSY/BL/BO02/SEP01/MSG08). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/MSG01 | « `{0}` '`{1}`' ne correspond à aucun système de classification » (`error.platform.import.noMatch.classificationSystem`). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/MSG02 | « `{0}` '`{1}`' ne correspond à aucune classification » (`error.platform.import.noMatch.classification`). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/MSG03 | « `{0}` '`{1}`' ne correspond à aucun modèle d'attribut » (`error.platform.import.noMatch.attributeTemplate`). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/MSG04 | « `{0}` '`{1}`' ne correspond à aucun attribut de cette classification » (`error.platform.import.noMatch.classificationAttribute`). |
| CSY/BL/BO01/CEP01 | CSY/BL/BO01/CEP01/MSG05 | « `{0}` '`{1}`' prend ses options du modèle `{2}` : importez-les dans l'onglet Attribute Template Option » (`error.platform.import.optionsFromTemplate`). |
| CSY/BL/BO01/SEP01 | CSY/BL/BO01/SEP01/NR01 | Le code est débarrassé de ses espaces de début et de fin. Sans ordre indiqué, le système prend l'ordre 0 ; sans activité indiquée, il est créé actif. |
| CSY/BL/BO01/SEP02 | CSY/BL/BO01/SEP02/NR01 | Le code reste celui de la création. Un ordre ou une activité non indiqués restent inchangés ; le nom, la documentation et les traductions prennent les valeurs reçues. |
| CSY/BL/BO01/SEP03 | CSY/BL/BO01/SEP03/NR01 | Le système est désactivé sans autre contrôle et ses classifications ne changent pas : elles ne sont pas proposées au classement, mais celles qu'un enregistrement détient déjà restent valables (CLS/BL/VR04 du service de base). Le réactiver est une modification (SEP02). |
| CSY/BL/BO01/SEP05 | CSY/BL/BO01/SEP05/NR01 | Par défaut, la liste est triée par ordre d'affichage puis par code. |

### CSY/BL/BO02 — Classification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| CSY/BL/BO02/SEP01 | Créer une classification, racine ou sous un parent, avec ses attributs et ses traductions. |
| CSY/BL/BO02/SEP02 | Modifier une classification et ses attributs. |
| CSY/BL/BO02/SEP03 | Désactiver une classification. |
| CSY/BL/BO02/SEP04 | Consulter une classification, avec ses propres attributs. |
| CSY/BL/BO02/SEP05 | Rechercher des classifications. |
| CSY/BL/BO02/XEP01 | Lister les enfants directs d'une classification, ou les racines d'un système. |
| CSY/BL/BO02/XEP02 | Lister ce qu'il faut pour afficher l'arbre d'un système ouvert jusqu'à une classification. |
| CSY/BL/BO02/XEP03 | Consulter une classification et tous ses ancêtres, racine d'abord : son fil d'Ariane. |
| CSY/BL/BO02/XEP04 | Consulter les attributs qu'aurait un enregistrement classé dans cette seule classification, hérités compris. |
| CSY/BL/BO02/XEP05 | Résoudre les classifications d'un enregistrement, désignées par (système, chemin), et lister les attributs de chaque branche. |
| CSY/BL/BO02/XEP06 | Donner les libellés de classifications désignées par (système, chemin) : ce que les enregistrements classés conservent. |

Les attributs (CSY/BL/BO02/R01) et leurs options (CSY/BL/BO02/R02) n'ont pas de fonctionnalité propre : ils
sont enregistrés avec la classification. L'application web, qui les édite dans une fenêtre à part, renvoie la
classification entière.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/VR01 | Le système doit exister. Le parent, s'il est indiqué, doit exister et appartenir au même système (CSY/BL/BO02/SEP01/MSG01). |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/VR02 | Le code ne doit pas contenir « `/` », le séparateur des chemins (CSY/BL/BO02/SEP01/MSG02). |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/VR03 | Le code doit être libre sous le parent (parmi les racines du système pour une racine) ; sinon le refus cite le système et le chemin du parent (CSY/BL/BO02/SEP01/MSG03). |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/NR01 | Le code est débarrassé de ses espaces de début et de fin. Le chemin est celui du parent suivi de « `/` » et du code, ou le code seul pour une racine ; il est calculé une fois, à la création. Sans activité indiquée, la classification est créée active. |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/PC01 | Tout est contrôlé avant l'unique écriture : un attribut refusé ne laisse aucune trace de la classification. |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/VR04 | Chaque attribut doit avoir un code : celui de la demande, sinon, pour un attribut fondé sur un modèle, le code du modèle ; un attribut défini sur la classification sans code est refusé (CSY/BL/BO02/SEP01/MSG04). Le modèle désigné doit exister. Un attribut sans modèle doit avoir un nom, un type de saisie et un type de donnée (CSY/BL/BO02/SEP01/MSG05) et respecter les règles d'un modèle (CFG/BL/BO01/SEP01/VR01, VR02). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/VR05 | Un code d'attribut ne peut figurer qu'une fois dans la demande (CSY/BL/BO02/SEP01/MSG06). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/VR06 | Un code d'attribut figure au plus une fois sur tout chemin de la racine à une feuille : aucun ancêtre ni aucun descendant de la classification ne doit définir un attribut de même code (CSY/BL/BO02/SEP01/MSG07). Un enregistrement hérite ainsi chaque attribut d'une branche une seule fois. |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/NR02 | La liste d'attributs reçue se substitue en bloc à celle de la classification, les attributs étant rapprochés par leur code : un attribut déjà enregistré est mis à jour en place et garde ses traductions, un attribut absent de la demande disparaît, un attribut inconnu est ajouté. Leur position est leur ordre dans la demande ; une valeur par défaut vide n'est pas conservée. |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/NR03 | Un attribut fondé sur un modèle n'enregistre que « obligatoire », la valeur par défaut et la position ; sa définition est celle du modèle, lue à chaque usage (CFG/BL/BO01/SEP02/PC01). Un attribut défini sur la classification garde ses bornes et ses options selon ses types (CFG/BL/BO01/SEP01/NR01) ; ses options sont rapprochées par leur valeur (CFG/BL/BO01/SEP01/NR02) ; ses traductions et celles de ses options prennent les valeurs reçues. |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/VR07 | Un attribut défini sur la classification peut désigner un domaine personnalisé à la place d'options ; le domaine doit exister, sinon il est introuvable, et être personnalisé : un domaine système est refusé (CFG/BL/BO01/SEP01/MSG07). Seul un attribut SELECT ou MULTISELECT peut en désigner un (CSY/BL/BO02/SEP01/MSG09), et sans lister d'options (CSY/BL/BO02/SEP01/MSG08) ; le domaine doit convenir au type de donnée (CFG/BL/BO01/SEP01/VR05) et ses valeurs actives sont contrôlées comme des options (CFG/BL/BO01/SEP01/VR01). Pour un attribut fondé sur un modèle, le domaine reçu est ignoré : il prend la source d'options de son modèle. |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/NR04 | Un attribut qui désigne un domaine n'enregistre aucune option propre : celles qu'il avait disparaissent, et ses options sont, à chaque lecture, les valeurs actives du domaine (CFG/BL/BO01/SEP01/NR03). Les réponses donnent le code du domaine : celui de l'attribut, ou celui de son modèle. |
| CSY/BL/BO02/SEP02 | CSY/BL/BO02/SEP02/NR01 | Le système, le parent et le code restent ceux de la création. Une activité non indiquée reste inchangée ; le nom, la documentation et les traductions prennent les valeurs reçues. |
| CSY/BL/BO02/SEP02 | CSY/BL/BO02/SEP02/VR01 | Un attribut existant garde sa sorte et son modèle : passer d'un modèle à une définition propre, ou d'un modèle à un autre, est refusé (CSY/BL/BO02/SEP02/MSG01). Un attribut défini sur la classification garde ses deux types (CFG/BL/BO01/SEP02/MSG01). |
| CSY/BL/BO02/SEP03 | CSY/BL/BO02/SEP03/VR01 | La désactivation est refusée tant que la classification a un enfant actif (CSY/BL/BO02/SEP03/MSG01) : une branche désactivée ne cache jamais un nœud encore proposé. |
| CSY/BL/BO02/SEP03 | CSY/BL/BO02/SEP03/NR01 | Une classification désactivée n'est pas proposée au classement, mais les enregistrements qui la détiennent la gardent (CLS/BL/VR04 du service de base). La réactiver est une modification (SEP02). |
| CSY/BL/BO02/SEP05 | CSY/BL/BO02/SEP05/NR01 | Par défaut, la liste est triée par code ; chaque classification indique si elle a des enfants. |
| CSY/BL/BO02/XEP01 | CSY/BL/BO02/XEP01/NR01 | Sans parent indiqué, la liste rend les racines du système. Elle est complète, triée par code, et comprend les classifications inactives ; chacune indique si elle a des enfants. |
| CSY/BL/BO02/XEP02 | CSY/BL/BO02/XEP02/NR01 | La liste est à plat, triée par code : les racines du système et les enfants de chaque ancêtre de la classification choisie ; chaque élément porte son parent, à partir duquel l'écran construit l'arbre. Sans classification choisie, ou si elle n'existe pas, seules les racines sont rendues. |
| CSY/BL/BO02/XEP03 | CSY/BL/BO02/XEP03/NR01 | La liste va de la racine à la classification ; une classification inconnue est introuvable. |
| CSY/BL/BO02/XEP04 | CSY/BL/BO02/XEP04/NR01 | La réponse est celle de CSY/BL/BO02/XEP05 pour la seule référence (système de la classification, chemin). |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/VR01 | Chaque référence s'écrit `SYSTÈME:CHEMIN` ; une référence sans « `:` », avec une partie vide ou un chemin mal formé est refusée (CSY/BL/BO02/XEP05/MSG01). |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/VR02 | Deux références d'un même système et d'une même racine sont refusées (CSY/BL/BO02/XEP05/MSG02). |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/VR03 | Chaque référence doit désigner une classification existante ; sinon elle est introuvable. |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/BR01 | Pour chaque référence, dans l'ordre reçu, la réponse donne la classification résolue, avec ses traductions et un indicateur actif qui vaut vrai seulement si la classification et son système sont actifs ; puis, de la racine à la classification, les attributs de chaque nœud dans l'ordre de leur position, chacun avec sa définition complète et la classification qui le définit. Rien n'est fusionné entre branches. Sans référence, la réponse est vide. |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/BR02 | Les options d'un attribut qui les prend d'un domaine personnalisé, le sien ou celui de son modèle, sont les valeurs actives du domaine au moment de la résolution, dans l'ordre de la liste. |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/NR01 | Les services de domaine demandent la résolution avec le jeton de l'utilisateur lorsque le classement ou les valeurs d'un enregistrement changent (CLS/BL/ED01 du service de base). Les classifications et les systèmes inactifs sont résolus comme les autres : c'est à l'appelant d'appliquer l'indicateur actif (CLS/BL/VR04 du service de base). |
| CSY/BL/BO02/XEP06 | CSY/BL/BO02/XEP06/VR01 | Les références s'écrivent comme en CSY/BL/BO02/XEP05/VR01 ; une référence mal formée est refusée (CSY/BL/BO02/XEP05/MSG01). Deux références d'une même racine sont acceptées. |
| CSY/BL/BO02/XEP06 | CSY/BL/BO02/XEP06/BR01 | Pour chaque référence résolue, dans l'ordre reçu, la réponse donne le nom et les traductions du système, puis, de la racine à la classification, ceux de chaque nœud, avec un indicateur actif qui vaut vrai seulement si le système et chaque nœud du chemin sont actifs. Sans référence, la réponse est vide. |
| CSY/BL/BO02/XEP06 | CSY/BL/BO02/XEP06/NR01 | Le libellé est un ornement : une référence dont le système ou un nœud du chemin est inconnu est omise de la réponse, sans erreur. |
| CSY/BL/BO02/XEP06 | CSY/BL/BO02/XEP06/ED01 | Les services de domaine demandent les libellés avec le jeton de l'utilisateur, par lots de 50 références, lorsqu'un enregistrement est enregistré avec une branche qu'il ne détenait pas ou sans libellé (fonction CLS du service de base) ; un échec de l'appel laisse la branche sans libellé, sans faire échouer l'enregistrement. Les contacts et les utilisateurs, classés dans le service Plateforme, sont résolus et libellés sur place. |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/MSG01 | « La classification parente doit appartenir au même système (`{0}`) » (`error.classification.parentMismatch`). |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/MSG02 | « Un code de classification ne peut pas contenir « `/` » : `{0}` » (`error.classification.codeHasSeparator`). |
| CSY/BL/BO02/SEP01 | CSY/BL/BO02/SEP01/MSG03 | « Une classification de code `{0}` existe déjà sous `{1}` » (`error.classification.alreadyExists`). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/MSG04 | « Un attribut défini sur la classification doit avoir un code » (`error.classification.attributeCodeRequired`). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/MSG05 | « L'attribut `{0}` doit avoir un modèle, ou un nom, un type de saisie et un type d'attribut » (`error.classification.attributeDefinitionIncomplete`). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/MSG06 | « L'attribut `{0}` est listé plus d'une fois » (`error.classification.attributeListedTwice`). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/MSG07 | « L'attribut `{0}` est déjà défini sur cette branche de la hiérarchie » (`error.classification.attributeInherited`). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/MSG08 | « L'attribut `{0}` prend ses options d'un domaine plateforme ou liste les siennes, pas les deux » (`error.platform.classificationAttribute.optionsAndDomain`). |
| CSY/BL/BO02/SEP01, SEP02 | CSY/BL/BO02/SEP01/MSG09 | « L'attribut `{0}` ne peut prendre ses options d'un domaine plateforme qu'en SELECT ou MULTISELECT » (`error.platform.classificationAttribute.domainNeedsOptionInput`). |
| CSY/BL/BO02/SEP02 | CSY/BL/BO02/SEP02/MSG01 | « L'attribut `{0}` ne peut pas passer d'un modèle à une définition propre une fois créé » (`error.classification.attributeSourceChanged`). |
| CSY/BL/BO02/SEP03 | CSY/BL/BO02/SEP03/MSG01 | « Impossible de désactiver une classification qui a des classifications enfants actives » (`error.classification.hasChildren`). |
| CSY/BL/BO02/XEP05, XEP06 | CSY/BL/BO02/XEP05/MSG01 | « Référence de classification invalide : `{0}` » (`error.classification.invalidReference`). |
| CSY/BL/BO02/XEP05 | CSY/BL/BO02/XEP05/MSG02 | « Une seule classification par racine peut être choisie : `{0}` est nommée plusieurs fois » (`error.classification.duplicateRoot`). |

:::warning[À valider]

- Une classification peut être créée sous un système ou un parent inactifs ; la valeur par défaut d'un
  attribut n'est contrôlée ni contre son type, ni contre ses bornes ou ses options ; l'enlèvement d'un
  attribut ou d'une option n'est pas contrôlé contre les valeurs que des enregistrements conservent déjà.
  Faut-il ajouter ces contrôles ?
- Un attribut défini sur la classification peut passer d'options propres à un domaine personnalisé, d'un
  domaine à un autre ou d'un domaine à des options propres, sans contrôle des valeurs déjà conservées par les
  enregistrements classés, alors que ses deux types sont figés. Est-ce voulu ?
- Le libellé conservé par un enregistrement classé est une copie figée : un système ou une classification
  renommés ou retraduits ne sont pas répercutés, et une branche enregistrée pendant une panne du service
  Plateforme reste sans libellé jusqu'au prochain enregistrement de son porteur. Faut-il un rafraîchissement ?

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
