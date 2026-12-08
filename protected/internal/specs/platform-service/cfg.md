---
title: "CFG — Configuration"
sidebar_label: "CFG — Configuration"
sidebar_position: 6
description: "Couche métier de la fonction CFG du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# CFG — Configuration

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Configuration tient deux bibliothèques transverses que les autres fonctions et les autres
services réutilisent : les **modèles d'attributs**, que les classifications attachent (fonction CSY), et les
**domaines de plateforme**, listes de valeurs nommées que d'autres services désignent par leur code. Un
domaine de plateforme est **personnalisé** (CUSTOM), défini par un administrateur, ou **système** (SYSTEM),
livré par la plateforme pour l'une de ses propres énumérations.

Tout utilisateur peut lire les domaines, ce dont ont besoin les formulaires et le contrôle des valeurs de
statut : le rôle STD-CORE_USER détient `PLATFORM_DOMAIN_READ` ; la conception exige `PLATFORM_DOMAIN_WRITE` et
l'entrée de menu `MENU_PLATFORM_DOMAIN`. Les modèles d'attributs sont protégés par `ATTRIBUTE_TEMPLATE_READ`
et `ATTRIBUTE_TEMPLATE_WRITE` ; un enregistrement classé n'en a pas besoin, car il lit les définitions de ses
attributs par la résolution des classifications (CSY/BL/BO02/XEP05).

Les deux bibliothèques s'importent par classeur et s'exportent. Chaque classeur a un onglet pour l'objet et un
onglet pour ses éléments (options, valeurs), chargés dans cet ordre et lus dans l'ordre inverse pour une
suppression.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| CFG/BL/VD01 | `PlatformDomainValueType` | Type de valeur d'un domaine de plateforme |
| CFG/BL/VD02 | `PlatformDomainKind` | Nature d'un domaine de plateforme |

Les types de saisie et de donnée d'un modèle d'attribut sont ceux du service de base : CLS/BL/VD01 et
CLS/BL/VD02.

### CFG/BL/VD01 — Type de valeur d'un domaine de plateforme

| Code | Description |
|---|---|
| ALN | Alphanumérique : texte libre, comparé tel qu'il est saisi (« Rouge » et « ROUGE » sont deux valeurs). Le domaine peut limiter la longueur des valeurs. |
| NUMERIC | Numérique : nombre, enregistré sous une forme canonique à côté de sa valeur numérique, de sorte que 1.50 et 1.5 sont une seule valeur et que la liste se trie comme des nombres. Le domaine peut limiter le nombre de décimales. |

Un domaine système est toujours alphanumérique.

### CFG/BL/VD02 — Nature d'un domaine de plateforme

| Code | Description |
|---|---|
| CUSTOM | Personnalisé : liste propre à l'installation, dont un modèle d'attribut, un attribut de classification, un compteur de caractéristique ou un paramètre d'état peut tirer ses valeurs. |
| SYSTEM | Système : liste livrée par la plateforme pour l'une de ses énumérations, un groupe par membre. Ses valeurs précisent les statuts et alimentent les paramètres à choix des états ; aucun attribut ni compteur ne peut la lire. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| CFG/BL/BO01 | `AttributeTemplate` | Modèle d'attribut | code | IMP |
| CFG/BL/BO02 | `PlatformDomain` | Domaine de plateforme | code | IMP |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### CFG/BL/BO01 — Modèle d'attribut

Le modèle d'attribut est la définition d'un attribut, tenue une seule fois pour toute la plateforme. Il est
identifié par son code, saisi par l'administrateur et figé, qui est aussi, par défaut, le code sous lequel les
enregistrements classés conservent leur valeur. Il définit un nom (celui du concepteur), un type de saisie
(CLS/BL/VD01), un type de donnée (CLS/BL/VD02), des bornes pour un nombre et, pour une liste, des options
ordonnées ou, à leur place, le domaine personnalisé dont les valeurs actives sont ses options. Ce que les
utilisateurs lisent est traduit dans chaque langue de la plateforme : le titre est le libellé du champ et la
description son aide, pour le modèle comme pour chacune de ses options (fonction TRA du service de base).

