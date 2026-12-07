---
sidebar_position: 3
slug: /reprocessing/orders
title: "Reprocessing orders"
description: "Open a reprocessing order, collect the instruments into it, prepare it, start it, complete it and close it, with the rules of each status change."
---

# Reprocessing orders

The soiled trays have arrived at the MDRD. A **reprocessing order** is the work file that takes charge of a store room's instruments, **from their collection to the end of their treatment**. It brings the instruments together, sorts them into groups, follows the operations done and keeps the history.

The menu is <span class="ui">Reprocessing</span> › <span class="ui">Orders</span>.

## Before you start

:::note[Required privileges]
- View: `REPROCESSING_ORDER_READ`. Create and change: `REPROCESSING_ORDER_WRITE`.
- Every status change requires the privilege of the target status: `REPROCESSING_ORDER_STATUS_IN_PREPARATION`, `_STARTED`, `_COMPLETED`, `_CLOSED`, `_CANCELLED`.
- Shipped role: **Reprocessing operator**. It also holds the inventory privileges its actions call for (changing tools, moving tool stock, putting a kit out of service, disassembling it).
:::

At least one active **partition routine** must also exist: it is the collection routine. See [Reprocessing routines](./gammes.md).

## Open an order

Two paths lead to the same result.

**From a notice.** On an <span class="statut">Open</span> notice, click <span class="ui">Create a reprocessing order</span>. The notice's site, store room and bin are taken over, and the notice is attached (see [Notices](./avis.md)).

**Directly.**
1. Click <span class="ui">New order</span>.
2. Choose the <span class="ui">Site</span> and the <span class="ui">Store Room</span>.
3. If the store room has bins, choose the <span class="ui">Bin / Location</span> (required): this is the **order's location**, the one the instruments will come from.
4. Choose the <span class="ui">Collection routine</span>: an active partition routine. It can also be chosen later, while collecting.
5. Add a <span class="ui">Description</span> if needed (1,000 characters), then click <span class="ui">Create order</span>.

The order is born <span class="statut">Collecting</span>, with its first group **G1** ("All instruments"), which gathers everything collected.

Created directly, it attaches no notice: do that from the <span class="ui">Notices</span> tab.

:::warning[Only one collecting order per store room]
If the store room already has a collecting order, the creation is refused and the message names the existing one. Finish that one's collection (move it to <span class="statut">In preparation</span>) or work in it.
:::

The site and the store room are **fixed at creation**. A system store room (virtual, or the kits one) is refused.

## The page and its tabs

| Tab | Content |
|---|---|
| <span class="ui">Reprocessing order</span> | The header: site, store room, bin, collection routine, description, status, and the start, completion and closing dates. |
| <span class="ui">Groups and instruments</span> | The group tree, the instruments, the operations. This is the work screen ([Groups and execution](./groupes-et-execution.md)). |
| <span class="ui">Notices</span> | The attached notices (number, origin, status, date). <span class="ui">Attach notices</span> button while collecting. |
| <span class="ui">Follow-up tasks</span> | See [Follow-up tasks](./taches-de-suivi.md). |
| <span class="ui">Documents</span> and <span class="ui">Notes</span> | The order's attachments and comments: washer cycle ticket, photos, the unit head's instructions. |
| <span class="ui">Status</span> | The current status and its history; it is also where it is changed. |

Printing goes through the print button in the header (see [Reports, dashboards and notifications](./rapports-et-indicateurs.md)).

## Collect the instruments

Collecting is only possible while the order is <span class="statut">Collecting</span>. Open the <span class="ui">Groups and instruments</span> tab.

### Add chosen instruments

1. Click <span class="ui">Add an instrument</span>.
2. The window lists the **tools and kits** at the order's location (the store room, and the bin if there is one). Search by number or description, filter by <span class="ui">Type</span> (<span class="ui">Kits</span> or <span class="ui">Loose tools</span>) or by bin.
3. Tick the instruments (or <span class="ui">Select all shown</span>), then click <span class="ui">Add the selection</span>.

An instrument already held by another order or another process is listed with <span class="ui">Held by</span> but cannot be chosen. Those already in the order are not offered again.

### Add everything at once

Click <span class="ui">Add all instruments of the current location</span>. The platform adds everything it can and says "n instruments added, m skipped". Skipped, without stopping the others: retired or scrapped tools, kits without a container, instruments held elsewhere.

### What the platform checks

- The tool or kit must be **in the order's store room** and, if the order names a bin, **in that bin**.
- **A tool that is in a kit is not added on its own**: it follows its kit.
- An instrument can only be in **one** unfinished order.
- Only tools and kits are reprocessed.
- A **kit without a container is refused**: the container is the tool that serves as the kit's box. Put it back in the kit through the kit's preparation ([Kits](../instruments-et-stock/kits.md)).

### What happens to kits

