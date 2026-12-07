---
sidebar_position: 4
title: "Domaines plateforme"
description: "Tenir les listes de valeurs de la plateforme et préciser les statuts avec des valeurs de votre vocabulaire."
---

# Domaines plateforme

L'hôpital a son propre vocabulaire. Quand une demande d'achat est <span class="statut">Rejetée</span>, l'acheteur aimerait savoir pourquoi : budget, fournisseur non homologué, article non conforme. Quand on relève un compteur de pression, on veut des valeurs de qualité précises, pas du texte libre. Les **domaines plateforme** sont les **listes de valeurs** qui répondent à ces besoins.

## Avant de commencer

:::note[Droits nécessaires]
Rôle **Administrateur de la plateforme**. Pour déléguer : `PLATFORM_DOMAIN_WRITE`. La lecture (`PLATFORM_DOMAIN_READ`) est déjà dans le rôle Utilisateur de base, car tout formulaire doit pouvoir lire les valeurs d'une liste.
:::

Écran : <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Domaines plateforme</span>.

## Deux natures de domaine

| Nature | Qui le crée | À quoi il sert |
|---|---|---|
| <span class="statut">Personnalisé</span> | Vous | Alimenter les attributs de classification et les compteurs ; peut aussi nourrir le choix d'un paramètre de rapport. |
| <span class="statut">Système</span> | La plateforme, livrée avec elle | Préciser un **statut** que l'opérateur fait passer, ou alimenter le choix d'un rapport livré. |

Un domaine système porte **le nom exact** de ce qu'il décrit (par exemple le statut des bons de travail). Un domaine système n'alimente ni attribut ni compteur ; il peut en revanche alimenter un choix de paramètre de rapport. La nature d'un domaine ne change plus après sa création.

La plateforme livre un domaine système pour chaque statut qu'un opérateur déplace (bons de travail, demandes et bons de commande, réceptions, factures, prises en charge de retraitement, outils, etc.), et quelques-uns pour les choix des rapports livrés.

## Créer un domaine personnalisé

1. Choisissez <span class="ui">Ajouter un domaine plateforme</span>.
2. Saisissez le code, le **nom** et la description. Ces deux textes sont pour les concepteurs ; les utilisateurs lisent le titre traduit, et le nom seulement s'il n'y a pas de traduction.
3. Dans la section <span class="ui">Définition</span>, choisissez le <span class="ui">Type de valeur</span>, puis, selon le type, les <span class="ui">Décimales</span> ou la <span class="ui">Longueur maximale</span>.
4. Choisissez <span class="ui">Créer le domaine plateforme</span>. La fiche vous invite alors à ajouter les valeurs.

## Les valeurs et leurs groupes

L'onglet <span class="ui">Valeurs</span> liste les valeurs ; le filtre <span class="ui">Groupe</span> en isole un groupe. Chaque valeur porte :

| Champ | Rôle |
|---|---|
| <span class="ui">Groupe</span> | Le regroupement de la valeur. Figé après la création. Vide, il vaut `DEFAULT`. |
| <span class="ui">Valeur</span> | Ce que les enregistrements stockent. |
| <span class="ui">Libellé</span>, <span class="ui">Description</span> | Ce que les utilisateurs lisent, avec les traductions (bouton de traduction de la ligne). |
| <span class="ui">Position</span> | L'ordre d'affichage. |
| <span class="ui">Actif</span> | Une valeur inactive n'est plus offerte, mais reste lisible où elle est déjà utilisée. |
| <span class="ui">Valeur par défaut</span> | La valeur proposée d'office dans son groupe. |

### Règles à connaître

- **Une valeur est unique dans son domaine**, tous groupes confondus. Le même texte peut en revanche exister dans deux domaines différents.
- **Une seule valeur par défaut par groupe**, et elle doit être active. Désigner une nouvelle valeur par défaut la retire à l'ancienne. Sur un domaine personnalisé, le défaut est enregistré mais aucun écran ne s'en sert encore.
- La **valeur** (le texte stocké) ne change pas avec la langue : seule sa traduction change.

## Préciser un statut avec une valeur

C'est la raison d'être des domaines système. Le statut d'un enregistrement (par exemple <span class="statut">Rejetée</span> pour une demande d'achat) est fixé par la plateforme : c'est lui qui gouverne le circuit, les droits et les notifications. Un domaine système permet d'y **ajouter une nuance** sans toucher à ce circuit.

Dans un domaine système, chaque **groupe est un statut**, et ses valeurs sont les nuances possibles de ce statut. Chaque groupe a toujours une valeur par défaut. Lors d'un changement de statut, la boîte de dialogue propose le choix de la valeur **uniquement si ce statut a au moins deux valeurs actives** ; la valeur par défaut est présélectionnée.

Exemples pour le statut <span class="statut">Rejetée</span> d'une demande d'achat : « Budget insuffisant », « Fournisseur non homologué ».

Ce que cela change, et ne change pas :

- Le statut **seul** décide du circuit, des droits (`<FAMILLE>_STATUS_<STATUT>`) et des notifications. Une valeur ne décide de rien.
- L'enregistrement et son historique gardent la valeur choisie, avec son libellé tel qu'il était au moment du changement. Renommer la valeur plus tard ne réécrit pas l'historique.
- Si le changement de statut est fait **par le système** (et non par un opérateur), la valeur est effacée : l'enregistrement s'affiche alors sous le libellé du statut lui-même.
- Un changement de statut sans valeur choisie reste toujours possible.

### Ce qu'on peut modifier sur un domaine système

- Ajouter des valeurs à un groupe **existant**, en modifier le libellé, la description, les traductions, l'ordre, l'activation et la valeur par défaut.
- Renommer ainsi la valeur par défaut d'un statut, c'est changer le libellé affiché pour ce statut quand aucune nuance n'est choisie.

### Ce qu'on ne peut pas faire

- **Créer** un groupe : les groupes d'un domaine système sont les statuts de la plateforme ; un nouveau n'arrive qu'avec une mise à jour livrée.
- **Supprimer** une valeur d'un domaine système : des enregistrements peuvent la porter. Désactivez-la.
- Utiliser un domaine système pour un attribut ou un compteur.
- Retirer la valeur par défaut d'un groupe d'un domaine système.

## Traductions

Le domaine et chacune de ses valeurs se traduisent en anglais et en français (titre et description). Dans le tableau des valeurs, l'édition d'une ligne renvoie ses traductions telles qu'elles sont : une valeur modifiée garde donc les siennes.

## Où les domaines servent

- Les choix d'un attribut de classification (voir [Classification](./classification.md)).
- Les compteurs de type caractéristique des actifs : la lecture saisie doit appartenir aux valeurs **actives** du domaine du compteur (voir [Actifs, emplacements et compteurs](../maintenance/actifs-emplacements-compteurs.md)).
- Le raffinement d'un statut, ci-dessus.
- Les options d'un paramètre de rapport de type choix (voir [Rapports](./rapports.md)).

## Pour aller plus loin

- [Classification](./classification.md)
- [Rapports](./rapports.md)
