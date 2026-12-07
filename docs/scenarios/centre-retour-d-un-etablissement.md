---
sidebar_position: 2
slug: /scenarios/center-return-from-a-facility
title: "The return from a facility"
description: "A reprocessing center's walkthrough, from the return of a client facility's instruments to their dispatch back."
---

# The return from a facility

A client facility has dirty instruments to be reprocessed. The reprocessing center sends a vehicle to collect them, reprocesses them, then sends them back. This walkthrough follows the complete cycle on the center's side.

:::info[Reprocessing center]
This scenario exists only in a reprocessing center. Inside a hospital, see [From the OR to reprocessing](./du-bloc-au-retraitement.md).
:::

## The actors

- **The client** (or the dispatcher on its behalf) reports that instruments are to be collected: `STD-DISPATCHER`.
- **The dispatcher** (`STD-DISPATCHER`) builds the return order, groups it into a shipment, plans the run.
- **The driver-agent** drives the vehicle (mobile store room).
- **The reprocessing operator** (`STD-REPROCESSING_OPERATOR`) reprocesses the instruments.

```mermaid
flowchart LR
  A[Return notice] --> B[Return order]
  B --> C[Shipment]
  C --> D[Run]
  D --> E[Reception at the center]
  E --> F[Reprocessing notice opened]
  F --> G[Reprocessing order]
  G --> H[Send order]
```

## 1. The return notice

Open <span class="ui">Dispatch</span> › <span class="ui">Return Notices</span> and click <span class="ui">New return notice</span>.

1. Choose the site and the facility's **store room** where the instruments can be collected. If this store room has bins, state the bin.
2. Save with <span class="ui">Create the notice</span>. The notice is <span class="statut">Open</span>.

The notice is deliberately short: no notes and no documents.

## 2. The return order

Open <span class="ui">Dispatch</span> › <span class="ui">Transfer Orders</span> and click <span class="ui">New return order</span>.

1. Choose the origin store room (the facility's) and the destination store room (the center). You can start from the open return notices of that store room: they are attached to the order; the notice becomes <span class="statut">Attached</span>. An order can also be created by hand, with no notice.
2. Add the lines: a line is **one tool or one kit** taken from the origin store room's stock. In the add window, search by number, by item or by bin; the Enter key picks the single result. A tool can appear only once on the order.
3. A return order belongs to no request; its lines are added and removed while it is <span class="statut">Planned</span>.

A notice that leads nowhere is closed (<span class="statut">Closed</span>).

## 3. The shipment

A **shipment** groups orders of the same type between the same two store rooms: it is a route segment. Open <span class="ui">Dispatch</span> › <span class="ui">Shipments</span>.

1. Create the shipment: type, site and store rooms are fixed at creation.
2. Add the planned return orders to it (<span class="ui">Orders</span> tab).
3. Fill in the planned departure, the estimated arrival, the planned mobile store room and agent.
4. Move the shipment to <span class="statut">Planned</span>, then to <span class="statut">Scheduled</span>. The Scheduled status locks the plan and the orders; go back to Planned to change them.

## 4. The run

A **route** is a template of stops (the first is the loading, the next ones are deliveries); a **run** executes it on a date. Open <span class="ui">Dispatch</span> › <span class="ui">Runs</span> › <span class="ui">New Run</span>.

1. Choose the route, the date, the departure, the estimated arrival, the **vehicle** (a mobile store room) and its agent.
2. Add the shipment in the <span class="ui">Shipments</span> tab. It must leave from the run's first stop and go to one of the following stops.
3. On the day, start the run with <span class="ui">Depart</span>: the shipments are loaded at the first stop, go <span class="statut">In Transit</span>, and the stock moves into the vehicle. The run's vehicle is imposed on the shipments and their orders.
4. At each delivery stop, click <span class="ui">Arrived</span> then <span class="ui">Delivered</span> in the stops stepper. Once every stop is delivered, click <span class="ui">Complete</span>.

When a shipment is delivered, all its orders are received: the lines go into their destination bin. **Before receiving**, each line of a store room with bins must name its destination bin; if a bin is flagged <span class="ui">Investigation bin</span>, an investigation task that is not cancelled must exist on the order (see [Incomplete kit or lost instrument](./kit-incomplet-ou-instrument-perdu.md)). If an order cannot be received, the delivery stops before anything moves.

:::warning[A grouped order follows its shipment]
An order in a shipment neither leaves nor is received on its own. A shipment on a run follows its run, never on its own.
:::

See [Shipments, routes and runs](../mise-a-disposition/groupages-routes-tournees.md) and [Transfer orders](../mise-a-disposition/ordres-de-transfert.md).

## 5. The reception opens a reprocessing notice

When the return order is <span class="statut">Received</span>, the platform **automatically opens a reprocessing notice** for the destination store room (origin <span class="ui">Return transfer order</span>). The `STD-NOTIF_REPROCESSING` group is notified; the operator has nothing to enter.

## 6. Reprocessing

Follow steps 2 to 7 of [From the OR to reprocessing](./du-bloc-au-retraitement.md): creating the reprocessing order from the notice, collection, preparation, start, routines, completion. If instruments are missing or damaged, open follow-up tasks.

The kits are then rebuilt: [Prepare a kit](./preparer-un-kit.md).

## 7. Sending back

1. The facility's requester creates a dispatch request (<span class="ui">Dispatch</span> › <span class="ui">Requests</span>) and submits it.
2. The dispatcher reserves the stock from the center's storage room, then approves the request. Approval generates the **send order** (of the <span class="ui">Send</span> type).
3. The dispatcher puts it in a shipment and places it on a run, as for the return. At departure, each line must name its real tool and its origin bin; at reception, its destination bin.
4. When the send order is received, the request moves to <span class="statut">Completed</span>.

## Learn more

- [Dispatch overview](../mise-a-disposition/apercu.md)
- [Return notices](../mise-a-disposition/avis-de-retour.md)
- [Reprocessing overview](../retraitement/apercu.md)