A kit enters **with all the tools it holds**, the container marked. A kit that is in service (assembled or operational) becomes <span class="statut">Not operational</span> with a memo naming the order; it stays so afterwards, even after reprocessing: nothing puts it back in service automatically. A kit that is not in service (never assembled, already disassembled, already not operational) keeps its status. A loose tool keeps its own.

In the tree, a kit's chevron expands its contents. A row's detail buttons open the item's page and the tool's photos, if you have the privilege to read items and tools.

### Remove an instrument

In the row's menu, <span class="ui">Remove</span> (confirm) takes an instrument out of an order that is **collecting or in preparation**, from a pending group. A kit is removed with its tools; a tool of an assembled kit is never removed on its own. The hold is released.

## Move the order to preparation

When everything is gathered, open the status change (<span class="ui">Change status</span> menu or <span class="ui">Status</span> tab) and choose <span class="statut">In preparation</span>.

Conditions, checked before anything changes:
- **at least one instrument** has been collected;
- the **collection routine** is chosen and it is an active partition routine.

What the platform does:
1. If the collection routine sorts by <span class="ui">Manual cleaning recommended</span>, the **assembled kits of G1 are disassembled first** (each one separately in the inventory: after an interruption, a new attempt only redoes what is left).
2. G1 then follows the collection routine and is **partitioned**: one child group per value found (for example <span class="ui">Manual cleaning</span> and <span class="ui">Machine cleaning</span>), each with the routine the partition names for it. G1 becomes <span class="statut">Partitioned</span>.

The groups, their routines and the moves of instruments are then settled ([Groups and execution](./groupes-et-execution.md)).

## Start

<span class="statut">Started</span> status, from <span class="statut">In preparation</span>.

Conditions: at least one instrument; **every group holding instruments follows an active routine** (otherwise the platform names the faulty group).

Effects: the start date is recorded; groups left empty are deleted; every group on a treatment routine receives **a copy of its routine's operations** (changing the routine later does not change this group); the notification group is told (<span class="ui">Reprocessing order … started</span>).

## Complete

<span class="statut">Completed</span> status, from <span class="statut">Started</span>.

Condition: **all groups are finished** (<span class="statut">Done</span> or <span class="statut">Partitioned</span>). Otherwise the platform names the first group that has not finished its routine.

Effects: the completion date is recorded; **the holds are released** and the instruments are free for another order; the notification group is told.

## Close

<span class="statut">Closed</span> status, from <span class="statut">Completed</span>.

Condition: **no follow-up task is still to do** ("Order … cannot be closed: n follow-up task(s) are still open"). Done or cancelled tasks do not block. Effect: the closing date is recorded. A closed order no longer changes.

## Cancel

<span class="statut">Cancelled</span> status, from <span class="statut">Collecting</span> or <span class="statut">In preparation</span> **only**. The **reason is required**. The holds are released; a kit made <span class="statut">Not operational</span> stays so.

## Change an order

- The **description** can be changed until the order is closed or cancelled.
- The **bin** and the **collection routine** can be changed only while collecting.
- The **site** and the **store room** never change.

When the collection routine changes, G1 follows the new routine.

## Statuses

| Status | Meaning | What you do there |
|---|---|---|
| <span class="statut">Collecting</span> | The instruments are gathered in G1. | Add and remove instruments, attach notices, choose the bin and collection routine. |
| <span class="statut">In preparation</span> | G1 is sorted into groups. | Create, rename, delete groups, choose their routines, move instruments. |
| <span class="statut">Started</span> | The routines are being run. | Run the operations, partition the groups that follow a partition routine. |
| <span class="statut">Completed</span> | All groups are finished; instruments released. | Deal with the follow-up tasks. |
| <span class="statut">Closed</span> | File closed. | View. |
| <span class="statut">Cancelled</span> | Abandoned before starting. | View. |

```mermaid
stateDiagram-v2
  state "Collecting" as Collecte
  state "In preparation" as Preparation
  state "Started" as Demarree
  state "Completed" as Terminee
  state "Closed" as Cloturee
  state "Cancelled" as Annulee
  [*] --> Collecte
  Collecte --> Preparation
  Collecte --> Annulee
  Preparation --> Demarree
  Preparation --> Annulee
  Demarree --> Terminee
  Terminee --> Cloturee
```

## Rules to know

- **The holds**: see [The reprocessing cycle](./apercu.md). They are placed when an instrument is added and released on removal, at completion or at cancellation.
- **All or nothing when adding**: if the holds cannot all be placed, nothing is added.
- **A change refused half way is resumed**: inventory operations (disassembly, move) are recorded one by one; running again only redoes what is left.
- An order can be printed, exported and filtered like the other lists; the list offers the **Start, complete, close or cancel** action on each row.

## Learn more

- [Groups and routine execution](./groupes-et-execution.md)
- [Follow-up tasks](./taches-de-suivi.md)
- [Reprocessing routines](./gammes.md)
- [Kits](../instruments-et-stock/kits.md)
- [Tools](../instruments-et-stock/outils.md)
