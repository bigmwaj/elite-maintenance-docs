---
title: "NTF — Notifications"
sidebar_label: "NTF — Notifications"
sidebar_position: 13
description: "Couche métier de la fonction NTF du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# NTF — Notifications

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction Notifications informe les utilisateurs, dans l'application seulement, de ce qui se passe sur la
plateforme : un bon de travail créé, une demande d'achat approuvée, un stock passé sous son point de commande.
Elle tient les **modèles de notification**, livrés par script et adaptés par un administrateur, et les
**notifications** de chaque destinataire, qu'il lit depuis la cloche de la barre d'outils et la page
Notifications.

Un service demande une notification en publiant un **code de notification** et des **valeurs** (service de
base, fonction NTR). Le service Plateforme consomme cette demande : le modèle qui porte le code décide si une
notification est créée et pour qui. La notification conserve le code, l'issue et les valeurs de la demande ;
son texte, son lien et son icône sont ceux du modèle, remplis avec ces valeurs à chaque lecture.

**Modèles livrés.** Le script des modèles livrés (`db/notification/notification-templates.sql`, appliqué à la
main après les migrations du service) crée dix groupes destinataires vides, préfixés STD-, un modèle actif
pour chacun des dix-huit codes que publient les services dans les deux modes d'application, et le modèle
générique EXT-INFO des événements extérieurs. Un script par mode crée les modèles du service de mise à
disposition du mode : `notification-templates-reprocessing-center.sql` pour les trois codes des ordres de
transfert et des groupages, `notification-templates-intra-hospital.sql` pour le code de l'ordre de mise à
disposition. Un script de mode efface d'abord les modèles de l'autre mode, avec leurs traductions, et crée
lui-même les deux groupes de la mise à disposition s'ils manquent : il s'applique avant ou après le script
commun, et une base ne porte que les modèles d'un mode. Chaque script peut être rejoué : il ne fait que créer
et laisse tel quel un modèle dont le code existe déjà. Chaque modèle livré envoie au groupe de son public, a
un titre et une description en anglais et en français, l'icône de l'entrée de menu de l'objet qu'il ouvre et
une documentation qui liste ses clés sous la forme « clé : intitulé ». Les valeurs arrivent non traduites : un
statut par son code, une date au format ISO. Le service Plateforme ne publie aucun code.

