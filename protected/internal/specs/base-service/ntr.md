---
title: "NTR — Demandes de notification"
sidebar_label: "NTR — Demandes de notification"
sidebar_position: 14
description: "Couche métier de la fonction NTR du service de base : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# NTR — Demandes de notification

Fonction du [service de base (BAS)](./index.md).

## Vue d'ensemble

Une notification prévient les membres d'un groupe qu'une action a réussi ou échoué, ou les informe d'un fait :
un ordre de travail créé, une commande approuvée, un stock passé sous son seuil. Un service la demande en
publiant une **demande de notification**, qui dit quelle notification (son **code**), avec quelle issue et
avec quelles **valeurs**. Le service Plateforme retrouve le modèle de notification qui porte ce code ; c'est
le modèle qui décide du texte, du lien, de l'icône et des destinataires (Plateforme, NTF).

Le service de base fournit la publication à chaque service, qui publie là où il le décide, que l'action vienne
d'une requête, d'une ligne d'import, d'un consommateur d'événements ou d'une tâche de fond. Une notification
ne retarde ni ne fait jamais échouer l'action qu'elle annonce ; en contrepartie, une demande peut être perdue.

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| NTR/BL/VD01 | `Outcome` | Issue d'une demande de notification |
| NTR/BL/VD03 | `Origin` | Origine d'une demande de notification |

Les valeurs de ces domaines circulent dans l'événement : elles ne sont jamais renommées.

### NTR/BL/VD01 — Issue d'une demande de notification

| Code | Description |
|---|---|
| SUCCESS | L'action que la notification annonce a réussi. |
| ERROR | L'action que la notification annonce a échoué. |
| INFO | La notification informe seulement, sans annoncer la réussite ou l'échec d'une action ; seul un modèle d'issue INFO y répond. |

### NTR/BL/VD03 — Origine d'une demande de notification

| Code | Description |
|---|---|
| INTERNAL | L'événement notifié s'est produit dans l'application. C'est l'origine de toute demande publiée par un service de la plateforme ; une demande sans origine est lue comme INTERNAL. |
| EXTERNAL | L'événement notifié s'est produit hors de l'application, dans un système dont la plateforme est informée. Aucun service ne publie cette origine. |

Un modèle de notification n'envoie que sur les demandes dont l'origine est sa portée (Plateforme, NTF).

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| NTR/BL/BO01 | `NotificationRequestedEvent` | Demande de notification | Aucune : désignée par son identifiant | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### NTR/BL/BO01 — Demande de notification

La demande de notification est un événement : le service qui la publie ne la conserve pas. Elle désigne le
modèle par son **code de notification**, clé d'affaires du modèle dans le service Plateforme (MNT-WO-CREATE,
PRC-PO-APPROVE, INV-STOCK-LOW), qui n'est jamais renommé ni réutilisé. Ses **valeurs** sont une liste de clés
et de textes qui renseignent les variables `{clé}` du titre, de la description, du lien et de l'icône du
modèle.

