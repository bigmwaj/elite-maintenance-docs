---
sidebar_position: 2
title: "Les avis de retraitement"
description: "Signaler que des instruments d'un magasin doivent être retraités, les rattacher à la prise en charge en collecte ou les fermer sans suite."
---

# Les avis de retraitement

Au bloc, la chirurgie de la matinée est finie et les plateaux sont dans le magasin de reprise. Quelqu'un doit prévenir l'URDM. Dans la plateforme, ce message est un **avis de retraitement** : il dit « les instruments de *ce magasin* doivent être retraités ». L'URDM le voit dans sa liste, ouvre ou alimente une prise en charge, et l'avis s'y rattache.

Un avis n'est **pas** une liste d'instruments. Il désigne un endroit (un site, un magasin et, si le magasin est organisé en casiers, un casier). Les instruments précis sont choisis plus tard, dans la prise en charge.

Le menu est <span class="ui">Retraitement</span> › <span class="ui">Avis</span>.

## Avant de commencer

:::note[Droits nécessaires]
- Consulter : `REPROCESSING_NOTICE_READ`. Émettre et modifier : `REPROCESSING_NOTICE_WRITE`.
- Rattacher à une prise en charge : `REPROCESSING_NOTICE_STATUS_ATTACHED`. Fermer sans suite : `REPROCESSING_NOTICE_STATUS_CLOSED`.
- Créer une prise en charge depuis un avis : en plus, `REPROCESSING_ORDER_WRITE`.
- Rôles livrés : **Demandeur de retraitement** (émet, consulte, ferme), **Opérateur de retraitement** (tout), **Répartiteur** (consulte et émet).
:::

## Émettre un avis à la main

1. Ouvrez <span class="ui">Retraitement</span> › <span class="ui">Avis</span>, puis cliquez sur <span class="ui">Émettre un avis</span>.
2. Choisissez le <span class="ui">Site</span> (le site par défaut de votre profil est proposé) et le <span class="ui">Magasin</span> où se trouvent les instruments.
3. Si le magasin a des casiers, choisissez le <span class="ui">Casier / Emplacement</span> : il est alors **obligatoire**. Si le magasin n'a pas de casiers, ne choisissez rien.
4. Au besoin, renseignez la <span class="ui">Réf. d'origine</span> (par exemple le numéro de salle ou de chirurgie) et une <span class="ui">Description</span>.
5. Cliquez sur <span class="ui">Émettre l'avis</span>.

L'avis reçoit son numéro, prend l'origine <span class="ui">Standard</span> et le statut <span class="statut">Ouvert</span>. Le groupe de notification du retraitement en est prévenu (voir [Rapports, tableaux de bord et notifications](./rapports-et-indicateurs.md)).

:::tip
On ne peut pas émettre un avis pour un magasin système (le magasin virtuel ou celui des kits) : on n'y retraite pas d'instruments. Le magasin doit exister sur le site et être actif.
:::

## Les trois origines d'un avis

| Origine | Comment l'avis naît | Qui |
|---|---|---|
| <span class="ui">Standard</span> | Émis à la main, comme ci-dessus. | Une personne |
| <span class="ui">Tâche de mise à disposition</span> | Depuis l'écran <span class="ui">Mise à disposition</span> › <span class="ui">Tâches</span>, l'action <span class="ui">Émettre un avis de retraitement</span> sur une tâche. L'avis reprend le site et le magasin de destination de l'ordre de la tâche ; sa référence d'origine est le numéro de l'ordre suivi du numéro de la tâche. | Une personne qui a le droit `REPROCESSING_NOTICE_WRITE` |
| <span class="ui">Ordre de transfert retour</span> | Automatique : quand un ordre de transfert de **retour** est reçu, la plateforme ouvre un avis pour son magasin de destination. La référence d'origine est le code de l'ordre. | La plateforme |

:::info[Centre de retraitement]
L'origine <span class="ui">Ordre de transfert retour</span> n'existe que dans un centre de retraitement. Les instruments d'un établissement reviennent par un ordre de retour ; à sa réception, l'avis est prêt sans que personne ne l'émette. Voir [Les ordres de transfert](../mise-a-disposition/ordres-de-transfert.md). Un avis ouvert ainsi n'indique pas de casier : si le magasin en a, ajoutez-le (l'avis est modifiable tant qu'il est ouvert) avant de le rattacher.
:::

