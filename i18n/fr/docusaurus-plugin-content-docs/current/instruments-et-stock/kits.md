---
sidebar_position: 4
title: "Les kits chirurgicaux"
description: "Créer un plateau, le préparer à partir du stock du magasin, le mettre en service, en retirer du contenu et le désassembler."
---

# Les kits chirurgicaux

Le plateau d'ostéosynthèse n° 7 doit contenir ses 42 instruments, sa boîte et deux champs stériles. Si une
pince manque, le bloc le découvre à l'incision. Les **kits** de la plateforme existent pour que ce
constat se fasse à l'URDM, avant la chirurgie : un kit physique sait exactement ce qu'il contient, ce qui lui
manque, et s'il est utilisable.

Distinguez deux choses :

- l'**article kit** (la définition : « plateau d'ostéosynthèse ») et sa composition, qui se règlent dans
  le [catalogue](articles.md) ;
- le **kit physique** (le plateau n° 7), qui est un *outil* dont l'article est un kit. C'est lui que cette
  page décrit.

:::note[Droits nécessaires]
Rôle Magasinier (`STD-STORE_KEEPER`) : `TOOL_READ` / `TOOL_WRITE`, `TOOL_STOCK_READ` / `TOOL_STOCK_WRITE`,
et le privilège du statut visé (`TOOL_STATUS_OPERATIONAL`, `TOOL_STATUS_DISASSEMBLED`,
`TOOL_STATUS_DISMANTLED`…). La préparation lit aussi les articles (`ITEM_READ`).
:::

## Créer un kit physique

1. Ouvrez <span class="ui">Inventaire</span> › <span class="ui">Outils</span> (ou
   <span class="ui">Stock d'outils</span>) et cliquez sur <span class="ui">Créer un kit</span>.
2. Choisissez le <span class="ui">Site</span> : les magasins proposés sont ceux de ce site.
3. Choisissez le <span class="ui">Magasin</span> et, si le magasin a des casiers, le
   <span class="ui">Casier / Emplacement</span> (facultatif).
4. Choisissez l'<span class="ui">Article</span> : seuls les articles de type <span class="ui">Kit</span> sont
   proposés.
5. Saisissez le <span class="ui">Numéro d'outil</span> du kit, ou cliquez sur le bouton de génération (il
   demande que le site soit choisi). Le numéro est **toujours modifiable** : générer est une aide, pas une
   obligation. Un numéro déjà utilisé sur le site est refusé et le message s'affiche sur le champ.
6. Au besoin, saisissez le <span class="ui">Numéro de série</span>, puis cliquez sur
   <span class="ui">Créer</span>.

Le kit naît <span class="statut">Non assemblé</span>, **vide**. Le **magasin du kit** choisi ici est
important : c'est de lui, et de lui seul, que la préparation prélève les instruments et les consommables.

