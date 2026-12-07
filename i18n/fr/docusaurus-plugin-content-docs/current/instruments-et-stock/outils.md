---
sidebar_position: 3
title: "Les outils (instruments)"
description: "Suivre chaque instrument individuellement, de sa réception à sa réforme, avec son état, son lieu et son historique."
---

# Les outils (instruments)

Un instrument chirurgical a une vie : il est acheté, entre à l'arsenal, part en chirurgie, revient souillé,
passe au retraitement, s'use, et finit réformé. La plateforme suit chaque exemplaire par son **numéro
d'outil**. Cette page décrit la fiche d'un outil et ce qu'on peut — ou ne peut pas — en faire.

Le menu est <span class="ui">Inventaire</span> › <span class="ui">Outils</span>.

:::note[Droits nécessaires]
Rôle Magasinier (`STD-STORE_KEEPER`) : `TOOL_READ` pour consulter, `TOOL_WRITE` pour modifier. Chaque
changement d'état demande en plus le privilège du statut visé (par exemple `TOOL_STATUS_NOT_OPERATIONAL`).
:::

## Un outil, un numéro, un article

- Un **outil** est un exemplaire physique d'un [article](articles.md) de type <span class="ui">Outil</span> :
  la pince de Kocher n° 14 est un outil, « pince de Kocher » est l'article.
- Le **numéro d'outil est unique par site** : `TOL000014` peut exister au site A et au site B. La clé d'un
  outil est donc le couple site + numéro, et l'en-tête de la fiche affiche
  <span class="ui">Site</span> · <span class="ui">Outil</span>.
