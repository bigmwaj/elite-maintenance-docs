---
sidebar_position: 6
slug: /instruments-and-stock/tool-stock
title: "Tool stock (instruments and kits)"
description: "Know which instruments and which kits are in which store room, which are issued, and which are reserved for a period."
---

# Tool stock (instruments and kits)

At 6 a.m., OR 4 must have its three orthopedic surgery trays. How many are left in the sterile store?
Which are already promised to another room this afternoon? **Tool stock** answers. It is the mirror of
[item stock](stock-d-articles.md) for items of type <span class="ui">Tool</span> and
<span class="ui">Kit</span>: same columns, same arithmetic, with the rules specific to instruments.

The menu is <span class="ui">Inventory</span> › <span class="ui">Tool Stock</span>.

:::note[Required privileges]
Store keeper role (`STD-STORE_KEEPER`): `TOOL_STOCK_READ` to view, `TOOL_STOCK_WRITE` to record
movements and set costs.
:::

## Item stock and tool stock: two separate stocks

| | Item stock | Tool stock |
|---|---|---|
| What it contains | Consumables (<span class="ui">Standard Material</span>) | Instruments and kits |
| What is counted | A quantity | **Precise copies**, each with its number |
| Negative stock | **Allowed** | **Forbidden** |
| Receipt | Automatic (reception accepted) | Through the [tool intake request](entree-d-outils.md) |

Each screen refuses the other's item and says so: a tool is not moved in item stock, and
a material is not moved in tool stock.

## A tool balance

A balance's page (**site · store room · item**) shows the <span class="ui">Site</span>, the
<span class="ui">Store Room</span>, the <span class="ui">Item</span> and its name, then:

- <span class="ui">On Hand</span>: the number of copies recorded in this store room;
- <span class="ui">Available Now</span>: what is free **at this moment**;
- <span class="ui">Last Movement</span>.

There is **no "Reserved" field**, because a tool is reserved for a **period**: "how much is
reserved?" has no answer without saying at what moment. The page therefore gives what is free now; the
current reservations are in the <span class="ui">Reservations</span> tab.
There is no reorder point either: you do not buy an instrument because a balance goes down.