:::note
Pour qu'un kit puisse se préparer à un site, ce site doit avoir son magasin <span class="ui">Ajouté au kit</span>
(la plateforme l'ouvre à la création du site : voir [Magasins et casiers](magasins-et-casiers.md)).
:::

## Les statuts d'un kit

Un kit a **ses propres statuts**, en plus des cinq statuts d'un outil ordinaire (voir [Outils](outils.md)).

| Statut | Signification | Qui le fait passer |
|---|---|---|
| <span class="statut">Non assemblé</span> | Le kit existe mais est vide : rien n'a été préparé. | La création. |
| <span class="statut">Assemblé</span> | Un plan de préparation a été exécuté : le kit contient ses instruments, mais n'est pas encore autorisé à servir. | Le système, quand on exécute la préparation (**Sortir**). |
| <span class="statut">Opérationnel</span> | Le kit est complet (au moins ses quantités acceptées) et peut servir. | Un opérateur, depuis l'onglet <span class="ui">Statut</span>. |
| <span class="statut">Hors service</span> | Il manque quelque chose sous le seuil accepté, ou l'opérateur l'a retiré du service. | Le système (manque constaté) ou un opérateur. |
| <span class="statut">Désassemblé</span> | Le kit est démonté ; son contenant reste dedans. | Un opérateur, ou un retraitement. |
| <span class="statut">Démantelé</span> | Le kit est détruit : son contenant est sorti et mis au rebut. **Terminal.** | Un opérateur. |

```mermaid
stateDiagram-v2
    [*] --> NonAssemble
    NonAssemble --> Assemble : Sortir
    Assemble --> Operationnel
    Operationnel --> HorsService
    HorsService --> Operationnel
    Assemble --> HorsService
    Assemble --> Desassemble
    Operationnel --> Desassemble
    HorsService --> Desassemble
    Desassemble --> Assemble : Sortir
    Assemble --> Demantele
    Operationnel --> Demantele
    HorsService --> Demantele
    Desassemble --> Demantele
    NonAssemble --> Reforme
```

Un kit n'est jamais « à mettre au rebut » ni « mis au rebut » lui-même : c'est son contenant qui l'est, au
démantèlement. Un kit <span class="statut">Non assemblé</span> peut être <span class="statut">Réformé</span>
tant qu'il est vide.

Un kit qui **n'est pas en service** (<span class="statut">Non assemblé</span>,
<span class="statut">Assemblé</span>, <span class="statut">Désassemblé</span>) peut être transféré mais pas
sorti. Un kit <span class="statut">Démantelé</span> ne bouge plus.

## Préparer un kit

La préparation compose le kit à partir du stock de son magasin. Elle est offerte pour un kit
<span class="statut">Non assemblé</span>, <span class="statut">Désassemblé</span> ou
<span class="statut">Hors service</span>, **ou pour un kit <span class="statut">Opérationnel</span> qui n'a pas
encore toute sa quantité** sur un composant (le compléter le laisse opérationnel).

### Ouvrir la page

Depuis la liste <span class="ui">Outils</span>, cliquez sur l'action <span class="ui">Préparer le kit</span>
de la ligne, ou depuis la fiche du kit sur l'icône du même nom. La page <span class="ui">Préparer le kit</span>
porte les onglets <span class="ui">Général</span>, <span class="ui">Composition</span>,
<span class="ui">Outils</span> et <span class="ui">Matériaux</span>.

- <span class="ui">Composition</span> : une ligne par composant, avec la <span class="ui">Quantité</span>, la
  <span class="ui">Quantité acceptée</span>, ce qui est <span class="ui">Inclus</span> et ce qui est
  <span class="ui">Restant</span>, recalculés à mesure que vous modifiez le plan.
- <span class="ui">Outils</span> et <span class="ui">Matériaux</span> : ce que le kit contient déjà
  (avec sa <span class="ui">Provenance</span>), puis le **plan de sortie** : les lignes que vous ajoutez.

### Le brouillon de plan

Vous construisez un **brouillon** : pour chaque composant outil, choisissez l'outil précis (un outil
opérationnel, libre, du magasin du kit) ; pour chaque matériau, la quantité, le casier d'origine. Tant que
vous n'avez pas validé, rien n'est enregistré.

### Proposer un plan

Le bouton <span class="ui">Proposer un plan</span> remplit le brouillon pour vous, **à partir du seul
magasin du kit** :

- les outils libres et opérationnels, par numéro ;
- les matériaux jusqu'à la quantité en stock **moins** la quantité réservée **moins** ce que le brouillon
  prélève déjà ; en magasin à casiers, les casiers les plus garnis d'abord.

La proposition ne sauve rien : vérifiez-la et modifiez-la. Ce que le magasin ne peut pas couvrir est listé
dans le bloc <span class="ui">Indisponible dans le magasin du kit</span> (« il manque encore X sur Y
nécessaires ») : trouvez le reste ailleurs, ou validez le kit à ses quantités acceptées.

### Valider

Le bouton <span class="ui">Valider</span> **enregistre** le plan et le contrôle :

