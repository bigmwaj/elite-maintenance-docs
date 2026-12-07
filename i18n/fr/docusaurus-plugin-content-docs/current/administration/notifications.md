---
sidebar_position: 8
title: "Notifications"
description: "Régler quels événements envoient une notification, à qui, avec quel texte, et remplir les groupes destinataires."
---

# Notifications

Une prise en charge vient d'être démarrée à l'URDM ; un avis de retraitement vient d'être signalé ; le stock d'un consommable passe sous son seuil. Qui doit le savoir, et comment ? C'est ce que règlent les **modèles de notification**. Ils décident du texte, du lien et **du groupe de personnes** qui reçoit la cloche. Cette page est la face administrateur ; la face utilisateur (la cloche, la liste) est dans [Notifications](../prendre-en-main/notifications.md).

## Comment ça marche

Quand un événement survient (un statut change, un seuil est franchi, une génération échoue), la plateforme publie un **code de notification** et une liste de **clés et de valeurs** (le numéro de l'enregistrement, le site, le statut…). Le **modèle** portant ce code décide du reste :

```mermaid
flowchart LR
  A[Événement] --> B[Code et valeurs]
  B --> C[Modèle du même code]
  C --> D[Groupe destinataire]
  D --> E[Cloche de chaque membre]
```

Chaque membre du groupe **au moment de l'envoi** reçoit une notification. En plus, **tout compte actif qui détient le rôle Administrateur de la plateforme** la reçoit, quel que soit le groupe du modèle. Aucun autre rôle n'est consulté : seul compte l'appartenance au groupe. Un compte désactivé ou dont l'appartenance au groupe n'est pas en vigueur aujourd'hui ne reçoit rien.

## Avant de commencer

:::note[Droits nécessaires]
`NOTIFICATION_TEMPLATE_READ` et `NOTIFICATION_TEMPLATE_WRITE` avec le menu correspondant (inclus dans le rôle Administrateur de la plateforme). Remplir les groupes demande les droits de la sécurité (voir [Utilisateurs et accès](./utilisateurs-et-acces.md)).
:::

Écran : <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Modèles de notification</span>.

## Ce que vous pouvez faire, et ne pas faire

- Vous **modifiez** ou **supprimez** un modèle.
- Vous **ne créez pas** de modèle depuis l'application : il n'y a ni bouton d'ajout ni copie. Les modèles sont créés par la plateforme (à l'installation) ; réappliquer leur script restaure un modèle supprimé, sans toucher à ceux qui existent. Demandez-le à la personne qui installe la plateforme.
- Le **code** d'un modèle ne se modifie jamais : c'est ce que les services publient. Un modèle dont le code n'est publié par personne n'envoie simplement rien. La plateforme ne vérifie pas que le code existe.

## Modifier un modèle

Ouvrez le modèle, puis réglez :

| Champ | Rôle |
|---|---|
| **Code** | Le code que publient les services. Affiché, jamais modifié. |
| **Nom** et **documentation** | Pour vous seul. **Listez dans la documentation les clés que porte le code**, une par ligne, sous la forme `clé : intitulé` ; la plateforme ne le vérifie pas, mais c'est votre mémoire des clés disponibles. |
| **Résultat** (<span class="ui">Envoi</span>) | <span class="ui">Succès</span>, <span class="ui">Erreur</span>, <span class="ui">Succès ou erreur</span> ou <span class="ui">Information</span>. Le modèle n'envoie que lorsque l'acte rapporté a ce résultat. <span class="ui">Information</span> sert aux notifications qui ne font qu'informer, comme celles d'un système extérieur. |
| **Portée** | <span class="ui">Interne</span> ou <span class="ui">Externe</span>. Un modèle n'envoie que sur les événements de sa portée. |
| **Groupe destinataire** | Le groupe dont chaque membre reçoit la notification. |
| **Lien** (<span class="ui">Lien</span>) | La page que le destinataire ouvre depuis la notification. |
| **Icône** | Le nom d'une icône Material, par exemple `build`, ou une clé unique entre accolades. Vide : l'icône de la page du lien, sinon celle du résultat. |
| **Actif** | Un modèle inactif n'envoie rien. |
| **Traductions** | Titre et description, en anglais et en français. |

### Le texte, avec des clés

Dans le titre, la description et le lien, une clé entre accolades est **remplacée par sa valeur** : `{orderCode}`, `{siteCode}`. Une clé sans valeur reste écrite telle quelle. Rien d'autre n'est interprété.

Le texte est rempli **à la lecture**, pas à l'envoi : modifier un modèle change donc aussi les notifications déjà reçues. Si un modèle est supprimé, les notifications déjà reçues s'affichent avec le message « le modèle de cette notification n'existe plus », sans texte ni lien.

### Le lien

- Pour un modèle **interne** : une page de l'application, qui commence par une seule `/`, avec des clés, par exemple `/reprocessing/orders/{orderId}/edit`.
- Pour un modèle **externe** : une adresse complète qui commence par `https://`, ou une seule clé comme `{link}` quand l'événement fournit toute l'adresse. Elle s'ouvre dans un nouvel onglet.
- Vide : une notification sans lien.

Un lien qui, une fois rempli, n'est pas une page de l'application (interne) ou pas une adresse `https` (externe) est ignoré.

Quand vous saisissez le lien d'un modèle interne, l'icône par défaut est celle de l'entrée de menu vers laquelle il pointe.

