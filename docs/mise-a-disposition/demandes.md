---
sidebar_position: 2
slug: /dispatch/requests
title: "Dispatch requests"
description: "Request equipment for an intervention, reserve it, approve it and follow the request to its end."
---

# Dispatch requests

The operating room is preparing a surgery. The head nurse knows which kits, which tools and which
consumables will be needed, in which room and at what time. She opens a **dispatch request**: it is
the starting point of the whole journey described in the [overview](./apercu.md). The MDRD
dispatcher receives it, reserves the equipment in the store room and approves it; approval generates
the order that moves the equipment.

Requests are in <span class="ui">Dispatch</span> ›
<span class="ui">Requests</span>. This page applies to **both installation modes**.

## Before you start

- The **intervention room** (the store room the equipment is taken to) must exist as a store room of
  the site. See [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md).
- The **kits, tools and consumables** requested must exist in the catalogue. See
  [Items](../instruments-et-stock/articles.md).

:::note[Required privileges]
- Create and edit a request: Dispatch requester or Dispatcher (`DISPATCH_REQUEST_WRITE`).
- Submit: `DISPATCH_REQUEST_STATUS_SUBMITTED`. Cancel: `DISPATCH_REQUEST_STATUS_CANCELLED`.
- Approve (Dispatcher): `DISPATCH_REQUEST_STATUS_APPROVED`. Send back for revision (Dispatcher):
  `DISPATCH_REQUEST_STATUS_IN_REVISION`.
- Reserve and release (Dispatcher): read and write the stock (`ITEM_STOCK_WRITE`,
  `TOOL_STOCK_WRITE`).
:::

## Create a request

1. Open <span class="ui">Dispatch</span> › <span class="ui">Requests</span>, then
   <span class="ui">Create Dispatch Request</span>.
2. The form opens **already filled in** from your session:
   - the <span class="ui">Site</span> is your default site;
   - <span class="ui">Requested By</span> and <span class="ui">Requested For</span> are yourself;
   - **at the hospital**, the <span class="ui">Storage Store Room</span> and the
     <span class="ui">Intervention Store Room</span> are both the hospital's single **fixed** store
     room.

   Change whatever does not suit you. Prefilled values do not count as a change: the platform
   therefore does not ask you to confirm if you leave the page without touching anything.
3. Choose the <span class="ui">Site</span> first (it is required, and fixed for good once the request
   is created). The store rooms offered are those of that site.
4. In <span class="ui">Request</span>, enter a number or click the generate icon: the number comes
   from the site's sequence. A request is numbered **per site**.
5. If the equipment is requested for someone other than you, change
   <span class="ui">Requested For</span> (optional field).
6. In the <span class="ui">Intervention</span> block, describe the <span class="ui">Intervention</span>,
   choose the <span class="ui">Priority</span> (see below), give the
   <span class="ui">Period Start</span> and the <span class="ui">Period End</span>, then the
   <span class="ui">Intervention Store Room</span>.
7. In the <span class="ui">Preparation</span> block, you can already give the
   <span class="ui">Storage Store Room</span> (where the equipment leaves from) and the
   <span class="ui">Planned Departure</span>. The dispatcher can complete them later.
8. Click <span class="ui">Create Dispatch Request</span>. The
   <span class="ui">Lines</span>, <span class="ui">Reservations</span>, <span class="ui">Orders</span>,
   <span class="ui">Documents</span>, <span class="ui">Notes</span> and <span class="ui">Status</span>
   tabs appear.

### The priority

| Priority | Use |
|---|---|
| <span class="statut">Low</span> | No urgency. |
| <span class="statut">Normal</span> | Default value. |
| <span class="statut">High</span> | To be handled before the others. |
| <span class="statut">Urgent</span> | Immediate need. The <span class="ui">Reason for Urgency</span> becomes **required**. |

The requester sets the priority while the request is in draft or in revision. The dispatcher can
requalify it once the request is submitted. Once the request is approved, the priority is copied to
the order and no longer changes. Lists can be sorted by priority, urgent ones first.

## Add the lines

A request must have **at least one line** to be submitted.

