---
sidebar_position: 4
slug: /commissioning/reprocessing-and-dispatch
title: "Reprocessing and dispatch"
description: "Check and adapt the routines, assign the reprocessing and dispatch roles, prepare a center's routes and do a dry run."
---

# Reprocessing and dispatch

The store rooms and the instruments are in place. What remains is to tell the platform **how your MDRD reprocesses its instruments** (the routines) and **who does what** in reprocessing and in dispatch. Finish with a dry run.

## Before you start

:::note[Required privileges]
For the routines: `REPROCESSING_ROUTINE_READ` and `REPROCESSING_ROUTINE_WRITE` (administrator, or a role of your own). To assign the roles: see [Organization and access](./organisation-et-acces.md).
:::

## 1. The routines

Open <span class="ui">Reprocessing</span> › <span class="ui">Routines</span>. A routine is of two kinds (<span class="ui">Kind</span>):

- **Treatment**: a sequence of operations that a group of instruments follows, in strict order.
- **Partition**: the rule that splits a group according to a criterion and names, for each value, the next routine.

The platform ships six routines (a routine is common to every site):

| Routine | Kind | Purpose |
|---|---|---|
| `STD-SOAKING` Soaking | Partition | Splits by instrument type: the kits go to kit soaking, the tools to tool soaking. |
| `STD-KIT-SOAKING` Soaking the kits | Treatment | Open the kit, add the soaking product. |
| `STD-TOOL-SOAKING` Tools soaking | Treatment | Place the tools in a tub, spray, cover the tub. |
| `STD-REPROCESSING` Reprocessing | Partition | Splits by recommended manual cleaning: manual cleaning or machine cleaning. |
| `STD-MANUAL-CLEANING` Hand wash | Treatment | Place the instruments in the manual cleaning tub. |
| `STD-MACHINE-CLEANING` Machine wash | Treatment | Load the washer-disinfector, close it, program it for 2 hours, start it. |

The partition routines serve as a reprocessing order's **collection routine**: the most common is soaking or reprocessing. See [Routines](../retraitement/gammes.md).

### Adapting a routine to your facility

The shipped text is a starting point. Your washers, your autoclaves, your products and your durations are your own.

1. Open the routine and its <span class="ui">Operations</span> tab.
2. Click <span class="ui">Add an operation</span>. Choose the type:
   - <span class="ui">Standard</span>: the operator marks it done, nothing moves;
   - <span class="ui">Move</span>: moves the whole group to another store room (and bin), chosen at execution time;
   - <span class="ui">Disassembly</span>: takes apart the group's assembled kits.
3. Give a label and instructions; use <span class="ui">Move up</span> and <span class="ui">Move down</span> for the order; click <span class="ui">Apply to the list</span>.
4. Fill in the translations (English and French), then click <span class="ui">Save routine</span>.

Examples of operations to add for your equipment: "Program the autoclave to 134 °C", "Load washer 2", "Move to the packaging room" (a move).

:::tip[A shipped routine, or your own?]
For a different need, create a routine under your own code with <span class="ui">New routine</span> rather than rewriting an `STD-` routine: your changes will be safer there. A treatment routine requires at least one operation; a partition routine requires a next routine for each value of its criterion.
:::

## 2. The reprocessing roles

| Person | Shipped role | What it allows |
|---|---|---|
| MDRD attendant or MDRD head | `STD-REPROCESSING_OPERATOR` | Reprocessing orders, groups, operations, follow-up tasks, routines; the inventory privileges its movements need; its dashboard. |
| Operating room, care unit | `STD-REPROCESSING_REQUESTER` | Issue reprocessing notices, follow their own. |
| Dispatcher | `STD-DISPATCHER` | Also reads and writes reprocessing notices. |

Remember the `STD-NOTIF_REPROCESSING` notification group (see [Organization and access](./organisation-et-acces.md)).

## 3. The dispatch roles

| Person | Shipped role | What it allows |
|---|---|---|
| Requester (OR, unit) | `STD-DISPATCH_REQUESTER` | Create, submit or cancel a dispatch request. |
| Dispatcher | `STD-DISPATCHER` | Revise, approve, cancel requests; reserve stock; follow the orders and the tasks. |

:::note[A role is not always enough]
A dispatcher who prepares an order must also be able to read the site's store rooms, items and tools: the shipped roles already provide for this. If you create your own role, compare it with the shipped role.
:::

:::info[Hospital (intra-hospital)]
Dispatch is done through **dispatch orders**: <span class="ui">Planned</span>, <span class="ui">Prepared</span>, <span class="ui">Delivered</span>. There is no route and no run to prepare. See [Intra-hospital orders](../mise-a-disposition/ordres-intra-hospitaliers.md).
:::

:::info[Reprocessing center]
Dispatch is done through **transfer orders**, **return notices**, **shipments** and **runs**. Prepare:

1. The **mobile store rooms** (see [Catalogue and store rooms](./catalogue-et-magasins.md)): one per vehicle or cart.
2. The **routes**: <span class="ui">Dispatch</span> › <span class="ui">Routes</span> › <span class="ui">New Route</span>. A route is a template; its stops (<span class="ui">Stops</span> tab) are real store rooms of the site, each only once. The first stop is the loading, the others are deliveries.

See [Shipments, routes and runs](../mise-a-disposition/groupages-routes-tournees.md).
:::

## 4. The dry run

Before the first real instrument, run a complete cycle with a test set and a small kit. Keep the scenario for your mode open:

- Hospital: [From the OR to reprocessing](../scenarios/du-bloc-au-retraitement.md).
- Center: [The return from a facility](../scenarios/centre-retour-d-un-etablissement.md).

Check along the way:

- [ ] Each person sees the menus for their job.
- [ ] The notice, the reprocessing order, the groups and the operations unfold in the expected order.
- [ ] The notifications reach the right people.
- [ ] The kit is rebuilt, becomes <span class="ui">Operational</span> again and can be dispatched.
- [ ] The reports print with the facility's logo.

Deactivate or scrap the test objects afterwards: a completed reprocessing order is closed, a test tool is scrapped.

## Learn more

- [Reprocessing overview](../retraitement/apercu.md)
- [Dispatch overview](../mise-a-disposition/apercu.md)
- [The process](./demarche.md)
