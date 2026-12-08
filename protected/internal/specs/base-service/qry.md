---
title: "QRY — Recherche et requêtes enregistrées"
sidebar_label: "QRY — Recherche et requêtes enregistrées"
sidebar_position: 9
description: "Couche métier de la fonction QRY du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# QRY — Recherche et requêtes enregistrées

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Tous les écrans de liste de la plateforme se recherchent de la même façon. Chaque écran est une **vue de
liste**, désignée par une clé (inventory.items) ; le service déclare ses **champs filtrables**, leur type et
les opérateurs admis. Tout le reste est commun : la syntaxe des filtres, les valeurs dynamiques, les groupes
de critères, le tri et la pagination.

Un filtre s'écrit champ:opérateur:valeur (ou champ:valeur avec l'opérateur par défaut du champ), par exemple
status:in:DRAFT,SUBMITTED. Une recherche peut aussi recevoir une **limite**, faite de groupes de critères, que
les filtres ne peuvent que restreindre.

Une **requête enregistrée** conserve sous un nom les groupes de critères et le tri d'un écran. Les requêtes
des écrans de tous les services sont conservées par le service Plateforme (Plateforme, SHR) ; chaque service
garde ce que lui seul sait : ses vues, leurs champs et l'exécution d'une requête sur ses écrans. Les widgets
des tableaux de bord, les exports personnalisés et l'impression des états de liste utilisent la même
grammaire.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| QRY/BL/VD01 | `FilterOperator` | Opérateur de filtre |
| QRY/BL/VD02 | `SavedQueryVisibility` | Visibilité |

### QRY/BL/VD01 — Opérateur de filtre

| Code | Description |
|---|---|
| like | Contient, sans tenir compte de la casse. Opérateur par défaut d'un champ texte. |
| eq | Égal à. |
| ne | Différent de. |
| gt, lt, ge, le | Supérieur, inférieur, supérieur ou égal, inférieur ou égal (nombres, dates, heures). |
| in | Égal à l'une des valeurs de la liste, séparées par des virgules. |
| ni | Différent de toutes les valeurs de la liste. |
| under | Classé à la classification donnée ou à l'un de ses descendants. Opérateur par défaut du champ classification, seul à l'accepter (CLS/BL/BO01/SEP05). |
| nunder | Négation de under, y compris les enregistrements qui ne sont pas classés dans ce système. |
| nu | Sans valeur. Accepté par le seul champ attribute ; la valeur du critère est ignorée. |
| nn | Avec une valeur : négation de nu. |

Les opérateurs s'écrivent en minuscules dans les filtres.

### QRY/BL/VD02 — Visibilité

| Code | Description |
|---|---|
| PRIVATE | Visible et exécutable par son seul auteur. |
| PUBLIC | Visible et exécutable par tous ; figée. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| QRY/BL/BO01 | `SavedQuery` | Requête enregistrée | (vue, auteur, nom) | — |
| QRY/BL/BO02 | `SavedQueryView` | Vue de liste | Clé de la vue | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### QRY/BL/BO01 — Requête enregistrée

La requête appartient à une vue, fixée à la création, et à son auteur. Elle est privée à sa création ; son
auteur peut la rendre publique, ce qui est définitif et la fige (pour la changer, on la copie), ou en faire sa
requête par défaut pour l'écran, qui s'applique alors à son ouverture. Un auteur a au plus une requête par
défaut par vue. Son tri est une suite d'ordres champ,asc ou champ,desc séparés par des points-virgules.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| QRY/BL/BO01/R01 | Critère | `SavedQueryCriterion` | Un filtre champ:opérateur:valeur et le numéro de son groupe ; la valeur dynamique d'un critère est conservée telle quelle. | — |
| QRY/BL/BO02 | Vue de liste | `SavedQueryView` | Écran dont la requête filtre les lignes. | — |
| EXP/BL/BO02 | Export personnalisé | `CustomExport` | Exports qui utilisent la requête. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