1. Open the <span class="ui">Lines</span> tab and click the add button.
2. Choose the <span class="ui">Line Type</span>: <span class="ui">Kit</span>,
   <span class="ui">Tool</span> or <span class="ui">Consumable</span>. There is **no service line**: a
   standard service goes with a shipment, never on a request.
3. Choose the <span class="ui">Item</span>: the list is limited to items of the chosen type (a kit for
   a kit line, a tool for a tool line…).
4. Enter the <span class="ui">Qty</span>. Kits and tools are counted **in whole pieces**.
5. Save.

What the platform keeps of the line: the item's description and unit **at the moment you add it**.
Lines are numbered in order. After that, only the quantity can be changed: to change the item, delete
the line and add another.

A request cannot carry **the same item twice**. Increase the quantity instead.

The line's buttons also let you view the item's pictures and record, if your role reads the
catalogue.

:::warning[A reserved line is locked]
While an open reservation covers a line, it can be neither edited nor deleted. A padlock shows it.
The dispatcher must first **release the reservation**. See below.
:::

## What can be changed, by status

Not every field of a request is open at every step. The platform greys out those that are closed.

| Status | What can be changed |
|---|---|
| <span class="statut">Draft</span> | Everything the requester writes (intervention, priority, period, intervention store room, who requests, for whom) and the Preparation block. The lines are open. |
| <span class="statut">Submitted</span> | The **Preparation** block (storage store room, planned departure) and the **priority** (requalification by the dispatcher). The lines are closed. |
| <span class="statut">In Revision</span> | The **period**, the **priority** and the **lines**. |
| <span class="statut">Approved</span>, <span class="statut">Cancelled</span>, <span class="statut">Completed</span> | Nothing any more: the request is read-only. |

The storage store room can no longer change while reservations are open in the old store room:
release them first.

## Move the request forward

The status is changed in the <span class="ui">Status</span> tab (or with the list's
<span class="ui">Change status</span> action). The platform offers only the statuses your role is
allowed to choose.

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Submitted
  Draft --> Cancelled
  Submitted --> In_revision
  Submitted --> Approved
  In_revision --> Submitted
  Approved --> Cancelled
  Approved --> Completed
  Completed --> [*]
  Cancelled --> [*]
