---
sidebar_position: 1
slug: /scenarios/from-the-or-to-reprocessing
title: "From the OR to reprocessing"
description: "The complete walkthrough in a hospital, from a finished surgery to the kits' return to the OR."
---

# From the OR to reprocessing

In the operating room, a surgery has just ended. The instruments used, gathered in kits and as loose tools, are dirty: they must go to the MDRD, be reprocessed, then come back to the OR for the next procedure. This walkthrough follows the complete cycle in a hospital.

:::info[Hospital (intra-hospital)]
This scenario assumes a single site and a single active fixed store room. For a reprocessing center, see [The return from a facility](./centre-retour-d-un-etablissement.md).
:::

## The actors

- **The OR head nurse** (`STD-REPROCESSING_REQUESTER`) issues the notice.
- **The MDRD attendant** (`STD-REPROCESSING_OPERATOR`) runs the reprocessing order.
- **The dispatcher** (`STD-DISPATCHER`) approves the dispatch request; **the requester** (`STD-DISPATCH_REQUESTER`) creates it.

```mermaid
flowchart LR
  A[Notice issued] --> B[Reprocessing order]
  B --> C[Collection]
  C --> D[Preparation]
  D --> E[Started]
  E --> F[Completed]
  F --> G[Kits rebuilt]
  G --> H[Request and order]
  H --> I[Delivered to the OR]
```

## 1. The OR issues a notice

1. Open <span class="ui">Reprocessing</span> › <span class="ui">Notices</span> and click <span class="ui">Issue a notice</span>.
2. Choose the site and the **store room** where the dirty instruments are. If this store room has bins, state the bin.
3. Click <span class="ui">Issue notice</span>. The notice is <span class="statut">Open</span>.

The people in the `STD-NOTIF_REPROCESSING` group receive a notification. See [Reprocessing notices](../retraitement/avis.md).

## 2. The operator creates the reprocessing order

1. Open the notice, click <span class="ui">Create a reprocessing order</span> and confirm. The reprocessing order is created <span class="statut">Collecting</span> and the notice is attached to it (status <span class="statut">Attached</span>).
2. Another way: <span class="ui">Reprocessing</span> › <span class="ui">Orders</span> › <span class="ui">New order</span>.

There can be **only one collecting reprocessing order per store room**: the later notices of the same store room are attached to it (<span class="ui">Attach notices</span>, <span class="ui">Notices</span> tab).

## 3. Collection

The reprocessing order has its first group, G1, which gathers what is collected.

1. Choose the <span class="ui">Collection routine</span>: a partition routine, for example reprocessing.
2. In the <span class="ui">Groups and instruments</span> tab, click <span class="ui">Add an instrument</span>, or <span class="ui">Add all instruments of the current location</span>.
3. Check the kits and the loose tools, then click <span class="ui">Add the selection</span>.

:::warning[What the platform refuses]
- An instrument is in **only one unfinished reprocessing order** at a time.
- A kit without its container is refused.
- A kit in service (assembled and operational) that enters reprocessing becomes <span class="statut">Not operational</span> and stays so.
:::

As soon as an instrument is added, it is **held**: any movement of this tool that does not come from the reprocessing order is refused, until completion or removal.

## 4. Preparation

1. When everything is collected, move the reprocessing order to <span class="statut">In preparation</span> (the status change button of the list or the record). It needs at least one instrument and the collection routine.
2. If the collection routine splits on manual cleaning, the group's assembled kits are **disassembled**: their tools (except the container) go into the kit's bin, the consumables return to stock, the kit becomes <span class="statut">Disassembled</span>.
3. G1 is **partitioned**: sub-groups are created according to the routine's values (for example manual cleaning or machine cleaning), each with its routine.

While they are pending, you can move an instrument from one group to another by dragging it onto the group you want (hint: <span class="ui">Drag an instrument onto another pending group to move it.</span>).

## 5. The start

Move the reprocessing order to <span class="statut">Started</span>. The `RPR-ORDER-START` notification goes to the notification group.

## 6. The routines: soaking, washing

Each group follows its routine, operation by operation, strictly in order. On each group, the list of <span class="ui">Operations</span> is a stepper: <span class="ui">Done</span>, <span class="ui">Current</span>, <span class="ui">Upcoming</span>.

- For a standard operation, click <span class="ui">Mark done</span>: the platform records who and when.
- For a <span class="ui">Move</span>, click <span class="ui">Move group</span>, choose the destination store room (and bin): a transfer is recorded for each instrument.
- For a <span class="ui">Disassembly</span>, click <span class="ui">Disassemble kits</span>.

When the last operation is done, the group moves to <span class="statut">Done</span>. See [Groups and execution](../retraitement/groupes-et-execution.md).

:::tip[An incident?]
An instrument is missing, a forceps is damaged: open a follow-up task on the reprocessing order. See [Incomplete kit or lost instrument](./kit-incomplet-ou-instrument-perdu.md).
:::

## 7. Completion

1. When every group is done, move the reprocessing order to <span class="statut">Completed</span> (notification `RPR-ORDER-COMPLETE`): the holds are released.
2. Settle the follow-up tasks: they prevent **closing** as long as they are not done or cancelled.
3. Move the reprocessing order to <span class="statut">Closed</span>.

## 8. Rebuilding the kits

The disassembled kits are not ready. Follow [Prepare a kit](./preparer-un-kit.md) for each one: plan, validation, issue, putting in service. The kit becomes <span class="statut">Operational</span> again.

## 9. Returning to the OR

1. The requester opens <span class="ui">Dispatch</span> › <span class="ui">Requests</span> and creates a request. The site, the requester and the fixed store room are prefilled. Add the lines (kits, tools, consumables) and submit it.
2. The dispatcher, from the <span class="ui">Reservations</span> tab, reserves the stock, then **approves** the request. On approval, the platform generates the order.
3. The order (<span class="ui">Dispatch</span> › <span class="ui">Orders</span>) is <span class="statut">Planned</span>. On each line, choose the real tool (with the list button) and the origin bin; before delivery, the destination bin.
4. Move the order to <span class="statut">Prepared</span>, then to <span class="statut">Delivered</span>: the instruments are in their destination bin, the request is <span class="statut">Completed</span>.

See [Requests](../mise-a-disposition/demandes.md) and [Intra-hospital orders](../mise-a-disposition/ordres-intra-hospitaliers.md).

## Learn more

- [Reprocessing overview](../retraitement/apercu.md)
- [Routines](../retraitement/gammes.md)
- [Reports and indicators](../retraitement/rapports-et-indicateurs.md)