Une classification **attache** un modèle par référence (CSY/BL/BO02/R01) : l'attribut ainsi créé prend par
défaut le code du modèle et lit sa définition dans le modèle à chaque usage. Le modèle ne dit ni si l'attribut
est obligatoire ni quelle est sa valeur par défaut : ces choix appartiennent à chaque classification. Les
valeurs que les enregistrements classés conservent ayant été saisies sous cette définition, les types d'un
modèle attaché sont figés et sa suppression est refusée (CFG/BL/BO01/SEP02/VR01, CFG/BL/BO01/SEP03/VR01).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| CFG/BL/BO01/R01 | Option | `AttributeTemplateOption` | Option d'un modèle de type SELECT ou MULTISELECT, désignée par sa valeur dans son modèle ; la valeur, figée, est ce que les enregistrements conservent. L'option est traduite. | — |
| CFG/BL/BO02 | Domaine de plateforme | `PlatformDomain` | Domaine personnalisé dont les valeurs actives sont les options d'un modèle SELECT ou MULTISELECT. Facultatif ; jamais à côté d'options propres. | IMP |
| CSY/BL/BO02/R01 | Attribut de classification | `ClassificationAttribute` | Attribut d'une classification fondé sur le modèle : il décide de son propre code, du caractère obligatoire, de la valeur par défaut et de la position, et lit tout le reste dans le modèle. | — |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description du modèle et de chacune de ses options, par langue. | — |

#### Cycle de vie

Sans objet : le modèle d'attribut ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### CFG/BL/BO02 — Domaine de plateforme

Le domaine de plateforme est une liste de valeurs nommée, identifiée par son code ; un domaine système porte
le nom de son énumération. Son type de valeur (CFG/BL/VD01) et sa nature (CFG/BL/VD02) sont fixés à la
création, chaque valeur de la liste ayant été contrôlée et mise en forme selon le type. Il est permanent
(CFG/BL/BO02/SEP01/BR01) : seules ses valeurs sont actives ou inactives, et seules les valeurs actives sont
proposées à la saisie.

Chaque valeur appartient à un **groupe** et peut en être la **valeur par défaut**. Elle est unique dans son
domaine, tous groupes confondus, de sorte que la valeur seule dit dans quel groupe elle est. Une valeur et son
groupe sont figés une fois créés : une valeur mal saisie est désactivée, puis la bonne valeur est ajoutée. Le
domaine et chacune de ses valeurs sont traduits (titre et description) ; la valeur enregistrée, elle, ne
change jamais avec la langue.

**Domaine personnalisé.** Un administrateur y définit, par exemple, les états possibles d'un équipement
(« Bon », « Usé », « Hors service ») ou une liste de calibres. Le service Actifs s'en sert pour les
**compteurs de caractéristique** (MTR/BL/BO01) : le compteur désigne un domaine personnalisé par son code, et
chacun de ses relevés est une valeur active de ce domaine, que le service Actifs vérifie auprès du service
Plateforme. Un modèle d'attribut ou un attribut défini sur une classification (CSY/BL/BO02/R01), de type
SELECT ou MULTISELECT, peut y prendre ses options. Une valeur désactivée cesse d'être proposée et acceptée,
mais les relevés existants la conservent.

