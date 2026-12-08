---
title: "SEQ — Génération du code"
sidebar_label: "SEQ — Génération du code"
sidebar_position: 6
description: "Couche métier de la fonction SEQ du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# SEQ — Génération du code

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Un type d'enregistrement dont le code peut être généré déclare, sur le champ du code, la forme de ses codes :
un **préfixe** (par exemple ITM), une **longueur** de partie numérique (par exemple 6) et le premier numéro à
émettre. Ces valeurs initiales créent la **définition de séquence** du type ; ensuite seule la configuration
fait foi, et un administrateur peut la modifier. Les séquences de tous les services sont conservées et
administrées par le service Plateforme (Plateforme, AGG).

Un type numéroté sur toute sa table a une seule séquence : sa définition. Un type qui appartient à un site
peut être **numéroté par site** : WO000001 au site SITE0001 et WO000001 au site SITE0002 sont alors deux
enregistrements distincts, dont la clé d'affaires est le couple (site, code). Chaque site a sa propre
séquence, et la définition n'est jamais incrémentée pour un tel type. Sont numérotés par site les actifs,
emplacements, compteurs, magasins, outils, ordres de travail, plans de maintenance et leurs générations,
demandes d'achat, bons de commande et réceptions.

La génération n'est qu'une aide : elle pré-remplit le champ du code, que l'utilisateur peut modifier ou saisir
lui-même ; l'unicité du code est contrôlée par le service à l'enregistrement, de la même façon dans les deux
cas. Une numérotation sans trou n'est pas garantie. Un type dont le code n'est créé que par le service
lui-même a aussi une séquence, sans exposer la génération.

## Domaines de valeur