### QRY/BL/BO02 — Vue de liste

La vue de liste est déclarée dans le code du service : sa clé (`<contexte>.<ressource>`), ses champs
filtrables avec leur type, leur opérateur par défaut et leurs opérateurs admis, son tri par défaut, et la
recherche qui produit ses lignes. Un écran exportable déclare en plus son privilège de lecture, ses objets
dépendants et sa clé de rattachement (EXP), et éventuellement le chargement d'un enregistrement seul (PRT).

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Services de domaine | Champs filtrables | `FilterableFields` | Liste blanche des champs de l'écran, déclarée par le service. Un champ peut porter sur plusieurs colonnes, par exemple le code et le nom d'un fournisseur. La liste d'un enregistrement classé reçoit en plus les champs classification et attribute (CLS/BL/BO01/SEP05). | — |
| Service de base | Exécution des requêtes | `SavedQueryRunner` | Composant déclaré dans chaque service : il décrit les vues et leurs champs et exécute une requête enregistrée sur ses écrans. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### QRY/BL/BO01 — Requête enregistrée

#### Vue d'ensemble

| Ref | Description |
|---|---|
| QRY/BL/BO01/SEP01 | Enregistrer les critères et le tri d'un écran sous un nom. |
| QRY/BL/BO01/SEP02 | Modifier une de ses requêtes privées, éventuellement en la rendant publique. |
| QRY/BL/BO01/SEP03 | Supprimer une de ses requêtes privées. |
| QRY/BL/BO01/SEP04 | Consulter une requête visible. |
| QRY/BL/BO01/SEP05 | Lister ses requêtes et les requêtes publiques d'un écran, sa requête par défaut en tête. |
| QRY/BL/BO01/XEP01 | Rendre publique une de ses requêtes, définitivement. |
| QRY/BL/BO01/XEP02 | Faire d'une de ses requêtes privées sa requête par défaut pour l'écran. |
| QRY/BL/BO01/XEP03 | Ôter à une requête son rôle de requête par défaut. |
| QRY/BL/BO01/XEP04 | Copier une requête visible en une requête privée. |
| QRY/BL/BO01/XEP05 | Administration : rechercher toutes les requêtes. |
| QRY/BL/BO01/XEP06 | Administration : modifier une requête par défaut. |
| QRY/BL/BO01/XEP07 | Administration : supprimer une requête qui n'est pas une requête par défaut. |
| QRY/BL/BO01/XEP08 | Résoudre une requête pour le service qui exécute une recherche : ses critères, son tri et la requête appliquée. |

