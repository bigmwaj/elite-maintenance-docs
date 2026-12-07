---
sidebar_position: 2
slug: /reprocessing/notices
title: "Reprocessing notices"
description: "Report that instruments in a store room need reprocessing, attach them to the collecting reprocessing order or close them without action."
---

# Reprocessing notices

In the OR, the morning's surgery is over and the trays are in the return store room. Someone has to let the MDRD know. In the platform, that message is a **reprocessing notice**: it says "the instruments in *this store room* need reprocessing". The MDRD sees it in its list, opens or feeds a reprocessing order, and the notice is attached to it.

A notice is **not** a list of instruments. It names a place (a site, a store room and, if the store room is organized in bins, a bin). The exact instruments are chosen later, in the order.

The menu is <span class="ui">Reprocessing</span> › <span class="ui">Notices</span>.

## Before you start

:::note[Required privileges]
- View: `REPROCESSING_NOTICE_READ`. Issue and change: `REPROCESSING_NOTICE_WRITE`.
- Attach to an order: `REPROCESSING_NOTICE_STATUS_ATTACHED`. Close without action: `REPROCESSING_NOTICE_STATUS_CLOSED`.
- Create an order from a notice: `REPROCESSING_ORDER_WRITE` as well.
- Shipped roles: **Reprocessing requester** (issues, views, closes), **Reprocessing operator** (everything), **Dispatcher** (views and issues).
:::

## Issue a notice by hand

1. Open <span class="ui">Reprocessing</span> › <span class="ui">Notices</span>, then click <span class="ui">Issue a notice</span>.
2. Choose the <span class="ui">Site</span> (your profile's default site is offered) and the <span class="ui">Store Room</span> where the instruments are.
3. If the store room has bins, choose the <span class="ui">Bin / Location</span>: it is then **required**. If the store room has no bins, choose nothing.
4. If needed, fill in the <span class="ui">Origin Ref</span> (for example the room or surgery number) and a <span class="ui">Description</span>.
5. Click <span class="ui">Issue notice</span>.

The notice gets its number, the origin <span class="ui">Standard</span> and the status <span class="statut">Open</span>. The reprocessing notification group is told about it (see [Reports, dashboards and notifications](./rapports-et-indicateurs.md)).

:::tip
You cannot issue a notice for a system store room (the virtual store room or the kits one): no instruments are reprocessed there. The store room must exist at the site and be active.
:::

## The three origins of a notice

| Origin | How the notice is born | Who |
|---|---|---|
| <span class="ui">Standard</span> | Issued by hand, as above. | A person |
| <span class="ui">Dispatch task</span> | From the <span class="ui">Dispatch</span> › <span class="ui">Tasks</span> screen, the <span class="ui">Issue a reprocessing notice</span> action on a task. The notice takes the site and destination store room of the task's order; its origin reference is the order's number followed by the task's number. | A person holding `REPROCESSING_NOTICE_WRITE` |
| <span class="ui">Return transfer order</span> | Automatic: when a **return** transfer order is received, the platform opens a notice for its destination store room. The origin reference is the order's code. | The platform |

:::info[Reprocessing center]
The <span class="ui">Return transfer order</span> origin exists only in a reprocessing center. A facility's instruments come back through a return order; when it is received, the notice is ready without anyone issuing it. See [Transfer orders](../mise-a-disposition/ordres-de-transfert.md). A notice opened this way names no bin: if the store room has bins, add one (the notice can be changed while it is open) before attaching it.
:::

A reception never opens two notices for the same order: if the message is received twice, it is ignored.

## Change a notice

While the notice is <span class="statut">Open</span>, you can change the <span class="ui">Bin / Location</span>, the <span class="ui">Description</span> and the <span class="ui">Origin Ref</span>, then save. The site and the store room are **fixed** when the notice is issued: for another store room, close the notice and issue a new one. The origin reference of a notice that came from a return order is set by the platform.

An attached or closed notice can no longer be changed. The notice also has its <span class="ui">Documents</span> and <span class="ui">Notes</span> tabs.

## Attach notices to the collecting order

Attaching a notice means saying: "these instruments will be handled by the collecting order of this store room". Three ways:

- **From the order** (the most common): open it, <span class="ui">Notices</span> tab, click <span class="ui">Attach notices</span>, tick the store room's open notices, then <span class="ui">Attach</span>. The button exists only while the order is <span class="statut">Collecting</span>.
- **From the notice**: change its status to <span class="statut">Attached</span> (button or <span class="ui">Change status</span> menu, or the list's <span class="ui">Attach or close</span> action).
- **By creating the order from the notice** (below).

## Create an order from a notice

On an <span class="statut">Open</span> notice, click <span class="ui">Create a reprocessing order</span> and confirm. The platform opens a <span class="statut">Collecting</span> order with the notice's site, store room and bin, attaches the notice to it, and takes you there. If an order is already collecting for this store room, the creation is refused and the existing one is named: attach the notice to that one instead.

## Close a notice without action

If the instruments turn out not to need reprocessing (a mistake, a duplicate, instruments already processed another way), change the notice's status to <span class="statut">Closed</span> and **give the reason** (required). Closing is always a human action: **the platform never closes a notice automatically**, even when the order it is attached to is completed.

## Rules to know

- A notice can only be attached to the **collecting** order of the **same site and the same store room**. If there is none, the platform says so, naming the store room: create one.
- If the collecting order names a bin, the notice must name one too before it is attached.
- Bin: a store room with active bins requires a bin of that store room; a store room without bins accepts none.
- Attaching or closing a notice touches no instrument: only the order holds and moves instruments.

## Statuses

| Status | Meaning | Who moves it there |
|---|---|---|
| <span class="statut">Open</span> | The notice is waiting to be handled. The only status in which it can be changed. | Creation |
| <span class="statut">Attached</span> | The notice belongs to an order. | An authorized person, or creating an order from the notice |
| <span class="statut">Closed</span> | The notice is closed without action, with a reason. | An authorized person |

```mermaid
stateDiagram-v2
  state "Open" as Ouvert
  state "Attached" as Rattache
  state "Closed" as Ferme
  [*] --> Ouvert
  Ouvert --> Rattache
  Ouvert --> Ferme
```

These two final statuses lead nowhere: an attached or closed notice stays as it is.

## Print and export

A notice's sheet is printed with the **Reprocessing notice** report (see [Reports, dashboards and notifications](./rapports-et-indicateurs.md)). The list is filtered, searched and exported like every list (see [Lists and search](../prendre-en-main/listes-et-recherche.md)).

## Learn more

- [Reprocessing orders](./prises-en-charge.md)
- [The reprocessing cycle](./apercu.md)
- [Return notices](../mise-a-disposition/avis-de-retour.md), not to be confused with these: they concern dispatch in a reprocessing center.
