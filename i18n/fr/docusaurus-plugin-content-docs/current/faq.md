---
sidebar_position: 14
title: "Questions fréquentes"
description: "Les questions que se posent les utilisateurs, avec une réponse courte et un renvoi vers la page qui explique."
---

# Questions fréquentes

## Accès et affichage

### Pourquoi est-ce que je ne vois pas un menu ?
Un menu s'affiche quand votre rôle détient **deux** droits : celui de lire l'écran et celui du menu. Il manque probablement l'un des deux. Demandez à votre administrateur d'ajouter le rôle qui correspond à votre travail. Voir [Utilisateurs et accès](./administration/utilisateurs-et-acces.md).

### Pourquoi manque-t-il un bouton (Ajouter, Enregistrer, changer le statut) ?
Les boutons d'écriture n'apparaissent qu'avec le droit d'écriture de l'écran. Sans lui, le crayon de la liste devient un bouton <span class="ui">Voir</span> et la fiche est en lecture seule. Un changement de statut demande de plus un droit propre au statut visé. Voir [Rôles et profils](./decouvrir/roles-et-profils.md).

### Pourquoi une page me répond « Accès refusé » ?
Votre rôle ne couvre pas cet écran, ou un lien vous a conduit à un objet dont le menu ne vous est pas ouvert. Écrivez à votre administrateur.

### Comment changer de langue ?
Avec le sélecteur de l'en-tête. Votre langue préférée se règle aussi sur votre profil ; elle ne s'applique qu'à un navigateur où vous n'en avez pas encore choisi. La page se recharge. Voir [Connexion et profil](./prendre-en-main/connexion-et-profil.md).

### Pourquoi ma liste est-elle vide avec `{mySite}` ?
`{mySite}` prend votre site par défaut. Si votre profil n'en a pas, le filtre ne retient rien (il ne s'ignore pas). Choisissez un site par défaut sur votre profil, parmi les sites couverts par vos rôles. Voir [Listes et recherche](./prendre-en-main/listes-et-recherche.md).

### Pourquoi mon site par défaut est-il refusé ?
Il doit être l'un des sites de vos rôles. Un compte neuf n'en a pas, puisqu'il n'a encore aucun rôle : attribuez les rôles d'abord. Voir [Organisation et accès](./mise-en-service/organisation-et-acces.md).

### Un rôle sans site, que voit-il ?
Aucun site. Un rôle qui ne liste aucun site ne couvre rien. Voir [Organisation et accès](./mise-en-service/organisation-et-acces.md).

### Pourquoi la plateforme me renvoie sur une page « erreur de configuration » ?
Le mode de l'application (hôpital ou centre) n'est pas le même dans l'écran et dans la plateforme. C'est une affaire de l'installation : prévenez Elite CSP. Voir [Modes d'installation](./decouvrir/modes-d-installation.md).

## Retraitement

### Pourquoi un outil est-il refusé dans un mouvement ?
Parce qu'il est **retenu** par une prise en charge de retraitement : tant que l'instrument y est, seuls les mouvements de la prise en charge sont acceptés. Terminez la prise en charge, ou retirez l'instrument de son groupe. Voir [Prises en charge](./retraitement/prises-en-charge.md).

### Pourquoi ne puis-je pas ajouter un instrument à une prise en charge ?
Trois causes : il est déjà dans une autre prise en charge non terminée ; c'est un kit sans son contenant ; la prise en charge n'est plus <span class="statut">En collecte</span>. Voir [Prises en charge](./retraitement/prises-en-charge.md).

### Pourquoi ne puis-je pas créer une deuxième prise en charge pour mon magasin ?
Il n'y a qu'**une prise en charge en collecte par magasin**. Rattachez les nouveaux avis à celle qui existe. Voir [Avis de retraitement](./retraitement/avis.md).

### Pourquoi ne puis-je pas déplacer un instrument ou créer un groupe ?
Les groupes se créent et les instruments se déplacent seulement tant que les groupes concernés sont <span class="statut">En attente</span>. Voir [Groupes et exécution](./retraitement/groupes-et-execution.md).

### Pourquoi ne puis-je pas clôturer ma prise en charge ?
Une tâche de suivi est restée <span class="statut">À faire</span>. Faites-la, ou annulez-la. Voir [Tâches de suivi](./retraitement/taches-de-suivi.md).

