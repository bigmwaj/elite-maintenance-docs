---
sidebar_position: 1
slug: /dispatch/overview
title: "Dispatch overview"
description: "What dispatch is for at the hospital, how a request becomes an order, and what the platform actually moves."
---

# Dispatch overview

The operating room has a surgery on Thursday morning. It needs an instrument tray, a few tools and
sterile consumables. This equipment is kept in the MDRD store room; the intervention room is
elsewhere. **Dispatch** is how the platform organizes that journey: the OR **requests**, the
dispatcher **reserves** and **approves**, the equipment **leaves**, then it is **received** at the
intervention room. Each step leaves a trace: at any moment, you know where the equipment is.

The <span class="ui">Dispatch</span> menu brings this whole journey together. It serves **both
directions**: equipment going out to the intervention rooms and — in a reprocessing center — the
instruments coming back to be reprocessed.

## What dispatch does not do

Dispatch **holds no stock**. It owns no instruments and no consumables: it **orders movements** from
the inventory stock.

- A **reservation** sets equipment aside in the storage store room for the period of the
  intervention. The equipment stays in the store room, but nobody else can take it.
- A **departure** (or a delivery) is a stock **transfer**: from a bin of the origin store room to a
  bin of the destination store room. The store rooms' balances and history then tell, at every
  moment, where each kit, tool or consumable is.

In practice: if there is a gap between what the request says and what the store room holds, the
inventory is authoritative. See [Tool stock](../instruments-et-stock/stock-d-outils.md) and
[Item stock](../instruments-et-stock/stock-d-articles.md).

## Two modes, one same start

Every installation has the **dispatch request** and the **tasks**. What comes **after approval**
depends on the installation mode (see [Installation modes](../decouvrir/modes-d-installation.md)).

:::info[Hospital (intra-hospital)]
Approval generates an **order** (<span class="ui">Orders</span> menu). It moves the equipment from the
storage store room to the intervention store room **in a single step**: each line is picked from an
origin bin and put down in a destination bin. The order goes from <span class="statut">Planned</span>
to <span class="statut">Prepared</span>, then to <span class="statut">Delivered</span>. See
[Intra-hospital orders](./ordres-intra-hospitaliers.md).
:::

:::info[Reprocessing center]
Approval generates a **send transfer order**. The equipment travels in a **mobile store room** (cart,
vehicle) with an agent: on departure, it passes from the origin store room to the mobile store room;
on reception, from the mobile store room to the destination store room. Orders can be grouped into
**shipments**, follow a **route** and leave on a **run**. On the way back, the dispatcher creates a
**return order** from the **return notices**. See [Transfer orders](./ordres-de-transfert.md),
[Return notices](./avis-de-retour.md) and [Shipments, routes and runs](./groupages-routes-tournees.md).
:::

## The journey of a request

### At the hospital

```mermaid
flowchart LR
  A[Draft request] --> B[Submitted request]
  B --> C[Equipment reservation]
  C --> D[Approval]
  D --> E[Planned order]
  E --> F[Prepared order]
  F --> G[Delivered order]
  G --> H[Completed request]
```

### In a reprocessing center

```mermaid
flowchart LR
  A[Draft request] --> B[Submitted request]
  B --> C[Equipment reservation]
  C --> D[Approval]
  D --> E[Planned transfer order]
  E --> F[Departure in transit]
  F --> G[Arrived]
  G --> H[Received]
  H --> I[Completed request]
```

In both cases:

1. The **requester** creates the request, adds its lines (kits, tools, consumables) and submits it.
2. The **dispatcher** chooses the storage store room, **reserves** the equipment, then **approves**.
3. Approval **generates the order**. The dispatcher moves it forward up to delivery or reception.
4. On delivery (hospital) or on reception of the send order (center), the request automatically
   moves to <span class="statut">Completed</span>. Nobody chooses this status by hand.

## Who does what

| Shipped role | What it does | Main privileges |
|---|---|---|
| Dispatch requester (`STD-DISPATCH_REQUESTER`) | Creates and submits their requests, can cancel them, follows the orders that concern them. | `DISPATCH_REQUEST_WRITE`, `DISPATCH_REQUEST_STATUS_SUBMITTED`, `DISPATCH_REQUEST_STATUS_CANCELLED` |
| Dispatcher (`STD-DISPATCHER`) | Reserves, approves or sends back for revision, prepares and delivers the orders, keeps the tasks. | `DISPATCH_REQUEST_STATUS_APPROVED`, `DISPATCH_REQUEST_STATUS_IN_REVISION`, `DISPATCH_ORDER_WRITE` (hospital), `TRANSFER_ORDER_WRITE` and `SHIPMENT_WRITE` (center), `DISPATCH_TASK_WRITE` |

:::note[Required privileges]
Each status change needs its own privilege (for example `DISPATCH_REQUEST_STATUS_APPROVED` to
approve). The dispatcher also needs to read and write the stock (`ITEM_STOCK_WRITE`,
`TOOL_STOCK_WRITE`): that is what lets them reserve and move the equipment. An administrator can
compose the roles differently; see [Roles and profiles](../decouvrir/roles-et-profils.md).
:::

In a reprocessing center, the requester can also view the transfer orders, **receive** an order bound
for their room and **issue return notices** to say that instruments can be collected.

## The pages of this section

| Page | For |
|---|---|
| [Dispatch requests](./demandes.md) | Request, reserve, approve (all modes) |
| [Intra-hospital orders](./ordres-intra-hospitaliers.md) | Prepare and deliver an order (hospital) |
| [Transfer orders](./ordres-de-transfert.md) | Send and return (center) |
| [Return notices](./avis-de-retour.md) | Announce instruments to collect (center) |
| [Shipments, routes and runs](./groupages-routes-tournees.md) | Group, plan and drive the journeys (center) |
| [Tasks](./taches.md) | Follow up an order's to-dos (all modes) |

## Learn more

- What happens to the instruments once back at the MDRD: [Reprocessing overview](../retraitement/apercu.md).
- How the stock actually moves: [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md)
  and [Kits](../instruments-et-stock/kits.md).
- Setting up the module: [Reprocessing and dispatch](../mise-en-service/retraitement-et-mise-a-disposition.md).
