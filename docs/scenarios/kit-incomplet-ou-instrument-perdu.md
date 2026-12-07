---
sidebar_position: 4
slug: /scenarios/incomplete-kit-or-lost-instrument
title: "Incomplete kit or lost instrument"
description: "What to do when an instrument is missing or damaged: follow-up task, kit not operational, replacing a tool, investigation bin and task in a center."
---

# Incomplete kit or lost instrument

During washing, the attendant notices that a forceps is missing from the tray, or that another one is bent. You have to keep a record of what happened (with photos), decide what becomes of the kit, then repair or replace it. This scenario follows these three stages.

## Before you start

:::note[Required privileges]
Reprocessing operator (`STD-REPROCESSING_OPERATOR`, `REPROCESSING_ORDER_WRITE`) for the follow-up task; store keeper (`STD-STORE_KEEPER`, `TOOL_WRITE`) to remove, replace or scrap; dispatcher (`STD-DISPATCHER`, `DISPATCH_TASK_WRITE`) for the investigation tasks in a center.
:::

## 1. Keeping a record: the follow-up task

A **follow-up task** explains a situation of a reprocessing order: an instrument lost or damaged, an incident. It belongs to the reprocessing order, never to a tool.

1. Open the reprocessing order, <span class="ui">Follow-up tasks</span> tab, and click <span class="ui">Add a follow-up task</span>.
2. Enter a title and the description of what was observed. The task is <span class="statut">To do</span>.
3. Add the **photos and notes**: from the <span class="ui">Reprocessing</span> › <span class="ui">Tasks</span> list, the <span class="ui">Photos and notes</span> action opens them. Take a photo of the damaged instrument, or of the empty place in the tray.
4. When the situation is settled, click <span class="ui">Mark done</span>. For a task that is no longer needed, click <span class="ui">Cancel task</span>.

:::warning[They block closing]
A reprocessing order cannot be <span class="statut">Closed</span> while a follow-up task remains <span class="statut">To do</span>. A <span class="statut">Done</span> or <span class="statut">Cancelled</span> task can no longer be changed. See [Follow-up tasks](../retraitement/taches-de-suivi.md).
:::

## 2. The kit becomes Not operational

A kit that no longer has all its components cannot stay in service below its accepted quantity: the platform moves it to <span class="statut">Not operational</span> by itself, with the note that the kit is below the threshold. No movement will make it operational until the composition is restored: a kit moves to <span class="statut">Operational</span> only when each component reaches its accepted quantity.

On the kit's record, <span class="ui">Composition</span> tab, each component's state can be read: <span class="ui">Complete</span>, <span class="ui">Usable</span> or <span class="ui">Below accepted</span>.

## 3. Removing or replacing

In the kit's <span class="ui">Composition</span> tab, each tool and each material has its actions:

| Situation | Action |
|---|---|
| The damaged tool must leave the kit | <span class="ui">Return to a store room</span>: it goes back to the store room it came from (or another real store room of the site). |
| A tool of the same item replaces it | <span class="ui">Replace with another tool</span>: the replacement must be of the same item, operational, free, and sit in the chosen store room; the swap is done in one go. |
| A material must come out | <span class="ui">Return to a store room</span> or <span class="ui">Scrap</span> (a reason is required). |

A tool that is permanently lost or beyond repair is scrapped through its status (<span class="statut">To be scrapped</span>, then <span class="statut">Scrapped</span>).

When the replacement is in place, repeat the steps of [Prepare a kit](./preparer-un-kit.md) to make the kit <span class="statut">Operational</span>.

:::tip[A worn-out kit]
An <span class="statut">Assembled</span>, <span class="statut">Operational</span> or <span class="statut">Not operational</span> kit can be disassembled (<span class="statut">Disassembled</span>). To destroy it, it is dismantled (<span class="statut">Dismantled</span>): the container comes out too and is scrapped. This is final: no movement is accepted any more on a dismantled kit.
:::

## In a reprocessing center: the investigation bin and task

:::info[Reprocessing center]
When equipment arrives from a facility with a problem (loss, non-conformity), it is received into an **investigation bin** (see [Catalogue and store rooms](../mise-en-service/catalogue-et-magasins.md)).

1. On the transfer order, open the tasks tab and add a task of the <span class="ui">Investigation</span> type (a task is "Standard" or "Investigation"). The tasks of every order are followed in <span class="ui">Dispatch</span> › <span class="ui">Tasks</span>.
2. On the line concerned, choose the investigation bin as the **destination bin**.
3. Receive the order. **The platform refuses to receive a line into an investigation bin as long as the order has no investigation task that is not cancelled.** The check is made before anything moves.
4. The tasks are moved forward: <span class="statut">To Do</span>, <span class="statut">In Progress</span>, <span class="statut">Done</span> or <span class="statut">Cancelled</span>. They remain editable even on an order already received; only a done or cancelled task is frozen.

From a task, the dispatcher can also issue a reprocessing notice (the origin is then <span class="ui">Dispatch task</span>).
:::

## Rules to know

- A follow-up task is attached only to a reprocessing order, not to a tool.
- A tool's replacement must be of the same item, operational, free and in the same room.
- A done or cancelled task can no longer be changed.

## Learn more

- [Follow-up tasks](../retraitement/taches-de-suivi.md)
- [Dispatch tasks](../mise-a-disposition/taches.md)
- [Kits](../instruments-et-stock/kits.md)