```

| Status | Meaning | Who moves it there |
|---|---|---|
| <span class="statut">Draft</span> | The request is being written. | Creation. |
| <span class="statut">Submitted</span> | Sent to the dispatcher. Requires at least one line and a valid period. | Requester or Dispatcher. |
| <span class="statut">In Revision</span> | Sent back to the requester for correction. A **reason** is required. | Dispatcher. |
| <span class="statut">Approved</span> | The equipment is reserved and the order is generated. | Dispatcher. |
| <span class="statut">Cancelled</span> | Abandoned. A **reason** is required. | Requester or Dispatcher. |
| <span class="statut">Completed</span> | The equipment is delivered (hospital) or the send order is received (center). | **The platform**, automatically. |

A requester who has to correct a request **In Revision** corrects it, then **submits** it again.

:::note[A "Delivered" status still exists on old requests]
The <span class="statut">Delivered</span> status is no longer assigned. It appears only on old
requests. It behaves like <span class="statut">Completed</span>.
:::

## Reservations

Before approving, the dispatcher sets the equipment aside. The
<span class="ui">Reservations</span> tab is for that.

1. Check that the <span class="ui">Storage Store Room</span> is given in the
   <span class="ui">Preparation</span> block. Reservations **always** come from that store room.
   Without it, the platform says so: "No storage room yet".
2. The request must be <span class="statut">Submitted</span>. Click
   <span class="ui">Reserve</span>.
3. The platform creates **one reservation per line not yet covered**, in the request's name: the
   consumables in item stock (<span class="ui">Materials</span> column), the kits and the tools in tool
   stock (<span class="ui">Tools</span> column). For tool stock, the reservation covers the
   intervention's **period**.
4. The exact tools that will leave are not chosen here: they are named on the order (see
   [Intra-hospital orders](./ordres-intra-hospitaliers.md) or
   [Transfer orders](./ordres-de-transfert.md)).

If stock is short, the reservation of a tool or a kit is refused; the platform then **releases those
it had just made**: a reservation that fails leaves nothing behind. For a consumable, stock may go
below zero: the platform does not prevent reserving, but the store room flags the negative balance.

### The tab's two tables

- The first lists the reservations **of the request** (store room, item, stock, quantity, period,
  state: <span class="statut">Open</span>, <span class="statut">Released</span> or
  <span class="statut">Departed</span>) and, for each open reservation, whether the store room
  actually holds it (<span class="ui">In the store room</span>).
- The second, <span class="ui">Reservations of the storage room</span>, lists what **the inventory
  actually holds** in that store room under the request's number.

The two tables are the two sides of the same reservations. A warning appears when they do not match:
<span class="ui">Not in the store room</span> (the request believes it reserved, the store room does
not) or <span class="ui">Not traced by the request</span> (the store room holds a reservation the
request does not know about). In both cases, report it to someone responsible for the stock.

### Release a reservation

Click <span class="ui">Release reservation</span> at the end of the line concerned, while the request
is <span class="statut">Submitted</span>. The line becomes editable again. A reservation already
released cannot be released again. The platform refuses the release if the store room cannot undo the
reservation (equipment already consumed, for example).

## Approve

Approval is refused as long as:

- a line is not **fully covered** by open reservations (the platform says how much is reserved out of
  how much is requested);
- the **storage store room** is not given;
- the **planned departure** is not given;
- one of the two store rooms no longer exists or is inactive.

When everything is in order, move the status to <span class="statut">Approved</span>. The platform:

1. generates the request's **order**, in the same operation;
2. copies to the order the priority, the reason for urgency, the store rooms, the planned departure,
   the period and the lines;
3. sends the notifications set up for an approval (see
   [Notifications](../prendre-en-main/notifications.md)).

If generating the order is refused, **the approval is refused too**: both succeed or fail together.

The request's <span class="ui">Orders</span> tab lists the generated order and lets you open it
(<span class="ui">Open the order</span>).

:::info[Hospital (intra-hospital)]
At the hospital, there is only one **fixed** store room: it is both the storage store room and the
intervention store room, and the equipment moves **between its bins**. The platform therefore accepts
that the two store rooms are the same. Each kit or tool line requested in *n* copies becomes *n*
one-piece lines on the order.
:::

:::info[Reprocessing center]
In a reprocessing center, the storage store room can **never** be the intervention store room: the
list of storage store rooms excludes the intervention store room chosen.
:::

## Cancel an approved request

Cancelling an **Approved** request undoes what approval did:

1. the **order** is cancelled, along with its **open tasks**;
2. the **reservations** are released;
3. a **reason** is required.

It is **refused** once the equipment has started to move: at the hospital, when the order is already
<span class="statut">Delivered</span> or a line has moved; in a center, when the send order has left.
A <span class="statut">Completed</span> request can no longer be cancelled. In these cases, a return
organized by the dispatcher is needed.

## Print

Two documents of the Reports section concern requests, if your administrator has imported them: the
**Dispatch request** sheet (the request, its lines and their coverage, its reservations and its
orders) from the request, and the **Dispatch requests** list from the list. See
[Export, printing and import](../prendre-en-main/export-impression-import.md).

## Rules to know

- **The site and the number** of a request are fixed at creation.
- **A period must end after it starts**, otherwise the request cannot be submitted.
- **A reason for urgency** is required for an urgent request.
- **A reason is required** to send back for revision and to cancel.
- **A system store room** (virtual store rooms, or "added to kit") cannot be a storage or
  intervention store room: only the platform's processes use them.
- **An item that is inactive or of another type** than the line's is refused on entry.

## Learn more

- [Dispatch overview](./apercu.md)
- [Intra-hospital orders](./ordres-intra-hospitaliers.md) (hospital)
- [Transfer orders](./ordres-de-transfert.md) (reprocessing center)
- [Tasks](./taches.md)
- [Records](../prendre-en-main/fiches.md) for the Documents, Notes and Status tabs
