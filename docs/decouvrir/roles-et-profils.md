---
sidebar_position: 4
slug: /discover/roles-and-profiles
title: "Roles and profiles"
description: "The roles shipped with the platform, the hospital job each one serves and what it opens."
---

# Roles and profiles

What you see and what you can do depends on the **roles** your administrator has assigned to you. A
role matches a job: it opens that job's screens, the actions it performs, and the dashboard that
serves it.

The platform ships with **standard roles**, whose name starts with `STD-`. Your facility can use them
as they are, extend them or create its own (see
[Users and access](../administration/utilisateurs-et-acces.md)).

## At the heart of the hospital

| Role | For whom | What it allows |
|---|---|---|
| `STD-REPROCESSING_REQUESTER` — Notice issuer | The operating room, a care unit, a surgeon | Report instruments to be reprocessed: [issue a notice](../retraitement/avis.md). |
| `STD-REPROCESSING_OPERATOR` — Reprocessing operator | The reprocessing unit attendant | Take the instruments in and carry out their reprocessing: [reprocessing orders](../retraitement/prises-en-charge.md), groups, routines, disassembly, follow-up tasks. |
| `STD-DISPATCH_REQUESTER` — Dispatch requester | The operating room, a care unit | [Request](../mise-a-disposition/demandes.md) kits, tools, consumables and follow their delivery. |
| `STD-DISPATCHER` — Dispatcher | The dispatcher, logistics | Handle requests: reserve, approve, prepare, deliver and bring equipment back; issue reprocessing notices. |
| `STD-STORE_KEEPER` — Store keeper | The store room | Store rooms, stock, tools, kit preparation, receiving. |
| `STD-INVENTORY_MANAGER` — Inventory manager | The store room manager | The catalogue, stock levels, store rooms. |

## By extension

| Role | For whom | What it allows |
|---|---|---|
| `STD-MAINTENANCE_MANAGER` | The head of the biomedical or technical department | Run equipment maintenance. |
| `STD-MAINTENANCE_PLANNER` | The planner | Plan maintenance, preventive maintenance in particular. |
| `STD-MAINTENANCE_SUPERVISOR` | The supervisor | Supervise the execution of work orders. |
| `STD-MAINTENANCE_TECHNICIAN` | The biomedical technician | Carry out work orders. |
| `STD-REQUESTER` | Any staff member | Report a breakdown: request a maintenance job. |
| `STD-ASSET_MANAGER` | The equipment manager | The asset register and the condition of assets. |
| `STD-RELIABILITY_ENGINEER` | The reliability engineer | Analyse breakdowns, improve equipment reliability. |
| `STD-BUYER` | The buyer | Purchase requests, purchase orders, vendors. |
| `STD-PROCUREMENT_MANAGER` | The procurement manager | Purchasing, spending, vendors. |
| `STD-WORKFORCE_MANAGER` | The workforce manager | Teams, schedules, certifications. |

## Administration

| Role | What it allows |
|---|---|
| `STD-CORE_USER` | What every account needs: its profile, its saved queries, its exports, its dashboard. **Every account receives it when it is created.** |
| `STD-PLATFORM_ADMIN` | Everything, without exception. Its holders also receive every notification. |
| `STD-AUDITOR` | Read, without changing anything: audit logs and data. |

:::tip[One role per job, several roles per person]
The same person can have several roles: a dispatcher who also issues notices, a store keeper who
prepares kits and receives deliveries. Their rights are the sum of their roles.
:::

:::note[A missing menu, a greyed-out button]
A screen appears in the menu only if your roles open **both** the screen and its data. If you can
read a record but not change it, it opens read-only: the pencil becomes an eye, and the
<span class="ui">Save</span> button disappears.
:::

## Learn more

- [Find your way around the application](../prendre-en-main/se-reperer.md)
- [Users and access](../administration/utilisateurs-et-acces.md), for the administrator.
