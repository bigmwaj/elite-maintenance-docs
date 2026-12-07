---
sidebar_position: 1
slug: /reprocessing/overview
title: "The reprocessing cycle"
description: "The path of a surgical instrument from the notice to closing, who does what, and the rule that holds the instruments while they are reprocessed."
---

# The reprocessing cycle

The operating room has just finished a surgery. The instrument trays are soiled and must go back to the Medical Device Reprocessing Department (MDRD). There, you need to know **what has arrived, where it is, what is being washed, what is ready** — and never let an instrument be used, moved or counted twice while it is being processed.

This is the heart of Elite Maintenance. The <span class="ui">Reprocessing</span> module follows every instrument and every kit from the moment it is reported until it is available again, and keeps a record of who did what, when and where.

## The path at a glance

```mermaid
flowchart LR
  A[Instruments in the store room] --> B[Notice open]
  B --> C[Order collecting]
  C --> D[In preparation]
  D --> E[Started]
  E --> F[Completed]
  F --> G[Closed]
  C --> X[Cancelled]
  D --> X
```

| Step | What happens | Where |
|---|---|---|
| **Reporting** | Someone reports that instruments in a store room need reprocessing: this is a **notice**. | <span class="ui">Reprocessing</span> › <span class="ui">Notices</span> |
| **Collection** | A **reprocessing order** opens for the store room. The instruments (tools and kits) are gathered into a first group, G1. | <span class="ui">Reprocessing</span> › <span class="ui">Orders</span> |
| **Preparation** | The collection routine sorts G1 into groups (for example: manual cleaning or machine cleaning). You adjust the groups and their routines. | The order's page, <span class="ui">Groups and instruments</span> tab |
| **Start** | The order starts: the treatment routines of each group can now be run. | Status change |
| **Execution** | The routine's operations are run, group by group, in order: soaking, washing, moving, disassembly… | <span class="ui">Groups and instruments</span> tab |
| **End** | All groups are done: the order is <span class="statut">Completed</span> and the instruments are released. | Status change |
| **Follow-up** | You deal with what is left: a lost or damaged instrument, an incident. | <span class="ui">Follow-up tasks</span> tab |
| **Closing** | When no follow-up task is open any more, you **close** the order. | Status change |

## Who does what

| Person | Shipped role | What they do in the module |
|---|---|---|
| OR nurse, attendant sending instruments back, dispatcher | **Reprocessing requester** (`STD-REPROCESSING_REQUESTER`) | Issues and views notices, can close a notice without action. Does not see the orders. |
| MDRD attendant or unit head | **Reprocessing operator** (`STD-REPROCESSING_OPERATOR`) | The whole module: notices, orders, groups, operations, follow-up tasks, routines. Also holds the inventory privileges their operations need (moving tools, disassembling a kit). |
| Dispatcher | **Dispatcher** (`STD-DISPATCHER`) | Views and issues reprocessing notices, from their dispatch work. |
| Administrator | `STD-PLATFORM_ADMIN` | Everything, including the routines and their configuration. |

:::note[Required privileges]
Each screen opens with the read privilege of its family (`REPROCESSING_NOTICE_READ`, `REPROCESSING_ORDER_READ`, `REPROCESSING_ROUTINE_READ`) and is changed with the matching write privilege. Every **status change** also requires the privilege of the target status, for example `REPROCESSING_ORDER_STATUS_STARTED`. An administrator composes them in <span class="ui">Security</span> › <span class="ui">Roles</span>.
:::

## The rule that protects the instruments: the hold

As soon as an instrument enters a reprocessing order, the platform **holds** it in the inventory, in the order's name. While the hold lasts:

- no other process can move this tool or kit: only the order's operations can;
- no other unfinished order can take it;
- in the list for adding instruments, it appears marked <span class="ui">Held by</span> and cannot be chosen.

The hold is released when the order becomes <span class="statut">Completed</span> or <span class="statut">Cancelled</span>, or when the instrument is removed from the order. At the end, the instrument is free for a next order.

## Rules to know

- **Only one collecting order per store room.** The store room's notices are attached to it; once it leaves collection, a new one can open.
- **An instrument is in only one unfinished order at a time.**
- **Only tools and kits are reprocessed.** A kit enters with the tools it holds.
- **A started order can no longer be cancelled**: it goes on to <span class="statut">Completed</span>. You can cancel while collecting and in preparation.
- **Nothing closes by itself**: neither a notice (even if its instruments have been reprocessed) nor a completed order.
- **Checking the instruments after reprocessing**, their release and what becomes of them beyond <span class="statut">Completed</span> belong to the follow-up (the follow-up tasks), not to a step of the module.

:::info[Hospital (intra-hospital)]
In a hospital, notices are issued by hand or from a dispatch task.
:::

:::info[Reprocessing center]
In a reprocessing center, receiving a **return transfer order** automatically opens a notice for the destination store room. See [Reprocessing notices](./avis.md).
:::

## Learn more

- [Reprocessing notices](./avis.md)
- [Reprocessing orders](./prises-en-charge.md)
- [Groups and routine execution](./groupes-et-execution.md)
- [Follow-up tasks](./taches-de-suivi.md)
- [Reprocessing routines](./gammes.md)
- [Reports, dashboards and notifications](./rapports-et-indicateurs.md)
- [From the OR to reprocessing: the full scenario](../scenarios/du-bloc-au-retraitement.md)
