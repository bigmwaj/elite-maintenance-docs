---
sidebar_position: 4
slug: /dispatch/transfer-orders
title: "Transfer orders"
description: "A reprocessing center's send and return orders — plan and execution, lines, departure, arrival, reception and their effects on stock."
---

# Transfer orders

The reprocessing center prepares the equipment for a facility's surgery: the cart leaves with two
trays and some consumables. A few days later, the facility reports that used instruments can be
collected: the center sends a vehicle to fetch them. In both cases, the **transfer order** is the
document that describes the journey, the goods and what actually happened.

:::info[Reprocessing center]
This page concerns only installations **in a reprocessing center**. At the hospital, see
[Intra-hospital orders](./ordres-intra-hospitaliers.md).
:::

Orders are in <span class="ui">Dispatch</span> ›
<span class="ui">Transfer Orders</span>.

## Before you start

- For a **send order**, you need an **approved** request (see [Requests](./demandes.md)).
- For a **return order**, you need an origin store room (where the instruments are collected) and a
  destination store room, both of the same site. [Return notices](./avis-de-retour.md) make entry
  easier.
- The **vehicle** is a **mobile store room** of the site (van, cart), **without bins**. It must exist
  before departure. See [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md).

:::note[Required privileges]
- View: Dispatcher (`TRANSFER_ORDER_READ`). The Requester can view too.
- Create a return order, change the plan, name the tools and the bins: Dispatcher
  (`TRANSFER_ORDER_WRITE`).
- Change the status: `TRANSFER_ORDER_STATUS_IN_TRANSIT`, `TRANSFER_ORDER_STATUS_ARRIVED` and
  `TRANSFER_ORDER_STATUS_RECEIVED`. The Requester holds reception.
- Stock moves: the Dispatcher must also be able to write the stocks.
:::

## Send and return

| | Send order | Return order |
|---|---|---|
| How it comes about | **Generated** when a request is approved. Never created by hand. | **Created** by the dispatcher. |
| Journey | The request's storage store room → intervention store room. | Origin store room (where things are collected) → chosen destination store room. |
| Request | Always attached to its request (<span class="ui">Dispatch Request</span>). Only one per request. | **No request**: a return order belongs to no request. |
| Lines | The request's (one kit or tool per line, one consumable per line). | Added and removed **by hand**, tools or kits only. |
| On reception | The request moves to <span class="statut">Completed</span>. | No request is touched; a reprocessing notice is opened (see below). |

The <span class="ui">Order Type</span> field shows <span class="ui">Send</span> or
<span class="ui">Return</span>.

## Create a return order

1. In the list, click <span class="ui">New return order</span> (or, from an open return notice,
   <span class="ui">Create a return order</span>).
