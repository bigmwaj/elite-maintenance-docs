---
sidebar_position: 4
slug: /procurement/receptions
title: "Receptions"
description: "Record a delivery against a purchase order, credit the stock and open the tool intake."
---

# Receptions

The vendor's truck is at the dock: boxes of filters, containers, two new tools. The store keeper must
say **what arrived**, **in what quantity**, and **where it goes**. The **reception** is the record
that logs the delivery against the purchase order, then updates the stock.

:::info[As an extension]
Purchasing comes **as an extension** of reprocessing. The reception is the point where what was
bought for the reprocessing unit enters the [stock](../instruments-et-stock/stock-d-articles.md).
:::

## Before you start

:::note[Required privileges]
Store keeper role (`STD-STORE_KEEPER`): `RECEPTION_READ` / `RECEPTION_WRITE` and
`RECEPTION_STATUS_<STATUS>` to accept or cancel. The reception consults the inventory (store rooms,
bins, units): you need read access to it.
:::

**Only a purchase order waiting for goods accepts a reception**: it must be
<span class="statut">Ordered</span> or <span class="statut">Partially Received</span>. Before
<span class="statut">Ordered</span>, nothing has been placed with the vendor; after
<span class="statut">Received</span>, <span class="statut">Closed</span> or
<span class="statut">Cancelled</span>, the order is finished: a late delivery is a new purchase order.
The list of purchase orders offered holds only the first two statuses; if it is empty, the screen
tells you that a purchase order must first be marked <span class="statut">Ordered</span>.

## Record a delivery

1. Open <span class="ui">Procurement</span> › <span class="ui">Receptions</span>, then click
   <span class="ui">Record Reception</span>.
2. In **Identification**, choose the **purchase order**: the site and the vendor follow from it.
   Type or generate the reception number.
3. In **Reception**, fill in **Received By** (a contact or a name), **Received Date**,
   **Delivery Slip No.** and **Delivered By**.
4. Click <span class="ui">Record Reception</span>: it is saved in the
   <span class="statut">Draft</span> status.
5. Open the <span class="ui">Received Lines</span> tab. The purchase order's lines are split into
   **Materials**, **Services** and **Tools** sub-tabs. For each line that arrives, enter the quantity
   in <span class="ui">Receive Now</span>, then, for stocked lines, the
   <span class="ui">Store Room</span> and, if applicable, the <span class="ui">Bin / Location</span>.
6. Save the lines: they are kept in the draft.
7. When the delivery has been checked, move the reception to <span class="statut">Received</span> from
   the <span class="ui">Status</span> tab: this is the step that **accepts** the delivery.

A draft changes **nothing** on the purchase order or in the stock: only acceptance does.

## Units and base quantity

For each line, the screen shows the **ordered** quantity, the **remaining** quantity, and the
<span class="ui">Receive Unit</span> column. You can receive in **another unit of the same family** as
the line's (the order was in dozens, the box arrives by the unit).

- The platform **converts** to the line's **base unit**: everything is measured in this unit,
  including the reception ceiling. The screen shows the equivalence (for example "5 DZ ≈ 60 EA").
- What you typed is **kept as is** on the reception, with its unit.
- A unit of another family is refused, not converted.
- A **service** is always counted in the counting unit: there is no choice.
- A **tool** is received in **whole units**.

## Destination checked

For each stocked line, the platform **checks the store room** (and the bin when one is given)
**when the line is saved**, with the inventory: a store room or bin that does not exist is refused
right away, and not at acceptance, when it would be too late for the operator to correct it.

- The store room must be one of the reception's **site**.
- A **free material** (described in your own terms, without an item) is stocked nowhere: it has
  neither store room nor bin.
- In a store room that has active bins, the bin is required when the stock is recorded.

:::warning[Inventory unavailable]
Because the destination is checked, **a delivery cannot be entered while the inventory is down**. If
that happens, wait or note the delivery on paper.
:::

## What acceptance does

When the reception moves to <span class="statut">Received</span>:

1. The **received quantities** are added to each line of the purchase order, which moves to
   <span class="statut">Partially Received</span> or <span class="statut">Received</span>.
2. The **material stock is credited** automatically in each line's store room (and bin), with the
   last purchase cost. This update is made by the platform, a few moments after acceptance.
3. For **tool** lines, **no tool is created**: a **tool intake request** is opened, with one line per
   tool line. A store keeper then names each tool (number, serial, bin) and posts it. See
   [Tool intake](../instruments-et-stock/entree-d-outils.md).
4. Services credit no stock.

## Statuses

| Status | Meaning | Who moves it |
|---|---|---|
| <span class="statut">Draft</span> | The delivery is being entered; nothing is counted yet. | — (starting state) |
| <span class="statut">Received</span> | Delivery accepted; the purchase order and the stock are updated. Final. | The user who holds the privilege. |
| <span class="statut">Cancelled</span> | Reception abandoned. Final. | Same. |

## Rules to know

- **No reception beyond the remainder**: a quantity exceeding what remains to be received is refused.
- **A line can only be changed while the reception is a draft**, as can the **received date**.
- **A reception's site is its purchase order's**, and each line's is the reception's: a delivery is
  not split between two sites. That takes two receptions.
- If some lines are not ready to be received (a missing store room, for example), the screen lists
  them so you can complete them.

## Learn more

- [Purchase orders](bons-de-commande.md)
- [Tool intake](../instruments-et-stock/entree-d-outils.md): name and post the tools received.
- [Item stock](../instruments-et-stock/stock-d-articles.md)
- [Invoices](factures.md)