- Il n'y a **pas de bouton « Ajouter un outil »**. Les outils naissent de deux façons : à la réception d'une
  livraison (voir [Entrée d'outils](entree-d-outils.md)) ou, pour un kit, par le bouton
  <span class="ui">Créer un kit</span> (voir [Kits](kits.md)). La liste vide le dit : « Réceptionnez une
  livraison pour en créer. »

## La fiche d'un outil

Les onglets : <span class="ui">Outil</span>, <span class="ui">Classification</span>,
<span class="ui">Statut</span>, <span class="ui">Mouvements</span>, <span class="ui">Composition</span>
(kits seulement), <span class="ui">Actif</span> (outils maintenables seulement), <span class="ui">Documents</span>
et <span class="ui">Notes</span>.

### Identification et emplacement (en lecture seule, sauf le numéro de série)

- <span class="ui">Site</span>, <span class="ui">Outil</span> (le numéro), <span class="ui">Numéro de série</span>
  (modifiable : on peut le saisir après coup quand personne ne l'avait relevé sur la plaque) et
  <span class="ui">Article</span> (numéro et description).
- Le bloc <span class="ui">Emplacement</span> : <span class="ui">Magasin</span>,
  <span class="ui">Casier / Emplacement</span>, <span class="ui">Emplacement actuel</span> et
  <span class="ui">Statut</span>. Un outil sorti du magasin apparaît dans le magasin « Sorti du magasin »
  de son site (voir [Magasins et casiers](magasins-et-casiers.md)).
- L'onglet <span class="ui">Classification</span> montre, en lecture seule, les classifications **de l'article** :
  un outil se classe par son article.

### Détails modifiables

Le bloc <span class="ui">Détails</span> : <span class="ui">Taux</span>, <span class="ui">Coût d'achat</span>,
<span class="ui">Date d'acquisition</span> et <span class="ui">Coût d'acquisition</span>. Ce dernier est
la **part de cet outil** dans le coût de la réception : la plateforme l'a réparti de façon que les parts
s'additionnent exactement. Le modifier casse cette somme.

### Responsabilité : fournisseur et propriétaire

Le bloc <span class="ui">Responsabilité</span> garde deux contacts :

- le <span class="ui">Fournisseur</span> : l'entreprise qui a vendu l'instrument (une personne est refusée) ;
- le <span class="ui">Propriétaire</span> (facultatif) : l'entreprise propriétaire, par exemple dans le cas
  d'un instrument prêté ou en consignation par un fabricant.

Les contacts se choisissent dans une liste (bouton de navigation), jamais en texte libre : le code du contact
est la référence. La fiche conserve aussi **le nom** du contact, de façon que la liste des outils le montre
sans appel supplémentaire. Un outil créé avant l'ajout du nom affiche le code à la place.

### Usure et expiration

Le bloc <span class="ui">Paramètres de mise au rebut automatique</span> suit la vie utile :

| Champ | Sens |
|---|---|
| <span class="ui">Date d'expiration</span> | La date après laquelle l'outil ne devrait plus servir. |
| <span class="ui">Prolongation de l'expiration</span> (mois) | Mois accordés au-delà de l'expiration (un mois compte 30 jours). |
| <span class="ui">Date d'expiration prolongée</span> | Calculée par la plateforme, en lecture seule. |
| <span class="ui">Heures d'utilisation max.</span> / <span class="ui">Nombre d'utilisations max.</span> | Les limites **définies sur l'article** (« Défini sur l'article »), en lecture seule. Vide : aucune limite. |
| <span class="ui">Total des heures d'utilisation</span> / <span class="ui">Nombre total d'utilisations</span> | Ce que l'outil a déjà accumulé. |
| <span class="ui">Prolongation des heures d'utilisation</span> / <span class="ui">Prolongation du nombre d'utilisations</span> | Marge accordée une fois la limite atteinte. |

### Les documents et les notes

Documents (photo de l'instrument, certificat) et notes se rattachent à chaque outil, dans leurs onglets.

### Les détails à la volée

Dans les autres écrans qui nomment un outil ou un kit (kits, demandes, ordres), un bouton
<span class="ui">Afficher les images</span> / <span class="ui">Afficher les détails</span> ouvre un aperçu :
les photos de l'outil, puis ses détails, dont ceux de son article. Chaque moitié n'est offerte qu'à qui peut
lire l'objet correspondant (`TOOL_READ`, `ITEM_READ`).

## Les statuts d'un outil

L'onglet <span class="ui">Statut</span> (ou l'action <span class="ui">Changer le statut</span> de la liste)
montre l'état, l'historique des changements et les passages possibles. L'historique d'un changement tout juste
fait peut tarder un instant à s'afficher : le panneau le garde en attendant.

| Statut | Signification à l'hôpital |
|---|---|
| <span class="statut">Opérationnel</span> | L'instrument est utilisable. |
| <span class="statut">Hors service</span> | Il est cassé ou en panne ; il reste physiquement à sa place. |
| <span class="statut">Réformé</span> | Il est retiré définitivement. **Terminal** : un instrument réformé qui revient se reçoit à nouveau sous un nouveau numéro. |
| <span class="statut">À mettre au rebut</span> | Condamné, en attente d'être jeté. |
| <span class="statut">Mis au rebut</span> | Jeté. Terminal. |

(Les statuts <span class="statut">Non assemblé</span>, <span class="statut">Assemblé</span>,
<span class="statut">Désassemblé</span> et <span class="statut">Démantelé</span> sont ceux des
[kits](kits.md).)

```mermaid
stateDiagram-v2
    [*] --> Operationnel
    Operationnel --> HorsService
    HorsService --> Operationnel
    Operationnel --> Reforme
    HorsService --> Reforme
    Operationnel --> AMettreAuRebut
    HorsService --> AMettreAuRebut
    AMettreAuRebut --> Operationnel
    AMettreAuRebut --> HorsService
    AMettreAuRebut --> MisAuRebut
```

Passer un outil <span class="statut">Hors service</span> **ne le sort pas du magasin** et ne diminue pas le
stock : une pince cassée posée sur l'étagère est toujours sur l'étagère. En revanche, l'état limite les
mouvements :

| État | Ce qu'on peut faire |
|---|---|
| <span class="statut">Opérationnel</span> | Tout mouvement. |
| <span class="statut">Hors service</span> | Transférer ou retourner ; **pas sortir**. |
| <span class="statut">À mettre au rebut</span> | Pas de sortie. |
| <span class="statut">Réformé</span>, <span class="statut">Mis au rebut</span> | Plus aucun mouvement. |

## La retenue par le retraitement

Quand un instrument entre dans une prise en charge de retraitement, la plateforme **le retient** : sa fiche
affiche alors le champ <span class="ui">Retenu par</span>, avec le code de la prise en charge. Tant que la
retenue dure :

- l'outil **refuse tout mouvement qui ne porte pas ce code** comme référence ;
- il **n'est pas compté comme disponible**.

La retenue est levée quand la prise en charge est terminée, annulée, ou quand l'instrument en est retiré.
C'est ce qui empêche, par exemple, de sortir en salle un instrument qui est en pleine décontamination. Voir
[Prises en charge](../retraitement/prises-en-charge.md).

Un outil **affecté à un kit** ne se déplace que par le plan de préparation de ce kit (voir [Kits](kits.md)).

## L'historique : l'onglet Mouvements

Chaque mouvement (entrée, sortie, retour, transfert, réservation) d'un outil est conservé, avec sa date, son
type, le magasin d'origine et celui de destination, l'emplacement actuel et la référence. Les colonnes se
filtrent. Cet onglet répond à « où cet instrument est-il passé ? ».
Voir aussi [Stock d'outils](stock-d-outils.md).

## L'onglet Actif

Pour un genre d'outil marqué <span class="ui">Maintenable</span>, l'onglet <span class="ui">Actif</span> indique
si l'outil a été enregistré comme équipement à entretenir, et permet d'ouvrir cet actif. Voir
[Actifs](../maintenance/actifs-emplacements-compteurs.md). Si le registre des actifs est injoignable, la
fiche le dit plutôt que d'affirmer que l'outil n'y figure pas.

## Pour aller plus loin

- [Entrée d'outils](entree-d-outils.md) : comment les outils reçus deviennent des fiches.
- [Stock d'outils](stock-d-outils.md) : disponibilité, réservations, mouvements.
- [Kits](kits.md) : les outils assemblés en plateaux.