Le choix des clés que porte un code appartient au service qui le publie : chaque service regroupe ses codes et
leurs clés dans un seul composant et les spécifie comme des événements de ses fonctionnalités ; la
documentation du modèle les liste pour l'administrateur. Rien ne vérifie que les deux concordent, ni qu'un
modèle existe pour un code publié.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| Service de base | Publication | `NotificationPublisher` | Composant fourni à chaque service : il construit et publie la demande (réussite, échec, ou issue choisie par l'appelant), prépare la liste ordonnée des valeurs et rédige le texte d'une exception. | — |
| Services de domaine | Producteur | `<Service>Notifications` | Composant de chaque service qui publie : il déclare les codes du service et prépare, pour chacun, les valeurs de ses clés. | — |
| OBX/BL/BO01 | Événement remis au service Système | — | Message par lequel la demande est remise, en publication asynchrone (OBX/BL/BO01/XEP03). | — |
| Service Plateforme | Modèle de notification | — | Modèle qui porte le code (un modèle par code), l'issue sur laquelle il envoie, sa portée et son groupe destinataire ; il consomme les demandes et crée les notifications (Plateforme, NTF). | — |

#### Cycle de vie

Sans objet : l'objet ne porte pas de statut.

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste les fonctionnalités que la capacité ajoute à tout
service qui la branche, et les spécificités portent leurs règles communes ; les spécifications des services de
domaine ne les répètent pas.

### NTR/BL/BO01 — Demande de notification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| NTR/BL/BO01/XEP01 | Publier une demande de notification : code, issue et valeurs. |

La fonction n'ajoute aucune route : XEP01 est appelée par le service là où il décide de notifier.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/NR02 | L'appelant ne s'aperçoit jamais d'une demande qui ne peut pas être préparée ou remise : l'erreur est journalisée et ignorée (OBX/BL/BO01/XEP03/BR01). Un service qui ne publie aucun événement (contexte de test réduit) ne publie pas de demande. |
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/NR03 | Valeurs : chaque clé est conservée avec le texte de sa valeur, une valeur absente donnant un texte vide ; une clé absente est ignorée, et l'ordre des clés données est conservé. Le service prépare les valeurs sans les traduire, une valeur par clé : un statut est son code, une date est au format ISO. |
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/BR01 | Moment de la publication. La demande est publiée de façon asynchrone (OBX/BL/BO01/XEP03) : elle n'est remise qu'une fois la transaction de l'appelant validée, et une transaction annulée n'annonce rien. Un échec doit donc être publié en dehors de la transaction qui a échoué. |
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/BR04 | Texte d'une exception, que le service passe dans une valeur (par exemple la clé error) : pour une exception traduite de la plateforme, ses messages rédigés en anglais à partir des fichiers de messages du service (plusieurs messages séparés par « ; ») ; pour toute autre exception, son message tel quel ; à défaut de message, le nom de la classe de l'exception. Le texte est tronqué à 1 000 caractères. |
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/BR06 | Contenu de la demande : l'identifiant est tiré au hasard, et c'est lui qui rend le consommateur idempotent ; l'instant est celui de l'appel ; l'acteur est celui de la requête ou du traitement en cours (code du contact de l'utilisateur connecté, acteur système du traitement, nom du service pour un jeton de service, ou vide) ; le service est celui qui publie ; l'origine est toujours INTERNAL. L'issue est SUCCESS ou ERROR selon la publication demandée, ou celle que l'appelant donne (y compris INFO). |
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/PC01 | La demande est publiée avec le code de notification pour clé (NTR/BL/BO01/XEP01/EV01). |

:::warning[À valider]

- Une demande de notification peut être perdue sans autre trace que le journal du service, si le service
  s'arrête ou si le service Système reste injoignable plus longtemps que les tentatives. C'est un choix (une
  notification ne doit jamais faire échouer l'action), mais aucune reprise n'existe.
- Les clés que porte un code ne sont contrôlées nulle part ; une clé qui diffère de la variable `{clé}` du
  modèle laisse cette variable non remplie, affichée telle quelle. Un code publié sans modèle n'est que
  journalisé par le service Plateforme.
- Le texte d'une exception n'est rédigé qu'en anglais, y compris pour des destinataires francophones.
  L'origine EXTERNAL n'est publiée par aucun service : le point d'entrée des événements extérieurs à la
  plateforme reste à concevoir.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| NTR/BL/BO01/XEP01 | NTR/BL/BO01/XEP01/EV01 | Publication de l'événement `platform.notification.requested`, clé = code de notification, à chaque demande de notification d'un service. Consommé par le service Plateforme, qui crée une notification pour chaque membre du groupe du modèle actif portant ce code, lorsque l'issue et l'origine de la demande correspondent à celles du modèle. |
