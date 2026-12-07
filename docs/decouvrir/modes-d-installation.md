---
sidebar_position: 2
slug: /discover/installation-modes
title: "Hospital or reprocessing center"
description: "The two installation modes of Elite Maintenance and what changes from one to the other."
---

# Hospital or reprocessing center

Elite Maintenance is installed in one of two modes. The mode is chosen **once and for all**, at
installation, by the Elite CSP team: it decides how the store rooms are organized and how equipment
circulates. It cannot be changed afterwards.

## Hospital (intra-hospital)

This is the default mode. The platform serves **a single facility**: the reprocessing unit, the
operating room and the care units are under the same roof.

- **A single active site.** The platform refuses to create a second one while the first is active.
- **A single active fixed store room**, the hospital's central store room. The procedure rooms and
  the areas of the reprocessing unit are its **bins** (its locations); equipment moves from bin to
  bin.
- **Dispatch goes through orders**: when a request is approved, an order is generated, then
  <span class="statut">Planned</span> → <span class="statut">Prepared</span> →
  <span class="statut">Delivered</span>. Each line goes from an origin bin to a destination bin
  (see [Intra-hospital orders](../mise-a-disposition/ordres-intra-hospitaliers.md)).
- A new request is prefilled: the site, you as requester, and the hospital's store room as storage
  and procedure store room.

## Reprocessing center

The platform serves a **center that reprocesses for several facilities** or several sites. Equipment
travels: it leaves a store room, rides in a cart or a vehicle, arrives elsewhere.

- **Several sites and several store rooms**, including **mobile** store rooms — a cart, a delivery
  vehicle — through which equipment passes on the way.
- **Dispatch goes through transfer orders**: a **send** order generated when a request is approved,
  and **return** orders that the dispatcher creates from the facilities' **return notices** (see
  [Transfer orders](../mise-a-disposition/ordres-de-transfert.md)).
- Orders are grouped into **shipments**, which travel on **runs** following **routes**
  (see [Shipments, routes and runs](../mise-a-disposition/groupages-routes-tournees.md)).
- **A received return transfer order automatically opens a reprocessing notice**: the equipment
  coming back has been used.

## What does not change

**Reprocessing**, **inventory**, **maintenance**, **procurement**, **workforce** and
**administration** work the same way in both modes.

| | Hospital | Reprocessing center |
|---|---|---|
| Active sites | only one | several |
| Active fixed store rooms | only one | several |
| Mobile store rooms | — | yes (carts, vehicles) |
| After a request is approved | an **order** | a send **transfer order** |
| Return of equipment | from bin to bin | **return** transfer orders, return notices |
| Transport | — | shipments, routes, runs |
| <span class="ui">Dispatch</span> menu | Requests, Orders, Tasks | Requests, Transfer Orders, Return Notices, Shipments, Routes, Runs, Tasks |

:::note[A "Configuration error" page?]
If, after you sign in, the platform shows a configuration error page, the application and your
facility's server are not installed in the same mode. This is not a rights problem: let your
facility's support know.
:::

## Learn more

- [Key concepts](concepts-cles.md)
- [Dispatch](../mise-a-disposition/apercu.md)