Aucun domaine de valeur propre à cette fonction.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| SEQ/BL/BO01 | `SeedConfig` | Configuration de séquence | (service, type d'enregistrement, site) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### SEQ/BL/BO01 — Configuration de séquence

La configuration est la séquence d'un type d'enregistrement d'un service, pour un site ou, site vide, la
définition du type ; ce triplet est unique. Elle fixe le préfixe (éventuellement vide), la longueur de la
partie numérique et le dernier numéro émis. La longueur est un minimum : au-delà, le numéro s'écrit avec plus
de chiffres.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Services de domaine | Type d'enregistrement | `@SeedField` | Type dont le champ de code est annoté : un seul champ par type, de type texte. L'annotation donne le préfixe, la longueur (6 par défaut) et le premier numéro (1 par défaut) de la définition initiale et, pour une numérotation par site, l'attribut du site, lui aussi de type texte. Une déclaration invalide empêche le service de démarrer. | SEQ |
| Service Plateforme | Site | — | Site que numérote la séquence d'un site, désigné par son code. | — |
| Service Plateforme | Console des séquences | — | Consulte et modifie les configurations de tous les services, site par site (SEP02, SEP04, SEP05 ; Plateforme, AGG). | — |
| Service de base | Générateur de codes | `SeedCodeGenerator` | Composant déclaré dans chaque service : il contrôle la règle du site, demande le numéro au service Plateforme et vérifie que le code n'est pas déjà pris dans la table du type. Le service Plateforme génère ses propres codes sans appel réseau. | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### SEQ/BL/BO01 — Configuration de séquence

#### Vue d'ensemble

| Ref | Description |
|---|---|
| SEQ/BL/BO01/XEP01 | Générer le prochain code d'un type d'enregistrement, pour un site s'il est numéroté par site. |
| SEQ/BL/BO01/SEP02 | Modifier une configuration de séquence : préfixe, longueur, dernier numéro émis. |
| SEQ/BL/BO01/SEP04 | Consulter une configuration de séquence. |
| SEQ/BL/BO01/SEP05 | Lister les configurations de séquence de tous les services, définitions et séquences des sites. |
| SEQ/BL/BO01/XEP03 | Lister les types d'enregistrements du service qui portent une séquence, avec leurs valeurs déclarées. |
| SEQ/BL/BO01/BT01 | Enregistrer au démarrage du service, auprès du service Plateforme, la définition de chaque type qui n'en a pas encore. |

SEP02, SEP04 et SEP05 sont servies par la console des séquences du service Plateforme. Une configuration n'est
créée par aucun utilisateur, et sa suppression n'est pas offerte : la définition naît au démarrage (BT01) ou,
à défaut, à la première génération (XEP01/VR01), la séquence d'un site à sa première génération (XEP01/PC02).

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/VR01 | Le type doit porter `@SeedField` dans le service ; sinon « Aucune configuration de numérotation pour l'entité ». Une séquence que le service Plateforme ne connaît pas encore (BT01) est créée à la première génération, avec les valeurs de l'annotation. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/VR02 | Le site est obligatoire pour un type numéroté par site (« Les codes … sont numérotés par site ») et refusé pour un type numéroté sur toute sa table (« … aucun site ne peut être indiqué ») ; ce contrôle est fait par le service qui détient le type, avant tout appel. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/NR01 | Le code est seulement proposé ; la génération d'un type est ouverte à qui peut modifier ce type. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/BR01 | Code = préfixe + numéro complété à gauche de zéros jusqu'à la longueur (ITM000001) ; un préfixe vide donne un code purement numérique. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/BR02 | Numéro = dernier numéro émis de la séquence + 1, émis par le service Plateforme. Tant que le code obtenu existe déjà dans le champ de code du type (pour le même site lorsque le type est numéroté par site), parce qu'il a été saisi à la main, importé ou repris d'un autre système, le numéro suivant est demandé ; au-delà de 1 000 codes pris d'affilée, la génération échoue. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/PC01 | Le service Plateforme fait du numéro émis le dernier numéro de la séquence et valide ce changement aussitôt, dans sa propre transaction et non dans celle de l'appelant : un numéro est consommé même si l'enregistrement n'est pas créé, et un numéro sauté parce que déjà pris l'est aussi ; les trous dans la séquence sont normaux. La séquence est verrouillée pendant l'émission : deux demandes simultanées ne reçoivent jamais le même numéro ; deux sites ne s'attendent pas l'un l'autre. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/PC02 | À la première génération pour un site, la séquence du site est créée par le service Plateforme par recopie du préfixe, de la longueur et du dernier numéro de la définition, sous le verrou de la définition : le premier code d'un site suit donc le numéro qu'indique la définition à ce moment. |
| SEQ/BL/BO01/XEP01 | SEQ/BL/BO01/XEP01/ED01 | La génération appelle le service Plateforme directement, sur ses routes internes, jamais par la passerelle, qui les refuse à tous (sous le profil local, à l'adresse `elite.internal.platform-url`). L'appel n'exige pas de jeton : un traitement sans utilisateur, comme la génération des ordres préventifs, peut ainsi obtenir un code ; un jeton, s'il est transmis, désigne l'auteur sur la séquence. Si le service Plateforme ne répond pas, la génération est refusée : aucun enregistrement dont le code est généré par le service ne peut être créé pendant sa panne, alors qu'un code saisi reste possible. Un refus du service Plateforme est rendu avec sa phrase. |
| SEQ/BL/BO01/SEP02 | SEQ/BL/BO01/SEP02/NR01 | La longueur doit valoir au moins 1 et le dernier numéro au moins 0. Les valeurs modifiées s'appliquent dès la génération suivante ; un redémarrage ne les écrase pas. Modifier la définition d'un type numéroté par site ne change que les sites qui n'ont pas encore de séquence. |
| SEQ/BL/BO01/SEP02 | SEQ/BL/BO01/SEP02/NR02 | Le service, le type et le site d'une configuration ne changent jamais : les valeurs reçues pour eux sont ignorées. |
| SEQ/BL/BO01/XEP03 | SEQ/BL/BO01/XEP03/NR01 | Les types sont listés par ordre de nom, avec leurs valeurs déclarées, non celles des configurations. Un service qui héberge un module ne liste que ses propres types ; le module liste les siens sous son préfixe, et leurs séquences sont tenues sous son nom (onglet principal, Module hébergé). |
| SEQ/BL/BO01/BT01 | SEQ/BL/BO01/BT01/NR01 | Au démarrage, le service envoie ses déclarations au service Plateforme. Seule la définition (site vide) est créée, et seulement si elle n'existe pas, avec le préfixe et la longueur de l'annotation et un dernier numéro égal au premier numéro moins un ; une configuration existante n'est jamais modifiée. L'écriture est attribuée à l'acteur SYSTEM. |
| SEQ/BL/BO01/BT01 | SEQ/BL/BO01/BT01/NR02 | L'enregistrement se fait en arrière-plan et n'empêche jamais le service de démarrer : un échec est retenté après 10 secondes, 30 secondes, 1, 2, 5 et 10 minutes, puis abandonné, la définition étant alors créée à la première génération (XEP01/VR01). Deux instances qui démarrent ensemble n'en créent qu'une. |

:::warning[À valider]

- Ramener le dernier numéro émis en arrière est accepté (les codes déjà pris sont ensuite sautés) ; la
  séquence d'un site ne se crée qu'à sa première génération, si bien qu'on ne peut pas régler le préfixe d'un
  site avant. La panne du service Plateforme empêche de créer tout enregistrement dont le code est généré. Ses
  routes internes sont ouvertes sans jeton à tout ce qui est dans l'installation, qui peut ainsi faire avancer
  une séquence (au prix d'un trou).

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