2. Choose the <span class="ui">Site</span> and the origin <span class="ui">Store Room</span> ("the
   place where the instruments are collected"), then the <span class="ui">Destination Store Room</span>.
   The destination store room cannot be the origin store room.
3. Optional: give the <span class="ui">Planned Departure</span> and the
   <span class="ui">Planned Arrival</span>. The departure must come before the arrival.
4. Optional: tick the **open return notices** of that store room to attach to the order. The list says
   "No open notice for this room" if there are none. An order can carry several notices, or none.
5. Click <span class="ui">Create the order</span>. The order opens, <span class="statut">Planned</span>.

The site and the two store rooms are **fixed at creation**.

### Add lines to a return order

A return line is **a tool or a kit**, never a consumable. In the <span class="ui">Lines</span> tab of
a <span class="statut">Planned</span> return order:

1. Click <span class="ui">Add a tool or kit</span>. The window lists **all the tools and kits of the
   origin store room**, opening on the bin of the order's return notices; you can switch to
   <span class="ui">All bins</span> or search by tool or item number.
2. Choose one, **one at a time**. When the search gives a single result, the Enter key chooses it.
3. The item, the type (kit or tool), the quantity (one) and the unit (`EA`) follow from the tool. The
   origin bin is the one you took it from.

The tool must be in the origin store room (and in that bin), not be in a kit and appear on no other
line of the order, **whatever its status**. A line that has not moved yet is deleted with
<span class="ui">Delete the line</span>.

## The plan and the execution

Each order distinguishes **what was planned** from **what happened**. The same distinction is found on
shipments and runs.

| Block | Fields |
|---|---|
| <span class="ui">Planning</span> | <span class="ui">Planned Departure</span>, <span class="ui">Planned Arrival</span>, <span class="ui">Mobile Store Room (Vehicle)</span>, <span class="ui">Agent</span> |
| <span class="ui">Execution</span> | <span class="ui">Actual Departure</span>, <span class="ui">Actual Arrival</span>, <span class="ui">Actual Delivery</span>, <span class="ui">Actual Mobile Store Room (Vehicle)</span>, <span class="ui">Actual Agent</span>, <span class="ui">Received By</span> |

- The **plan** can be changed while the order is <span class="statut">Planned</span>, unless its
  shipment is <span class="statut">Scheduled</span> (see [Shipments](./groupages-routes-tournees.md)).
  The <span class="ui">Update Transfer Order</span> button exists only in that case.
- The **actual dates** are **filled in by the platform** when the status changes: the actual departure
  on moving to in transit, the actual arrival on arrival, the delivery and the receiver on reception.
- The **actual mobile store room** can be changed until the first line leaves; the **actual agent**,
  until reception.
- On departure, if the actual resources are empty, the platform takes **those of the plan, otherwise
  those of its shipment**, without ever overwriting a plan.
- When the shipment is on a **run**, the run's vehicle prevails: see the runs page.

A send order is generated with its request's dates. The planned arrival must remain after the planned
departure.

## The lines: tool, origin bin, destination bin

**Nothing is prefilled.** For each line, the operator gives:

- the **tool** (or the kit) it carries;
- the **origin bin**, in the origin store room;
- the **destination bin**, in the destination store room.

1. Click <span class="ui">Edit the line</span>.
2. Open <span class="ui">Pick in the stock</span> for the origin: the window lists the item's tools
   present in the origin store room (number, bin), or the bins that hold the consumable. A tool chosen
   fills in **both its number and its bin**. These values are never typed.
3. Choose the <span class="ui">Destination Bin / Location</span> from the list of bins of the
   destination store room (with the icons for transfer reception bins and investigation bins).
4. Save.

| Value | Can be changed while… |
|---|---|
| Tool and origin bin | the order is <span class="statut">Planned</span> and the line has not left. |
| Destination bin | the line has not arrived. |

If a store room has no bins, none is given. The <span class="ui">Departed</span> and
<span class="ui">Arrived</span> ticks mark the lines the stock has accepted.

## The statuses

```mermaid
stateDiagram-v2
  [*] --> Planned
  Planned --> In_transit
  In_transit --> Arrived
  Arrived --> Received
  Received --> [*]
```

| Status | Meaning | Who moves it there |
|---|---|---|
| <span class="statut">Planned</span> | Order generated or created, to be prepared. | Creation. |
| <span class="statut">In Transit</span> | The equipment has left the origin store room. | Dispatcher. |
| <span class="statut">Arrived</span> | The vehicle has arrived. Nothing moves. | Dispatcher. |
| <span class="statut">Received</span> | The equipment is put away in the destination store room. | Dispatcher or Requester. |
| <span class="statut">Cancelled</span> | Cancelled with its request (send order). | **The platform**. |

### Departure (<span class="statut">In Transit</span>)

Before any movement, the platform **checks everything**:

- the **actual mobile store room** and the **actual agent** are given (the plan is taken if they are
  empty);
- each kit or tool line has its **tool**;
- if the origin store room has bins, each line has its **origin bin**;
- each tool is still in that store room and that bin, outside any kit, and — on a send order —
  **operational**.

Then it **cancels the request's reservations** (once), and makes **one transfer per line**: from the
origin bin **to the mobile store room**. From then on, the stock says the equipment is "in the
vehicle".

### Arrival (<span class="statut">Arrived</span>)

It records the actual arrival and **moves nothing**.

### Reception (<span class="statut">Received</span>)

Reception requires the order to be already <span class="statut">Arrived</span>. Before moving
anything, the platform checks that:

- each line has its **destination bin** if the destination store room has bins;
- a line put away in an **investigation bin** has a **non-cancelled investigation task** on the order
  behind it. Add it first in the [Tasks](./taches.md) screen; the platform puts it this way: "add an
  investigation task to it first".

It then makes **one transfer per line**, from the mobile store room to the destination bin, records
the receiver and the date, and notifies the reception.

- **Send order received**: the request moves to <span class="statut">Completed</span>.
- **Return order received**: no request is touched, but the platform **opens a reprocessing notice**
  for the instruments that arrived (origin "Return transfer order"). See
  [Reprocessing notices](../retraitement/avis.md).

As at the hospital, **each accepted line is marked at once**: if the departure or the reception is
refused part way, correct, run it again, and **only the remaining lines move**.

## A grouped order follows its shipment

When an order is in a **shipment**, the shipment makes it leave, arrive and be received. It therefore
can be **neither sent off nor received on its own**: the platform does not offer it, and says so:
"Transfer order … leaves and is received with its shipment …". The order's record shows the shipment
(<span class="ui">Shipment</span>) with a link to open it, and the run if any.

Cancelling a shipment **ungroups** its orders. See
[Shipments, routes and runs](./groupages-routes-tournees.md).

## Record tabs

<span class="ui">Transfer Order</span> (the plan and the execution), <span class="ui">Lines</span>,
<span class="ui">Return notices</span> (**return order only**: attached notices, with
<span class="ui">Attach notices</span> and <span class="ui">Detach the notice</span> while the order is
planned), <span class="ui">Documents</span>, <span class="ui">Notes</span> and
<span class="ui">Status</span>.

## Print

If your administrator has imported them: the **Transfer slip** (journey, plan and execution, lines,
handover signatures), the **Preparation slip** (what to pick, sorted by origin bin), the **Departures
and returns planning** (day by day, delays flagged) from the list, and **Equipment made available**
(kits and tools sent out and not yet back). See
[Export, printing and import](../prendre-en-main/export-impression-import.md).

## Rules to know

- **The vehicle is a mobile store room, without bins.** An ordinary store room is refused.
- **A return order always leaves from a store room**: give it, or choose return notices.
- **Only a planned order can be changed** (plan, tools, origin bins).
- **A tool that is not operational does not leave on a send order.**
- **A reception into an investigation bin requires an investigation task.**

## Learn more

- [Return notices](./avis-de-retour.md)
- [Shipments, routes and runs](./groupages-routes-tournees.md)
- [Tasks](./taches.md)
- [Reprocessing overview](../retraitement/apercu.md)
