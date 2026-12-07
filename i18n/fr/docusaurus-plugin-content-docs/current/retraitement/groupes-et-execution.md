---
sidebar_position: 4
title: "Groupes et exécution des gammes"
description: "Trier les instruments en groupes, choisir la gamme de chaque groupe, puis exécuter les opérations dans l'ordre jusqu'à la fin de la prise en charge."
---

# Groupes et exécution des gammes

Tous les instruments d'une chirurgie n'ont pas le même traitement : les uns se lavent à la main, les autres au laveur-désinfecteur ; les kits trempent entiers, les outils dans un bac. Les **groupes** servent à cela : on répartit les instruments, et **chaque groupe suit sa propre gamme**. Le parallélisme du travail vient des groupes ; à l'intérieur d'un groupe, les opérations se font l'une après l'autre.

Tout se passe dans la fiche de la prise en charge, onglet <span class="ui">Groupes et instruments</span>.

## Avant de commencer

:::note[Droits nécessaires]
`REPROCESSING_ORDER_WRITE` pour modifier les groupes et exécuter les opérations ; le droit de lecture suffit pour consulter. Les déplacements et les désassemblages écrivent dans l'inventaire : le rôle **Opérateur de retraitement** a les droits d'inventaire nécessaires.
:::

## L'arbre des groupes

Chaque groupe est une carte avec :
- son code (**G1**, **G2**…) et son libellé ;
- son statut ;
- la valeur de partition dont il est issu, le cas échéant (<span class="ui">Valeur : Lavage manuel</span>) ;
- le nombre d'instruments et leur emplacement actuel (magasin / casier) ;
- sa gamme ;
- un bouton <span class="ui">Notes</span> (voir plus bas).

Un groupe issu d'une partition s'affiche en retrait sous son parent. Cliquez sur le chevron pour déplier un groupe : vous voyez ses instruments (chaque kit se déplie en ses outils) et, une fois la prise en charge démarrée, ses opérations.

Sous les groupes, le bloc <span class="ui">Kits démontés</span> liste les kits désassemblés pendant la prise en charge : ils ont quitté les groupes et leurs outils y figurent comme outils seuls.

### Statuts d'un groupe

| Statut | Signification |
|---|---|
| <span class="statut">En attente</span> | Le groupe n'a pas démarré : on peut le modifier. |
| <span class="statut">En cours</span> | Sa première opération est faite, pas la dernière. |
| <span class="statut">Terminé</span> | Toutes ses opérations sont faites. |
| <span class="statut">Partitionné</span> | Il a été scindé en groupes enfants et ne travaille plus lui-même. |

## En collecte : G1 seulement

Tant que la prise en charge est <span class="statut">En collecte</span>, G1 est le seul groupe : on n'en crée pas d'autre. Un message dans G1 le rappelle. Au passage en préparation, G1 est trié par la gamme de collecte ([Les prises en charge](./prises-en-charge.md)).

## En préparation : organiser les groupes

Quand la prise en charge est <span class="statut">En préparation</span> :

- **Créer un groupe** : <span class="ui">Nouveau groupe</span>, saisissez un libellé.
- **Renommer ou supprimer** : menu (trois points) d'un groupe en attente. On ne supprime qu'un groupe **vide et sans enfant**.
- **Choisir la gamme** d'un groupe en attente avec la liste <span class="ui">Gamme</span>. Elle propose les gammes actives, de traitement comme de partition.
- **Déplacer des instruments** d'un groupe en attente vers un autre groupe en attente : glissez la ligne sur l'autre groupe, ou ouvrez le menu de la ligne et choisissez <span class="ui">Déplacer vers G2</span>. Un kit se déplace avec ses outils ; un outil d'un kit assemblé ne se déplace jamais seul.
- **Désassembler un kit à la main** : menu de la ligne d'un kit <span class="statut">Assemblé</span> › <span class="ui">Désassembler le kit</span> (confirmer).

Une icône d'avertissement apparaît sur un groupe dont la gamme **désassemblera des kits** (<span class="ui">Sa gamme désassemblera 2 kits</span>), et sur chaque kit concerné : vous savez avant de démarrer ce qui sera démonté.

### Ce que veulent dire les repères sur une ligne d'instrument