The tabs: <span class="ui">Tool</span> (the balance), <span class="ui">Bins and Locations</span>,
<span class="ui">Reservations</span> (with each reservation's period),
<span class="ui">Movements</span> and, for a kit, <span class="ui">Composition</span> (its definition, read-only).
The header buttons: <span class="ui">Costs</span>, <span class="ui">Record Movement</span>
and <span class="ui">Reservation actions</span>.

The balance is kept **per item**, and the "on hand" number is the number of tools actually recorded in
the store room. A tool balance's quantity therefore cannot be adjusted: you register or remove a tool.

## Movements

Click <span class="ui">Record Movement</span>. Only four types are offered:

| Type | What it does | Particulars |
|---|---|---|
| <span class="ui">Issue</span> | The tool leaves the store room (gone to the operating room, in service). | Choose the tools in the table, give the **Out location** and the reference. The tools are then recorded in the site's "Out of stores" store room. |
| <span class="ui">Return</span> | The tool comes back to a store room. | Choose the **issue** it returns: the reference is taken from it, and only the tools issued under that reference are accepted. |
| <span class="ui">Transfer</span> | The tool changes store room or bin. | No reference. |
| <span class="ui">Reservation</span> | Tools are set aside for a period. | See below. |

There is **no "Receipt"** here: a tool is born at its reception, through the tool intake request, or
through the creation of a kit. There is no adjustment either.

The fields: <span class="ui">Site</span> (chosen first), <span class="ui">Movement Type</span>,
the <span class="ui">Item</span>, the origin store room, the destination (with the bin if the store room has any),
the <span class="ui">Ref #</span>, <span class="ui">Notes</span>. The **tools** to move are ticked
in a table: the number of tools ticked **is** the quantity; there is therefore no quantity field
(except for a reservation by quantity).

The same forbidden places as for item stock apply: the "Out of stores" and
"Added to kit" store rooms are not chosen by hand (see [Store rooms and bins](magasins-et-casiers.md)). A
return is not made to a store room of a site other than the tool's.

### What the platform requires of a tool that moves

- **It must exist** and be named: a tool that does not exist or is named twice is refused.
- The tools of one movement must be **of the same item** and **from the same store room**.
- It must **be available**: not already issued, not retired, not not operational in the case of an issue
  (see [Tools](outils.md)).
- A tool **held** by a reprocessing order moves only under that reprocessing order's
  reference (see [Tools](outils.md)).
- A tool **in a kit** moves only through that kit's plan (see [Kits](kits.md)).
- A kit that is not in service cannot be issued; a dismantled kit no longer moves.

Unlike consumables, **tool stock never becomes negative**: you do not issue what does not
exist.

## Tool reservations

An instrument is reserved **for a period**: the tray for room 3, from 7 a.m. to 3 p.m. on Thursday. A
reservation is recorded with the <span class="ui">Reservation</span> type.

1. Choose the site, the <span class="ui">Reservation</span> type, the item, the store room.
2. Give the **period**: <span class="ui">From</span>, <span class="ui">From (time)</span>,
   <span class="ui">To</span>, <span class="ui">To (time)</span>. It is mandatory and cannot
   end before it starts.
3. Type the **reference** (the surgery, the dispatch request).
4. Choose between two forms:
   - a **quantity**: three pairs of forceps are set aside; the store room decides which ones will go out;
   - or tick <span class="ui">Reserve particular tools</span> and tick the tools: the number of tools
     is the quantity, and **only these tools** can be used for this reservation.
5. Click <span class="ui">Record</span>.

A tool reserved by name cannot be reserved twice for the same period. A reservation cannot
name both a quantity and tools.

### Issue against a reservation

In an issue, the <span class="ui">Available reservation</span> field (optional) offers the open reservations
of the store room: choosing one takes over the reference **and the period**, and the issue is accepted only for
tools of that reservation. Leaving "Issue against free stock" issues what is free now.

### Cancel, close, clean up

- <span class="ui">Cancel Reservation</span>: only a reservation where **nothing** has been issued can be
  cancelled. The whole quantity becomes available again.
- <span class="ui">Close Reservation</span>: the rest becomes available again, what has already been issued
  stays recorded.
- <span class="ui">View reserved tools</span> (per row): shows the named tools. A reservation by
  quantity says so: "The crib decides which ones go out".
- The list's <span class="ui">Clean up expired reservations</span> button cancels any reservation whose
  period has elapsed **and against which nothing has been issued**. Those with tools still out stay
  open: it is up to you to close them.

A reservation by quantity that does not find enough available tools is refused ("only X is
available").

## Costs

Same window as for item stock (<span class="ui">Stock costs</span>: <span class="ui">Cost
method</span> — <span class="ui">Last cost</span>, <span class="ui">Standard cost</span>,
<span class="ui">Average cost</span> —, <span class="ui">Standard unit cost</span>, and read-only the
last cost, its date and the average cost). A tool's last cost is set when its intake line is
posted, from its unit price. **A kit has no cost of its own**: the section is not offered. The
average cost is not calculated yet. See the "Costs" section of [Item stock](stock-d-articles.md).

## The ledger

The <span class="ui">Movements</span> tab keeps each movement: date, type, origin and
destination store rooms, the **tools** concerned, the reference, the quantity before and the quantity. It is permanent.

## Create a kit

The list's <span class="ui">Create Kit</span> button opens the same window as on the tool list.
See [Kits](kits.md).

## Learn more

- [Tools](outils.md): a copy's page.
- [Tool intake](entree-d-outils.md): how received tools enter stock.
- [Transfer orders](../mise-a-disposition/ordres-de-transfert.md): the movements of dispatch.
