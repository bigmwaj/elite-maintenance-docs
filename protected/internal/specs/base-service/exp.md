---
title: "EXP — Export de données"
sidebar_label: "EXP — Export de données"
sidebar_position: 8
description: "Couche métier de la fonction EXP du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# EXP — Export de données

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

L'export écrit dans un classeur Excel les lignes qu'un **écran de liste** (une vue de liste, QRY/BL/BO02)
sélectionne. Un écran exportable déclare son objet principal (main), les objets qui en dépendent (par exemple
les lignes d'une commande) et la clé qui relie chaque ligne dépendante à sa ligne principale.

Un **modèle d'export** choisit les objets, les onglets, les champs et les en-têtes. Un **export personnalisé**
applique un modèle à une requête enregistrée du même écran : la requête choisit les lignes, le modèle les
colonnes. L'export s'exécute à la demande et rend aussitôt le classeur.

Les modèles et les exports personnalisés de tous les services sont conservés par le service Plateforme
(Plateforme, SHR). Chaque service garde ce que lui seul sait : la définition exportable de ses écrans et
l'exécution d'un export sur ses propres lignes. Cette définition sert aussi aux widgets des tableaux de bord
(IND) et à l'impression des états (PRT), pour laquelle elle peut déclarer en plus le chargement d'un
enregistrement seul.

## Domaines de valeur

Aucun domaine de valeur propre ; la visibilité est le domaine QRY/BL/VD02.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| EXP/BL/BO01 | `ExportModel` | Modèle d'export | (vue, auteur, nom) | — |
| EXP/BL/BO02 | `CustomExport` | Export personnalisé | (vue, auteur, nom) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### EXP/BL/BO01 — Modèle d'export

Le modèle appartient à une vue de liste, fixée à sa création, et à son auteur. Il est privé à sa création et
peut être rendu public, ce qui est définitif (visibilité QRY/BL/VD02) ; un modèle public est figé, et se
change par une copie. Il ordonne ses objets exportés et leurs champs.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| EXP/BL/BO01/R01 | Objet exporté | `ExportModelObject` | Objet de la vue à exporter (main ou une dépendance) et nom de son onglet. | — |
| EXP/BL/BO01/R02 | Champ exporté | `ExportModelField` | Champ d'un objet exporté et en-tête de sa colonne, dans l'ordre des colonnes. | — |
| QRY/BL/BO02 | Vue de liste | `ExportView` | Écran dont le modèle exporte les lignes ; il déclare son privilège de lecture, ses objets et la clé de rattachement des dépendances. | — |
| Service de base | Exécution des exports | `CustomExportRunner` | Composant commun à tous les services : il décrit ce qu'un écran peut exporter et exécute un export personnalisé à partir de sa description, lue auprès du service Plateforme. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

### EXP/BL/BO02 — Export personnalisé

L'export personnalisé désigne un modèle d'export et une requête enregistrée de sa vue. Il se partage comme un
modèle : privé à sa création, public de façon définitive, et alors figé.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| EXP/BL/BO01 | Modèle d'export | `ExportModel` | Onglets et colonnes de l'export ; même vue. | — |
| QRY/BL/BO01 | Requête enregistrée | `SavedQuery` | Critères et tri qui sélectionnent les lignes ; même vue. La suppression d'une requête utilisée par un export personnalisé est refusée. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

La définition exportable et l'exécution d'un export sont offertes par chaque service pour ses écrans ; les
autres fonctionnalités sont offertes par le service Plateforme pour les écrans de tous les services.

### EXP/BL/BO01 — Modèle d'export

#### Vue d'ensemble

| Ref | Description |
|---|---|
| EXP/BL/BO01/XEP01 | Consulter ce qu'un écran peut exporter : objet principal, dépendances et leurs champs. Objet : QRY/BL/BO02. |
| EXP/BL/BO01/SEP01 | Créer un modèle d'export. |
| EXP/BL/BO01/SEP02 | Modifier un de ses modèles privés, éventuellement en le rendant public. |
| EXP/BL/BO01/SEP03 | Supprimer un de ses modèles privés. |
| EXP/BL/BO01/SEP04 | Consulter un modèle visible. |
| EXP/BL/BO01/SEP05 | Lister ses modèles et les modèles publics d'un écran. |
| EXP/BL/BO01/XEP02 | Rendre public un de ses modèles, définitivement. |
| EXP/BL/BO01/XEP03 | Copier un modèle visible en un modèle privé. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| Toutes les fonctionnalités de EXP | EXP/BL/VR01 | L'écran doit être une vue exportable du service qui sert la fonctionnalité ou, dans le service Plateforme, la vue d'un service métier reconnue au préfixe de sa clé. L'utilisateur doit détenir le privilège de lecture de cet écran : le droit d'exporter ne dispense pas du droit de lire. Ce privilège est contrôlé par le service qui détient l'écran, donc à l'exécution seulement pour la vue d'un autre service. Hormis la consultation de la définition (XEP01), l'utilisateur doit aussi être identifié par un code de contact. |
| EXP/BL/BO01/XEP01 | EXP/BL/BO01/XEP01/NR01 | Les champs exportables d'un objet ne sont pas déclarés : ce sont les champs simples de sa réponse, avec leur type, à l'exclusion des identifiants techniques et des collections. |
| EXP/BL/BO01/SEP01, SEP02, XEP03 | EXP/BL/BO01/SEP01/VR01 | Le nom doit être unique parmi les modèles de l'auteur pour cet écran, sans tenir compte de la casse. |
| EXP/BL/BO01/SEP01, SEP02 | EXP/BL/BO01/SEP01/VR02 | Chaque objet doit être déclaré par l'écran et n'apparaître qu'une fois ; chaque nom d'onglet doit compter de 1 à 31 caractères, sans \\\\ / ? * : [ ], et être unique dans le modèle ; chaque champ doit être un champ exportable de son objet et n'apparaître qu'une fois. L'objet principal doit avoir au moins un champ. Pour la vue d'un autre service, seule la forme du modèle est vérifiée : un objet principal avec au moins un champ, des noms d'onglets valides et distincts, aucun champ en double ; le service propriétaire ne lit, à l'exécution, que les objets et les champs qu'il déclare (EXP/BL/BO02/XEP03/NR01). |
| EXP/BL/BO01/SEP01, SEP02 | EXP/BL/BO01/SEP01/NR01 | L'objet principal est placé en premier, puis les dépendances dans l'ordre reçu ; les en-têtes et les noms d'onglets sont enregistrés tels que saisis. |
| EXP/BL/BO01/SEP02, SEP03 | EXP/BL/BO01/SEP02/VR01 | Seul l'auteur modifie ou supprime son modèle, et seulement tant qu'il est privé ; le modèle d'un autre est introuvable. |
| EXP/BL/BO01/SEP03 | EXP/BL/BO01/SEP03/VR01 | La suppression d'un modèle utilisé par un export personnalisé est refusée. |
| EXP/BL/BO01/SEP04, SEP05 | EXP/BL/BO01/SEP04/NR01 | Un utilisateur voit ses propres modèles et les modèles publics ; le modèle privé d'un autre est introuvable. |
| EXP/BL/BO01/XEP02 | EXP/BL/BO01/XEP02/NR01 | Le passage au public est définitif ; un modèle déjà public est rendu tel quel. |
| EXP/BL/BO01/XEP03 | EXP/BL/BO01/XEP03/NR01 | La copie est privée, appartient à l'utilisateur et reprend la description, les objets et les champs de l'original. |

### EXP/BL/BO02 — Export personnalisé

#### Vue d'ensemble

| Ref | Description |
|---|---|
| EXP/BL/BO02/SEP01 | Créer un export personnalisé : un modèle appliqué à une requête enregistrée. |
| EXP/BL/BO02/SEP02 | Modifier un de ses exports privés, éventuellement en le rendant public. |
| EXP/BL/BO02/SEP03 | Supprimer un de ses exports privés. |
| EXP/BL/BO02/SEP04 | Consulter un export visible. |
| EXP/BL/BO02/SEP05 | Lister ses exports et les exports publics d'un écran. |
| EXP/BL/BO02/XEP01 | Rendre public un de ses exports, définitivement. |
| EXP/BL/BO02/XEP02 | Copier un export visible en un export privé. |
| EXP/BL/BO02/XEP03 | Exécuter un export et télécharger le classeur. C'est la fonctionnalité CEP02 des services. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| EXP/BL/BO02/SEP01, SEP02, XEP02 | EXP/BL/BO02/SEP01/VR01 | Le nom doit être unique parmi les exports de l'auteur pour cet écran, sans tenir compte de la casse. |
| EXP/BL/BO02/SEP01, SEP02 | EXP/BL/BO02/SEP01/VR02 | Le modèle et la requête doivent être visibles par l'auteur (les siens ou des publics) et appartenir au même écran que l'export. |
| EXP/BL/BO02/SEP01, SEP02, XEP01 | EXP/BL/BO02/SEP01/VR03 | Un export public exige un modèle et une requête publics : il apparaît dans le menu d'export de tous, qui ne pourraient pas exécuter une partie privée. |
| EXP/BL/BO02/SEP02, SEP03 | EXP/BL/BO02/SEP02/VR01 | Seul l'auteur modifie ou supprime son export, et seulement tant qu'il est privé. |
| EXP/BL/BO02/SEP04, SEP05 | EXP/BL/BO02/SEP04/NR01 | Un utilisateur voit ses propres exports et les exports publics, avec le nom de leur modèle et de leur requête. |
| EXP/BL/BO02/XEP02 | EXP/BL/BO02/XEP02/NR01 | La copie est privée, appartient à l'utilisateur et garde le modèle, la requête et la description de l'original. |
| EXP/BL/BO02/XEP03 | EXP/BL/BO02/XEP03/VR01 | L'export doit être visible par l'utilisateur, ce que contrôle le service Plateforme en rendant sa description ; l'utilisateur doit détenir le privilège de lecture de l'écran, ce que contrôle le service qui détient l'écran. |
| EXP/BL/BO02/XEP03 | EXP/BL/BO02/XEP03/VR02 | La requête sélectionne au maximum 5 000 lignes principales ; au-delà, l'export est refusé avec l'invitation à affiner la requête. |
| EXP/BL/BO02/XEP03 | EXP/BL/BO02/XEP03/BR01 | Les lignes sont celles que la requête sélectionnerait sur l'écran, valeurs dynamiques comprises, dans son ordre de tri ; ses critères sont validés par la recherche de l'écran, si bien qu'un champ que l'écran ne connaît pas est refusé en le nommant. Les dépendances sont lues pour chaque ligne principale. |
| EXP/BL/BO02/XEP03 | EXP/BL/BO02/XEP03/NR01 | Le classeur a un onglet pour l'objet principal et un onglet par dépendance, pour les objets du modèle qui ont au moins une colonne et que l'écran déclare. Un onglet de dépendance commence par la clé de la ligne principale, sous l'en-tête que le modèle lui donne pour l'objet principal, sinon sous le nom du champ. Une colonne dont le champ est inconnu de l'écran reste vide. Le fichier se nomme `<nom de l'export>-<date>.xlsx`. |
| EXP/BL/BO02/XEP03 | EXP/BL/BO02/XEP03/ED01 | La description de l'export (nom, onglets et colonnes du modèle, critères et tri de la requête) est lue auprès du service Plateforme avec le jeton de l'utilisateur, qui doit détenir `EXPORT_READ` : un refus est rendu tel quel, une absence de réponse est signalée comme une indisponibilité. |

:::warning[À valider]

- Personne ne peut supprimer un modèle ou un export public, faute de fonctionnalité d'administration ; le
  passage au public d'un modèle ne vérifie rien.
- Un modèle ou une requête qui nomme un champ inconnu de l'écran d'un autre service est accepté à
  l'enregistrement et ne se révèle qu'à l'exécution ; un champ renommé par un service n'est pas réécrit dans
  les modèles et les requêtes enregistrés.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
