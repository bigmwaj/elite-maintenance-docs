---
sidebar_position: 4
slug: /reprocessing/groups-and-execution
title: "Groups and routine execution"
description: "Sort the instruments into groups, choose each group's routine, then run the operations in order until the reprocessing order is completed."
---

# Groups and routine execution

Not all the instruments from a surgery get the same treatment: some are washed by hand, others in the washer-disinfector; kits soak whole, tools in a tray. That is what **groups** are for: you split the instruments, and **each group follows its own routine**. Parallel work comes from the groups; within a group, the operations are done one after the other.

Everything happens on the order's page, <span class="ui">Groups and instruments</span> tab.

## Before you start

:::note[Required privileges]
`REPROCESSING_ORDER_WRITE` to change the groups and run the operations; the read privilege is enough to view them. Moves and disassemblies write to the inventory: the **Reprocessing operator** role has the inventory privileges needed.
:::

## The group tree

Each group is a card with:
- its code (**G1**, **G2**…) and its label;
- its status;
- the partition value it came from, if any (<span class="ui">Value: Manual cleaning</span>);
- the number of instruments and their current location (store room / bin);
- its routine;
- a <span class="ui">Notes</span> button (see below).

A group that came from a partition is shown indented under its parent. Click the chevron to expand a group: you see its instruments (each kit expands into its tools) and, once the order has started, its operations.

Under the groups, the <span class="ui">Disassembled kits</span> block lists the kits disassembled during the order: they have left the groups and their tools appear there as loose tools.

### Statuses of a group

| Status | Meaning |
|---|---|
| <span class="statut">Pending</span> | The group has not started: it can be changed. |
| <span class="statut">In progress</span> | Its first operation is done, but not its last. |
| <span class="statut">Done</span> | All its operations are done. |
| <span class="statut">Partitioned</span> | It has been split into child groups and no longer works itself. |

## While collecting: G1 only

While the order is <span class="statut">Collecting</span>, G1 is the only group: no other is created. A message in G1 says so. On moving to preparation, G1 is sorted by the collection routine ([Reprocessing orders](./prises-en-charge.md)).

## In preparation: organize the groups

When the order is <span class="statut">In preparation</span>:

- **Create a group**: <span class="ui">New group</span>, enter a label.
- **Rename or delete**: the menu (three dots) of a pending group. Only an **empty group with no child** can be deleted.
- **Choose the routine** of a pending group with the <span class="ui">Routine</span> list. It offers the active routines, treatment and partition alike.
- **Move instruments** from a pending group to another pending group: drag the row onto the other group, or open the row's menu and choose <span class="ui">Move to G2</span>. A kit moves with its tools; a tool of an assembled kit never moves on its own.
- **Disassemble a kit by hand**: the menu of an <span class="statut">Assembled</span> kit's row › <span class="ui">Disassemble kit</span> (confirm).

A warning icon appears on a group whose routine **will disassemble kits** (<span class="ui">Its routine will disassemble 2 kits.</span>), and on each kit concerned: you know before starting what will be taken apart.

### What the markers on an instrument row mean

- **A clean-hands icon**: manual cleaning is recommended for this item.
- **An archive icon**: this is a kit's container (<span class="ui">Container of kit …</span>).
- **State**: <span class="statut">Assembled</span> (whole kit), <span class="statut">In kit</span> (tool of an assembled kit), <span class="statut">Loose</span> (loose tool) or <span class="statut">Disassembled</span> (kit taken apart).

## Start, then run

At the <span class="statut">Started</span> status, every group on a **treatment routine** receives the list of its operations. Pending groups that follow a **partition** routine offer a <span class="ui">Partition</span> button.

### Partition a group