| Code | Issue et portée | Icône et lien | Publié par | Clés transmises |
|---|---|---|---|---|
| MNT-WO-CREATE | SUCCESS, INTERNAL | `assignment` `/maintenance/{workOrderId}/edit` | Maintenance : création d'un bon de travail. | workOrderId, workOrderNumber, title, workType, priority, siteCode, assetNumber, locationCode, dueDate, actor |
| MNT-WO-STATUS | SUCCESS, INTERNAL | `assignment` `/maintenance/{workOrderId}/edit` | Maintenance : chaque changement de statut d'un bon de travail par un opérateur. | workOrderId, workOrderNumber, title, siteCode, previousStatus, status, memo, actor |
| MNT-PM-GENERATE | SUCCESS, INTERNAL | `event_repeat` `/maintenance/{workOrderId}/edit` | Maintenance : un plan de maintenance préventive génère son bon de travail. | planId, planCode, planName, workOrderId, workOrderNumber, siteCode, assetNumber, dueDate |
| MNT-PM-GENERATE-ERROR | ERROR, INTERNAL | `event_repeat` `/maintenance/plans/{planId}/edit` | Maintenance : la génération d'un plan échoue (le plan reste dû). | planId, planCode, planName, siteCode, assetNumber, error |
| PRC-PR-APPROVE | SUCCESS, INTERNAL | `request_quote` `/procurement/purchase-requests/{purchaseRequestId}/edit` | Achats : approbation d'une demande d'achat. | purchaseRequestId, purchaseRequestNumber, description, siteCode, storeRoomCode, requestedByCode, requestedByName, neededBy, lineCount, actor |
| PRC-PO-APPROVE | SUCCESS, INTERNAL | `receipt_long` `/procurement/purchase-orders/{purchaseOrderId}/edit` | Achats : approbation d'un bon de commande. | purchaseOrderId, purchaseOrderNumber, description, vendorCode, vendorName, siteCode, storeRoomCode, expectedDeliveryDate, lineCount, totalAmount, actor |
| PRC-INV-APPROVE | SUCCESS, INTERNAL | `request_page` `/procurement/invoices/{invoiceId}` | Achats : approbation d'une facture fournisseur, après le rapprochement à trois voies (commande, réceptions, facture) ; le montant est dû au fournisseur. | invoiceId, invoiceNumber, vendorInvoiceNumber, purchaseOrderNumber, vendorCode, vendorName, siteCode, invoiceDate, dueDate, lineCount, subtotalAmount, taxAmount, totalAmount, actor |
| PRC-RCP-ACCEPT | SUCCESS, INTERNAL | `inventory` `/procurement/receptions/{receptionId}` | Achats : acceptation d'une réception. | receptionId, receptionNumber, purchaseOrderNumber, vendorCode, vendorName, siteCode, receivedDate, receivedByName, deliverySlipNumber, lineCount, actor |
| INV-STOCK-LOW | SUCCESS, INTERNAL | `warehouse` `/inventory/item-stock/{itemStockId}` | Inventaire : un mouvement fait passer un solde sous son point de commande. | itemStockId, itemNumber, itemDescription, storeRoomCode, storeRoomName, siteCode, onHand, reorderPoint, reorderQuantity, unitOfMeasureCode |
| INV-STOCK-NEGATIVE | SUCCESS, INTERNAL | `warehouse` `/inventory/item-stock/{itemStockId}` | Inventaire : une sortie ou un transfert fait passer le stock logique d'un article sous zéro dans un magasin ; une seule fois, au passage sous zéro, et non à chaque mouvement d'un solde déjà négatif. | itemStockId, itemNumber, itemDescription, storeRoomCode, storeRoomName, siteCode, onHand, quantity, unitOfMeasureCode |
| INV-TIR-OPEN | SUCCESS, INTERNAL | `move_to_inbox` `/inventory/tool-intake-requests/{toolIntakeRequestId}` | Inventaire : une réception acceptée ouvre une demande d'entrée d'outils. | toolIntakeRequestId, receptionNumber, purchaseOrderNumber, vendorCode, siteCode, receivedDate, lineCount, toolCount |
| DSP-DRQ-SUBMIT | SUCCESS, INTERNAL | `assignment_returned` `/dispatch/{dispatchRequestId}/edit` | Mise à disposition commune : un opérateur soumet une demande de mise à disposition. | dispatchRequestId, dispatchRequestCode, intervention, siteCode, interventionStoreRoomCode, storageStoreRoomCode, requesterCode, requesterName, requestedForCode, requestedForName, priority (LOW, NORMAL, HIGH, URGENT), priorityReason (motif de l'urgence, vide sinon), periodStart, periodEnd, lineCount, memo, actor |
| DSP-DRQ-APPROVE | SUCCESS, INTERNAL | `assignment_returned` `/dispatch/{dispatchRequestId}/edit` | Mise à disposition commune : le dispatcheur approuve une demande (l'ordre du mode est généré : ordre d'envoi ou ordre de mise à disposition). | Clés de DSP-DRQ-SUBMIT. |
| DSP-DRQ-REVISE | SUCCESS, INTERNAL | `assignment_returned` `/dispatch/{dispatchRequestId}/edit` | Mise à disposition commune : le dispatcheur renvoie une demande en révision, avec son motif (memo). | Clés de DSP-DRQ-SUBMIT. |
| DSP-DRQ-CANCEL | SUCCESS, INTERNAL | `assignment_returned` `/dispatch/{dispatchRequestId}/edit` | Mise à disposition commune : une demande est annulée, avec son motif (memo). | Clés de DSP-DRQ-SUBMIT. |
| DSP-TRO-DEPART | SUCCESS, INTERNAL | `swap_horiz` `/advanced-dispatch/transfer-orders/{transferOrderId}/edit` | Mise à disposition avancée (mode centre de retraitement) : un ordre de transfert part, seul ou avec son groupage. | transferOrderId, transferOrderCode, orderType, dispatchRequestCode (vide sur un ordre de retour), priority (priorité de la demande, vide sur un ordre de retour), siteCode, originStoreRoomCode, destinationStoreRoomCode, plannedDepartureAt, plannedArrivalAt, lineCount, actor, shipmentCode |
| DSP-TRO-RECEIVE | SUCCESS, INTERNAL | `swap_horiz` `/advanced-dispatch/transfer-orders/{transferOrderId}/edit` | Mise à disposition avancée (mode centre de retraitement) : la réception d'un ordre de transfert est confirmée à destination. | Clés de DSP-TRO-DEPART, sauf shipmentCode. |
| DSP-SHP-DEPART | SUCCESS, INTERNAL | `inventory_2` `/advanced-dispatch/shipments/{shipmentId}/edit` | Mise à disposition avancée (mode centre de retraitement) : un groupage part (tous ses ordres de transfert passent en transit). | shipmentId, shipmentCode, shipmentType, siteCode, originStoreRoomCode, destinationStoreRoomCode, plannedDepartureAt, runCode, orderCount, actor |
| DSS-DOR-DELIVER | SUCCESS, INTERNAL | `local_shipping` `/standard-dispatch` | Mise à disposition standard (mode intra-hospitalier) : un ordre de mise à disposition est livré à la salle d'intervention ; la demande est alors terminée. | orderCode, requestCode, siteCode, priority (priorité de la demande), interventionStoreRoomCode, deliveredBy (code du contact qui a confirmé la livraison) |
| RPR-NOTICE-OPEN | SUCCESS, INTERNAL | `cleaning_services` `/reprocessing/notices/{noticeId}/edit` | Retraitement : un avis de retraitement est émis à la main (avis standard, tâche de mise à disposition) ou ouvert à la réception d'un ordre de transfert retour. | noticeId, noticeCode, siteCode, storeRoomCode, origin (STANDARD, DISPATCH_TASK, RETURN_TRANSFER_ORDER), originReference (vide pour un avis standard), actor |
| RPR-ORDER-START | SUCCESS, INTERNAL | `cleaning_services` `/reprocessing/orders/{orderId}/edit` | Retraitement : une prise en charge démarre, les gammes de ses groupes s'exécutent. | orderId, orderCode, siteCode, storeRoomCode, instrumentCount (kits et outils, outils des kits compris), actor |
| RPR-ORDER-COMPLETE | SUCCESS, INTERNAL | `cleaning_services` `/reprocessing/orders/{orderId}/edit` | Retraitement : une prise en charge est terminée, tous ses groupes ont fini leur gamme et les instruments sont libérés. | Clés de RPR-ORDER-START. |
| EXT-INFO | INFO, EXTERNAL | `{icon}` `{link}` | Aucun service : modèle générique des événements extérieurs à l'application, dont le titre est `{title}` et la description `{message}`. | icon (nom d'icône Material, sinon l'icône Info), title, message, link (adresse complète en `https://`, ouverte dans un nouvel onglet) |

Les titres et les descriptions livrés des demandes de mise à disposition et des ordres de transfert
n'affichent ni la priorité ni le motif d'urgence, que leur documentation liste. Les groupes destinataires
créés par les scripts, et les codes que chacun reçoit, sont les suivants. Un groupe atteint tous ses membres,
jamais la seule personne que concerne l'enregistrement : le requérant d'une demande de mise à disposition
reçoit son approbation seulement s'il est membre de STD-NOTIF_DISPATCH_FOLLOWUP. Un utilisateur rejoint autant
de groupes que de familles de notifications qu'il veut recevoir ; tant qu'un groupe est vide, seuls les
administrateurs de la plateforme reçoivent ses notifications. Un modèle livré qui ne figure dans aucun groupe
fait échouer le script.

| Code | Description |
|---|---|
| STD-NOTIF_MAINTENANCE_PLANNING | Bons de travail à planifier, créés à la main ou générés par la maintenance préventive : MNT-WO-CREATE, MNT-PM-GENERATE. |
| STD-NOTIF_MAINTENANCE_EXECUTION | Avancement des bons de travail, chaque changement de statut fait par un opérateur : MNT-WO-STATUS. |
| STD-NOTIF_MAINTENANCE_ALERTS | Échecs de la génération préventive, qui laissent un plan dû tant que personne ne le corrige : MNT-PM-GENERATE-ERROR. |
| STD-NOTIF_PURCHASING | Demandes d'achat approuvées à commander, bons de commande approuvés à passer et factures fournisseurs approuvées à payer : PRC-PR-APPROVE, PRC-PO-APPROVE, PRC-INV-APPROVE. |
| STD-NOTIF_RECEIVING | Réceptions acceptées et demandes d'entrée d'outils qu'elles ouvrent : PRC-RCP-ACCEPT, INV-TIR-OPEN. |
| STD-NOTIF_STOCK_ALERTS | Anomalies de stock, solde sous son point de commande ou stock de matériel sous zéro : INV-STOCK-LOW, INV-STOCK-NEGATIVE. |
| STD-NOTIF_DISPATCH_DESK | Travail du dispatcheur, demandes soumises, matériel reçu ou livré : DSP-DRQ-SUBMIT et, en mode centre de retraitement, DSP-TRO-RECEIVE. |
| STD-NOTIF_DISPATCH_FOLLOWUP | Suivi du requérant, demandes approuvées, renvoyées en révision ou annulées, matériel qui part ou qui est livré : DSP-DRQ-APPROVE, DSP-DRQ-REVISE, DSP-DRQ-CANCEL et, selon le mode, DSP-TRO-DEPART et DSP-SHP-DEPART (centre de retraitement) ou DSS-DOR-DELIVER (intra-hospitalier). |
| STD-NOTIF_REPROCESSING | Retraitement, avis émis, prises en charge démarrées et terminées : RPR-NOTICE-OPEN, RPR-ORDER-START, RPR-ORDER-COMPLETE. |
| STD-NOTIFICATIONS | Diffusion générale, notifications externes : EXT-INFO. |

:::warning[À valider]

- La documentation livrée du modèle DSP-TRO-RECEIVE dit qu'un ordre d'envoi reçu « génère son ordre de
  retour », à vérifier contre le service Mise à disposition avancée (DSA) ; les titres livrés de
  DSP-TRO-DEPART et DSP-TRO-RECEIVE se terminent par « demande `{dispatchRequestCode}` », vide pour un ordre
  de retour. Faut-il corriger ces textes ?
- Les trois modèles du mode centre de retraitement gardent le préfixe DSP (DSP-TRO-DEPART, DSP-TRO-RECEIVE,
  DSP-SHP-DEPART), alors que les widgets du même service prennent le préfixe DSA. Les liens livrés des quatre
  modèles DSP-DRQ commencent par `/dispatch`, ceux des modèles de mode par `/advanced-dispatch` et
  `/standard-dispatch` : la route `/dispatch` de l'application web est à confirmer. Le lien de
  DSS-DOR-DELIVER ouvre la liste des ordres et non l'ordre livré, aucune de ses clés n'étant l'identifiant de
  l'ordre. Faut-il aligner ces codes et ces liens ?
- Un script de mode efface les modèles de l'autre mode même adaptés par un administrateur, et rien n'empêche
  d'appliquer le script d'un mode sur une installation de l'autre mode. Est-ce accepté ?

:::

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| NTF/BL/VD01 | `NotificationOutcome` | Issue sur laquelle un modèle envoie |
| NTF/BL/VD03 | `NotificationScope` | Portée d'un modèle de notification |

Ces deux domaines décrivent un modèle. L'issue et l'origine d'une demande de notification sont les domaines
NTR/BL/VD01 et NTR/BL/VD03 du service de base ; l'issue d'un modèle a en propre la valeur BOTH.

### NTF/BL/VD01 — Issue sur laquelle un modèle envoie

| Code | Description |
|---|---|
| SUCCESS | Succès : le modèle envoie sur une demande dont l'acte rapporté a réussi. Valeur par défaut. |
| ERROR | Échec : le modèle envoie sur une demande dont l'acte rapporté a échoué. |
| BOTH | Succès ou échec : le modèle envoie dans les deux cas, jamais sur une demande d'information. |
| INFO | Information : le modèle envoie sur une demande qui ne fait qu'informer (ce qu'envoie un événement externe), et sur elle seule. |