### Pourquoi mon kit est-il Hors service ?
Un kit passe <span class="statut">Hors service</span> quand il entre en retraitement alors qu'il était en service, ou quand un composant tombe sous sa quantité acceptée. Reconstituez-le puis remettez-le en service. Voir [Préparer un kit](./scenarios/preparer-un-kit.md).

### Pourquoi le kit refuse-t-il de devenir Opérationnel ?
Chaque composant doit atteindre sa **quantité acceptée**, contenant compris. Voir [Kits](./instruments-et-stock/kits.md).

### Pourquoi mon instrument d'un autre magasin n'apparaît-il pas dans le plan du kit ?
Le plan ne puise que dans le magasin du kit. Transférez d'abord l'instrument dans ce magasin. Voir [Préparer un kit](./scenarios/preparer-un-kit.md).

### Pourquoi une gamme ne peut-elle pas être enregistrée ?
Une gamme de traitement exige au moins une opération avec un libellé ; une gamme de partition exige une gamme suivante pour chaque valeur du critère. Voir [Gammes](./retraitement/gammes.md).

## Mise à disposition

### Pourquoi la demande ne peut-elle pas être approuvée ?
Toutes les lignes doivent être entièrement couvertes par des réservations, et le magasin de stockage et le départ prévu doivent être renseignés. Voir [Demandes](./mise-a-disposition/demandes.md).

### Pourquoi ne puis-je pas modifier une ligne de la demande ?
Une ligne couverte par une réservation ouverte ne change pas : libérez d'abord la réservation. Voir [Demandes](./mise-a-disposition/demandes.md).

### Pourquoi l'ordre ne passe-t-il pas à Préparé (ou ne part-il pas) ?
Chaque ligne de kit ou d'outil doit nommer son outil réel et, si le magasin a des casiers, son casier d'origine ; et à la livraison, son casier de destination. Voir [Ordres intra-hospitaliers](./mise-a-disposition/ordres-intra-hospitaliers.md) et [Ordres de transfert](./mise-a-disposition/ordres-de-transfert.md).

### Pourquoi ne puis-je pas recevoir mon ordre de transfert seul ?
Un ordre dans un groupage part et se reçoit avec son groupage ; un groupage sur une tournée suit sa tournée. Voir [Groupages, routes et tournées](./mise-a-disposition/groupages-routes-tournees.md).

### Pourquoi la réception est-elle refusée dans un casier d'investigation ?
Il faut d'abord une tâche d'investigation non annulée sur l'ordre. Voir [Kit incomplet ou instrument perdu](./scenarios/kit-incomplet-ou-instrument-perdu.md).

## Organisation et stock

### Pourquoi ne puis-je pas créer un deuxième site dans un hôpital ?
Un hôpital n'a qu'un site actif. Désactivez l'ancien si l'on vous demande de le remplacer. Voir [Organisation et sites](./administration/organisation-et-sites.md).

### Pourquoi ne puis-je pas créer un deuxième magasin fixe ?
Même règle : un hôpital n'a qu'un seul magasin fixe actif. Voir [Magasins et casiers](./instruments-et-stock/magasins-et-casiers.md).

### Pourquoi mon stock est-il négatif ?
Les sorties de consommables ne sont pas refusées faute de stock enregistré : le niveau négatif signale qu'il faut corriger le stock. Pas pour les outils. Voir [Stock d'articles](./instruments-et-stock/stock-d-articles.md).

### Pourquoi ne puis-je pas changer un code (site, magasin, article) ?
Un code qui sert de référence ne se renomme pas. Désactivez l'enregistrement et créez-en un autre.

### Pourquoi la réception d'un bon de commande est-elle refusée ?
Le bon doit être <span class="statut">Commandée</span> ou <span class="statut">Partiellement reçue</span>, et la quantité ne doit pas dépasser le reste à recevoir. Voir [Réceptions](./approvisionnement/receptions.md).

## Notifications

### Qui reçoit les notifications ?
Les membres du groupe de notification du modèle, plus tous les administrateurs. Un groupe vide n'envoie à personne. Voir [Notifications](./administration/notifications.md).

### Pourquoi ne reçois-je rien alors que je devrais ?
Vérifiez que vous êtes membre du bon groupe `NOTIF_`, que le modèle de notification est actif et que votre compte est activé. Voir [Les notifications](./prendre-en-main/notifications.md).

## Rapports

### Pourquoi mon rapport n'apparaît-il pas dans la liste d'impression ?
Il n'est pas actif, n'a pas de modèle, ou aucun de vos rôles ne le porte. Voir [Rapports](./administration/rapports.md).
