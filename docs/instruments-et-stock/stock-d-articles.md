---
sidebar_position: 5
slug: /instruments-and-stock/item-stock
title: "Item stock (consumables)"
description: "Track the consumables of the MDRD and the OR: balances per store room and bin, movements, negative stock, thresholds and costs."
---

# Item stock (consumables)

Sterile drapes, gauze, sterilization pouches, cycle indicators: the MDRD never runs out of them,
until the day a cart leaves without them. **Item stock** answers "how many are left, where, and what has moved?"
for items of type <span class="ui">Standard Material</span>. Instruments are tracked in
[tool stock](stock-d-outils.md).

The menu is <span class="ui">Inventory</span> › <span class="ui">Item Stock</span>.

:::note[Required privileges]
Store keeper role (`STD-STORE_KEEPER`): `ITEM_STOCK_READ` to view, `ITEM_STOCK_WRITE` to record
movements and set costs. Inventory manager (`STD-INVENTORY_MANAGER`): viewing.
:::

## The balance: one item, in one store room

A **balance** is the quantity of an item in a store room of a site. Its key reads in the page header:
<span class="ui">Site</span> · <span class="ui">Store Room</span> · <span class="ui">Item Number</span>.

A balance's page shows:

| Field | Meaning |
|---|---|
| <span class="ui">On Hand</span> | The quantity physically recorded. |
| <span class="ui">Reserved</span> | The quantity set aside for an intervention. |
| <span class="ui">Available</span> | On hand less reserved: what can still be promised. |
| <span class="ui">Reorder At</span> | The reorder point. |
| <span class="ui">Reorder Quantity</span> | The usual replenishment quantity. |
| <span class="ui">Last Movement</span> | The date of the last movement. |

A state indicator sums up the situation:

| State | Meaning |
|---|---|
| <span class="statut">In stock</span> | All is well. |
| <span class="statut">Below reorder point</span> | The stock is at the threshold or below: it is time to replenish. |
| <span class="statut">Negative stock</span> | The recorded stock is **below zero**: see below. |

The list can be filtered by these states and by the negative level.

The page's tabs: <span class="ui">Item</span> (the balance), <span class="ui">Bins and Locations</span>
(the split by bin), <span class="ui">Reservations</span> and <span class="ui">Movements</span>.

## Record a movement

Click <span class="ui">Record Movement</span> in the list, or the movement icon on a
balance's page (the type is then preselected). Choose the <span class="ui">Site</span> first: the
store rooms offered depend on it.

| Movement type | What it does | What it asks for |
|---|---|---|
| <span class="ui">Receipt</span> | Adds stock. | Destination store room, reference. |
| <span class="ui">Issue</span> | Removes stock (gone to the OR, used). | Origin store room, **Out location** (where the equipment goes), reference. |
| <span class="ui">Transfer</span> | Moves stock between two store rooms or bins. | Origin **and** destination. No reference. |
| <span class="ui">Adjustment</span> | Corrects the quantity after a stock count. | Destination, mandatory **Notes**: why the quantity is corrected. |
| <span class="ui">Return</span> | Puts back in stock what was issued. | A recent issue to return. |
| <span class="ui">Reservation</span> | Sets a quantity aside, without removing it. | Store room, reference. No bin. |

The common fields: <span class="ui">Item</span>, <span class="ui">Ref #</span>,
<span class="ui">Quantity</span> and <span class="ui">Unit of Measure</span> (the units of the item's
family; the quantity is converted into the stock unit and the movement keeps a trace of what was
entered: "Entered as…").

In a store room **that has bins**, the window also asks for the <span class="ui">From Bin / Location</span>
and/or <span class="ui">To Bin / Location</span>. In a store room without bins (a cart), they
do not appear.

**The reference** is what links the movement to a reason: a work order, a dispatch
request, an order. It is mandatory everywhere except for an adjustment and a transfer.

### Issue against a reservation

If the item is reserved in the chosen store room, the window offers an
<span class="ui">Available reservation</span>. Choosing it fills in the reference and **releases the reservation** as
the issue proceeds. Leaving "Issue against free stock" issues what is not reserved.

### Return

A return can name only what an issue **still has out**: choose the
<span class="ui">Issue being returned</span> among the site's recent issues; the reference is taken from this
choice and the quantity is capped at what is still out (the window shows it).

### A transfer must change something

A transfer must change **the store room or the bin**: an identical origin and destination are refused
("a transfer must change the store room or the bin / location"). Changing bin within the same store room
is allowed: that is how a re-shelving is recorded. A transfer **does not cross two sites**: between
two sites, you issue the equipment, then receive it.

The <span class="ui">Out of stores</span> and <span class="ui">Added to kit</span> store rooms are never
offered: see [Store rooms and bins](magasins-et-casiers.md).

