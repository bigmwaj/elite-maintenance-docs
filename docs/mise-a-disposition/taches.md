---
sidebar_position: 7
slug: /dispatch/tasks
title: "Tasks"
description: "Follow up a dispatch order's to-dos — standard and investigation tasks — and raise a reprocessing notice from one."
---

# Tasks

The equipment is delivered to the intervention room, but the dispatcher's work is not over: a kit that
arrived incomplete must be checked, a unit called back, an instrument received in a separate bin
inspected. These to-dos no longer get lost in e-mails: they become **tasks**, attached to the
**order** concerned.

Tasks are in <span class="ui">Dispatch</span> › <span class="ui">Tasks</span>. The screen lists **the
tasks of every order**; it applies to **both modes** (the orders are the hospital's or the center's).

## Before you start

- An **order** must exist. See [Intra-hospital orders](./ordres-intra-hospitaliers.md) or
  [Transfer orders](./ordres-de-transfert.md).

:::note[Required privileges]
- View: Dispatcher (`DISPATCH_TASK_READ`). In a reprocessing center, the Requester can view too.
- Add, edit, move forward, delete: Dispatcher (`DISPATCH_TASK_WRITE`).
- Issue a reprocessing notice from a task: a role that writes reprocessing notices
  (`REPROCESSING_NOTICE_WRITE`, for example the Dispatcher).
:::

## Add a task

1. In the <span class="ui">Tasks</span> screen, click <span class="ui">Add Task</span>.
2. In <span class="ui">Order</span>, search for the order by its number or by its request's number,
   then **choose it from the list**: text typed without a choice designates no order.
3. Enter the <span class="ui">Title</span> (200 characters at most).
4. Choose the <span class="ui">Type</span>: <span class="ui">Standard</span> or
   <span class="ui">Investigation</span>.
5. Optional: the <span class="ui">Responsible</span> (a contact), the <span class="ui">Due</span> date
   and the <span class="ui">Description</span>.
6. Click <span class="ui">Add</span>.

The task receives a **sequence number within its order** (1, 2, 3…) and always starts
<span class="statut">To Do</span>. The platform checks that the order exists when the task is
created; if the service that holds it does not answer, the creation is refused.

### Standard or investigation?

| Type | For |
|---|---|
| <span class="statut">Standard</span> | Any ordinary to-do. |
| <span class="statut">Investigation</span> | What must be checked on equipment received in an **investigation bin** (loss, non-conformity…). |

:::info[Reprocessing center]
In a reprocessing center, **receiving a line into an investigation bin requires a non-cancelled
investigation task to exist on the order**. Without it, the reception is refused: create the task
first. See [Transfer orders](./ordres-de-transfert.md).
:::

## A task lives independently of the order's status

**A task is created and edited whatever its order's status**: order planned, in transit, delivered or
received. A follow-up after delivery remains a task of that order. Only a **done** or **cancelled**
task is frozen.

## Move a task forward

```mermaid
stateDiagram-v2
  [*] --> To_do
  To_do --> In_progress
  To_do --> Done
  To_do --> Cancelled
  In_progress --> Done
  In_progress --> Cancelled
```

| Status | Meaning |
|---|---|
| <span class="statut">To Do</span> | The task is created. |
| <span class="statut">In Progress</span> | Someone is on it. |
| <span class="statut">Done</span> | Done. The end date is recorded. The task no longer changes. |
| <span class="statut">Cancelled</span> | Abandoned. The task no longer changes. |

In the list, a row's <span class="ui">More actions</span> menu offers the steps in one click:
<span class="ui">Start</span>, <span class="ui">Mark as done</span> and
<span class="ui">Cancel the task</span>. A task never goes back to "To Do". The pencil
(<span class="ui">Edit</span>) opens the task in a window where you can also change the
<span class="ui">Status</span>, the title, the type, the responsible person, the due date and the
description.

A task that is **late** (due date passed and not done) shows a clock and the mention
<span class="ui">Overdue</span>.

When an **approved** request is cancelled, the **open tasks** of its order are cancelled with it. See
[Requests](./demandes.md).

## Read the list

Each row shows the <span class="ui">Site</span>, the <span class="ui">Order</span> (with an
<span class="ui">Open the order</span> action to go to it), the task number, the title, the type, the
responsible person, the due date and the status. Filters, advanced search, saved queries and export
work as on the other lists. See [Lists and search](../prendre-en-main/listes-et-recherche.md).

## Issue a reprocessing notice from a task

A task may reveal that equipment needs **reprocessing**: an instrument comes back soiled, a kit has to
be redone. Rather than entering everything again, the dispatcher opens the task's
<span class="ui">More actions</span> menu and chooses
<span class="ui">Issue a reprocessing notice</span>.

The platform:

1. reads the task's order;
2. creates a **reprocessing notice** for the order's **site** and its **destination store room** (at
   the hospital, the intervention store room), with origin "Dispatch task", and the order's number and
   the task's as reference;
3. shows you the new notice, which you can complete.

The action appears only if your role writes reprocessing notices. What follows is described in
[Reprocessing notices](../retraitement/avis.md).

## Print

If your administrator has imported it, the **Open tasks** report lists the transfer orders' tasks that
are to do or in progress, investigations included, with delays flagged. See
[Export, printing and import](../prendre-en-main/export-impression-import.md).

## Rules to know

- **A done or cancelled task can no longer be edited.**
- **A task belongs to an order**: it is attached when created, and it is not moved.
- **A non-cancelled investigation task is needed** to receive a line into an investigation bin
  (reprocessing center).

## Learn more

- [Dispatch overview](./apercu.md)
- [Transfer orders](./ordres-de-transfert.md)
- [Intra-hospital orders](./ordres-intra-hospitaliers.md)
- [Reprocessing notices](../retraitement/avis.md)
