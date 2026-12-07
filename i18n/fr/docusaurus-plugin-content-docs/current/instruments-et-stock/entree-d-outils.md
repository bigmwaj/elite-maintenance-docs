---
sidebar_position: 7
title: "Entrée d'outils (instruments reçus)"
description: "Identifier un à un les instruments d'une livraison, puis les comptabiliser dans le stock d'outils."
---

# Entrée d'outils (instruments reçus)

Le fournisseur livre douze pinces et deux plateaux. À la réception, on sait que « douze pinces de Kocher » sont
arrivées ; on ne sait pas encore laquelle porte quel numéro, quel numéro de série, sur quel casier elle ira.
Or un instrument se suit individuellement toute sa vie. La **demande d'entrée d'outils** est le lieu où l'on
identifie chaque instrument d'une livraison avant de l'entrer officiellement en stock.

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Entrée d'outils</span> (la liste porte le
titre <span class="ui">Demandes d'entrée d'outils</span>).

:::note[Droits nécessaires]
Rôle Magasinier (`STD-STORE_KEEPER`) : `TOOL_STOCK_READ` pour consulter, `TOOL_STOCK_WRITE` pour préparer et
comptabiliser (comptabiliser une ligne est une réception d'outils).
:::

## D'où vient une demande

Vous **ne créez pas** de demande d'entrée d'outils. Quand une [réception](../approvisionnement/receptions.md) est
**acceptée** (statut <span class="statut">Reçue</span>) et contient des lignes d'**outils**, la plateforme ouvre
elle-même **une demande par livraison**, avec **une ligne par ligne d'outils**. Les lignes de matériel, elles,
créditent directement le [stock d'articles](stock-d-articles.md).

Une notification « Outils à préparer : réception … » est envoyée aux membres du groupe `STD-NOTIF_RECEIVING`
(voir [Notifications](../prendre-en-main/notifications.md)).

**Aucun outil n'est créé** à ce stade, et aucun mouvement n'est enregistré : tant que la ligne n'est pas
comptabilisée, ces instruments n'existent pas dans le stock.

## Ce que montre une demande

L'onglet de la fiche affiche : <span class="ui">Site</span>, la réception, le bon de commande, le
<span class="ui">Fournisseur</span>, <span class="ui">Reçu par</span>, <span class="ui">Date de réception</span>,
le <span class="ui">Statut</span> et <span class="ui">Lignes en attente / total</span>. Les autres onglets :
<span class="ui">Outils (n)</span>, <span class="ui">Statut</span>, <span class="ui">Documents</span> et
<span class="ui">Notes</span>.

Chaque ligne indique le magasin, le casier, l'article, la quantité (le **nombre d'instruments** à préparer), son
statut et son état de préparation : <span class="ui">Prête à comptabiliser</span>, un nombre de
<span class="ui">problèmes</span>, ou <span class="ui">Modifications non enregistrées</span>.

## Préparer une ligne

1. Ouvrez la demande, onglet <span class="ui">Outils</span>, et cliquez sur le chevron d'une ligne.
2. Renseignez les valeurs **de la ligne**, qui servent de défaut pour tous ses instruments :
   <span class="ui">Casier / Emplacement</span> (« Défaut de la salle » : le casier par défaut du magasin),
   <span class="ui">Fabricant</span>, <span class="ui">Numéro de modèle</span>,
   <span class="ui">Date d'acquisition</span> (par défaut la date de réception),
   <span class="ui">Date de fabrication</span>, <span class="ui">Taux</span>,
   <span class="ui">Coût d'achat (unitaire)</span> et <span class="ui">Coût d'acquisition (unitaire)</span>
   (par défaut le prix unitaire de la commande).
3. Dans le tableau, **une ligne par instrument** : <span class="ui">Numéro d'outil</span>,
   <span class="ui">Numéro de série</span>, et, si cet instrument fait exception, son
   <span class="ui">Casier / Emplacement</span> (« Comme la ligne » : celui de la ligne) et sa
   <span class="ui">Date de fabrication</span>. Un casier ne se choisit que dans le magasin de la ligne.
4. Pour gagner du temps, <span class="ui">Générer les numéros</span> remplit **les numéros vides** à partir de la
   numérotation des outils. Les numéros restent modifiables.
5. Cliquez sur <span class="ui">Enregistrer</span>.

### Les problèmes et les refus

À l'enregistrement, deux familles de défauts sont distinguées :

| Famille | Exemples | Ce qui se passe |
|---|---|---|
| **Refus** (rien n'est enregistré) | Plus de lignes d'instruments que la quantité. Un numéro d'outil en double sur la ligne. Un casier qui n'est pas dans le magasin de la ligne. Une ligne déjà comptabilisée. | Un message s'affiche, la ligne reste comme avant. |
| **Problèmes** (enregistrés, mais bloquent la comptabilisation) | Un numéro vide. Moins d'instruments préparés que la quantité. Un numéro déjà pris sur le site. Un magasin à casiers où aucun casier n'est nommé. | La ligne est sauvée ; la liste des <span class="ui">problèmes</span> s'affiche, le bouton de comptabilisation reste grisé. |

Pendant que vous avez des modifications non enregistrées, la liste des problèmes est masquée : enregistrez la
ligne pour voir ce qui reste à corriger. Cela permet de préparer une livraison **en plusieurs fois**.

## Comptabiliser une ligne

Quand la ligne est <span class="ui">Prête à comptabiliser</span>, cliquez sur
<span class="ui">Comptabiliser</span>.

La plateforme **crée alors les outils**, un par un, dans le magasin et le casier de la ligne, avec le
fournisseur de la livraison, la référence de la réception, et les coûts. Tous les instruments de la ligne sont
créés **ensemble** : ou tous, ou aucun. Ils entrent au [stock d'outils](stock-d-outils.md), avec le
**dernier coût** pris sur le prix de la ligne. Un message l'annonce (« n outil(s) de … comptabilisé(s) dans le
stock d'outils »).

Avant de créer quoi que ce soit, la plateforme **revérifie tout** contre les données du moment (un autre
utilisateur a pu prendre un numéro entre-temps) et refuse à la première anomalie.

Une ligne comptabilisée est **verrouillée** : ses numéros d'outil deviennent des liens vers les fiches des
outils créés, et sa fiche indique par qui elle a été comptabilisée. Les outils eux-mêmes se corrigent ensuite
sur leur propre fiche (voir [Outils](outils.md)).

C'est la **seule** façon, avec la création d'un kit, de faire naître un outil.

## Les statuts de la demande

Le statut de la demande **n'est jamais fixé à la main** : il suit les lignes.

| Statut | Signification |
|---|---|
| <span class="statut">Ouverte</span> | Aucune ligne n'est comptabilisée. |
| <span class="statut">Partiellement comptabilisée</span> | Au moins une ligne est comptabilisée, mais pas toutes. |
| <span class="statut">Comptabilisée</span> | Toutes les lignes sont comptabilisées. |

Les lignes ont deux statuts : <span class="statut">En attente</span> et <span class="statut">Comptabilisée</span>.

```mermaid
stateDiagram-v2
    [*] --> Ouverte
    Ouverte --> PartiellementComptabilisee : une ligne comptabilisee
    PartiellementComptabilisee --> Comptabilisee : toutes les lignes comptabilisees
    Ouverte --> Comptabilisee : toutes les lignes en une fois
```

## Préparer avec Excel : le classeur des outils

Pour une livraison de plusieurs dizaines d'instruments, le plus rapide est le classeur. Sur la fiche :

1. <span class="ui">Télécharger le classeur</span> : un fichier Excel déjà prérempli, avec un onglet `Lines` (les
   lignes en attente) et un onglet `Tools` (un instrument par ligne : numéro de ligne, article, numéro d'outil,
   numéro de série, casier, dates, coûts).
2. Remplissez-le (les numéros, séries, casiers).
3. <span class="ui">Importer le classeur</span> : les valeurs sont **enregistrées dans les lignes en attente**,
   par le même chemin que la saisie à l'écran (mêmes refus, mêmes problèmes).

Les lignes déjà comptabilisées ne sont pas reprises. L'import ne comptabilise pas : il prépare. Les en-têtes
du classeur restent en anglais. Voir [Exporter, imprimer, importer](../prendre-en-main/export-impression-import.md).

## Règles à connaître

| Ce que la plateforme refuse | Pourquoi |
|---|---|
| Comptabiliser une ligne qui a un problème. | Un outil ne doit pas naître sans numéro ou avec un numéro déjà pris. |
| Nommer plus d'instruments que la quantité reçue. | On ne crée pas ce qui n'a pas été livré. |
| Un même numéro deux fois sur une ligne. | Un numéro identifie un seul instrument. |
| Un casier hors du magasin de la ligne. | Un instrument change de casier dans son magasin, pas de magasin. |
| Changer le statut de la demande à la main. | Il est celui du système. |
| Une ligne déjà comptabilisée. | Elle est verrouillée ; les outils se corrigent sur leur fiche. |

## Pour aller plus loin

- [Réceptions](../approvisionnement/receptions.md) : l'origine des demandes.
- [Outils](outils.md) et [Stock d'outils](stock-d-outils.md) : ce que les lignes créent.
- [Numérotation](../administration/numerotation.md) : les numéros générés.
