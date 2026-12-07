---
sidebar_position: 1
slug: /maintenance/overview
title: "Maintenance overview"
description: "Maintenance of the hospital's equipment, as an extension of reprocessing."
---

# Maintenance overview

A washer-disinfector breaks down on a Monday morning; an autoclave must be checked every three
months; a pump must move to another room. At the hospital, the reprocessing unit cannot afford to
stop: its equipment must be known, tracked and maintained.

:::info[As an extension]
Elite Maintenance is first and foremost the platform for **reprocessing** medical devices. Equipment
maintenance comes **as an extension**: it serves the hospital around reprocessing
(washer-disinfectors, sterilizers and autoclaves, biomedical equipment, technical installations). It
is not needed to reprocess instruments, but it keeps in working order what reprocessing depends on.
:::

## What this module covers

| Need | Where to do it | Page |
|---|---|---|
| Know the equipment, its locations and its meters | <span class="ui">Assets</span> › <span class="ui">Assets</span>, <span class="ui">Locations</span>, <span class="ui">Meters</span> | [Assets, locations and meters](actifs-emplacements-compteurs.md) |
| Plan, carry out and close an intervention | <span class="ui">Maintenance</span> › <span class="ui">Work Orders</span> | [Work orders](bons-de-travail.md) |
| Maintain at regular intervals | <span class="ui">Maintenance</span> › <span class="ui">Preventive Maintenance</span> | [Preventive maintenance](maintenance-preventive.md) |

The typical path: you **describe the equipment** (an asset, at a location, with its meters), you
**plan** its maintenance (a preventive maintenance plan) and the platform **creates the work orders**
when they fall due; a technician carries them out, consuming parts from the store room
([items](../instruments-et-stock/articles.md)) and [workforce](../main-doeuvre.md) hours.

## Who does what

| Shipped role | What it does here |
|---|---|
| Requester (`STD-REQUESTER`) | Reports a breakdown by creating an intervention request. |
| Maintenance planner (`STD-MAINTENANCE_PLANNER`) | Plans the work and the preventive maintenance. |
| Maintenance supervisor (`STD-MAINTENANCE_SUPERVISOR`) | Supervises the execution of work orders. |
| Maintenance technician (`STD-MAINTENANCE_TECHNICIAN`) | Carries out work orders. |
| Maintenance manager (`STD-MAINTENANCE_MANAGER`) | Steers the whole; their dashboard tracks the workload. |
| Asset manager (`STD-ASSET_MANAGER`) | Keeps the equipment register. |

Roles are described in [Roles and profiles](../decouvrir/roles-et-profils.md).

## Common rules

- An asset, a location, a work order or a plan **belongs to a site**. The site is chosen first, and
  **no longer changes** once the record is created.
- A record's number (asset, work order, plan…) is typed or **generated** with the tag-icon button
  (for example <span class="ui">Generate work order number</span>); it is numbered **per site**. So
  choose the site first.
- Records are filed under your [classification systems](../administration/classification.md)
  (<span class="ui">Classification</span> tab).

## Learn more

- [Assets, locations and meters](actifs-emplacements-compteurs.md)
- [Work orders](bons-de-travail.md)
- [Preventive maintenance](maintenance-preventive.md)
- A complete example: [Maintaining a washer-disinfector](../scenarios/maintenance-d-un-laveur-desinfecteur.md)