### NTF/BL/VD03 — Portée d'un modèle de notification

| Code | Description |
|---|---|
| INTERNAL | Interne : le modèle rapporte un événement de l'application, celui de tous les codes que publient les services de la plateforme ; son lien est une route de l'application. Valeur par défaut. |
| EXTERNAL | Externe : le modèle rapporte un événement d'un système extérieur ; son lien est une adresse complète en `https://`, ouverte dans un nouvel onglet, ou une seule clé que l'événement remplit en entier. |

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| NTF/BL/BO01 | `NotificationTemplate` | Modèle de notification | code | — |
| NTF/BL/BO02 | `Notification` | Notification | — (identifiant) | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### NTF/BL/BO01 — Modèle de notification

Le modèle de notification dit, pour un code de notification, ce qui est envoyé, sur quelle issue
(NTF/BL/VD01), pour quelle portée (NTF/BL/VD03) et à quel groupe. Sa clé d'affaires est ce code : donné par
le script des modèles livrés, jamais saisi ni généré dans l'application, figé, et porté par un seul modèle.
Son titre et sa description, traduits, ainsi que son lien et son icône, facultatifs, peuvent contenir des
**clés entre accolades** (`{workOrderNumber}`) que remplissent les valeurs de la demande. Son nom et sa
documentation sont ceux du concepteur, jamais montrés aux destinataires ; la documentation liste les clés que
porte le code. Seul un modèle actif envoie des notifications.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO02 | Groupe destinataire | `AppGroup` | Groupe dont les membres reçoivent les notifications du modèle (NTF/BL/BO02/BT01/BR03). Un groupe auquel un modèle envoie ne peut pas être supprimé. | — |
| TRA/BL/BO01 | Traduction | `Translation` | Titre et description de la notification, par langue. | — |
| NTF/BL/BO02 | Notification | `Notification` | Notification envoyée par le modèle, dont elle lit le texte, le lien et l'icône à chaque lecture. | — |
| Services métier | Demande de notification | `NotificationRequestedEvent` | Demande publiée par un service (NTR/BL/BO01 du service de base), qui désigne le modèle par son code. Le code n'est pas une référence contrôlée : il n'est rapproché des modèles qu'au traitement de la demande. | — |

