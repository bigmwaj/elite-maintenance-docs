---
sidebar_position: 3
slug: /commissioning/catalogue-and-store-rooms
title: "Catalogue and store rooms"
description: "Declare the units, the store rooms and their bins, the items (instruments, kits, consumables), the tools, the opening stock and the classification."
---

# Catalogue and store rooms

A reprocessing order deals with **instruments**: tools and kits that have a number and sit in a precise place, in a store room, sometimes in a bin. For the platform to track them, you have to describe what they are (the catalogue) and where they are (the store rooms). This page follows the order to respect.

## Before you start

:::note[Required privileges]
Store keeper (`STD-STORE_KEEPER`) or inventory manager (`STD-INVENTORY_MANAGER`): `ITEM_WRITE`, `STORE_ROOM_WRITE`, `TOOL_WRITE`, `ITEM_STOCK_WRITE`, `TOOL_STOCK_WRITE`. The site must already exist (see [Organization and access](./organisation-et-acces.md)).
:::

## 1. The units of measure

Open <span class="ui">Inventory</span> › <span class="ui">Units of Measure</span>. Check that the catalogue contains the units you need (each, box, pair, litre…). A unit code cannot be renamed. See [Units of measure](../instruments-et-stock/unites-de-mesure.md).

## 2. The store rooms

Open <span class="ui">Inventory</span> › <span class="ui">Store Rooms</span>. A store room is a place where instruments are kept: central sterilization, an instrument store room, an intervention room, a cart.

:::info[Hospital (intra-hospital)]
The hospital has **only one active fixed store room**. It serves both as the storage room and as the intervention room: the instruments move between its bins. The platform refuses a second active fixed store room, and the form no longer offers the <span class="ui">Fixed</span> type once that one is taken.
:::

:::info[Reprocessing center]
The center declares its fixed store rooms (one per storage place) and its **mobile store rooms**: carts, delivery vehicles. A mobile store room is a stage between the departure and the arrival of a transfer order; it has no bins. Create one per real vehicle or cart.
:::

1. Click <span class="ui">Add</span>, choose the site, enter the code (generate it with the button to the right of the field, or type your own) and the name.
2. Choose the type: <span class="ui">Fixed</span> or <span class="ui">Mobile</span>. The <span class="ui">Out of stores</span> and <span class="ui">Added to kit</span> types already exist; you do not create them.
3. Save.

A store room's site and code no longer change after creation. Two sites can each have a store room with the same code.

## 3. The bins and locations

On the store room's record, the bins tab (<span class="ui">Bin / Location</span>) lets you <span class="ui">Add Bin / Location</span>. Save the store room first.

A bin can carry two independent flags:

- <span class="ui">Investigation bin</span>: it collects equipment received with a problem (loss, non-conformity). Receiving a transfer order line into such a bin requires an investigation task. See [Incomplete kit or lost instrument](../scenarios/kit-incomplet-ou-instrument-perdu.md).
- <span class="ui">Transfer reception bin</span>: it is offered first when you choose the destination bin of a transfer line.

A single bin is the store room's **default bin**: that is where a reception that names none is put away. It cannot be deleted while it is the default.

:::tip[Store room with or without bins]
If the store room has active bins, the reprocessing notices, the reprocessing orders and the movements must name a bin. If it has none, they name none. Decide this from the start.
:::

See [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md).

## 4. The items

Open <span class="ui">Inventory</span> › <span class="ui">Items</span>. An item is a **kind** of object; there are four types: <span class="ui">Tool</span>, <span class="ui">Kit</span>, <span class="ui">Standard Material</span> (the consumable) and <span class="ui">Standard Service</span>.

### The instruments (Tool type)

Create one item per instrument model (forceps, retractor, scissors…). Check <span class="ui">Manual cleaning recommended</span> for those that do not go into the washer-disinfector: that is what sends them to manual cleaning when the reprocessing order is partitioned. You can also state the qualifications or certifications required of whoever handles them (information only, the platform refuses nothing on that basis).

### The kits (Kit type)

An item of the Kit type is the **definition** of a tray. On its record:

1. In the composition, add each component (a tool or a standard material) with its **quantity** and its **accepted quantity**: the minimum with which the kit remains usable.
2. Choose the **container**: the tool the kit is stored in (the tray, the box). It identifies the kit once disassembled, enters the composition with a quantity of 1, and can no longer change once a physical kit of this item exists.

The composition can also be imported: the <span class="ui">Kit Component</span> tab of the items workbook. See [Kits](../instruments-et-stock/kits.md).

### The consumables (Standard Material type)

Compresses, soaking product, packaging… Specify the unit, and the reorder point if you want to be warned of a low stock. See [Items](../instruments-et-stock/articles.md).

## 5. The tools and the physical kits

The item says what the object is; the **tool** is the real object, with its number (the number is unique per site).

- **A tool.** Two ways: <span class="ui">Inventory</span> › <span class="ui">Tools</span> (direct creation, with a number you type or generate), or the reception of a purchase, which goes through <span class="ui">Tool Intake</span> (a store keeper names each tool received, then posts the line).
- **A physical kit.** It is created in the <span class="ui">Not assembled</span> status. It is then prepared (issue plan, validation, issue) so that its components are in it, then an operator puts it in service (<span class="ui">Operational</span>). The details are in the scenario [Prepare a kit](../scenarios/preparer-un-kit.md).

See [Tools](../instruments-et-stock/outils.md), [Kits](../instruments-et-stock/kits.md) and [Tool intake](../instruments-et-stock/entree-d-outils.md).

## 6. The opening stock

- **The tools and kits** are created in the intended store room: their stock exists from creation.
- **The consumables**: import a stock workbook, or record movements of the <span class="ui">Receipt</span> or <span class="ui">Adjustment</span> type from <span class="ui">Inventory</span> › <span class="ui">Item Stock</span>.
- A consumable's stock can go below zero: the platform does not refuse an issue for lack of recorded stock (operators move what is physically on the shelf); it flags it with the <span class="ui">Negative stock</span> stock level and a notification. Tools, on the other hand, must exist to move.
- A transfer must change the store room or the bin; the <span class="ui">Out of stores</span> and <span class="ui">Added to kit</span> store rooms are never offered in the movement forms.

Cost also follows each stock (method, standard cost): open the stock's record to set it. See [Item stock](../instruments-et-stock/stock-d-articles.md) and [Tool stock](../instruments-et-stock/stock-d-outils.md).

## 7. The classification (optional)

If the facility files its items, assets or employees under systems (instrument family, surgical specialty), create them in <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Classification systems</span>. A record is then classified in its classification tab, and several branches of one system are possible. See [Classification](../administration/classification.md).

## Rules to know

- An item number cannot be renamed, and an item cannot be deleted: you deactivate it.
- A physical kit becomes operational only if each component reaches its accepted quantity, container included.
- A tool or a kit does not move if it is held by a reprocessing order.

## Learn more

- [Reprocessing and dispatch](./retraitement-et-mise-a-disposition.md)
- [The process](./demarche.md)