- une ligne qui ne pourra **jamais** s'exécuter (article qui n'est pas un composant, outil non opérationnel,
  outil d'un autre site, outil qui n'est pas dans le magasin du kit…) est refusée, et **rien n'est enregistré** ;
- un défaut qui peut évoluer (stock devenu insuffisant) est **enregistré** et listé dans le bloc
  <span class="ui">Problèmes</span> ; il bloque <span class="ui">Sortir</span> tant qu'il n'est pas réglé.

### Sortir

Le bouton <span class="ui">Sortir</span> exécute le plan enregistré : tous les prélèvements se font, et le kit
devient <span class="statut">Assemblé</span>. La plateforme demande confirmation (<span class="ui">Sortir le
kit</span>) : l'action ne s'annule pas depuis cet écran.

Elle est refusée si, une fois exécutée, un composant resterait **sous sa quantité acceptée**, ou si elle ferait
dépasser à un composant la quantité que le kit prend. Un plan ne fait qu'**ajouter** au kit : pour en retirer
quelque chose, utilisez le contenu du kit (ci-dessous).

### Mettre en service

Un kit <span class="statut">Assemblé</span> n'est pas encore utilisable. Un opérateur le passe
<span class="statut">Opérationnel</span> depuis l'onglet <span class="ui">Statut</span> de sa fiche. La plateforme
refuse si un composant n'atteint pas sa quantité acceptée, **ou si le contenant n'est pas dans le kit** (il est
compté comme composant à 1).

## Le contenu d'un kit

Sur la fiche du kit, l'onglet <span class="ui">Composition</span> (ou l'icône
<span class="ui">Outils et matériaux inclus</span> de l'en-tête) montre l'état réel :

| Colonne ou état | Sens |
|---|---|
| <span class="ui">Qté req.</span> | Quantité requise par la composition. |
| <span class="ui">Qté acc.</span> | Quantité acceptée (le minimum utilisable). |
| <span class="ui">Qté incl.</span> | Quantité réellement incluse. |
| <span class="ui">Complet</span> | Tout y est. |
| <span class="ui">Utilisable</span> | Au-dessus du minimum accepté, sans être complet. |
| <span class="ui">Sous le seuil accepté</span> | En dessous du minimum : le kit ne peut pas servir. |

Les tableaux <span class="ui">Outils</span> et <span class="ui">Matériaux</span> offrent des actions par ligne,
**quel que soit le statut du kit** :

| Action | Effet |
|---|---|
| <span class="ui">Retourner dans un magasin</span> (outil) | L'outil quitte le kit et retourne dans un magasin. |
| <span class="ui">Remplacer par un autre outil</span> | L'outil retourne dans un magasin, et un **remplaçant** du même article, opérationnel et libre, **pris dans ce même magasin**, entre dans le kit. Une seule opération. |
| <span class="ui">Retourner dans un magasin</span> (matériau) | La quantité indiquée (au plus celle que le kit détient) retourne en stock. |
| <span class="ui">Mettre au rebut</span> (matériau) | Le matériau est jeté, **avec une raison obligatoire**. |

Par défaut, un retour va **là d'où la chose provenait** (la colonne <span class="ui">Provenance</span> le dit) ;
si l'origine est inconnue, choisissez un magasin. Vous pouvez en nommer un autre, pourvu qu'il soit réel et au
site du kit.

### Un manque est constaté tout seul

Si, après un retrait, un kit <span class="statut">Opérationnel</span> passe **sous une quantité acceptée**,
la plateforme le passe d'elle-même <span class="statut">Hors service</span> (message « le kit … est sous ses
quantités acceptées et n'est plus opérationnel »). Un kit dans un autre statut garde son statut. C'est ce qui
évite qu'un plateau incomplet soit envoyé au bloc.

## Désassembler ou démanteler

Ces deux actions se font par l'onglet <span class="ui">Statut</span>, depuis un kit
<span class="statut">Assemblé</span>, <span class="statut">Opérationnel</span> ou
<span class="statut">Hors service</span> :

