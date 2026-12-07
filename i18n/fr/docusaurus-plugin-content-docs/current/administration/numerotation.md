---
sidebar_position: 5
title: "Numérotation"
description: "Régler le préfixe, la longueur et le prochain numéro des codes générés par la plateforme, site par site."
---

# Numérotation

Une prise en charge, un bon de travail, un bon de commande, un outil : chaque enregistrement porte un **code d'affaires** qui apparaît sur les étiquettes, les bons imprimés et les échanges avec les fournisseurs. La plateforme le génère à partir d'une **séquence** : un préfixe, un numéro qui augmente, un nombre de chiffres. L'écran <span class="ui">Configurations de numérotation</span> vous laisse régler ces séquences, par exemple pour que les prises en charge de l'URDM s'appellent `URDM-000001`.

## Avant de commencer

:::note[Droits nécessaires]
Rôle **Administrateur de la plateforme**. Pour déléguer : `SEED_CONFIG_READ` et `SEED_CONFIG_WRITE`, avec `MENU_SEED_CONFIG`.
:::

Écran : <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Configurations de numérotation</span>.

## Lire la liste

Chaque ligne est une séquence. Elle indique :

| Colonne | Signification |
|---|---|
| <span class="ui">Service</span> | La partie de la plateforme à laquelle appartient l'enregistrement. |
| <span class="ui">Entité</span> | Le type d'enregistrement numéroté. |
| <span class="ui">Site</span> | Le site de la ligne, ou <span class="ui">Par défaut (tous les sites)</span>. |
| <span class="ui">Préfixe</span> | Les lettres qui commencent le code. |
| <span class="ui">Longueur du code</span> | Le nombre de chiffres du numéro (zéros à gauche). |
| <span class="ui">Séquence actuelle</span> | Le dernier numéro attribué. |

## Modifier une séquence

1. Ouvrez la ligne voulue.
2. Modifiez le <span class="ui">Préfixe du code (facultatif)</span>, la <span class="ui">Longueur du code</span> ou la <span class="ui">Séquence actuelle</span>.
3. Choisissez <span class="ui">Mettre à jour</span>.

Le service, l'entité et le site d'une ligne **ne se modifient pas**.

:::warning[Avancer la séquence, ne pas la reculer]
Si vous ramenez la séquence en arrière, la plateforme générera un code **déjà utilisé**. Lors de la génération, elle saute un numéro qu'un enregistrement porte déjà et en demande un autre, mais n'en dépendez pas : n'avancez que vers l'avant. Changer le préfixe ne renomme pas les enregistrements existants ; seuls les codes suivants l'adoptent.
:::

## La numérotation par site

Les enregistrements qui appartiennent à un site sont numérotés **à l'intérieur de ce site** : le bon de travail `WO000001` du site A et celui du site B sont deux bons différents, et le code n'est unique que dans son site. Sont numérotés par site : actifs, emplacements, compteurs, magasins, outils, bons de travail, plans de maintenance, générations de maintenance préventive, demandes d'achat, bons de commande et réceptions. Les contacts, les articles, les employés et les autres enregistrements communs sont numérotés pour toute la plateforme.

Pour un enregistrement numéroté par site :

- La ligne sans site, <span class="ui">Par défaut (tous les sites)</span>, est la **définition** : elle n'est jamais incrémentée. C'est le modèle à partir duquel la ligne d'un site est copiée **à son premier code**.
- Chaque site a ensuite sa propre ligne, créée automatiquement au premier code généré, et son propre compteur. Les sites ne se gênent pas entre eux.
- Pour changer le préfixe ou la longueur de **tous les futurs sites**, modifiez la définition. Pour un site existant, modifiez la ligne de ce site.
- Dans une base existante avant la numérotation par site, la définition garde l'ancien compteur commun : le premier code de chaque site continue après lui et ne peut pas entrer en collision avec un code ancien.

## Générer un code sur une fiche

Sur la fiche d'un enregistrement, le bouton à l'icône d'étiquette (`tag`) génère le code suivant. Le code reste **modifiable** : générer est une aide, pas une obligation. Pour un enregistrement numéroté par site, le bouton reste désactivé tant qu'un site n'est pas choisi, et un code généré pour un site est effacé si on change de site dans le formulaire.

## Règles à connaître

- Si la partie de la plateforme qui tient les séquences est indisponible, **créer un enregistrement codé est impossible** : la fiche affiche une erreur au lieu d'enregistrer. Réessayez un peu plus tard.
- Un numéro attribué est **consommé** même si l'enregistrement n'est finalement pas créé : il peut donc y avoir des trous dans la suite.
- Une séquence qui n'existe pas encore est créée au premier besoin avec les valeurs par défaut de l'enregistrement ; vous pouvez ensuite la régler.

## Pour aller plus loin

- [Organisation et sites](./organisation-et-sites.md)
- [Mise en service : catalogue et magasins](../mise-en-service/catalogue-et-magasins.md)
