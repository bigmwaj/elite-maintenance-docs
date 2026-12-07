---
sidebar_position: 1
slug: /
title: "Bienvenue"
description: "Elite Maintenance, la plateforme du retraitement hospitalier — ce que contient cette documentation et par où commencer selon votre métier."
---

# Bienvenue dans Elite Maintenance

**Elite Maintenance est la plateforme du retraitement hospitalier.** Elle suit les instruments et les
kits chirurgicaux de l'hôpital tout au long de leur vie : du bloc opératoire qui les utilise, à
l'unité de retraitement qui les nettoie et les reconstitue, jusqu'au magasin qui les remet à
disposition pour la prochaine intervention.

> **Conçue pour le retraitement. Prête pour la maintenance.**

Autour de ce cœur, la plateforme couvre ce dont l'hôpital a besoin pour que le retraitement
fonctionne : le stock des instruments et des consommables, leur mise à disposition aux blocs et aux
unités, et — **par extension** — la maintenance des équipements (laveurs-désinfecteurs,
stérilisateurs, appareils biomédicaux), l'approvisionnement et la gestion de la main-d'œuvre.

```mermaid
flowchart LR
    Bloc[Bloc opératoire] -->|avis de retraitement| URDM[Unité de retraitement]
    URDM -->|instruments propres, kits reconstitués| Magasin[Magasin]
    Magasin -->|mise à disposition| Bloc
    Equip[Laveurs, stérilisateurs] -.->|maintenance| URDM
```

## Par où commencer

Choisissez votre point d'entrée selon votre métier.

| Vous êtes… | Commencez par |
|---|---|
| Préposé ou préposée au retraitement | [Le retraitement en un coup d'œil](retraitement/apercu.md), puis [Les prises en charge](retraitement/prises-en-charge.md) |
| Personnel du bloc ou d'une unité de soins | [Émettre un avis de retraitement](retraitement/avis.md) et [Demander du matériel](mise-a-disposition/demandes.md) |
| Répartiteur ou répartitrice | [La mise à disposition](mise-a-disposition/apercu.md) |
| Magasinier ou magasinière | [Les kits](instruments-et-stock/kits.md) et [Le stock d'outils](instruments-et-stock/stock-d-outils.md) |
| Technicien ou technicienne biomédicale | [La maintenance des équipements](maintenance/apercu.md) |
| Acheteur ou acheteuse | [L'approvisionnement](approvisionnement/demandes-d-achat.md) |
| Gestionnaire | [Le tableau de bord](prendre-en-main/tableau-de-bord.md) |
| Administrateur ou administratrice | [Mettre en service un établissement](mise-en-service/demarche.md), puis [L'administration](administration/utilisateurs-et-acces.md) |

Nouveau sur la plateforme ? Lisez d'abord [Découvrir la plateforme](decouvrir/vue-d-ensemble.md)
puis [Prendre en main](prendre-en-main/connexion-et-profil.md) : quelques minutes suffisent pour
comprendre comment fonctionnent toutes les listes et toutes les fiches de l'application.

## Comment cette documentation est organisée

- **Découvrir la plateforme** — ce qu'est Elite Maintenance, ses deux modes d'installation (hôpital
  ou centre de retraitement), ses notions clés et ses rôles.
- **Prendre en main** — ce qui est commun à tous les écrans : connexion, menus, listes, recherche,
  fiches, documents, notes, statuts, export, impression, import, notifications, tableau de bord.
- **Retraitement** — le cœur de la plateforme : avis, prises en charge, groupes, gammes, tâches de
  suivi.
- **Mise à disposition** — fournir aux blocs et aux unités le matériel dont ils ont besoin, et le
  faire revenir.
- **Instruments et stock** — le catalogue, les magasins, les outils, les kits et leur stock.
- **Maintenance des équipements**, **Approvisionnement** et **Main-d'œuvre** — les extensions.
- **Administration** et **Mettre en service** — pour l'administrateur de l'établissement.
- **Scénarios** — des parcours complets, pas à pas, tels que l'hôpital les vit.
- Le [Glossaire](glossaire.md) et les [Questions fréquentes](faq.md).

:::tip[Ce que vous voyez dépend de vos rôles]
La plateforme n'affiche que les menus et les actions que vos rôles vous ouvrent. Si un écran décrit
ici n'apparaît pas pour vous, c'est normal : demandez à votre administrateur le rôle correspondant
(voir [Rôles et profils](decouvrir/roles-et-profils.md)).
:::

## Besoin d'aide ?

Le numéro de téléphone et l'adresse courriel du soutien de votre établissement sont affichés au pied
de chaque page de l'application, et sur la page <span class="ui">À propos</span> du menu de votre
profil.
