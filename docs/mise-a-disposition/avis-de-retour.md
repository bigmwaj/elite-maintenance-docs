---
sidebar_position: 5
slug: /dispatch/return-notices
title: "Return notices"
description: "Tell the reprocessing center that instruments can be collected in a store room, then turn it into a return order."
---

# Return notices

A surgery has just ended. The instruments used are waiting in the OR store room. For the reprocessing
center to come and collect them, someone has to say so: that is the role of the **return notice**. It
is deliberately **short** — the OR team has no time to lose: it says **where** instruments can be
collected, and nothing more.

:::info[Reprocessing center]
Return notices exist only in installations **in a reprocessing center**. Do not confuse them with
[reprocessing notices](../retraitement/avis.md), which open the reprocessing order for the
instruments at the MDRD.
:::

Notices are in <span class="ui">Dispatch</span> ›
<span class="ui">Return Notices</span>.

## Before you start

- The **store room** where the instruments are waiting must exist, with its bins if it has any. See
  [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md).

:::note[Required privileges]
- Create, edit, close and attach a notice: Requester or Dispatcher (`RETURN_NOTICE_WRITE`).
- Create a return order from a notice: Dispatcher (`TRANSFER_ORDER_WRITE` as well).
:::

## Create a notice

1. Open <span class="ui">Return Notices</span> and click <span class="ui">New return notice</span>.
2. Choose the <span class="ui">Site</span> (your default site is suggested) and the
   <span class="ui">Store Room</span> where the instruments can be collected.
3. Enter a <span class="ui">Return Notice Number</span> or click the generate icon (you must have
   chosen the site first: numbers are counted per site).
4. If the store room has bins, choose the <span class="ui">Bin / Location</span> where the instruments
   are. See the rule below.
5. Optional: add a <span class="ui">Description</span> (1,000 characters at most).
6. Click <span class="ui">Create the notice</span>.

The **site, the store room and the number are fixed at creation**. A notice has no documents, no
notes and no status history.

### The bin rule

| The store room… | The bin is… |
|---|---|
| has active bins | **required**, and must be an active bin of that store room. |
| has no bins | **not allowed**. |

The platform says why: "Store room … has bins: a bin is required", or "Store room … has no bins: bin …
cannot be given".

## The statuses

```mermaid
stateDiagram-v2
  [*] --> Open
  Open --> Attached
  Open --> Closed
  Attached --> Open
```

| Status | Meaning | How it is reached |
|---|---|---|
| <span class="statut">Open</span> | Instruments are waiting to be collected. | Creation, or detaching from an order. |
| <span class="statut">Attached</span> | A return order has taken the notice on. | Creating an order from the notice, or attaching. |
| <span class="statut">Closed</span> | The notice is closed without an order. | <span class="ui">Close the notice</span>. |

**Only an open notice can be edited, attached or closed.** While it is open, the bin and the
description remain editable.

## Turn it into a return order

From an **open** notice, the actions are in the record header (and in the options menu):

- **<span class="ui">Create a return order</span>**: a window takes the notice's site and store room
  (fixed), asks for the destination store room and the planned dates, then creates the order and
  **attaches the notice to it**. The order opens. The button is greyed out if you are not allowed to
  write transfer orders.
- **<span class="ui">Attach to a return order</span>**: the list shows the **planned return orders
  that collect in this store room**. Choose one: the notice is attached to it.
- **<span class="ui">Close the notice</span>**: after confirmation, the notice is closed. It "will no
  longer be offered for a return order".

An attached notice shows the **return order** (<span class="ui">Return order</span>) with a link.

From the **return order**, the <span class="ui">Return notices</span> tab also lets you
<span class="ui">Attach notices</span> that are open in the order's origin store room, or
<span class="ui">Detach the notice</span> (it becomes open again). Attaching and detaching are done
while the order is planned.

### Several notices, one order

A return order can carry **several notices**, or **none**. All the notices of one order must concern
**the same store room**, which is the order's origin store room: the platform refuses a notice from
another store room.

What follows is in [Transfer orders](./ordres-de-transfert.md): the return order is prepared, leaves
with the vehicle, then is received at the MDRD.

## Rules to know

- A closed notice does not come back: create a new one if needed.
- The notice moves no stock: only the return order does.

## Learn more

- [Transfer orders](./ordres-de-transfert.md)
- [Shipments, routes and runs](./groupages-routes-tournees.md)
- [Reprocessing notices](../retraitement/avis.md)