| Action | Ce qui se passe | Suite |
|---|---|---|
| **Désassembler** → <span class="statut">Désassemblé</span> | Tous les outils du kit **sauf son contenant**, et tous les matériaux, retournent en stock dans le magasin et le casier du kit. Le contenant **reste attaché** au kit. | Une nouvelle préparation le ré-assemble. |
| **Démanteler** → <span class="statut">Démantelé</span> (aussi depuis <span class="statut">Désassemblé</span>) | Comme ci-dessus, mais **le contenant sort aussi et est mis au rebut**. | Terminal : le kit ne se prépare plus et ne bouge plus. |

Tous les contrôles se font avant que rien ne bouge : par exemple, un kit dont le contenant n'est plus dans le
kit ne peut pas être démonté.

Un kit <span class="statut">Non assemblé</span> ne peut être réformé que s'il ne contient encore rien.

### Le désassemblage du retraitement

Le retraitement désassemble aussi des kits, **dans une prise en charge**, au passage à
<span class="statut">En préparation</span> quand la gamme de collecte est un nettoyage manuel. Dans ce cas,
les outils du kit, contenant excepté, sont rangés
dans le casier du kit, les consommables retournent en stock, le kit devient
<span class="statut">Désassemblé</span>, et chaque instrument devient un instrument à retraiter à part
entière. Le contenant reste dans le kit : il apparaît dans le groupe, et le déplacer déplace le kit. Voir
[Prises en charge](../retraitement/prises-en-charge.md) et
[Groupes et exécution](../retraitement/groupes-et-execution.md).

:::info
Un kit en retraitement est **retenu** comme n'importe quel outil : tout mouvement hors de la prise en charge
est refusé jusqu'à la fin ou l'annulation (voir [Outils](outils.md)). Un kit sans son contenant ne peut pas
entrer au retraitement.
:::

## Le rapport « Préparation des kits »

Le rapport <span class="ui">Préparation des kits</span> (code `STD-RPT-INV-KIT-PREP`) s'imprime depuis la liste
<span class="ui">Stock d'outils</span>. Il liste les kits **hors service** d'un magasin avec leur
composition, puis les outils et matériaux manquants pour les compléter, en vérifiant le stock de ce magasin
et, au besoin, d'autres magasins du site. Paramètres :

- <span class="ui">Site</span> : par défaut, votre site ;
- <span class="ui">Magasin</span> : le magasin dont les kits sont listés ;
- <span class="ui">Magasins d'approvisionnement</span> : d'autres magasins du site, leurs codes séparés par des virgules.

Un magasin « virtuel » ou « ajouté au kit » est refusé : il ne contient aucun stock utile pour compléter
un kit. Le rapport est proposé à l'administrateur, au Magasinier, au Gestionnaire d'inventaire, au
Répartiteur et à l'Opérateur de retraitement. Voir [Exporter, imprimer, importer](../prendre-en-main/export-impression-import.md).

## Règles à connaître

| Ce que la plateforme refuse | Pourquoi |
|---|---|
| Un numéro de kit déjà utilisé sur le site. | Le numéro d'outil est unique par site. |
| Un plan de préparation qui retire du contenu. | Un plan ne fait qu'ajouter ; utilisez Retourner, Remplacer ou Mettre au rebut. |
| Un outil ou un matériau d'un autre magasin que celui du kit. | La préparation se fait dans le magasin du kit. |
| Un coût propre pour un kit. | Son coût est celui de ses composants. |
| Mettre en service un kit sous ses quantités acceptées. | Un plateau incomplet ne doit pas partir au bloc. |

## Pour aller plus loin

- [Le catalogue d'articles](articles.md) : composition, contenant, quantités acceptées.
- [Stock d'outils](stock-d-outils.md) : les kits y figurent comme les autres outils.
- [Préparer un kit](../scenarios/preparer-un-kit.md) et [Kit incomplet ou instrument perdu](../scenarios/kit-incomplet-ou-instrument-perdu.md).
