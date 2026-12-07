---
sidebar_position: 2
slug: /instruments-and-stock/store-rooms-and-bins
title: "Store rooms and bins"
description: "Describe the places where the hospital stores its instruments, its kits and its consumables, and the bins they contain."
---

# Store rooms and bins

A pair of forceps is "available" only if you know where it is. At the hospital, clean instruments
rest in the MDRD's sterile store, consumables in the OR stock room, case carts in
their room. The platform reproduces this geography with **store rooms** (the rooms) and **bins**
(the racks, shelves or drawers inside them).

The menu is <span class="ui">Inventory</span> › <span class="ui">Store Rooms</span>.

:::note[Required privileges]
Inventory manager role (`STD-INVENTORY_MANAGER`) or Store keeper role (`STD-STORE_KEEPER`):
`STORE_ROOM_READ` to view, `STORE_ROOM_WRITE` to create and edit.
:::

## Store room types

| Type | Meaning |
|---|---|
| <span class="ui">Fixed</span> | A room of the hospital: sterile store, stock room, pharmacy, storage room. |
| <span class="ui">Mobile</span> | A cart or a vehicle that carries equipment (transport cart, delivery truck). |
| <span class="ui">Out of stores</span> | The "virtual" place where tools that have **left** a store room are recorded, for example gone to surgery. |
| <span class="ui">Added to kit</span> | The "virtual" place where **the content of kits** is recorded: what is in a tray is no longer in the sterile store. |

The type is chosen at creation and **never changes**.

The last two types belong to the platform. They are **never offered** in the movement
windows: only the platform's operations (issuing a tool, returning a tool, composing a kit)
write to them. A movement naming one of them is refused.

:::info[Hospital (intra-hospital)]
In a hospital, there is **only one active fixed store room**. As long as it exists, the
<span class="ui">Fixed</span> type is no longer offered on the creation form and the platform refuses to create
a second one. This fixed store room serves both as a warehouse and as the place of intervention: see
[Installation modes](../decouvrir/modes-d-installation.md).
:::

:::info[Reprocessing center]
A reprocessing center can have several fixed store rooms, and uses
<span class="ui">Mobile</span> store rooms for its carts and vehicles.
:::

## The store rooms the platform opens by itself

When a **site** is created (see [Organization and sites](../administration/organisation-et-sites.md)), the
platform automatically opens, if the site does not already have them:

- an <span class="ui">Out of stores</span> store room, code `OUT`;
- an <span class="ui">Added to kit</span> store room, code `KIT`.

They can neither be deactivated nor duplicated: **a site has only one of each**. Without them, the site's tools
could be neither issued nor returned, and no kit could be prepared there. If a site created
before these rules has none, you can create one by hand with the corresponding type.

## Create a store room

1. Click <span class="ui">Add Store Room</span>.
2. In the <span class="ui">Identification</span> block, choose the <span class="ui">Site</span>.
   **The site comes first**: it is part of the store room's key.
3. Type the code in the <span class="ui">Store Room</span> field, or click the generate button
   (disabled until the site is chosen). The code is numbered **per site**: `ARS01` can exist
   at site A and at site B.
4. Type the <span class="ui">Name</span> and, if useful, the <span class="ui">Description</span>.
5. In the <span class="ui">Storage</span> block, choose the <span class="ui">Type</span>.
6. Click <span class="ui">Create Store Room</span>.

The code, the site and the type are **frozen** after creation: a store room belongs permanently to its
site. To correct a mistake, deactivate the store room (delete action of the list) and create another one.

### Store rooms on other screens

Almost everything in the platform names a store room by the pair **site + code**: an order, a stock
movement, a dispatch request. A stock transfer never crosses two sites; between
two sites, you issue the equipment and then receive it.

## Bins (Bin / Location)

A store room can be divided into **bins**, labelled <span class="ui">Bin / Location</span> on screen:
a shelf, a drawer, a rack. Open the store room, <span class="ui">Bins and Locations</span> tab
(the store room must be saved first).

1. Click <span class="ui">Add Bin / Location</span>.
2. Type the <span class="ui">Code</span> (unique within the store room, frozen afterwards), the
   <span class="ui">Name</span> and the <span class="ui">Description</span>.
3. If needed, tick one or both of the two flags below.
4. Save (floppy disk icon).

Deactivating a bin (trash can) does not delete it.

### A bin's two flags

They are **independent**: a bin can have one, the other or both.

| Flag | Meaning at the hospital |
|---|---|
| <span class="ui">Investigation bin</span> | This bin receives equipment that arrived with a problem (loss, non-conformity, missing instrument). Receiving a transfer order line into such a bin requires an investigation task. |
| <span class="ui">Transfer reception bin</span> | This bin is the usual place where what a transfer order delivers is put down. The choice of a line's destination bin offers it first, with a marker. |

Nothing is prefilled: the operator always chooses. See
[Transfer orders](../mise-a-disposition/ordres-de-transfert.md).

### The default bin

As soon as a store room has bins, a <span class="ui">Default Bin / Location</span> field appears
on its page: it is where a reception that names no bin is stored. The first bin created becomes
the default. A default bin **cannot be deactivated**: choose another default first. An
inactive bin cannot be the default.

### If the store room has bins, you must name one

This is the rule that explains many refusals:

- in a store room **that has active bins**, a stock movement must **name the bin**;
- in a store room **without bins** (a cart, a vehicle), the movement names no bin.

## Import store rooms and bins

The import button of the <span class="ui">Store Rooms</span> list loads a workbook with two tabs
(`StoreRoom`, then `Bin`). The bin columns are: site, store room, code, name, description,
investigation, transfer reception. See [Export, print, import](../prendre-en-main/export-impression-import.md).

## Rules to know

| What the platform refuses | Why |
|---|---|
| A second active fixed store room in a hospital. | A hospital has a single fixed warehouse. |
| A store room code already used at the same site. | The code is unique per site. |
| Moving a store room to another site. | The site is part of its identity. |
| Deactivating the "Out of stores" or "Added to kit" store room. | The platform depends on them to issue tools and compose kits. |
| Deactivating the default bin. | A reception without a bin must always know where to be stored. |

## Learn more

- [Item stock](stock-d-articles.md) and [Tool stock](stock-d-outils.md): what the store rooms contain.
- [Tool intake](entree-d-outils.md): where received tools are stored.
- [Go-live: catalogue and store rooms](../mise-en-service/catalogue-et-magasins.md).