- **Une icône de mains propres** : le lavage manuel est recommandé pour cet article.
- **Une icône d'archive** : c'est le contenant d'un kit (<span class="ui">Contenant du kit …</span>).
- **État** : <span class="statut">Assemblé</span> (kit entier), <span class="statut">Dans un kit</span> (outil d'un kit assemblé), <span class="statut">Libre</span> (outil seul) ou <span class="statut">Désassemblé</span> (kit démonté).

## Démarrer, puis exécuter

Au statut <span class="statut">Démarrée</span>, chaque groupe sur une **gamme de traitement** reçoit la liste de ses opérations. Les groupes en attente qui suivent une gamme de **partition** offrent un bouton <span class="ui">Partitionner</span>.

### Partitionner un groupe

Le bouton <span class="ui">Partitionner</span> (confirmer) trie le groupe selon le critère de sa gamme : la plateforme crée **un groupe enfant par valeur rencontrée**, avec la gamme que la partition désigne pour cette valeur, y met les instruments correspondants, et le groupe d'origine devient <span class="statut">Partitionné</span>. Si le critère est <span class="ui">Lavage manuel recommandé</span>, les kits assemblés du groupe sont d'abord désassemblés. Si une valeur n'a pas de gamme suivante, ou si cette gamme est inactive, la partition est refusée **avant** de rien écrire.

On groupe et on déplace des instruments **seulement entre groupes en attente**.

### Exécuter les opérations d'un groupe

Dépliez un groupe sur gamme de traitement : ses opérations s'affichent en frise, dans l'ordre. Chacune est <span class="statut">Faite</span>, <span class="statut">En cours</span> (la prochaine) ou <span class="statut">À venir</span>. Chaque étape porte son numéro, son titre, son type, ses minutes prévues et, derrière le (i), ses instructions.

**Seule l'opération en cours propose son bouton**, car les opérations se font strictement dans l'ordre. Une opération faite garde **qui l'a faite, quand** et, pour un déplacement, **où le groupe est allé**.

| Type | Bouton | Ce que ça fait |
|---|---|---|
| <span class="ui">Standard</span> | <span class="ui">Marquer faite</span> | Rien ne bouge dans l'inventaire : l'opération est horodatée et signée (trempage, lavage, conditionnement…). |
| <span class="ui">Déplacement</span> | <span class="ui">Déplacer le groupe</span> | Déplace tous les instruments du groupe vers un magasin, et un casier de ce magasin s'il en a. |
| <span class="ui">Désassemblage</span> | <span class="ui">Désassembler les kits</span> | Démonte tous les kits assemblés du groupe. |

Le groupe passe <span class="statut">En cours</span> à la première opération faite et <span class="statut">Terminé</span> à la dernière.

#### Un déplacement : choisir le magasin, puis le casier

L'endroit où va le groupe **n'est pas dans la gamme** : on le choisit au moment de l'exécution.

1. Dans l'opération en cours de type <span class="ui">Déplacement</span>, choisissez le <span class="ui">Magasin</span>. Il s'ouvre sur le magasin où se trouve le groupe ; la liste propose les magasins du site de la prise en charge.
2. Si ce magasin a des casiers actifs, choisissez le <span class="ui">Casier / Emplacement</span> : il est **obligatoire** et doit être un casier **de ce magasin**. Un magasin sans casier n'en demande pas.
3. Cliquez sur <span class="ui">Déplacer le groupe</span>.

Chaque outil libre et chaque kit assemblé du groupe est transféré dans l'inventaire, sous le code de la prise en charge. Ceux qui y sont déjà ne bougent pas. Un kit qui contient son contenant le déplace avec lui. Le nouvel emplacement du groupe et de ses instruments se met à jour.

#### Un désassemblage

Pour chaque kit assemblé du groupe :
- tous ses **outils**, sauf le contenant, vont dans le **casier du kit** et deviennent des outils seuls ;
- ses **consommables** retournent en stock à cet endroit ;
- **le contenant reste dans le kit**, que la liste du groupe marque <span class="ui">Contenant</span> ; un déplacement du contenant déplace donc le kit qui le porte ;
- le kit devient <span class="statut">Désassemblé</span> et sort des groupes.

Un kit dont le contenant n'est plus dedans est refusé : remettez-le par la préparation du kit.

#### Si une opération est refusée

Un déplacement ou un désassemblage peut être refusé en cours de route (par exemple une panne de communication avec l'inventaire). La plateforme enregistre chaque instrument ou kit **un par un** : l'opération reste « en cours » et vous **la relancez** ; seul ce qui n'a pas été fait est refait.

## Les notes d'un groupe

Le bouton <span class="ui">Notes</span> dans l'en-tête d'un groupe ouvre ses notes : dites qu'un bac a débordé, qu'un lot est resté plus longtemps que prévu, qui a repris le travail. Elles sont propres au groupe.

## Terminer la prise en charge

Quand le dernier groupe est <span class="statut">Terminé</span> (ou <span class="statut">Partitionné</span>), passez la prise en charge au statut <span class="statut">Terminée</span>. Si un groupe n'a pas fini sa gamme, la plateforme le nomme. À la fin, **les instruments sont libérés** ([Les prises en charge](./prises-en-charge.md)). La plateforme ne termine jamais la prise en charge toute seule, même quand toutes les opérations sont faites.

## Règles à connaître

- **Ordre strict** : on ne peut pas faire l'opération 3 avant la 2. Une opération déjà faite ne se refait pas.
- **Une copie, pas un renvoi** : les opérations d'un groupe sont copiées de la gamme au démarrage. Modifier la gamme après ne change pas les groupes déjà démarrés.
- **Un groupe qui contient des instruments doit avoir une gamme active** pour que la prise en charge démarre.
- **Les groupes ne se modifient que s'ils sont en attente.** Un groupe en cours, terminé ou partitionné est figé.
- Les opérations ne s'exécutent que sur une prise en charge <span class="statut">Démarrée</span>, et seulement pour un groupe sur gamme de traitement.
- Un mouvement exige un magasin ; la plateforme le refuse sans.

## Pour aller plus loin

- [Les prises en charge](./prises-en-charge.md)
- [Les gammes de retraitement](./gammes.md)
- [Les tâches de suivi](./taches-de-suivi.md)
- [Les kits](../instruments-et-stock/kits.md)