Ces fonctionnalités sont servies par le service Plateforme seul, pour les écrans de tous les services ; XEP08
est appelée par les services de domaine (QRY/BL/BO02/XEP03/ED01).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes, sauf l'administration | QRY/BL/VR01 | L'utilisateur doit être identifié par un code de contact ; la vue doit être déclarée dans le service Plateforme ou être la vue d'un autre service, reconnue au préfixe de sa clé (asset., inventory., maintenance.…) ; sinon le refus liste les vues connues. |
| QRY/BL/BO01/SEP01, SEP02, XEP04, XEP06 | QRY/BL/BO01/SEP01/VR01 | Le nom doit être unique parmi les requêtes de l'auteur pour cet écran, sans tenir compte de la casse. |
| QRY/BL/BO01/SEP01, SEP02, XEP06 | QRY/BL/BO01/SEP01/VR02 | Au plus 20 groupes et 50 critères au total. Pour une vue du service Plateforme, chaque critère et le tri doivent être acceptés par la recherche de l'écran (QRY/BL/BO02/XEP03). Pour la vue d'un autre service, dont le service Plateforme ne connaît pas les champs, seule leur forme est vérifiée : chaque critère doit s'écrire champ:opérateur:valeur (« Le critère … n'est pas valide », `error.savedQuery.malformedCriterion`) et le tri doit être bien formé ; un critère classification ou attribute, dont la forme est la même dans tous les services, doit en plus avoir une valeur bien formée et un opérateur admis (CLS/BL/BO01/SEP05/NR04). Les champs sont contrôlés par le service propriétaire à chaque exécution (QRY/BL/BO02/XEP03/NR05). |
| QRY/BL/BO01/SEP01 | QRY/BL/BO01/SEP01/VR03 | Une requête par défaut doit être privée. |
| QRY/BL/BO01/SEP01, SEP02, XEP06 | QRY/BL/BO01/SEP01/NR01 | Les critères sont débarrassés des espaces ; les critères vides et les groupes restés vides sont écartés ; une description vide est enregistrée comme absente. |
| QRY/BL/BO01/SEP01, XEP02 | QRY/BL/BO01/SEP01/PC01 | Lorsque la requête est faite requête par défaut de l'auteur pour l'écran, celle qui l'était cesse de l'être. |
| QRY/BL/BO01/SEP02, SEP03, XEP01, XEP02, XEP03 | QRY/BL/BO01/SEP02/VR01 | Seul l'auteur agit sur sa requête ; la requête d'un autre est introuvable. |
| QRY/BL/BO01/SEP02, SEP03 | QRY/BL/BO01/SEP02/VR02 | Une requête publique ne peut être ni modifiée ni supprimée par son auteur. |
| QRY/BL/BO01/SEP02, XEP01 | QRY/BL/BO01/SEP02/VR03 | Une requête par défaut ne peut pas être rendue publique. |
| QRY/BL/BO01/SEP03, XEP07 | QRY/BL/BO01/SEP03/VR01 | Une requête par défaut ne peut pas être supprimée ; une requête utilisée par un export personnalisé non plus. |
| QRY/BL/BO01/SEP04, SEP05 | QRY/BL/BO01/SEP04/NR01 | Un utilisateur voit ses propres requêtes et les requêtes publiques ; la requête privée d'un autre est introuvable. |
| QRY/BL/BO01/XEP02 | QRY/BL/BO01/XEP02/VR01 | Une requête publique ne peut pas être faite requête par défaut : il faut d'abord la copier. |
| QRY/BL/BO01/XEP04 | QRY/BL/BO01/XEP04/NR01 | La copie est privée, n'est jamais une requête par défaut, et reprend les critères, le tri et la description de l'original. |
| QRY/BL/BO01/XEP05 | QRY/BL/BO01/XEP05/NR01 | La recherche d'administration se filtre et se trie comme toute liste, sur la vue, le nom, la visibilité, l'indicateur par défaut et l'auteur. |
| QRY/BL/BO01/XEP06 | QRY/BL/BO01/XEP06/VR01 | L'administrateur ne modifie qu'une requête par défaut, sans pouvoir la rendre publique. |
| QRY/BL/BO01/XEP05, XEP06, XEP07 | QRY/BL/BO01/XEP05/VR01 | L'administration exige les privilèges SAVED_QUERY_ADMIN. |
| QRY/BL/BO01/XEP08 | QRY/BL/BO01/XEP08/NR01 | La requête par défaut, lorsqu'elle est demandée, est celle de l'utilisateur pour l'écran ; s'il n'en a pas, la réponse est vide (aucun critère, aucun tri, aucune requête). Une requête demandée par son identifiant doit être une requête de cet écran visible par l'utilisateur (QRY/BL/BO01/SEP04/NR01) ; sinon elle est introuvable. |

### QRY/BL/BO02 — Vue de liste

#### Vue d'ensemble

