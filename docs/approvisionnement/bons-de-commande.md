---
sidebar_position: 3
slug: /procurement/purchase-orders
title: "Purchase orders"
description: "Order from a vendor, follow the deliveries and close the order."
---

# Purchase orders

The reprocessing unit needs 200 filters for its washer-disinfectors. The **purchase order** is the
document sent to the vendor: what is ordered, in what quantity, at what price, for delivery to which
store room. It is also the reference against which the dock then checks each delivery.

:::info[As an extension]
Purchasing comes **as an extension** of reprocessing: consumables, instruments and spare parts for the
reprocessing unit and the equipment around it.
:::

## Before you start

:::note[Required privileges]
Buyer (`STD-BUYER`) or Procurement manager (`STD-PROCUREMENT_MANAGER`) role:
`PURCHASE_ORDER_READ` / `PURCHASE_ORDER_WRITE`, and the `PURCHASE_ORDER_STATUS_<STATUS>` privileges for
each status change. Approving a purchase order also requires being able to read items, units of
measure, store rooms, tools, sites and contacts: without one of them, approval stops on a refusal.
:::

## Where a purchase order comes from

- **From an approved purchase request**: the platform creates it in <span class="statut">Draft</span>.
  The record shows "Raised from purchase request" with the link.
- **By hand**: <span class="ui">Procurement</span> › <span class="ui">Purchase Orders</span>, then
  <span class="ui">Create Purchase Order</span>.

## Create a purchase order by hand

1. In **Identification**, choose the **site**, then the number (typed or generated with
   <span class="ui">Generate purchase order number</span>), the vendor and the description.
2. In **Schedule**, enter the order date, the expected delivery date and the priority.
3. In **Destination**, choose the delivery store room.
4. Click <span class="ui">Create Purchase Order</span>, then add the lines.

In the list, <span class="ui">Copy</span> duplicates a purchase order (lines included) under a new
number. The copy is a draft and answers **no purchase request**.

## Lines

In the <span class="ui">Lines</span> tab, <span class="ui">Add Line</span> adds an item, and
<span class="ui">Add several items (a kit adds its components)</span> adds several at once, on the
same rules as for a [purchase request](demandes-d-achat.md) (a kit is replaced by its components,
duplicates are added up, all or nothing).

**Unlike a purchase request, writing a purchase order line consults the catalogue on the spot.** The
platform reads the item again, checks its type and settles the unit; it also computes the quantity in
the **base unit** of the ordered unit's family (for example 5 dozen → 60 units). This base quantity is
what every reception is measured against.

Why? Because a purchase order is closer to the vendor than a request: what it holds will be delivered,
counted and invoiced. The consequences to know:

- **A purchase order line cannot be added while the catalogue is down**, whereas a request line can.
- A line naming an **unknown item, or one of another type**, is refused at entry, with the name of the
  faulty value.
- A line on which a quantity has already been **received** can no longer change item, type or unit,
  nor be deleted.
- A **tool** line is received in whole units: its unit must be a counting unit.

## Statuses

| Status | Meaning | Who moves it |
|---|---|---|
| <span class="statut">Draft</span> | Being prepared. | — (starting state) |
| <span class="statut">Submitted</span> | Sent for approval. | The user who holds the status's privilege. |
| <span class="statut">Rejected</span> | Sent back for correction; can be submitted again. | Same. |
| <span class="statut">Approved</span> | Accepted, ready to be placed with the vendor. | Same. |
| <span class="statut">Ordered</span> | Placed with the vendor; awaiting delivery. | Same. |
| <span class="statut">Partially Received</span> | Part of the goods has arrived. | **The platform**, at each accepted reception. |
| <span class="statut">Received</span> | Everything has arrived. | **The platform.** |
| <span class="statut">Closed</span> | The order is finished. Final. | The user. |
| <span class="statut">Cancelled</span> | The order should not have taken place. Final. | The user. |

```mermaid
stateDiagram-v2
    state "Draft" as Brouillon
    state "Submitted" as Soumise
    state "Approved" as Approuvée
    state "Rejected" as Rejetée
    state "Ordered" as Commandée
    state "Partially Received" as Partiellement_reçue
    state "Received" as Reçue
    state "Closed" as Clôturée
    state "Cancelled" as Annulée
    [*] --> Brouillon
    Brouillon --> Soumise
    Soumise --> Approuvée
    Soumise --> Rejetée
    Rejetée --> Soumise
    Approuvée --> Commandée
    Commandée --> Partiellement_reçue
    Partiellement_reçue --> Reçue
    Partiellement_reçue --> Clôturée
    Reçue --> Clôturée
    Commandée --> Annulée
```

You can also cancel from <span class="statut">Draft</span>, <span class="statut">Submitted</span>,
<span class="statut">Rejected</span> and <span class="statut">Approved</span>.

Cancelling and closing are two different decisions: **cancelling** says the order should not have
taken place; **closing** says it took place and is finished. Closing a purchase order whose remainder
is no longer expected (<span class="statut">Partially Received</span>) is allowed: this is the "short
close". Closing the purchase order also **completes** the purchase request it came from.

## What approval checks

At the moment of approval, the platform checks that the purchase order is ready to go to the vendor:

1. the **site** exists and is filled in;
2. the destination **store room** exists at that site;
3. **each catalogue line** is read again: item, type and unit are compared with the catalogue, and the
   information saved on the line is updated with its answer.

If a check fails, **approval is refused**, the purchase order stays submitted, and the message names
the faulty value: correct it, then submit again.

## Rules to know

- **A purchase order can only be changed while it is** <span class="statut">Draft</span>,
  <span class="statut">Submitted</span> or <span class="statut">Rejected</span>.
- **You cannot cancel a purchase order part of which has already been received**: goods received
  cannot be "un-received". Close it if the remainder is no longer expected.
- **Neither cancel nor close while a reception is still a draft** for this purchase order: first accept
  or cancel the reception, which is a decision about goods someone has in hand.
- **The "received" statuses are not chosen**: they follow from the quantities actually received.
- **The site is fixed at creation**, and the number is unique per site.

## Learn more

- [Purchase requests](demandes-d-achat.md)
- [Receptions](receptions.md): receive the goods.
- [Invoices](factures.md): invoice what was ordered and received.