## Les groupes destinataires

Un modèle ne fait que **désigner** un groupe ; c'est à vous de **le remplir**. La plateforme crée les groupes **vides**. Ouvrez <span class="ui">Sécurité</span> › <span class="ui">Groupes</span>, choisissez le groupe, puis ajoutez ses membres dans l'onglet <span class="ui">Utilisateurs</span>. Un groupe qu'un modèle utilise ne peut pas être supprimé.

Un groupe correspond à un **public**, pas à une personne : tous ses membres reçoivent tout ce que ses modèles envoient. Pour qu'une personne ne reçoive que les notifications qui la concernent, ajoutez-la seulement aux groupes de son métier.

| Groupe | Public | Codes qu'il reçoit |
|---|---|---|
| `STD-NOTIF_REPROCESSING` | Le poste de retraitement | `RPR-NOTICE-OPEN`, `RPR-ORDER-START`, `RPR-ORDER-COMPLETE` |
| `STD-NOTIF_DISPATCH_DESK` | Le travail du répartiteur | `DSP-DRQ-SUBMIT`, et selon le mode `DSP-TRO-RECEIVE` |
| `STD-NOTIF_DISPATCH_FOLLOWUP` | Le suivi du demandeur | `DSP-DRQ-APPROVE`, `DSP-DRQ-REVISE`, `DSP-DRQ-CANCEL`, et selon le mode `DSS-DOR-DELIVER`, `DSP-TRO-DEPART`, `DSP-SHP-DEPART` |
| `STD-NOTIF_MAINTENANCE_PLANNING` | Le travail à planifier | `MNT-WO-CREATE`, `MNT-PM-GENERATE` |
| `STD-NOTIF_MAINTENANCE_EXECUTION` | L'avancement du travail | `MNT-WO-STATUS` |
| `STD-NOTIF_MAINTENANCE_ALERTS` | Un plan resté en retard à cause d'un échec | `MNT-PM-GENERATE-ERROR` |
| `STD-NOTIF_PURCHASING` | Les achats | `PRC-PR-APPROVE`, `PRC-PO-APPROVE`, `PRC-INV-APPROVE` |
| `STD-NOTIF_RECEIVING` | La réception | `PRC-RCP-ACCEPT`, `INV-TIR-OPEN` |
| `STD-NOTIF_STOCK_ALERTS` | Les anomalies de stock | `INV-STOCK-LOW`, `INV-STOCK-NEGATIVE` |
| `STD-NOTIFICATIONS` | Les informations venant d'un système extérieur | `EXT-INFO` |

Les comptes de démonstration reçus avec l'installation sont déjà membres des groupes de leur métier.

## Les notifications livrées

| Code | Quand elle part |
|---|---|
| `RPR-NOTICE-OPEN` | Un avis de retraitement est signalé. |
| `RPR-ORDER-START` | Une prise en charge est démarrée. |
| `RPR-ORDER-COMPLETE` | Une prise en charge est terminée. |
| `DSP-DRQ-SUBMIT` | Une demande de mise à disposition est soumise. |
| `DSP-DRQ-APPROVE` | Une demande est approuvée. |
| `DSP-DRQ-REVISE` | Une demande est renvoyée en révision. |
| `DSP-DRQ-CANCEL` | Une demande est annulée. |
| `MNT-WO-CREATE` | Un bon de travail est créé. |
| `MNT-WO-STATUS` | Un opérateur change le statut d'un bon de travail. |
| `MNT-PM-GENERATE` | Un bon de travail préventif est généré. |
| `MNT-PM-GENERATE-ERROR` | La génération d'un bon préventif échoue. |
| `PRC-PR-APPROVE` | Une demande d'achat est approuvée. |
| `PRC-PO-APPROVE` | Un bon de commande est approuvé. |
| `PRC-INV-APPROVE` | Une facture fournisseur est approuvée. |
| `PRC-RCP-ACCEPT` | Une réception est acceptée. |
| `INV-TIR-OPEN` | Une demande d'entrée d'outils est ouverte à la suite d'une réception. |
| `INV-STOCK-LOW` | Un solde passe sous son seuil de réapprovisionnement. |
| `INV-STOCK-NEGATIVE` | Un débit fait passer le solde d'un article sous zéro (une fois par passage). |
| `EXT-INFO` | Un système extérieur envoie une information (modèle externe générique : titre, message, icône et lien viennent de l'événement). |

:::info[Hôpital (intra-hospitalier)]
`DSS-DOR-DELIVER` : un ordre de mise à disposition est livré à la salle d'intervention ; la demande est alors terminée.
:::

:::info[Centre de retraitement]
`DSP-TRO-DEPART` (un ordre de transfert est parti), `DSP-TRO-RECEIVE` (un ordre de transfert est reçu) et `DSP-SHP-DEPART` (un groupage est parti).
:::

Seul un changement fait par un **opérateur** déclenche les notifications de statut ; un changement fait par le système n'en envoie pas. Une approbation refusée n'envoie rien.

## Conservation

Les notifications sont conservées **un mois**, lues ou non, puis purgées par une tâche de fond réglable (voir [Système](./systeme.md)).

## Pour aller plus loin

- [Notifications (côté utilisateur)](../prendre-en-main/notifications.md)
- [Utilisateurs et accès](./utilisateurs-et-acces.md)
- [Système](./systeme.md)
