---
sidebar_position: 6
slug: /dispatch/shipments-routes-runs
title: "Shipments, routes and runs"
description: "Group the transfer orders that travel together, describe the stops of a route, then drive a vehicle run from loading to the last delivery."
---

# Shipments, routes and runs

The reprocessing center serves several facilities. Rather than sending one vehicle per order, the
dispatcher **groups** the orders that go from the same store room to the same store room, then sends
the vehicle through a known sequence of stops: a **run**. Three objects follow one another:

- the **shipment**: the transfer orders that travel together;
- the **route**: the template of a sequence of stops (the store rooms visited, in order);
- the **run**: the execution of a route on a given day, with a vehicle and an agent.

:::info[Reprocessing center]
This page concerns only installations **in a reprocessing center**.
:::

All three are in the <span class="ui">Dispatch</span> menu:
<span class="ui">Shipments</span>, <span class="ui">Routes</span> and <span class="ui">Runs</span>.

:::note[A few page titles differ from the menu]
In French, the platform calls these screens « Expéditions » and « Itinéraires » in their titles and
fields, and « Groupages » and « Routes » in the menu. In English, the menu and the screens both say
<span class="ui">Shipment</span> and <span class="ui">Route</span>. They are the same objects.
:::

## Before you start

- **Planned** [transfer orders](./ordres-de-transfert.md) to group.
- A **mobile store room** (the vehicle) of the site, **without bins**, and an agent (a contact).
- Store rooms for the route's stops.

:::note[Required privileges]
Shipments, routes and runs are governed by the same family of privileges: view (`SHIPMENT_READ`) and
edit (`SHIPMENT_WRITE`), plus one privilege per status change: `SHIPMENT_STATUS_PLANNED`,
`SHIPMENT_STATUS_SCHEDULED`, `SHIPMENT_STATUS_IN_TRANSIT`, `SHIPMENT_STATUS_ARRIVED`,
`SHIPMENT_STATUS_DELIVERED`, `SHIPMENT_STATUS_CANCELLED` for shipments, `RUN_STATUS_IN_PROGRESS`,
`RUN_STATUS_COMPLETED`, `RUN_STATUS_CANCELLED` for runs. They are part of the Dispatcher role.
:::

## Shipments

A shipment is **one route segment**: orders **of the same type** (all sends, or all returns)
**between the same origin store room and the same destination store room**.

### Create a shipment

1. Open <span class="ui">Shipments</span> and click <span class="ui">Add Shipment</span>.
2. In <span class="ui">Identification</span>, choose the <span class="ui">Site</span>, enter the
   <span class="ui">Shipment Number</span> (or generate it) and the
   <span class="ui">Shipment Type</span> (<span class="ui">Send</span> or
   <span class="ui">Return</span>).
3. In <span class="ui">Route</span>, choose the <span class="ui">Origin Store Room</span> and the
   <span class="ui">Destination Store Room</span>. They are two **different** store rooms.
4. In <span class="ui">Planning</span>, give the <span class="ui">Planned Departure</span>, the
   <span class="ui">Planned Arrival</span> (after the departure), then the **mobile store room** and
   the **agent** that orders planning none of their own will follow.
5. Click <span class="ui">Create Shipment</span>.

The **type, the site and the two store rooms are fixed at creation**: a shipment is a single segment.

### Add the orders

In the <span class="ui">Orders</span> tab, click <span class="ui">Group a transfer order</span>. The
list offers only the orders that can join this shipment: **planned**, of the **same type**, between
the **same store rooms**, and **in no other shipment**. An order is removed from the shipment the same
way. Orders are added and removed while the shipment is
<span class="statut">In Preparation</span> or <span class="statut">Planned</span>.

### Add standard services

The <span class="ui">Services</span> tab is for adding **standard services** (items of type service)
to the shipment with their quantity. A given service appears only once. Same status rule as for the
orders.

### The shipment's statuses

```mermaid
stateDiagram-v2
  [*] --> In_preparation
  In_preparation --> Planned
  In_preparation --> Cancelled
  Planned --> Scheduled
  Planned --> Cancelled
  Scheduled --> Planned
  Scheduled --> In_transit
  Scheduled --> Cancelled
  In_transit --> Arrived
  Arrived --> Delivered
```