#### Cycle de vie

Sans objet : le modèle de notification ne porte pas de statut ; il est seulement actif ou inactif.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### NTF/BL/BO02 — Notification

La notification est l'avis reçu par un destinataire ; elle n'a pas de clé d'affaires. Elle conserve le code de
notification, l'issue de la demande (NTR/BL/VD01 du service de base) et ses valeurs, jamais un texte. Elle est
créée par le service, jamais saisie, et n'est modifiée que pour être marquée lue.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| NTF/BL/BO02/R02 | Valeur | `Notification.params` | Valeur d'une clé de la demande, telle que le service l'a envoyée ; elle disparaît avec la notification. | — |
| NTF/BL/BO01 | Modèle de notification | `Notification.templateId`, `templateCode` | Modèle qui a produit la notification, conservé par son identifiant et son code ; à la suppression du modèle, l'identifiant se vide et le code reste. | — |
| CTC/BL/BO01 | Destinataire | `Notification.recipientCode` | Contact de l'utilisateur destinataire, désigné par son code. | — |

#### Cycle de vie

Sans objet : la notification ne porte pas de statut ; elle est seulement non lue ou lue, et une notification
lue le reste.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste ses fonctionnalités métiers, dont l'import et
l'export lorsqu'ils existent ; les spécificités en précisent les règles.