### Receptions credit the stock by themselves

When a [reception](../approvisionnement/receptions.md) is accepted, its **material** lines are
credited automatically in the store room and bin given (or the default bin). Tool lines,
for their part, open a [tool intake request](entree-d-outils.md). This operation is idempotent: the
same delivery is never credited twice.

### Cancel or close a reservation

The page's <span class="ui">Reservation actions</span> menu offers:

| Action | When | Effect |
|---|---|---|
| <span class="ui">Cancel a reservation</span> | A reservation with **no** issue at all. | The whole quantity becomes available again. |
| <span class="ui">Close a reservation</span> | A reservation already partly issued. | The rest becomes available again; what was issued stays recorded. |

The <span class="ui">Reservations</span> tab lists the balance's reservations, each with its actions, including
<span class="ui">Issue against this reservation</span>. The reservations screen (the list's
<span class="ui">Reservations</span> button) shows them for all items. These reservations
are most often made by dispatch (see [Requests](../mise-a-disposition/demandes.md)).

## Negative stock: allowed for consumables

At the hospital, you take what is on the shelf. If the system believes there are zero left when there are some,
refusing the issue would block the work over a data-entry error. The platform **therefore refuses no
reservation, issue or transfer of material for lack of recorded stock**: the balance can go below
zero and the availability become negative.

So that this does not go unnoticed, it is flagged three times:

- the <span class="statut">Negative stock</span> state on the list and the page (filter <span class="ui">Negative
  stock</span> / <span class="ui">Negative</span> / <span class="ui">Not negative</span>);
- an indicator on the store rooms dashboard (the number of negative balances);
- a **notification** "Negative stock: item in store room", sent **only once** when a
  movement takes a balance from zero (or more) to below zero. It invites you to **count and correct
  the balance**: material was issued without the system knowing it was there.

The correction is made by an **adjustment** with its reason. (This is true for material only: a
[tool](stock-d-outils.md) must exist to be moved.)

## The reorder threshold

When a movement takes the balance **below its reorder point**, the notification "Low stock: item
in store room" is sent, with the stock, the threshold and the replenishment quantity, to invite you to
raise a [purchase request](../approvisionnement/demandes-d-achat.md). Both notifications go to the members
of the `STD-NOTIF_STOCK_ALERTS` group (and to the administrators). See [Notifications](../prendre-en-main/notifications.md).

A balance **without a reorder point** is never flagged "below the threshold".

:::warning
The <span class="ui">Reorder At</span> and <span class="ui">Reorder Quantity</span> fields are
**shown** on the page but **no screen lets you enter them** to date. They come from the
go-live data. See [Go-live: catalogue and store rooms](../mise-en-service/catalogue-et-magasins.md).
:::

## Costs

The page's <span class="ui">Costs</span> icon (banknotes) opens the <span class="ui">Stock
costs</span> window:

| Field | Who sets it | Meaning |
|---|---|---|
| <span class="ui">Cost method</span> | The operator | <span class="ui">Last cost</span>, <span class="ui">Standard cost</span> or <span class="ui">Average cost</span>. Any method can be chosen at any time. |
| <span class="ui">Standard unit cost</span> | The operator | A reference cost, never negative. |
| <span class="ui">Last unit cost</span> and its date | The system | Set at each material reception, converted **into the stock unit** (an order's price is per ordered unit). |
| <span class="ui">Average unit cost</span> | The system | **Not calculated yet**: the box stays empty for now. |

All costs are expressed **per stock unit of the item**. A reception in a unit other than the
stock's is converted; if the units are not of the same family, the last cost is not changed.

## The ledger: the Movements tab

Each movement leaves a permanent row: <span class="ui">Recorded At</span>, type, origin and destination
store rooms, reference, quantity **before** and quantity. The columns can be filtered. This ledger is read,
not corrected: a mistake is corrected by a reverse movement or an adjustment.

## Rules to know

| What the platform refuses | Why |
|---|---|
| An item of type Service or Tool in item stock. | A service has no stock; a tool is tracked individually. |
| An adjustment without a reason. | It overwrites a counted figure: the reason must stay written. |
| An adjustment below what the bins already contain. | The total cannot be less than the sum of the bins. |
| A movement without a bin in a store room that has bins. | The material sits on a bin. |
| A reservation of a specific bin. | A reservation covers the whole store room. |
| A return beyond what was issued. | You only return what is out. |
| A cost of its own for a kit. | Its cost is that of its components. |

## Learn more

- [Store rooms and bins](magasins-et-casiers.md), [Units of measure](unites-de-mesure.md).
- [Tool stock](stock-d-outils.md): the mirror for instruments.
- [Replenish consumables](../scenarios/reapprovisionner-les-consommables.md).