Une réception n'ouvre jamais deux avis pour le même ordre : si le message est reçu deux fois, il est ignoré.

## Modifier un avis

Tant que l'avis est <span class="statut">Ouvert</span>, vous pouvez changer le <span class="ui">Casier / Emplacement</span>, la <span class="ui">Description</span> et la <span class="ui">Réf. d'origine</span>, puis enregistrer. Le site et le magasin sont **fixés** à l'émission : pour un autre magasin, fermez l'avis et émettez-en un nouveau. La référence d'origine d'un avis venu d'un ordre de retour est fixée par la plateforme.

Un avis rattaché ou fermé ne se modifie plus. L'avis a aussi ses onglets <span class="ui">Documents</span> et <span class="ui">Notes</span>.

## Rattacher des avis à la prise en charge en collecte

Rattacher un avis, c'est dire : « ces instruments, la prise en charge en collecte de ce magasin va s'en occuper ». Trois façons :

- **Depuis la prise en charge** (la plus courante) : ouvrez-la, onglet <span class="ui">Avis</span>, cliquez sur <span class="ui">Rattacher des avis</span>, cochez les avis ouverts du magasin, puis <span class="ui">Rattacher</span>. Le bouton n'existe que tant que la prise en charge est <span class="statut">En collecte</span>.
- **Depuis l'avis** : changez son statut vers <span class="statut">Rattaché</span> (bouton ou menu <span class="ui">Changer le statut</span>, ou l'action <span class="ui">Rattacher ou fermer</span> de la liste).
- **En créant la prise en charge depuis l'avis** (ci-dessous).

## Créer une prise en charge depuis un avis

Sur un avis <span class="statut">Ouvert</span>, cliquez sur <span class="ui">Créer une prise en charge</span> et confirmez. La plateforme ouvre une prise en charge <span class="statut">En collecte</span> avec le site, le magasin et le casier de l'avis, puis y rattache l'avis, et vous y emmène. Si une prise en charge est déjà en collecte pour ce magasin, la création est refusée en nommant celle qui existe : rattachez plutôt l'avis à celle-là.

## Fermer un avis sans suite

Si les instruments n'ont finalement pas à être retraités (erreur, doublon, instruments déjà traités autrement), changez le statut de l'avis vers <span class="statut">Fermé</span> et **indiquez le motif** (obligatoire). La fermeture est toujours une action humaine : **la plateforme ne ferme jamais un avis automatiquement**, même quand la prise en charge à laquelle il est rattaché est terminée.

## Règles à connaître

- Un avis ne peut être rattaché qu'à la prise en charge **en collecte** du **même site et du même magasin**. S'il n'y en a pas, la plateforme le dit en nommant le magasin : créez-en une.
- Si la prise en charge en collecte indique un casier, l'avis doit en indiquer un aussi avant d'être rattaché.
- Casier : un magasin avec des casiers actifs exige un casier de ce magasin ; un magasin sans casier n'en accepte pas.
- Rattacher ou fermer un avis ne touche à aucun instrument : seule la prise en charge retient et déplace des instruments.

## Statuts

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Ouvert</span> | L'avis attend d'être pris en charge. Seul statut où il se modifie. | Création |
| <span class="statut">Rattaché</span> | L'avis appartient à une prise en charge. | Personne autorisée, ou la création d'une prise en charge depuis l'avis |
| <span class="statut">Fermé</span> | L'avis est clos sans suite, avec un motif. | Personne autorisée |

```mermaid
stateDiagram-v2
  state "Rattaché" as Rattache
  state "Fermé" as Ferme
  [*] --> Ouvert
  Ouvert --> Rattache
  Ouvert --> Ferme
```

Ces deux statuts finaux ne mènent nulle part : un avis rattaché ou fermé reste tel quel.

## Imprimer et exporter

La fiche d'un avis s'imprime avec le rapport **Avis de retraitement** (voir [Rapports, tableaux de bord et notifications](./rapports-et-indicateurs.md)). La liste se filtre, se recherche et s'exporte comme toutes les listes (voir [Listes et recherche](../prendre-en-main/listes-et-recherche.md)).

## Pour aller plus loin

- [Les prises en charge](./prises-en-charge.md)
- [Le cycle de retraitement](./apercu.md)
- [Les avis de retour](../mise-a-disposition/avis-de-retour.md), à ne pas confondre : ils concernent la mise à disposition en centre de retraitement.
