---
sidebar_position: 1
slug: /
title: "Welcome"
description: "Elite Maintenance, the hospital reprocessing platform — what this documentation contains and where to start for your job."
---

# Welcome to Elite Maintenance

**Elite Maintenance is the hospital reprocessing platform.** It follows the hospital's surgical
instruments and kits throughout their life: from the operating room that uses them, to the
reprocessing unit that cleans and reassembles them, to the store room that makes them available
again for the next procedure.

> **Designed for reprocessing. Ready for maintenance.**

Around this core, the platform covers what the hospital needs for reprocessing to work: the stock of
instruments and consumables, their dispatch to the operating rooms and care units, and — **by
extension** — the maintenance of equipment (washer-disinfectors, sterilizers, biomedical devices),
procurement and workforce management.

```mermaid
flowchart LR
    Bloc[Operating room] -->|reprocessing notice| URDM[Reprocessing unit]
    URDM -->|clean instruments, reassembled kits| Magasin[Store room]
    Magasin -->|dispatch| Bloc
    Equip[Washers, sterilizers] -.->|maintenance| URDM
```

## Where to start

Choose your entry point according to your job.

| You are… | Start with |
|---|---|
| A reprocessing attendant | [Reprocessing at a glance](retraitement/apercu.md), then [Reprocessing orders](retraitement/prises-en-charge.md) |
| Operating room or care unit staff | [Issue a reprocessing notice](retraitement/avis.md) and [Request equipment](mise-a-disposition/demandes.md) |
| A dispatcher | [Dispatch](mise-a-disposition/apercu.md) |
| A store keeper | [Kits](instruments-et-stock/kits.md) and [Tool stock](instruments-et-stock/stock-d-outils.md) |
| A biomedical technician | [Equipment maintenance](maintenance/apercu.md) |
| A buyer | [Procurement](approvisionnement/demandes-d-achat.md) |
| A manager | [The dashboard](prendre-en-main/tableau-de-bord.md) |
| An administrator | [Bring a facility into service](mise-en-service/demarche.md), then [Administration](administration/utilisateurs-et-acces.md) |

New to the platform? First read [Discover the platform](decouvrir/vue-d-ensemble.md)
then [Get started](prendre-en-main/connexion-et-profil.md): a few minutes are enough to
understand how every list and every record page of the application works.

## How this documentation is organized

- **Discover the platform** — what Elite Maintenance is, its two installation modes (hospital or
  reprocessing center), its key concepts and its roles.
- **Get started** — what all screens have in common: sign-in, menus, lists, search, record
  pages, documents, notes, statuses, export, printing, import, notifications, dashboard.
- **Reprocessing** — the core of the platform: notices, reprocessing orders, groups, routines,
  follow-up tasks.
- **Dispatch** — supplying the operating rooms and care units with the equipment they need, and
  bringing it back.
- **Instruments and stock** — the catalogue, store rooms, tools, kits and their stock.
- **Equipment maintenance**, **Procurement** and **Workforce** — the extensions.
- **Administration** and **Commissioning** — for the facility's administrator.
- **Scenarios** — complete, step-by-step journeys, as the hospital lives them.
- The [Glossary](glossaire.md) and the [Frequently asked questions](faq.md).

:::tip[What you see depends on your roles]
The platform shows only the menus and actions your roles open to you. If a screen described here
does not appear for you, that is normal: ask your administrator for the corresponding role (see
[Roles and profiles](decouvrir/roles-et-profils.md)).
:::

## Need help?

Your facility's support phone number and email address are shown at the foot of every page of the
application, and on the <span class="ui">About</span> page of your profile menu.