### NTF/BL/BO01 — Modèle de notification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| NTF/BL/BO01/CEP01 | Exporter des modèles de notification. |
| NTF/BL/BO01/SEP02 | Modifier un modèle de notification et ses traductions. |
| NTF/BL/BO01/SEP03 | Supprimer un modèle de notification. |
| NTF/BL/BO01/SEP04 | Consulter un modèle de notification. |
| NTF/BL/BO01/SEP05 | Rechercher des modèles de notification. |

Un modèle ne se crée pas dans l'application et ne s'importe pas par classeur : il est créé par le script des
modèles livrés. La lecture exige `NOTIFICATION_TEMPLATE_READ` et l'écriture `NOTIFICATION_TEMPLATE_WRITE`,
que détient le rôle STD-PLATFORM_ADMIN.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| NTF/BL/BO01/CEP01 | NTF/BL/BO01/CEP01/NR01 | L'export suit la recherche ; chaque modèle est exporté avec ses traductions et son groupe destinataire. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/VR01 | Le nom est obligatoire. Le groupe destinataire est obligatoire et doit exister. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/VR06 | Un lien non vide, sans ses espaces de début et de fin, doit convenir à la portée du modèle. Pour un modèle interne, c'est une route de l'application : il commence par une seule barre oblique, jamais deux, et ne contient pas de barre oblique inverse, de sorte qu'il ne peut pas quitter l'application (NTF/BL/BO01/SEP01/MSG05). Pour un modèle externe, c'est une adresse complète qui commence par `https://`, quelle qu'en soit la casse, suivie d'au moins un caractère et sans espace, ou une seule clé entre accolades, comme `{link}`, que l'événement remplit en entier (NTF/BL/BO01/SEP01/MSG06). |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/VR07 | Une icône non vide, sans ses espaces de début et de fin, doit être un nom d'icône Material (minuscules, chiffres et soulignés, comme build) ou une seule clé entre accolades, comme `{icon}` (NTF/BL/BO01/SEP01/MSG07). |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/NR01 | Le nom perd ses espaces de début et de fin ; un lien ou une icône vide n'est pas conservé. Sans issue indiquée, le modèle envoie sur un succès (SUCCESS) ; sans portée indiquée, il est interne (INTERNAL) ; sans activité indiquée, il est actif. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/NR02 | Les traductions fournies (titre, description) se substituent à celles du modèle. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/BR01 | Les clés entre accolades ne sont pas contrôlées contre les clés que porte le code, ni le code contre les services qui le publient. Une clé que le service n'envoie pas reste écrite telle quelle dans la notification ; un code qu'aucun service ne publie n'envoie rien. Sans lien, la notification n'ouvre rien ; sans icône, elle prend l'icône de son issue. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP02/NR01 | Le code reçu est ignoré : il reste celui que le script a donné. La modification porte sur tout le reste du modèle. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP02/PC01 | Le texte, le lien et l'icône modifiés valent dès la lecture suivante pour toutes les notifications du modèle, y compris celles déjà reçues. L'issue, la portée, le groupe et l'activité modifiés valent pour les demandes traitées ensuite. |
| NTF/BL/BO01/SEP03 | NTF/BL/BO01/SEP03/BR01 | La suppression est toujours permise. |
| NTF/BL/BO01/SEP03 | NTF/BL/BO01/SEP03/PC01 | Les traductions du modèle disparaissent avec lui. Ses notifications sont conservées avec son code et leurs valeurs, sans texte, ni lien, ni icône (NTF/BL/BO02/XEP01/BR01). Une demande de ce code reçue ensuite ne crée rien. |
| NTF/BL/BO01/SEP05 | NTF/BL/BO01/SEP05/NR01 | La liste est triée par code par défaut et accepte les requêtes enregistrées. |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/MSG05 | « Le lien doit être une route de l'application, commençant par `/` » (`error.platform.notificationTemplate.urlNotInternal`). |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/MSG06 | « Le lien d'une notification externe doit être une adresse complète commençant par `https://`, ou un seul espace réservé comme `{link}` » (`error.platform.notificationTemplate.urlNotExternal`). |
| NTF/BL/BO01/SEP02 | NTF/BL/BO01/SEP01/MSG07 | « L'icône doit être un nom d'icône Material -- minuscules, chiffres et soulignés, par exemple build -- ou un seul espace réservé comme `{icon}` » (`error.platform.notificationTemplate.iconFormat`). |