| Status | Meaning |
|---|---|
| <span class="statut">In Preparation</span> | The orders are being gathered. |
| <span class="statut">Planned</span> | The shipment is ready. Requires **at least one order** and a **planned arrival**. |
| <span class="statut">Scheduled</span> | The departure is settled: the **plan** (dates, planned resources) and the **orders** are **locked**. Same requirements. Go back to <span class="statut">Planned</span> to make changes. |
| <span class="statut">In Transit</span> | The shipment has left: all its orders move to **In Transit**. |
| <span class="statut">Arrived</span> | It has arrived: all its orders arrive. No stock moves. |
| <span class="statut">Delivered</span> | It is delivered: **all its orders are received**. |
| <span class="statut">Cancelled</span> | Its orders are ungrouped; it leaves its run. |

The orders **follow their shipment**: they are neither sent off nor received on their own. On
delivery, the platform checks each order **before moving anything** (destination bins, investigation
tasks): if a single one cannot be received, the delivery stops short. The departure also checks that
each order has its mobile store room and its agent.

The **plan and execution** rules are those of the orders: the plan can be changed in
<span class="statut">In Preparation</span> and <span class="statut">Planned</span>; the actual mobile
store room until departure, the actual agent until delivery. The actual dates (departure, arrival,
delivery) are filled in by the status changes.

:::warning[A shipment on a run does not move on its own]
If it is on a run, the run makes it leave and arrive, stop by stop. The platform refuses to change its
status by hand: "Shipment … travels on run …: it leaves and is delivered when the run serves its
stops".
:::

## Routes

A **route** is a **template**: an ordered sequence of stops in the store rooms of a site. It
describes no particular day.

1. Open <span class="ui">Routes</span> and click <span class="ui">Add Route</span>.
2. Fill in the <span class="ui">Site</span>, the <span class="ui">Code</span>, the
   <span class="ui">Name</span>, the <span class="ui">Description</span> and
   <span class="ui">Active</span>, then save.
3. In the <span class="ui">Stops</span> tab, click <span class="ui">Add Stop</span>: choose the
   <span class="ui">Store Room</span> and the <span class="ui">Minutes From Previous Stop</span> (an
   indicative duration, which cannot be negative).
4. Reorder with <span class="ui">Move up</span> and <span class="ui">Move down</span>: the platform
   keeps the positions from 1 to n.

A store room can appear only **once** on a route. The **first stop** is the **loading** stop; the
following ones are **delivery** stops. A route's site does not change.

A route already used by a run **can no longer be deleted**: deactivate it. An inactive route can no
longer be used to plan a run.

If your administrator has imported the report, the **Route sheet** prints the route and its stops
with the indicative minutes.

## Runs

A **run** executes a route on a date: a **vehicle** (a mobile store room) and its **agent** follow the
stops, load the shipments at the first stop and deliver them at the others.

### Plan a run

1. Open <span class="ui">Runs</span> and click <span class="ui">Add Run</span>.
2. Choose the <span class="ui">Site</span>, the <span class="ui">Run Number</span> and the
   <span class="ui">Route</span>: an **active** route, with stops, of the same site. The route is
   **fixed** at creation.
3. Give the <span class="ui">Planned Departure</span> and the <span class="ui">Planned Arrival</span>
   (after the departure, required), then the planned <span class="ui">Mobile Store Room (Vehicle)</span>
   and <span class="ui">Agent</span>.
4. Click <span class="ui">Create Run</span>.

The run **copies the route's stops**, each planned at the departure time plus the route's cumulative
minutes. Changing the departure **moves each stop's planned time**; the planned arrival also shifts
when it is sent back unchanged. A stop's <span class="ui">Reschedule</span> button changes its planned
time.

### Attach shipments

In the <span class="ui">Shipments</span> tab, click <span class="ui">Attach a shipment</span> while the
run is <span class="statut">Planned</span>. The list offers only the shipments:

- of the same site, with no run, still editable (**In Preparation** or **Planned**);
- that **leave from the run's first stop** ("a run loads at its first stop only");
- and that go to **one of the following stops**, in the route's order.

**Then schedule each shipment**: the run starts only if all its shipments are
<span class="statut">Scheduled</span>. <span class="ui">Detach</span> removes a shipment while the run
is planned. The <span class="ui">Orders</span> tab lists all the orders of all the shipments, with
their shipment.

### Drive the run

The <span class="ui">Stops</span> tab shows **Run progress**: one step per stop. The
<span class="ui">Role</span> column tells the <span class="ui">Loading</span> stop (first stop) from
the <span class="ui">Delivery</span> stops.

1. **<span class="ui">Depart</span>** (first stop): starts the run. The platform then requires the
   **actual mobile store room** and the **actual agent** (taken from the plan if empty) and that all
   the shipments are scheduled and leave from the first stop. It **loads** all the shipments: they
   move to **In Transit** and their stock passes into the vehicle.
2. At each delivery stop, **<span class="ui">Arrived</span>** records the arrival: the shipments bound
   for that stop move to <span class="statut">Arrived</span>.
3. Then **<span class="ui">Delivered</span>** delivers those shipments: their orders are received, the
   request of the send orders is completed. A stop cannot be marked delivered **before** it has been
   arrived at.
4. **<span class="ui">Complete</span>** (last stop) closes the run once **all the stops** are served.

Any refusal (stock, bin, missing investigation task) **stops** the departure or the passage: nothing
is half done, and a new attempt moves only what is left.

:::tip[The run's vehicle prevails]
Once the run has started, its mobile store room and its agent **replace** those of its shipments and
of their orders: the whole run travels in a single vehicle. These fields become read-only on the
shipments and the orders, with the mention "Imposed by run …". The vehicle of a started run no longer
changes.
:::

### The run's statuses

```mermaid
stateDiagram-v2
  [*] --> Planned
  Planned --> In_progress
  Planned --> Cancelled
  In_progress --> Completed
```

| Status | Meaning |
|---|---|
| <span class="statut">Planned</span> | The route, the times, the vehicle and the shipments can be changed. |
| <span class="statut">In Progress</span> | Started: the stops follow one another. The vehicle is frozen. |
| <span class="statut">Completed</span> | All the stops are served. The actual arrival is recorded. |
| <span class="statut">Cancelled</span> | Its shipments are detached. |

The <span class="ui">Depart</span> button and the <span class="ui">Complete</span> button are offered
according to the statuses your role can choose.

## Plan and execution, side by side

On the shipment, run and order records, two blocks answer each other line for line:

- **<span class="ui">Planning</span>**: what is planned (departure, arrival, planned resources);
- **<span class="ui">Execution</span>**: what happened (actual departure, actual arrival, actual
  resources), filled in by the status changes.

This vocabulary rule applies everywhere: **"planned" for the plan, "actual" for the execution**.

## Print

If your administrator has imported them, the run reports are:

- the **Road map**: the run stop by stop, what to load and deliver, with the arrival and the passage
  to fill in;
- the **Loading manifest**: everything loaded into the vehicle at the first stop, shipment by
  shipment;
- the **Run execution**: planned versus actual stop by stop, with each delay;
- the **Runs of the day** (list);
- the **Delivery punctuality** (punctuality rate over a period, by route and by agent);
- the **Route sheet** (from a route).

See [Export, printing and import](../prendre-en-main/export-impression-import.md).

## Rules to know

- **A shipment is created only between two different store rooms.**
- **An order joins only a shipment** of the same type and the same store rooms, and it must be
  planned.
- **A run loads at its first stop only**, when it starts.
- **A shipment on a run follows the run**, never on its own.
- **A delivery stop is arrived at before it is delivered.**
- **The first stop is not "delivered" by hand**: it is served when the run starts.

## Learn more

- [Transfer orders](./ordres-de-transfert.md)
- [Return notices](./avis-de-retour.md)
- [Tasks](./taches.md)
- [Dispatch overview](./apercu.md)