The <span class="ui">Partition</span> button (confirm) sorts the group according to its routine's criterion: the platform creates **one child group per value found**, with the routine the partition names for that value, puts the matching instruments in it, and the original group becomes <span class="statut">Partitioned</span>. If the criterion is <span class="ui">Manual cleaning recommended</span>, the group's assembled kits are disassembled first. If a value has no next routine, or if that routine is inactive, the partition is refused **before** anything is written.

Instruments are grouped and moved **only between pending groups**.

### Run a group's operations

Expand a group on a treatment routine: its operations are shown as a timeline, in order. Each one is <span class="statut">Done</span>, <span class="statut">Current</span> (the next one) or <span class="statut">Upcoming</span>. Each step shows its number, its title, its type, its planned minutes and, behind the (i), its instructions.

**Only the current operation offers its button**, because operations are done strictly in order. A done operation keeps **who did it, when** and, for a move, **where the group went**.

| Type | Button | What it does |
|---|---|---|
| <span class="ui">Standard</span> | <span class="ui">Mark done</span> | Nothing moves in the inventory: the operation is time-stamped and signed (soaking, washing, packaging…). |
| <span class="ui">Move</span> | <span class="ui">Move group</span> | Moves all the group's instruments to a store room, and to a bin of that store room if it has any. |
| <span class="ui">Disassembly</span> | <span class="ui">Disassemble kits</span> | Takes apart every assembled kit of the group. |

The group becomes <span class="statut">In progress</span> at the first operation done and <span class="statut">Done</span> at the last.

#### A move: choose the store room, then the bin

Where the group goes **is not in the routine**: it is chosen at the time of execution.

1. In the current <span class="ui">Move</span> operation, choose the <span class="ui">Store Room</span>. It opens on the store room where the group is; the list offers the store rooms of the order's site.
2. If that store room has active bins, choose the <span class="ui">Bin / Location</span>: it is **required** and must be a bin **of that store room**. A store room without bins asks for none.
3. Click <span class="ui">Move group</span>.

Each loose tool and each assembled kit of the group is transferred in the inventory, under the order's code. Those already there do not move. A kit holding its container moves it along. The new location of the group and its instruments is updated.

#### A disassembly

For each assembled kit of the group:
- all its **tools**, except the container, go to the **kit's bin** and become loose tools;
- its **consumables** go back to stock at that place;
- **the container stays in the kit**, which the group's list marks <span class="ui">Container</span>; moving the container therefore moves the kit that carries it;
- the kit becomes <span class="statut">Disassembled</span> and leaves the groups.

A kit whose container is no longer inside is refused: put it back through the kit's preparation.

#### If an operation is refused

A move or a disassembly can be refused part way through (for example a communication failure with the inventory). The platform records each instrument or kit **one by one**: the operation stays "current" and you **run it again**; only what was not done is redone.

## A group's notes

The <span class="ui">Notes</span> button in a group's header opens its notes: say that a tray overflowed, that a batch stayed longer than planned, who took over the work. They belong to the group.

## Complete the order

When the last group is <span class="statut">Done</span> (or <span class="statut">Partitioned</span>), move the order to the <span class="statut">Completed</span> status. If a group has not finished its routine, the platform names it. At the end, **the instruments are released** ([Reprocessing orders](./prises-en-charge.md)). The platform never completes the order by itself, even when all the operations are done.

## Rules to know

- **Strict order**: you cannot do operation 3 before operation 2. An operation already done is not done again.
- **A copy, not a reference**: a group's operations are copied from the routine at the start. Changing the routine afterwards does not change groups already started.
- **A group holding instruments must have an active routine** for the order to start.
- **Groups can only be changed while pending.** A group in progress, done or partitioned is frozen.
- Operations are run only on a <span class="statut">Started</span> order, and only for a group on a treatment routine.
- A move requires a store room; the platform refuses it without one.

## Learn more

- [Reprocessing orders](./prises-en-charge.md)
- [Reprocessing routines](./gammes.md)
- [Follow-up tasks](./taches-de-suivi.md)
- [Kits](../instruments-et-stock/kits.md)
