---
sidebar_position: 3
slug: /discover/key-concepts
title: "Key concepts"
description: "Site, store room, bin, item, tool, kit, container, stock, reservation, hold, status and code — the platform's vocabulary."
---

# Key concepts

About ten concepts come up on every screen. Understanding them once makes the rest of the
documentation — and of the application — much simpler. The [Glossary](../glossaire.md) lists them
all in alphabetical order.

## Where things are

### The site

A **site** is a facility: a hospital, or a location of a reprocessing center. Almost everything
belongs to a site — a store room, a tool, a reprocessing order, a request — and that site no longer
changes once the record is created. Each user has a **default site**, which forms suggest
automatically. In [hospital mode](modes-d-installation.md), there is only one active site.

### The store room

A **store room** is a place where equipment is kept. There are four types:

| Type | What it is for |
|---|---|
| <span class="statut">Fixed</span> | A storage place: the central store room, the reprocessing unit, an operating room. |
| <span class="statut">Mobile</span> | A cart or a vehicle: equipment passes through it during transport (reprocessing center). |
| <span class="statut">Out of stores</span> | Where what leaves the stock goes (consumed, handed over). Opened automatically by the platform for each site. |
| <span class="statut">Added to kit</span> | Where what is inside a kit is held, for accounting purposes. Opened automatically for each site. |

The last two belong to the platform: they are never offered in the movements you make by hand.

### The bin (location)

A **bin** — the screen says "Bin / Location" — is a precise place in a store room: a shelf, a room,
an area of the reprocessing unit, a tray. A store room may have bins or not. When it has some, each
stock movement says which bin the equipment leaves from and which bin it arrives in. See
[Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md).

## What is stored

### The item

An **item** is a catalogue entry: what a thing is, not the thing itself. It has a **type**:

- <span class="statut">Standard Material</span> — a consumable: gauze, pouches, soaking product. It
  is counted in quantity.
- <span class="statut">Tool</span> — an instrument model: "Kocher forceps 14 cm". Each physical
  specimen is a **tool**.
- <span class="statut">Kit</span> — a kit model: its **composition** (which tools, which
  consumables, in what quantity) and its **container**.
- <span class="statut">Standard Service</span> — a service that is purchased; it is never in
  stock.

See [Items](../instruments-et-stock/articles.md).

### The tool

A **tool** is a physical instrument, identified by its **tool number**, unique within its site.
It is of an item of type Tool, sits in a store room (and a bin), and has a status:
<span class="statut">Operational</span>, <span class="statut">Not operational</span>… See
[Tools](../instruments-et-stock/outils.md).

### The kit and its container

A physical **kit** is also a tool, of an item of type Kit: it has its own number. It **contains**
tools and consumables, and it is stored in a **container** — the box or the tray, itself a tool. The
container is what identifies a kit, even disassembled: **a kit without its container is an anomaly**
that reprocessing refuses. A kit has its own statuses —
<span class="statut">Not assembled</span>, <span class="statut">Assembled</span>,
<span class="statut">Operational</span>, <span class="statut">Not operational</span>,
<span class="statut">Disassembled</span>, <span class="statut">Dismantled</span>. See
[Kits](../instruments-et-stock/kits.md).

## The stock

### Two stocks

The platform keeps **two stocks** that work the same way:

- **item stock**, for consumables, counted in quantity — it can go negative, because people move
  what is actually on the shelf, and the platform flags it;
- **tool stock**, for tools and kits, where each specimen is named — it can never be negative.

Each **movement** (receipt, issue, transfer, adjustment, return…) is recorded in the stock history,
with its author, its date and its **reference** — the code of the request, the order or the
reprocessing order that caused it. No module "holds" stock of its own: reprocessing and dispatch move
the inventory's stock.

### The reservation

A **reservation** sets stock aside for a future use — for example the kits an operating room request
will take. Reserved stock is no longer available for another request.

### The hold

A **hold** is put on a tool or a kit by a reprocessing order. As long as it lasts, **no movement of
that instrument is accepted**, except those of the reprocessing order itself. This is what guarantees
that an instrument being reprocessed does not go to the operating room by mistake. The hold is lifted
when the reprocessing order is completed or cancelled.

## The life of records

### The status

Most records have a **status** that moves forward along a defined sequence: a reprocessing order
goes from <span class="statut">Collecting</span> to <span class="statut">In preparation</span>,
then <span class="statut">Started</span>, and so on. The <span class="ui">Status</span> tab of a
record page offers only the next statuses that are allowed **and** that your roles authorize. Each
change is kept in the history, with its author, its date and its memo. Some statuses are set by the
platform itself (for example a request becomes <span class="statut">Completed</span> when its
equipment is delivered).

### The code

Each important record has a readable **code** — `RPO000123` for a reprocessing order, `DSR000045`
for a request. A button generates the next number, but you can also type your own. Codes are
**numbered per site**: two sites can each have their own `RPO000001`.

### Who did what

Each record remembers who created it and who last modified it, and when. What the platform does
itself carries a system actor.

## Learn more

- [Roles and profiles](roles-et-profils.md)
- [Getting started](../prendre-en-main/se-reperer.md)