**Domaine système.** Les données de référence communes aux deux modes d'application livrent quatorze domaines
système : un par énumération de statut qu'un opérateur fait changer (AssetStatus, ToolStatus,
WorkOrderStatus, WorkerStatus, PurchaseRequestStatus, PurchaseOrderStatus, ReceptionStatus, InvoiceStatus,
DispatchRequestStatus, ReprocessingOrderStatus et NoticeStatus) et un par autre énumération que choisit un
paramètre d'un état livré (DispatchPriority, TransferTaskType et WorkOrderPhase). Le script de données de
référence du mode (SEC/BL/BO04) y ajoute, en mode centre de retraitement, TransferOrderStatus,
ShipmentStatus, RunStatus et TransferOrderType et, en mode intra-hospitalier, DispatchOrderStatus ; il retire
d'abord les domaines de l'autre mode, sauf un domaine que désigne un paramètre d'état, qui reste en place.
Chaque membre de l'énumération est un groupe (par exemple APPROVED), livré avec une valeur du même nom, sa
valeur par défaut, traduite en anglais et en français. Un administrateur peut ajouter des valeurs à un groupe
pour **préciser un statut** (par exemple deux motifs de mise en attente), les traduire, les ordonner et les
désactiver. Lorsqu'un service change le statut d'un enregistrement, il peut préciser une valeur active du
groupe du statut atteint, que l'enregistrement et son historique (ATT/BL/BO03) conservent avec son libellé
figé (service de base, fonction STA) ; le cycle de statut, les privilèges et les événements ne lisent que
l'énumération. Un paramètre à choix d'un état peut désigner un domaine système, et propose alors un choix par
groupe (fonction RPT).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| CFG/BL/BO02/R01 | Valeur de domaine | `PlatformDomainValue` | Valeur de la liste du domaine, dans un groupe (pour un domaine système, le membre de l'énumération qu'elle précise). Sa clé d'affaires est la paire (domaine, valeur). | — |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description du domaine et de chacune de ses valeurs, par langue. | — |
| CFG/BL/BO01 | Modèle d'attribut | `AttributeTemplate` | Modèles SELECT ou MULTISELECT dont les options sont les valeurs actives d'un domaine personnalisé (CFG/BL/BO01/SEP01/NR03). | IMP |
| CSY/BL/BO02/R01 | Attribut de classification | `ClassificationAttribute` | Attributs définis sur une classification, de type SELECT ou MULTISELECT, dont les options sont les valeurs actives du domaine (CSY/BL/BO02/SEP01/NR04). | — |
| Service Actifs | Compteur de caractéristique | — | Compteur (MTR/BL/BO01) qui référence un domaine personnalisé par son code ; ses relevés sont des valeurs actives du domaine, enregistrées par leur texte. | — |
| RPT/BL/BO01/R01 | Paramètre d'état | `ReportParameter` | Paramètre à choix d'un état, dont les options sont les valeurs actives d'un domaine personnalisé, ou les groupes d'un domaine système (RPT/BL/BO01/SEP01/VR03). | — |
| Services de domaine | Porteur de statut | `StatusCarrier` | Enregistrement dont le statut peut être précisé par une valeur du groupe de ce statut dans le domaine système de son énumération. | STA |

#### Cycle de vie

Sans objet : le domaine de plateforme ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### Règles communes aux classeurs d'import de la configuration

Ces règles valent pour les classeurs d'import des fonctions CFG, CSY et TDB ; elles ne sont pas répétées dans
les spécificités de chaque objet.

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Tous les imports de CFG, CSY et TDB | CFG/BL/NR01 | Les traductions sont des colonnes : Title (en), Description (en), Title (fr), Description (fr), et Unit (en), Unit (fr) pour un widget ; une section de tableau de bord n'a que les titres. La ligne est l'état complet des traductions de l'objet : une langue dont le titre est vide perd sa traduction. |
| Tous les imports de CFG, CSY et TDB | CFG/BL/VR01 | Une description ou une unité sans titre dans la même langue est refusée (CFG/BL/MSG01). |
| Tous les imports de CFG, CSY et TDB | CFG/BL/NR02 | Une liste que l'objet détient en entier (options d'un modèle, attributs d'une classification, critères d'un widget) est modifiée ligne par ligne : chaque ligne ajoute son élément en dernier, ou le met à jour à sa place, tout le reste de l'objet, traductions comprises, étant repris tel qu'il est enregistré. De même, la modification de l'objet par son propre onglet lui laisse la liste qu'il détient déjà. |
| Tous les imports de CFG, CSY et TDB | CFG/BL/VR02 | Un objet désigné par son code dans une ligne doit exister ; sinon la ligne est refusée en citant la colonne et le code (« … ne correspond à aucun … »). |
| CFG/BL/VR01 | CFG/BL/MSG01 | « Une description ou une unité demande un titre : remplissez `{0}` » (`error.platform.import.translationWithoutTitle`). |

### CFG/BL/BO01 — Modèle d'attribut

#### Vue d'ensemble