| Ref | Description |
|---|---|
| QRY/BL/BO02/XEP01 | Lister les vues de liste du service. |
| QRY/BL/BO02/XEP02 | Décrire les champs filtrables d'une vue : type, opérateur par défaut, opérateurs admis, valeurs d'un enum, valeurs dynamiques acceptées. |
| QRY/BL/BO02/XEP03 | Rechercher dans un écran de liste avec des filtres, une limite ou une requête enregistrée, un tri et une pagination ; c'est la fonctionnalité SEP05 de chaque service. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| QRY/BL/BO02/XEP01 | QRY/BL/BO02/XEP01/NR01 | Les vues sont listées dans l'ordre de leur clé. Un service qui héberge un module ne liste que ses propres vues ; le module liste les siennes sous son préfixe (onglet principal, Module hébergé). |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/VR01 | Un filtre doit nommer un champ filtrable de l'écran, avec un opérateur admis pour ce champ et une valeur convertible dans son type ; un champ inconnu est refusé avec la liste des champs possibles. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/VR02 | Le tri doit porter sur des champs filtrables de l'écran ; sinon il est refusé avec la liste des champs possibles. Les champs classification et attribute ne sont pas triables. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/VR03 | Une recherche reçoit soit une requête enregistrée, soit une limite, jamais les deux. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/BR01 | Lignes retournées = limite ET filtres. Les filtres se combinent par ET ; la limite est la disjonction de ses groupes, chaque groupe la conjonction de ses critères ; sans limite, seuls les filtres s'appliquent. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/BR02 | like cherche la valeur dans le texte sans tenir compte de la casse ; in et ni prennent une liste séparée par des virgules, et une valeur qui contient des virgules arrive entière. Sur un champ qui porte sur plusieurs colonnes, un opérateur positif est vrai si l'une des colonnes convient, ne et ni seulement si toutes conviennent. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/BR03 | Valeurs dynamiques, résolues à chaque recherche pour l'utilisateur qui la lance : `{today}`, `{today+N}`, `{today-N}` sur un champ date ou date-heure (jours, en heure UTC ; minuit UTC pour une date-heure) ; `{me}` sur createdBy et updatedBy (code du contact de l'utilisateur) ; `{mySite}` sur siteCode et les champs …SiteCode (site par défaut de l'utilisateur). Une valeur dynamique sur un autre champ est refusée. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/BR04 | Recherche par classification. Sur la liste d'un enregistrement classé, les champs classification et attribute sont des critères ordinaires : ils s'emploient dans un filtre, dans une limite et dans une requête enregistrée, et se combinent avec les autres critères (BR01). Leur valeur composée est lue entière, sans conversion ni valeur dynamique ; leurs règles sont celles de la fonction CLS (CLS/BL/BO01/SEP05). |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/NR01 | Une valeur dynamique sans valeur pour l'utilisateur (par exemple `{mySite}` sans site par défaut) ne sélectionne aucune ligne : elle n'est ni ignorée ni refusée. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/NR02 | Demander la requête par défaut applique celle de l'utilisateur pour l'écran, ou aucune limite s'il n'en a pas. Le tri d'une requête enregistrée ne s'applique que si la recherche n'en demande pas. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/NR03 | Sans tri demandé, le tri par défaut de l'écran s'applique ; l'identifiant est toujours ajouté comme dernier critère de tri, pour qu'une même recherche rende toujours les lignes dans le même ordre d'une page à l'autre. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/NR04 | La réponse est une page, accompagnée de la requête enregistrée appliquée. Une recherche qui ne trouve rien rend une page vide, jamais « introuvable ». |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/NR05 | Les critères d'une requête enregistrée sont revalidés à chaque exécution par le service qui détient l'écran : un champ que l'écran ne déclare pas est refusé en le nommant, il n'est pas ignoré. |
| QRY/BL/BO02/XEP03 | QRY/BL/BO02/XEP03/ED01 | Une recherche qui reçoit une requête enregistrée demande ses critères et son tri au service Plateforme (QRY/BL/BO01/XEP08), avec le jeton de l'utilisateur (`SAVED_QUERY_READ`) : un refus est rendu tel quel (requête introuvable, invalide, accès refusé) et une absence de réponse est une indisponibilité du service Plateforme ; la recherche n'est jamais rendue sans filtre. Une recherche sans requête enregistrée n'appelle personne. |

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