:::warning[À valider]

- Ni le code d'un modèle ni ses clés ne sont contrôlés contre ce que publient les services (une clé renommée
  par le service reste écrite telle quelle dans les notifications, sans avertissement), et le lien interne
  n'est pas contrôlé contre les routes de l'application. Faut-il un contrôle ?
- Un seul modèle, donc un seul groupe, par code : notifier deux populations du même événement suppose un
  groupe qui les réunit. Un modèle supprimé ne se recrée qu'en rejouant le script des modèles livrés ;
  modifier le texte d'un modèle réécrit les notifications déjà reçues, et le supprimer les vide de leur texte.
  Est-ce accepté ?

:::

### NTF/BL/BO02 — Notification

#### Vue d'ensemble

| Ref | Description |
|---|---|
| NTF/BL/BO02/XEP01 | Lister les notifications de l'utilisateur connecté, avec leur texte rempli. |
| NTF/BL/BO02/XEP02 | Compter les notifications non lues de l'utilisateur connecté, pour la pastille de la cloche. |
| NTF/BL/BO02/XEP03 | Marquer lue une notification de l'utilisateur connecté. |
| NTF/BL/BO02/XEP04 | Marquer lues toutes les notifications de l'utilisateur connecté. |
| NTF/BL/BO02/BT01 | Créer les notifications d'une demande de notification (consommation de l'événement `platform.notification.requested`). |
| NTF/BL/BO02/BT02 | Purger les notifications au terme de la durée de conservation (tâche de fond `platform.notification-purge`). |