| Ref | Description |
|---|---|
| CFG/BL/BO01/CEP01 | Importer des modèles d'attributs et leurs options. |
| CFG/BL/BO01/CEP02 | Exporter des modèles d'attributs. |
| CFG/BL/BO01/SEP01 | Créer un modèle d'attribut, avec ses options, ou le domaine de plateforme d'où elles viennent, et ses traductions. |
| CFG/BL/BO01/SEP02 | Modifier un modèle d'attribut, ses options (ou le domaine d'où elles viennent) et ses traductions. |
| CFG/BL/BO01/SEP03 | Supprimer un modèle d'attribut qu'aucune classification n'attache. |
| CFG/BL/BO01/SEP04 | Consulter un modèle d'attribut. |
| CFG/BL/BO01/SEP05 | Rechercher des modèles d'attributs (code, nom, types, date de création), triés par code à défaut. |

Les options ne se gèrent pas une à une : elles accompagnent le modèle. L'attachement d'un modèle à une
classification est une fonctionnalité de la classification (CSY/BL/BO02/SEP01, SEP02) ; l'application web
permet aussi d'y créer un modèle sans quitter la classification, pour qui détient `ATTRIBUTE_TEMPLATE_WRITE`.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| CFG/BL/BO01/CEP01 | CFG/BL/BO01/CEP01/NR01 | Onglet Attribute Template, clé Code : Name, Input Type, Attribute Type, Min Value, Max Value, Options, Platform Domain Code et traductions (CFG/BL/NR01). Options (valeurs séparées par des virgules) n'est lue qu'à la création, où elle donne les premières options, chacune libellée par sa valeur ; à la modification, le modèle garde ses options. Platform Domain Code est lu à la création comme à la modification : rempli, il désigne le domaine d'où viennent les options, et le modèle ne prend alors aucune option, ni de la colonne Options ni de l'onglet des options. |
| CFG/BL/BO01/CEP01 | CFG/BL/BO01/CEP01/NR02 | Onglet Attribute Template Option, clé (Template Code, Value) : Label, Description et traductions. Chaque ligne ajoute ou met à jour une option du modèle (CFG/BL/NR02) ; une ligne de suppression retire l'option. |
| CFG/BL/BO01/CEP01 | CFG/BL/BO01/CEP01/VR01 | Une option ne peut être importée que sur un modèle dont le type de saisie propose une liste (CFG/BL/BO01/CEP01/MSG01). |
| CFG/BL/BO01/CEP01 | CFG/BL/BO01/CEP01/VR02 | Une option ne peut pas être importée sur un modèle qui prend ses options d'un domaine de plateforme (CFG/BL/BO01/SEP01/MSG05). |
| CFG/BL/BO01/CEP01 | CFG/BL/BO01/CEP01/MSG01 | « `{0}` '`{1}`' ne propose pas de liste d'options : son type de saisie est `{2}` » (`error.platform.import.optionsNotSupported`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/VR01 | Un modèle SELECT ou MULTISELECT doit proposer au moins une option (CFG/BL/BO01/SEP01/MSG01) ; pour un modèle NUMBER, la valeur minimale ne peut dépasser la valeur maximale (CFG/BL/BO01/SEP01/MSG02). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/VR02 | Une valeur d'option ne peut figurer qu'une fois dans la demande (CFG/BL/BO01/SEP01/MSG03). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/NR01 | Les options d'un modèle qui n'est pas une liste, et les bornes d'un modèle qui n'est pas un nombre, sont ignorées sans erreur. |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/NR02 | Les options sont rapprochées par leur valeur : une option déjà enregistrée garde ses traductions et reçoit le libellé, la description et la position de la demande ; une option absente de la demande disparaît ; une option inconnue est ajoutée. L'ordre est celui de la demande. La valeur d'une option ne change jamais : une autre valeur est une autre option. |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/VR03 | Le domaine de plateforme désigné doit exister et être personnalisé : un domaine système est refusé (CFG/BL/BO01/SEP01/MSG07). Sans domaine, le modèle liste ses propres options. |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/VR04 | Seul un modèle SELECT ou MULTISELECT peut désigner un domaine (CFG/BL/BO01/SEP01/MSG04), et il ne liste alors aucune option : des options à côté d'un domaine sont refusées (CFG/BL/BO01/SEP01/MSG05). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/VR05 | Le domaine doit convenir au type de donnée du modèle : un domaine ALN à un modèle STRING, un domaine NUMERIC à un modèle NUMBER (CFG/BL/BO01/SEP01/MSG06). Ses valeurs actives sont contrôlées comme les options du modèle (VR01, VR02) : un domaine sans valeur active est refusé (CFG/BL/BO01/SEP01/MSG01). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/NR03 | Un modèle qui désigne un domaine n'a aucune option propre : celles qu'il avait disparaissent. Ses choix sont, à chaque lecture, les valeurs actives du domaine, dans l'ordre de la liste : la valeur enregistrée sert de valeur et de libellé, sa description de description, et ses traductions de titre et d'aide. Consulté, le modèle présente le code du domaine et aucune option ; la résolution des classifications (CSY/BL/BO02/XEP05) rend les valeurs du domaine comme options. |
| CFG/BL/BO01/SEP02 | CFG/BL/BO01/SEP02/NR01 | Le code reste celui de la création. |
| CFG/BL/BO01/SEP02 | CFG/BL/BO01/SEP02/VR01 | Tant qu'une classification attache le modèle, son type de saisie et son type de donnée ne peuvent pas changer (CFG/BL/BO01/SEP02/MSG01). Un modèle que rien n'attache peut changer de types. |
| CFG/BL/BO01/SEP02 | CFG/BL/BO01/SEP02/PC01 | La définition modifiée (nom, bornes, options, traductions) vaut aussitôt pour tous les attributs de classification qui attachent le modèle, et donc pour la saisie et le contrôle des valeurs sur les enregistrements classés. |
| CFG/BL/BO01/SEP03 | CFG/BL/BO01/SEP03/VR01 | La suppression est refusée tant qu'un attribut de classification attache le modèle (CFG/BL/BO01/SEP03/MSG01). |
| CFG/BL/BO01/SEP03 | CFG/BL/BO01/SEP03/PC01 | La suppression emporte les options du modèle et toutes leurs traductions. |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG01 | « Au moins une option est requise pour le type de saisie `{0}` » (`error.attribute.config.optionsRequired`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG02 | « La valeur minimale ne peut pas être supérieure à la valeur maximale » (`error.attribute.config.minGreaterThanMax`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG03 | « La valeur d'option `{0}` est listée plus d'une fois » (`error.platform.attributeTemplate.optionListedTwice`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG04 | « Seul un modèle SELECT ou MULTISELECT peut prendre ses options d'un domaine plateforme » (`error.platform.attributeTemplate.domainNeedsOptionInput`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG05 | « Un modèle d'attribut prend ses options d'un domaine plateforme ou liste les siennes, pas les deux » (`error.platform.attributeTemplate.optionsAndDomain`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG06 | « Le domaine plateforme `{0}` contient des valeurs `{1}`, incompatibles avec le type d'attribut `{2}` » (`error.platform.attributeTemplate.domainTypeMismatch`). |
| CFG/BL/BO01/SEP01, SEP02 | CFG/BL/BO01/SEP01/MSG07 | « Le domaine système `{0}` ne peut pas fournir les valeurs d'un attribut » (`error.platform.platformDomain.systemNotASource`). |
| CFG/BL/BO01/SEP02 | CFG/BL/BO01/SEP02/MSG01 | « « `{0}` » existe déjà en `{1}`/`{2}` ; le type de saisie et le type de données d'un attribut ne peuvent pas être modifiés » (`error.attribute.config.natureChanged`). |
| CFG/BL/BO01/SEP03 | CFG/BL/BO01/SEP03/MSG01 | « Suppression impossible de `{0}` : au moins un enregistrement de type `{1}` y fait encore référence » (`error.inUse`). |

:::warning[À valider]

- Enlever une option ou resserrer les bornes d'un modèle attaché n'est pas contrôlé contre les valeurs que les
  enregistrements classés conservent déjà ; une valeur qui a cessé d'être valide n'est contrôlée qu'à la
  prochaine modification du classement ou des valeurs de l'enregistrement.
- Une valeur de domaine désactivée ou effacée cesse aussitôt d'être une option des modèles et des attributs de
  classification qui désignent le domaine, sans contrôle des valeurs que les enregistrements classés
  conservent déjà ; un domaine dont toutes les valeurs sont désactivées laisse ces modèles sans option, alors
  que leur enregistrement aurait été refusé. Le libellé de concepteur d'une option issue d'un domaine est la
  valeur enregistrée elle-même : seule la traduction de la valeur donne un libellé lisible.

:::

### CFG/BL/BO02 — Domaine de plateforme

#### Vue d'ensemble

| Ref | Description |
|---|---|
| CFG/BL/BO02/CEP01 | Importer des domaines de plateforme et leurs valeurs. |
| CFG/BL/BO02/CEP02 | Exporter des domaines de plateforme, avec leurs valeurs. |
| CFG/BL/BO02/SEP01 | Créer un domaine personnalisé, avec ses traductions. |
| CFG/BL/BO02/SEP02 | Modifier un domaine de plateforme (nom, description, limites, traductions). |
| CFG/BL/BO02/SEP04 | Consulter un domaine de plateforme. |
| CFG/BL/BO02/SEP05 | Rechercher des domaines de plateforme, notamment par nature, triés par code à défaut. Les autres services s'en servent pour retrouver un domaine par son code. |
| CFG/BL/BO02/R01/SEP01 | Ajouter une valeur à un domaine, dans un groupe, éventuellement comme valeur par défaut du groupe, avec ses traductions. |
| CFG/BL/BO02/R01/SEP02 | Modifier une valeur de domaine (description, position, activité, valeur par défaut, traductions). |
| CFG/BL/BO02/R01/SEP03 | Supprimer une valeur d'un domaine personnalisé. |
| CFG/BL/BO02/R01/SEP04 | Consulter les valeurs d'un domaine, ou celles d'un seul groupe, dans l'ordre de la liste. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| CFG/BL/BO02/CEP01 | CFG/BL/BO02/CEP01/NR01 | Onglet Platform Domain, clé Code : Name, Description, Value Type, Max Length, Scale et traductions (CFG/BL/NR01). Le code et le type de valeur d'un domaine existant ne changent pas ; un domaine créé par l'import est personnalisé. Une ligne de suppression est refusée, un domaine étant permanent (CFG/BL/BO02/CEP01/MSG02) ; l'onglet des valeurs, lui, accepte les suppressions. |
| CFG/BL/BO02/CEP01 | CFG/BL/BO02/CEP01/NR02 | Onglet Platform Domain Value, clé (Domain Code, Value) : Description, Sort Order, Active, Group, Default et traductions. La valeur est cherchée sous sa forme enregistrée (1.50 trouve 1.5 dans un domaine NUMERIC) et passe par les contrôles de CFG/BL/BO02/R01/SEP01 et SEP02. Une position vide place une valeur créée en dernier et laisse une valeur existante à sa place ; Group n'est lu qu'à la création ; une cellule Default vide laisse l'indicateur tel quel. |
| CFG/BL/BO02/CEP01 | CFG/BL/BO02/CEP01/MSG01 | « `{0}` '`{1}`' ne correspond à aucun domaine plateforme » (`error.platform.import.noMatch.platformDomain`). |
| CFG/BL/BO02/CEP01 | CFG/BL/BO02/CEP01/MSG02 | « Un domaine plateforme ne peut pas être supprimé » (`error.platform.platformDomain.permanent`). |
| CFG/BL/BO02/CEP02 | CFG/BL/BO02/CEP02/NR01 | Chaque domaine exporté est accompagné de ses valeurs, dans l'ordre de la liste. |
| CFG/BL/BO02/SEP01 | CFG/BL/BO02/SEP01/NR01 | Le code est débarrassé de ses espaces de début et de fin avant le contrôle d'unicité. |
| CFG/BL/BO02/SEP01 | CFG/BL/BO02/SEP01/BR01 | Un domaine est permanent : aucune fonctionnalité ne le désactive ni ne le supprime, car son code peut être conservé ailleurs sur la plateforme (compteurs de caractéristique du service Actifs) et doit toujours désigner un domaine. Seules ses valeurs sont ajoutées, désactivées ou effacées. |
| CFG/BL/BO02/SEP01 | CFG/BL/BO02/SEP01/NR04 | Un domaine créé par l'application ou par l'import est toujours personnalisé (CUSTOM), et la nature est figée. Un domaine système et ses groupes sont livrés par la plateforme, jamais créés par l'application. |
| CFG/BL/BO02/SEP01, SEP02 | CFG/BL/BO02/SEP01/VR01 | Pour un domaine ALN, la longueur maximale indiquée doit être comprise entre 1 et 200 ; pour un domaine NUMERIC, le nombre maximal de décimales indiqué doit être compris entre 0 et 6. |
| CFG/BL/BO02/SEP01, SEP02 | CFG/BL/BO02/SEP01/NR02 | La longueur maximale est ignorée pour un domaine NUMERIC et le nombre de décimales pour un domaine ALN. Sans limite indiquée, une valeur ALN peut compter jusqu'à 200 caractères et une valeur NUMERIC porter jusqu'à 6 décimales. |
| CFG/BL/BO02/SEP01, SEP02 | CFG/BL/BO02/SEP01/NR03 | Les traductions du domaine sont celles de la demande, en entier. Le nom et la description du concepteur restent le texte affiché à défaut de traduction. |
| CFG/BL/BO02/SEP01, SEP02 | CFG/BL/BO02/SEP01/MSG01 | « La longueur maximale doit être comprise entre 1 et `{0}` » (`error.platform.platformDomain.maxLengthRange`). |
| CFG/BL/BO02/SEP01, SEP02 | CFG/BL/BO02/SEP01/MSG02 | « Le nombre de décimales doit être compris entre 0 et `{0}` » (`error.platform.platformDomain.scaleRange`). |
| CFG/BL/BO02/SEP02 | CFG/BL/BO02/SEP02/VR01 | Lorsque la longueur maximale ou le nombre de décimales change, toutes les valeurs du domaine sont contrôlées contre la limite demandée : la première qui la dépasse est citée dans le refus (CFG/BL/BO02/R01/SEP01/VR01). Relâcher une limite est toujours accepté. |
| CFG/BL/BO02/SEP02 | CFG/BL/BO02/SEP02/NR01 | Le code et le type de valeur restent ceux de la création. |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/VR01 | La valeur, débarrassée de ses espaces de début et de fin, ne doit pas être vide. Pour un domaine ALN, elle respecte la longueur maximale du domaine (200 caractères à défaut). Pour un domaine NUMERIC, elle doit être un nombre, dans la limite des décimales du domaine (6 à défaut) et de 18 chiffres avant la virgule. |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/NR01 | Une valeur ALN est enregistrée telle que saisie, espaces de début et de fin exclus, en respectant la casse. Une valeur NUMERIC est enregistrée sous sa forme canonique, sans zéros non significatifs ni notation exponentielle (01.50 donne 1.5, 1E+2 donne 100), avec sa valeur numérique. L'unicité dans le domaine est contrôlée sur la forme enregistrée : 1.5 et 1.50 sont la même valeur. |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/NR02 | Sans position indiquée, la valeur est placée après la dernière. Sans autre indication, elle est créée active et n'est pas la valeur par défaut de son groupe. |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/VR02 | Pour un domaine système, le groupe indiqué doit être l'un des groupes du domaine (CFG/BL/BO02/R01/SEP01/MSG06) : on précise un statut existant, on n'en ajoute pas. Pour un domaine personnalisé, le groupe est libre ; vide, il vaut DEFAULT. |
| CFG/BL/BO02/R01/SEP01, SEP02 | CFG/BL/BO02/R01/SEP01/BR01 | Un groupe a au plus une valeur par défaut. Désigner une valeur comme valeur par défaut ôte ce rôle à celle qui l'était dans le même groupe ; la valeur par défaut doit être active, à sa désignation comme ensuite (CFG/BL/BO02/R01/SEP01/MSG07). Dans un domaine système, un groupe garde toujours une valeur par défaut : on ne change de valeur par défaut qu'en en désignant une autre (CFG/BL/BO02/R01/SEP01/MSG08). |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/MSG01 | « Une valeur est obligatoire » (`error.platform.platformDomain.valueRequired`). |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/MSG02 | « La valeur `{0}` dépasse les `{1}` caractères autorisés par ce domaine » (`error.platform.platformDomain.valueTooLong`). |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/MSG03 | « `{0}` n'est pas un nombre » (`error.platform.platformDomain.notANumber`). |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/MSG04 | « `{0}` a plus de `{1}` décimale(s), le maximum autorisé par ce domaine » (`error.platform.platformDomain.tooManyDecimals`). |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/MSG05 | « `{0}` a plus de `{1}` chiffres avant la virgule » (`error.platform.platformDomain.tooManyDigits`). |
| CFG/BL/BO02/R01/SEP01, SEP02 | CFG/BL/BO02/R01/SEP01/NR03 | Les traductions de la valeur sont celles de la demande, en entier ; elles ne changent pas la valeur enregistrée. |
| CFG/BL/BO02/R01/SEP02 | CFG/BL/BO02/R01/SEP02/NR01 | Seuls la description, la position, l'activité, l'indicateur de valeur par défaut et les traductions changent ; la valeur et le groupe restent ceux de la création. Une position, une activité ou un indicateur de valeur par défaut non indiqués restent inchangés. |
| CFG/BL/BO02/R01/SEP02, SEP03 | CFG/BL/BO02/R01/SEP02/VR01 | La valeur doit appartenir au domaine désigné ; sinon elle est introuvable. |
| CFG/BL/BO02/R01/SEP03 | CFG/BL/BO02/R01/SEP03/NR01 | La suppression d'une valeur d'un domaine personnalisé est définitive, emporte ses traductions et se fait sans contrôle d'usage. La valeur d'un domaine système, que des enregistrements peuvent porter, ne se supprime pas : elle se désactive (CFG/BL/BO02/R01/SEP01/MSG09). |
| CFG/BL/BO02/R01/SEP01, SEP02, SEP03 | CFG/BL/BO02/R01/SEP01/PC01 | Une valeur ajoutée, activée, désactivée ou effacée change aussitôt les options des modèles d'attributs et des attributs de classification qui désignent le domaine (CFG/BL/BO01/SEP01/NR03, CSY/BL/BO02/SEP01/NR04). |
| CFG/BL/BO02/R01/SEP04 | CFG/BL/BO02/R01/SEP04/NR01 | Les valeurs sont rendues en entier, triées par position, puis numériquement (domaine NUMERIC) ou par texte (domaine ALN), valeurs inactives comprises ; c'est à l'écran qui les propose (par exemple le relevé d'un compteur de caractéristique) de ne retenir que les actives. La lecture d'un seul groupe sert au contrôle d'une valeur de statut par le service de base. |
| CFG/BL/BO02/R01/SEP01 | CFG/BL/BO02/R01/SEP01/MSG06 | « `{0}` n'est pas un groupe du domaine système `{1}` » (`error.platform.platformDomain.systemGroupUnknown`). |
| CFG/BL/BO02/R01/SEP01, SEP02 | CFG/BL/BO02/R01/SEP01/MSG07 | « La valeur `{0}` est la valeur par défaut de son groupe : elle doit rester active » (`error.platform.platformDomain.defaultInactive`). |
| CFG/BL/BO02/R01/SEP02 | CFG/BL/BO02/R01/SEP01/MSG08 | « Le groupe `{0}` doit garder une valeur par défaut : désignez plutôt une autre valeur » (`error.platform.platformDomain.defaultRequired`). |
| CFG/BL/BO02/R01/SEP03 | CFG/BL/BO02/R01/SEP01/MSG09 | « La valeur `{0}` appartient à un domaine système et des enregistrements peuvent la porter : désactivez-la plutôt » (`error.platform.platformDomain.systemValuePermanent`). |

:::warning[À valider]

- La suppression d'une valeur d'un domaine personnalisé n'est soumise à aucun contrôle d'usage, alors que les
  relevés des compteurs de caractéristique, les enregistrements classés et la valeur par défaut d'un
  paramètre d'état peuvent la porter ; faut-il imposer la désactivation pour une valeur en usage ? La
  position n'est pas contrôlée : deux valeurs peuvent avoir la même. Une valeur désactivée d'un domaine
  système est refusée à un changement de statut, mais les enregistrements et l'historique qui la portent la
  gardent avec son libellé figé.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
