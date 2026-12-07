---
sidebar_position: 1
title: "Vue d'ensemble"
description: "Le cycle de vie d'un instrument chirurgical à l'hôpital et la place de chaque module d'Elite Maintenance."
---

# Vue d'ensemble

## L'hôpital au centre

Chaque jour, le bloc opératoire utilise des centaines d'instruments réutilisables : des pinces, des
ciseaux, des écarteurs, le plus souvent réunis en **kits** (boîtes ou plateaux chirurgicaux) rangés
dans un **contenant**. Après chaque intervention, ces instruments doivent être retraités — trempés,
lavés, désinfectés, contrôlés, reconstitués — avant de pouvoir servir de nouveau. Un instrument
manquant, un kit incomplet ou un retraitement mal tracé, et c'est une intervention retardée.

Elite Maintenance a été conçue pour ce travail. Elle répond, à chaque instant, à trois questions :

1. **Où est chaque instrument ?** Dans quel magasin, quel casier, quel kit — et dans quel état.
2. **Qu'est-ce qui doit être retraité, et où en est-on ?** Les avis émis, les prises en charge en
   cours, l'étape atteinte par chaque groupe d'instruments.
3. **Le bloc aura-t-il ce qu'il lui faut ?** Les demandes de matériel, les réservations, les
   préparations et les livraisons.

## Le cycle de vie d'un instrument

```mermaid
flowchart TB
    A[Intervention au bloc] --> B[Avis de retraitement]
    B --> C[Prise en charge : collecte]
    C --> D[Préparation : groupes et gammes]
    D --> E[Exécution des gammes : trempage, lavage, déplacements]
    E --> F[Prise en charge terminée : instruments libérés]
    F --> G[Suivi : contrôles, instrument perdu ou endommagé]
    F --> H[Reconstitution du kit au magasin]
    H --> I[Demande de mise à disposition]
    I --> J[Réservation, préparation, livraison]
    J --> A
```

1. **Le bloc termine une intervention.** Les instruments utilisés sont déposés dans un magasin ou une
   salle. Quelqu'un émet un [avis de retraitement](../retraitement/avis.md) : « des instruments sont à
   retraiter, ici ».
2. **L'unité de retraitement les prend en charge.** Le préposé ouvre une
   [prise en charge](../retraitement/prises-en-charge.md), y collecte les outils et les kits du
   magasin, puis les répartit en **groupes** qui suivront chacun une **gamme** — la suite des
   opérations à faire (trempage, lavage manuel ou en machine, déplacements…).
3. **Les gammes s'exécutent**, groupe par groupe, opération après opération. La plateforme déplace le
   stock à chaque mouvement et **bloque** les instruments : aucun autre mouvement ne peut les toucher
   tant que la prise en charge n'est pas terminée.
4. **La prise en charge se termine**, les instruments sont libérés. Ce qui reste à faire — un
   instrument perdu, un contrôle, un kit incomplet — est suivi par des
   [tâches de suivi](../retraitement/taches-de-suivi.md) jusqu'à la clôture.
5. **Le magasin reconstitue les kits** ([préparer un kit](../instruments-et-stock/kits.md)) et les remet
   en service.
6. **Le bloc demande ce dont il a besoin** pour ses prochaines interventions
   ([demande de mise à disposition](../mise-a-disposition/demandes.md)) ; le répartiteur réserve,
   prépare et livre. Le cycle recommence.

## Les modules

| Module | Ce qu'il fait pour l'hôpital |
|---|---|
| **Retraitement** | Avis, prises en charge, groupes, gammes et tâches de suivi : le retraitement des instruments et des kits. |
| **Mise à disposition** | Les demandes du bloc et des unités, les réservations, les ordres qui déplacent le matériel et le font revenir. |
| **Inventaire** | Le catalogue (instruments, kits, consommables), les magasins et leurs casiers, les outils et les kits physiques, le stock de chacun et son historique. |
| **Actifs** et **Maintenance** | Par extension : les équipements de l'hôpital — laveurs-désinfecteurs, stérilisateurs, appareils biomédicaux — et leurs bons de travail, préventifs ou correctifs. |
| **Approvisionnement** | Par extension : demandes d'achat, bons de commande, réceptions qui alimentent le stock, factures. |
| **Main-d'œuvre** | Par extension : les employés, leurs équipes, leurs qualifications et certifications, leurs horaires. |
| **Plateforme** et **Système** | L'administration : utilisateurs, rôles, sites, configuration, tableaux de bord, rapports, notifications, supervision. |

## Ce qui est commun à tous les modules

Tous les écrans fonctionnent de la même manière, ce qui rend la plateforme rapide à apprendre :

- une **liste** avec ses filtres, sa recherche avancée et ses requêtes sauvegardées ;
- une **fiche** avec ses onglets : documents et photos, notes, statut et historique, classification ;
- l'**export** vers Excel, l'**impression** de rapports en PDF et l'**import** depuis un classeur ;
- des **notifications** et un **tableau de bord** propre à chaque rôle ;
- une interface **bilingue**, français et anglais.

Tout cela est décrit une fois pour toutes dans [Prendre en main](../prendre-en-main/se-reperer.md).

## Pour aller plus loin

- [Les deux modes d'installation](modes-d-installation.md) : hôpital ou centre de retraitement.
- [Les notions clés](concepts-cles.md) : site, magasin, casier, outil, kit, contenant, blocage…
- [Rôles et profils](roles-et-profils.md) : qui fait quoi.
