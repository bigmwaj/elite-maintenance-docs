---
sidebar_position: 5
slug: /reprocessing/follow-up-tasks
title: "Follow-up tasks"
description: "Record and follow up what remains to be settled on a reprocessing order, such as a lost or damaged instrument, with photos and notes, before closing it."
---

# Follow-up tasks

During reprocessing, an instrument may be missing from the count, a forceps may arrive bent, a washer cycle may have been interrupted. The order can go on, but **someone has to answer for it**. A **follow-up task** records that situation on the order, with its description, its photos and its notes, and says whether it is settled.

A follow-up task is attached **to the order**, never to a particular tool. It explains a situation; it **moves nothing** in the inventory. For what to do about a lost instrument, see [Incomplete kit or lost instrument](../scenarios/kit-incomplet-ou-instrument-perdu.md).

## Before you start

:::note[Required privileges]
Follow-up tasks follow the orders' privileges: `REPROCESSING_ORDER_READ` to see them, `REPROCESSING_ORDER_WRITE` to add and change them. Shipped role: **Reprocessing operator**.
:::

## Add a task to an order

1. Open the order, <span class="ui">Follow-up tasks</span> tab.
2. Click <span class="ui">Add a follow-up task</span>.
3. Enter a <span class="ui">Title</span> (required, 200 characters) and, if needed, a <span class="ui">Description</span>.
4. Click <span class="ui">Add</span>.

The task is numbered in order of creation on this order (1, 2, 3…) and is born <span class="statut">To do</span>. A number is never reused.

Tasks can be added and changed while the order is <span class="statut">Collecting</span>, <span class="statut">In preparation</span>, <span class="statut">Started</span> or <span class="statut">Completed</span>. A <span class="statut">Closed</span> or <span class="statut">Cancelled</span> order accepts no more.

## Photos and notes

On each row, the <span class="ui">Photos and notes</span> button (paper clip) opens a window with the task's <span class="ui">Documents</span> and <span class="ui">Notes</span> tabs: photograph the damaged instrument, attach the incident report, note who was told.

## Settle a task

On the row of a task to do:
- <span class="ui">Mark done</span> (tick): the task becomes <span class="statut">Done</span> and the date is recorded;
- <span class="ui">Cancel task</span>: the task becomes <span class="statut">Cancelled</span> (it does not apply or was entered by mistake);
- the pencil (<span class="ui">Edit</span>) changes the title, the description and the status.

A <span class="statut">Done</span> or <span class="statut">Cancelled</span> task **no longer changes**.

```mermaid
stateDiagram-v2
  state "To do" as AFaire
  state "Done" as Faite
  state "Cancelled" as Annulee
  [*] --> AFaire
  AFaire --> Faite
  AFaire --> Annulee
```

## The Tasks screen: every order at once

<span class="ui">Reprocessing</span> › <span class="ui">Tasks</span> (titled "Reprocessing Follow-up Tasks") lists the tasks of **every** order, with the order's number (clickable, it opens its page), the site, the number, the title, the task's status and the order's, and the creation date. It is the screen for the unit head who wants to see what is dragging on.

- Filter by column, search with the advanced search, export: like the other lists ([Lists and search](../prendre-en-main/listes-et-recherche.md)).
- Each row offers <span class="ui">Photos and notes</span>, <span class="ui">Mark done</span> and <span class="ui">Cancel task</span> in one click, and a menu with <span class="ui">Edit</span> and <span class="ui">Delete</span>.
- **You do not add** a task from this screen: you do it in the order concerned.

## Rules to know

- **They block closing, and nothing else.** An order can be completed with tasks to do; it can only be closed once none is <span class="statut">To do</span>. The platform says how many remain.
- A task is tied to its order; it does not exist on its own.
- A done or cancelled task is frozen; to come back to the subject, add a new task.

## Statuses

| Status | Meaning |
|---|---|
| <span class="statut">To do</span> | The situation remains to be settled. Blocks closing. |
| <span class="statut">Done</span> | Settled. |
| <span class="statut">Cancelled</span> | Not applicable. |

## Learn more

- [Reprocessing orders](./prises-en-charge.md)
- [Reports, dashboards and notifications](./rapports-et-indicateurs.md): the operator's dashboard shows the tasks to do.
- [Incomplete kit or lost instrument](../scenarios/kit-incomplet-ou-instrument-perdu.md)
