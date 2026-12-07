---
sidebar_position: 2
slug: /procurement/purchase-requests
title: "Purchase requests"
description: "Express a purchasing need, approve it, and let the platform turn it into a purchase order."
---

# Purchase requests

The stock of washer-disinfector filters is low, and the reprocessing unit needs a new batch of
containers. The unit head does not place the order themselves: they write a **purchase request**. Once
**approved**, it becomes a purchase order.

:::info[As an extension]
Purchasing comes **as an extension** of reprocessing: it keeps the reprocessing unit stocked with
consumables, instruments and spare parts.
:::

## Before you start

:::note[Required privileges]
Buyer (`STD-BUYER`) or Procurement manager (`STD-PROCUREMENT_MANAGER`) role:
`PURCHASE_REQUEST_READ` / `PURCHASE_REQUEST_WRITE`. Each status change requires its privilege
(`PURCHASE_REQUEST_STATUS_<STATUS>`). See also the read privileges of the services consulted at
approval (items, store rooms, contacts, sites).
:::

You need a site, a [vendor](fournisseurs.md) to be able to approve, and the items of the
[catalogue](../instruments-et-stock/articles.md).

## Write a request

1. Open <span class="ui">Procurement</span> › <span class="ui">Purchase Requests</span>, then click
   <span class="ui">Create Purchase Request</span>.
2. In **Identification**, choose the **site** first, then the number
   (<span class="ui">Generate purchase request number</span> or free entry) and the person making the
   request (<span class="ui">Requested By</span>, a contact).
3. In **Request**, fill in the request date, the <span class="ui">Vendor</span>, the
   <span class="ui">Needed By</span> date, the priority and the description.
4. In **Destination**, choose the <span class="ui">Store Room</span> where the goods must arrive
   (optional: it is a default value that will follow the purchase order, then the reception).
5. Click <span class="ui">Create Purchase Request</span>.

The vendor may stay empty while the request is being written, but it is **required to approve**: it is
approval that creates the purchase order, and a purchase order cannot exist without a vendor.

## Add lines

In the <span class="ui">Lines</span> tab:

- <span class="ui">Add Line</span>: one line at a time. Choose the line type
  (<span class="statut">Standard Material</span>, <span class="statut">Tool</span>,
  <span class="statut">Standard Service</span>, <span class="statut">Material</span> or
  <span class="statut">Service</span>), the item, the quantity, the unit price and the unit.
- <span class="ui">Add several items (a kit adds its components)</span>: choose several catalogue
  items at once.

### Adding a batch from the catalogue

Each item chosen becomes **a line of quantity 1**, of the type matching the item, at the catalogue's
unit price (0 if it has none) and in its unit. Three rules:

- **A kit is never a line**: it is replaced by its **components** (tools and materials, including its
  container), each at the quantity one kit holds. See [Kits](../instruments-et-stock/kits.md).
- **Duplicates are added up**: the same item twice in the selection, or an item already on the
  request, increases the quantity of the existing line.
- **All or nothing**: if an item cannot be found or is inactive, if a kit has no component, or if an
  item cannot be put on a line, **the whole selection is refused** and nothing is added.

A line already **ordered** (taken into a purchase order) can no longer be changed.

Entering a line **asks the other services nothing**: what you type is saved as is, even if the
catalogue is temporarily unreachable. Only the line's own rules are applied: a catalogue line must name
an item and a unit, a "free" line (material or service described in your own terms) names neither.

## Statuses

| Status | Meaning | Who moves it |
|---|---|---|
| <span class="statut">Draft</span> | Being written. | — (starting state) |
| <span class="statut">Submitted</span> | Sent for approval. | The user who holds the status's privilege. |
| <span class="statut">Rejected</span> | Sent back to the requester for correction; it can be submitted again. | Same. |
| <span class="statut">Approved</span> | Accepted; the purchase order has been created. | Same. |
| <span class="statut">In Progress</span> | The purchase order created from it has been approved. | **The platform.** |
| <span class="statut">Completed</span> | The purchase order has been closed. | **The platform.** |
| <span class="statut">Cancelled</span> | Abandoned before approval, or its purchase order was cancelled. | The user, or the platform. |

```mermaid
stateDiagram-v2
    state "Draft" as Brouillon
    state "Submitted" as Soumise
    state "Approved" as Approuvée
    state "Rejected" as Rejetée
    state "Cancelled" as Annulée
    state "In Progress" as En_cours
    state "Completed" as Terminée
    [*] --> Brouillon
    Brouillon --> Soumise
    Soumise --> Approuvée
    Soumise --> Rejetée
    Rejetée --> Soumise
    Brouillon --> Annulée
    Soumise --> Annulée
    Rejetée --> Annulée
    Approuvée --> En_cours
    En_cours --> Terminée
```

Change the status from the <span class="ui">Status</span> tab or with <span class="ui">Change Status</span>
in the list.

## What approval does

Approving a request does more than change its status:

1. The platform **checks the request's references**, which was not done while it was being written:
   the **site** exists, the **requester** is a known contact, the destination **store room** exists at
   that site, and **each catalogue line** matches an existing item. For a line, the **item**, its
   **type** and its **unit** are read again from the catalogue; the information saved on the line is
   **updated** with the catalogue's answer, and the platform notes in the memo how many lines were
   corrected.
2. If a reference is invalid, **approval is refused** and nothing is created. The message names the
   faulty value.
3. Otherwise, a **purchase order** is created **in the Draft status**, with one line per line of the
   request (see [Purchase orders](bons-de-commande.md)).

Why check at approval rather than at entry? So that a buyer can write their request even if the
catalogue is temporarily unavailable. The price to pay: an error (an item withdrawn, a store room
mistyped) only shows up at the moment of approval.

## Rules to know

- **Only a submitted request can be approved.**
- **A vendor** and **a site** are required to approve.
- **The site is fixed at creation.**
- **A request can only be changed while it is** <span class="statut">Draft</span>,
  <span class="statut">Submitted</span> or <span class="statut">Rejected</span>. Once approved, its
  follow-up is read on its purchase order: cancelling it goes through cancelling the purchase order.
- The <span class="ui">Copy</span> button (list) duplicates a request, lines included, under a new
  number, in the <span class="statut">Draft</span> status.

## Learn more

- [Purchase orders](bons-de-commande.md)
- [Vendors](fournisseurs.md)
- Example: [Restocking consumables](../scenarios/reapprovisionner-les-consommables.md)