Une notification n'est ni créée, ni modifiée, ni supprimée par un utilisateur, et ne s'exporte pas. Aucun
utilisateur, administrateur compris, ne lit les notifications d'un autre.

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| NTF/BL/BO02/XEP01, XEP02, XEP03, XEP04 | NTF/BL/BO02/XEP01/VR01 | Tout utilisateur connecté y accède sans privilège : être le destinataire est l'autorisation. Le destinataire est toujours l'utilisateur du jeton, désigné par le code de son contact ; aucun autre compte ne peut être désigné. |
| NTF/BL/BO02/XEP01 | NTF/BL/BO02/XEP01/NR01 | Les notifications sont rendues de la plus récente à la plus lointaine, quel que soit le tri demandé ; sans pagination demandée, toutes celles de l'utilisateur sont rendues. |
| NTF/BL/BO02/XEP01, XEP03 | NTF/BL/BO02/XEP01/NR02 | Chaque notification est rendue avec ses textes remplis dans chaque langue du modèle, son lien et son icône remplis, et indique si son modèle est externe ou supprimé. L'application web affiche le texte de la langue de l'utilisateur, à défaut le nom du modèle. Elle relit le nombre de notifications non lues toutes les 60 secondes, à chaque navigation et au retour sur l'onglet, montre les dix dernières notifications dans le menu de la cloche et toutes sur la page Notifications. |
| NTF/BL/BO02/XEP01, XEP03 | NTF/BL/BO02/XEP01/NR03 | Le titre, la description, le lien et l'icône du modèle, tels qu'ils sont au moment de la lecture, sont remplis avec les valeurs de la notification : chaque clé entre accolades reçoit sa valeur, et rien d'autre, sans expression ni échappement. Une clé sans valeur reste écrite telle quelle ; une valeur qui ressemble elle-même à une clé peut recevoir la valeur d'une clé traitée ensuite. |
| NTF/BL/BO02/XEP01, XEP03 | NTF/BL/BO02/XEP01/NR04 | Une valeur pouvant contenir n'importe quoi, le lien et l'icône remplis sont contrôlés une seconde fois : un lien interne qui n'est pas une route de l'application (NTF/BL/BO01/SEP01/VR06), un lien externe qui n'est pas une adresse https avec un hôte, ou une icône qui n'est pas un nom d'icône Material de 50 caractères au maximum, est rendu vide. L'application web n'affiche alors pas le bouton d'ouverture, ou prend l'icône de l'issue (erreur, information ou cloche). |
| NTF/BL/BO02/XEP01, XEP03 | NTF/BL/BO02/XEP01/BR01 | Une notification dont le modèle a été supprimé est rendue sans nom de modèle, sans texte, sans lien et sans icône ; l'application web le signale par un message. |
| NTF/BL/BO02/XEP03 | NTF/BL/BO02/XEP03/VR01 | La notification doit appartenir à l'utilisateur ; sinon elle est introuvable, comme une notification inexistante, jamais refusée. |
| NTF/BL/BO02/XEP03 | NTF/BL/BO02/XEP03/NR01 | Une notification déjà lue garde sa première date de lecture. |
| NTF/BL/BO02/XEP03 | NTF/BL/BO02/XEP03/BR01 | L'application web marque une notification lue dès qu'elle est consultée : un clic sur la notification (ou les touches Entrée et Espace) affiche son message et la marque lue ; son seul bouton, affiché lorsque le lien est accepté, la marque lue puis ouvre l'enregistrement dans l'application, ou le lien externe dans un nouvel onglet. |
| NTF/BL/BO02/XEP04 | NTF/BL/BO02/XEP04/NR01 | Toutes les notifications non lues de l'utilisateur reçoivent la même date de lecture. |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/ED01 | L'événement `platform.notification.requested` (NTR/BL/BO01/XEP01/EV01), dont la clé est le code de notification, est décrit dans le service de base (NTR/BL/BO01). |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/BR01 | Un événement sans identifiant, sans code ou sans issue est ignoré et journalisé. Un événement déjà appliqué est ignoré. Le traitement est attribué à l'acteur système KAFKA. |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/BR02 | Le modèle retenu est celui qui porte le code de la demande. Rien n'est créé, sans faire échouer le traitement, lorsqu'aucun modèle ne porte le code (erreur journalisée), lorsque le modèle est inactif, lorsque sa portée ne correspond pas à l'origine de la demande, une demande sans origine étant interne (erreur journalisée), ou lorsque son issue ne correspond pas à celle de la demande (BOTH correspond au succès et à l'échec, INFO à la seule information). |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/BR03 | Les destinataires sont, au moment du traitement, les membres du groupe du modèle puis tous les titulaires du rôle STD-PLATFORM_ADMIN, par une affectation directe ou par un groupe en vigueur à la date du jour (UTC), quel que soit le groupe du modèle : les utilisateurs actifs qui ont un contact, chacun une fois. Un modèle qui n'envoie rien n'envoie rien non plus aux administrateurs. Aucun autre rôle ni privilège n'est consulté, de sorte qu'un destinataire peut être notifié d'un enregistrement qu'il ne peut pas ouvrir. |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/NR01 | Les valeurs de la demande sont conservées telles qu'elles ont été envoyées : une clé vide ou dépassant 100 caractères est écartée, une valeur absente est vide et une valeur dépassant 2 000 caractères est tronquée. Aucun texte n'est résolu au traitement. |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/PC01 | Une notification non lue est créée pour chaque destinataire du modèle retenu. |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/PC02 | L'événement est enregistré comme appliqué dans la même transaction que les notifications, même lorsqu'aucune n'est créée : reçu une seconde fois, il ne crée rien. Deux traitements simultanés du même événement ne peuvent pas aboutir tous deux : le second échoue, est repris et trouve l'événement appliqué. |
| NTF/BL/BO02/BT01 | NTF/BL/BO02/BT01/BR04 | Un traitement en échec (base de données indisponible, par exemple) est retenté quatre fois avec un délai croissant (1 s, doublé à chaque essai, 10 s au maximum), puis l'événement part sur le topic `platform.notification.requested.DLT` ; un code qu'aucun modèle ne porte n'est pas un échec. Le service lit le topic à partir des événements publiés après son premier démarrage : les demandes publiées avant ne sont pas notifiées. |
| NTF/BL/BO02/BT02 | NTF/BL/BO02/BT02/NR01 | La tâche est déclarée au catalogue des tâches de fond (service Système, fonction BGT), qui en porte la planification, l'activation, le lancement immédiat et l'historique ; elle est planifiée par défaut chaque jour à 3 h UTC et s'exécute au nom de l'acteur système SCHEDULER. |
| NTF/BL/BO02/BT02 | NTF/BL/BO02/BT02/NR02 | La durée de conservation est le paramètre `retentionDays` de la tâche : un nombre entier de jours, de 1 à 3 650, 30 par défaut, qu'un administrateur modifie dans la console des tâches de fond. |
| NTF/BL/BO02/BT02 | NTF/BL/BO02/BT02/VR01 | Le lancement est un point d'entrée interne du service, sans jeton, que la passerelle refuse à tout appelant. Une clé de tâche que le service ne connaît pas est introuvable. |
| NTF/BL/BO02/BT02 | NTF/BL/BO02/BT02/PC01 | Les notifications créées depuis une durée supérieure à la durée de conservation, comptée en jours de 24 heures avant l'instant de l'exécution, lues ou non, sont purgées avec leurs valeurs, ainsi que les traces d'événements appliqués du même âge. Le nombre de notifications purgées, ou l'échec, est journalisé et inscrit sur l'exécution. |

:::warning[À valider]

- Un destinataire reçoit une notification sur un enregistrement qu'il n'a peut-être pas le droit d'ouvrir,
  dont les valeurs peuvent révéler des données ; chaque administrateur de la plateforme reçoit toutes les
  notifications sans pouvoir s'en retirer, et chaque membre d'un groupe reçoit celles de tous
  (STD-NOTIF_DISPATCH_FOLLOWUP : le suivi des demandes de tous les requérants). Est-ce accepté ?
- Aucun point d'entrée ne reçoit d'événement externe, de sorte que le modèle EXT-INFO n'envoie rien. Une
  demande sans modèle, ou dont l'origine ne correspond pas à la portée, n'est signalée que dans le journal ;
  rien ne surveille le topic `platform.notification.requested.DLT`, et les demandes publiées avant la
  première consommation du topic par le service sont perdues.
- Une demande de notification est perdue si le service qui la publie s'arrête, ou si le service Système reste
  injoignable, avant sa remise. Les notifications non lues sont purgées comme les autres, et aucune purge n'a
  lieu tant que le service Système est arrêté. L'envoi par courriel reste à faire (dette D32).

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. Elle consomme l'événement `platform.notification.requested` (NTF/BL/BO02/BT01). |
