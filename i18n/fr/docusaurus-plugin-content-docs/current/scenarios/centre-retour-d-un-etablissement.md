---
sidebar_position: 2
title: "Le retour d'un établissement"
description: "Parcours d'un centre de retraitement, du retour des instruments d'un établissement client jusqu'à leur renvoi."
---

# Le retour d'un établissement

Un établissement client a des instruments sales à faire retraiter. Le centre de retraitement envoie un véhicule les chercher, les retraite, puis les renvoie. Ce parcours suit le cycle complet côté centre.

:::info[Centre de retraitement]
Ce scénario n'existe qu'en centre de retraitement. À l'intérieur d'un hôpital, voir [Du bloc au retraitement](./du-bloc-au-retraitement.md).
:::

## Les acteurs

- **Le client** (ou le répartiteur pour lui) signale que des instruments sont à récupérer : `STD-DISPATCHER`.
- **Le répartiteur** (`STD-DISPATCHER`) construit l'ordre de retour, le groupe, planifie la tournée.
- **Le chauffeur-agent** conduit le véhicule (magasin mobile).
- **L'opérateur de retraitement** (`STD-REPROCESSING_OPERATOR`) traite les instruments.

```mermaid
flowchart LR
  A[Avis de retour] --> B[Ordre de retour]
  B --> C[Groupage]
  C --> D[Tournée]
  D --> E[Réception au centre]
  E --> F[Avis de retraitement ouvert]
  F --> G[Prise en charge]
  G --> H[Ordre d envoi]
```

## 1. L'avis de retour

Ouvrez <span class="ui">Mise à disposition</span> › <span class="ui">Avis de retour</span> et cliquez sur <span class="ui">Nouvel avis de retour</span>.

1. Choisissez le site et le **magasin** de l'établissement où les instruments peuvent être récupérés. Si ce magasin a des casiers, indiquez le casier.
2. Enregistrez avec <span class="ui">Créer l'avis</span>. L'avis est <span class="statut">Ouvert</span>.

L'avis est volontairement court : pas de notes ni de documents.

## 2. L'ordre de retour

Ouvrez <span class="ui">Mise à disposition</span> › <span class="ui">Ordres de transfert</span> et cliquez sur <span class="ui">Nouvel ordre de retour</span>.

1. Choisissez le magasin d'origine (celui de l'établissement) et le magasin de destination (le centre). Vous pouvez partir des avis de retour ouverts de ce magasin : ils sont rattachés à l'ordre ; l'avis devient <span class="statut">Rattaché</span>. Un ordre peut aussi être créé à la main, sans avis.
2. Ajoutez les lignes : une ligne est **un outil ou un kit** pris dans le stock du magasin d'origine. Dans la fenêtre d'ajout, cherchez par numéro, par article ou par casier ; la touche Entrée choisit l'unique résultat. Un outil ne peut figurer qu'une fois sur l'ordre.
3. Un ordre de retour n'appartient à aucune demande ; ses lignes s'ajoutent et se retirent tant qu'il est <span class="statut">Planifié</span>.

Un avis qui ne mène à rien se ferme (<span class="statut">Fermé</span>).

## 3. Le groupage

Un **groupage** réunit des ordres de même type entre les deux mêmes magasins : c'est un tronçon de route. Ouvrez <span class="ui">Mise à disposition</span> › <span class="ui">Groupages</span>.

1. Créez le groupage : type, site et magasins se fixent à la création.
2. Ajoutez-y les ordres de retour planifiés (onglet <span class="ui">Ordres</span>).
3. Renseignez le départ prévu, l'arrivée estimée, le magasin mobile et l'agent prévus.
4. Faites passer le groupage à <span class="statut">Planifiée</span>, puis à <span class="statut">Ordonnancé</span>. Le statut Ordonnancé verrouille le plan et les ordres ; revenez à Planifiée pour les changer.

## 4. La tournée

Une **route** est un modèle d'arrêts (le premier est le chargement, les suivants sont des livraisons) ; une **tournée** l'exécute à une date. Ouvrez <span class="ui">Mise à disposition</span> › <span class="ui">Tournées</span> › <span class="ui">Nouvelle tournée</span>.

1. Choisissez la route, la date, le départ, l'arrivée estimée, le **véhicule** (un magasin mobile) et son agent.
2. Ajoutez le groupage dans l'onglet <span class="ui">Groupages</span>. Il doit partir du premier arrêt de la tournée et aller vers l'un des arrêts suivants.
3. Le jour venu, démarrez la tournée avec <span class="ui">Départ</span> : les groupages sont chargés au premier arrêt, passent <span class="statut">En transit</span>, et le stock passe dans le véhicule. Le véhicule de la tournée s'impose aux groupages et à leurs ordres.
4. À chaque arrêt de livraison, cliquez sur <span class="ui">Arrivé</span> puis sur <span class="ui">Livré</span> dans le pas-à-pas des arrêts. Une fois tous les arrêts livrés, cliquez sur <span class="ui">Terminer</span>.

À la livraison d'un groupage, tous ses ordres sont reçus : les lignes entrent dans le casier de destination. **Avant de recevoir**, chaque ligne d'un magasin à casiers doit nommer son casier de destination ; si un casier est marqué <span class="ui">Casier d'investigation</span>, une tâche d'investigation non annulée doit exister sur l'ordre (voir [Kit incomplet ou instrument perdu](./kit-incomplet-ou-instrument-perdu.md)). Si un ordre ne peut pas être reçu, la livraison s'arrête avant que rien ne bouge.

:::warning[Un ordre groupé suit son groupage]
Un ordre dans un groupage ne part ni ne se reçoit seul. Un groupage sur une tournée suit sa tournée, jamais seul.
:::

Voir [Groupages, routes et tournées](../mise-a-disposition/groupages-routes-tournees.md) et [Ordres de transfert](../mise-a-disposition/ordres-de-transfert.md).

## 5. La réception ouvre un avis de retraitement

Quand l'ordre de retour est <span class="statut">Reçu</span>, la plateforme **ouvre automatiquement un avis de retraitement** pour le magasin de destination (origine <span class="ui">Ordre de transfert retour</span>). Le groupe `STD-NOTIF_REPROCESSING` est averti ; l'opérateur n'a rien à saisir.

## 6. Le retraitement

Suivez les étapes 2 à 7 de [Du bloc au retraitement](./du-bloc-au-retraitement.md) : création de la prise en charge depuis l'avis, collecte, préparation, démarrage, gammes, fin. Si des instruments manquent ou sont abîmés, ouvrez des tâches de suivi.

Les kits se reconstituent ensuite : [Préparer un kit](./preparer-un-kit.md).

## 7. Le renvoi

1. Le demandeur de l'établissement crée une demande de mise à disposition (<span class="ui">Mise à disposition</span> › <span class="ui">Demandes</span>) et la soumet.
2. Le répartiteur réserve le stock depuis le magasin de stockage du centre, puis approuve la demande. L'approbation génère l'**ordre d'envoi** (de type <span class="ui">Envoi</span>).
3. Le répartiteur le groupe, l'inscrit sur une tournée, comme pour le retour. Au départ, chaque ligne doit nommer son outil réel et son casier d'origine ; à la réception, son casier de destination.
4. Quand l'ordre d'envoi est reçu, la demande passe à <span class="statut">Terminée</span>.

## Pour aller plus loin

- [Aperçu de la mise à disposition](../mise-a-disposition/apercu.md)
- [Avis de retour](../mise-a-disposition/avis-de-retour.md)
- [Aperçu du retraitement](../retraitement/apercu.md)
