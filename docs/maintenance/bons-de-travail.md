---
sidebar_position: 3
slug: /maintenance/work-orders
title: "Work orders"
description: "Create, plan, carry out and close a maintenance intervention, from plan to actual."
---

# Work orders

The washer-disinfector in the washing room shows a pressure error. The biomedical technician needs to
know **what to do**, **with what** and **with whom**, then record what actually happened. The **work
order** is the record that carries all of this, from the request to the closing.

:::info[As an extension]
Work orders serve maintenance, which comes **as an extension** of reprocessing. They cover the upkeep
and repair of the equipment around the reprocessing unit: washer-disinfectors, sterilizers,
autoclaves, biomedical equipment, technical installations.
:::

## Before you start

:::note[Required privileges]
Maintenance planner role (`STD-MAINTENANCE_PLANNER`) to create and plan, Maintenance technician
(`STD-MAINTENANCE_TECHNICIAN`) to carry out, Maintenance supervisor (`STD-MAINTENANCE_SUPERVISOR`) to
follow up (`WORK_ORDER_READ` / `WORK_ORDER_WRITE`). Each status change requires its own privilege, of
the form `WORK_ORDER_STATUS_<STATUS>`: a role may be allowed to start a work order without being able
to approve it.
:::

You need at least one site and, for the work order to name a piece of equipment, an
[asset](actifs-emplacements-compteurs.md). Workers are chosen among the employees of the
[workforce](../main-doeuvre.md), materials and tools from the [catalogue](../instruments-et-stock/articles.md).

## Create a work order

1. Open <span class="ui">Maintenance</span> › <span class="ui">Work Orders</span>, then click
   <span class="ui">Create Work Order</span>.
2. In **Identification**, choose the **site** first, then the number
   (<span class="ui">Generate work order number</span> or free entry), the title and the description.
3. In **Nature and priority**, choose the <span class="ui">Type</span> (`CORRECTIVE`, `EMERGENCY`,
   `INSPECTION` or `PREVENTIVE`) and the <span class="ui">Priority</span> (<span class="statut">Low</span>,
   <span class="statut">Medium</span>, <span class="statut">High</span> or
   <span class="statut">Critical</span>).
4. In **Location and asset**, choose the <span class="ui">Asset</span> and the <span class="ui">Location</span>
   concerned. Both are optional and remain editable.
5. In **Schedule**, fill in the due date, the estimated hours, the **planned** date and time and,
   later, the **actual** date and time.
6. In **Responsibility**, choose the <span class="ui">Planner</span> and the
   <span class="ui">Supervisor</span> (employees).
7. Click <span class="ui">Create Work Order</span>.

The work order starts in the <span class="statut">Draft</span> status. Preventive maintenance work
orders are created **by the platform**: see [Preventive maintenance](maintenance-preventive.md).

## Planned and actual

A work order is read in two phases, each with its own tabs:

- <span class="ui">Plan</span> (<span class="statut">Planned</span> phase): what you intend to do;
- <span class="ui">Actual</span> (<span class="statut">Actual</span> phase): what actually happened.

Each tab holds the **tasks** (the steps), then three sub-tabs: **Workers**, **Materials** and
**Tools**. These tabs only exist once the work order is created.

**When the work order is approved, the plan is copied into the actual.** The planned steps, workers,
materials and tools become the starting point of the <span class="ui">Actual</span> tab, which you then
correct with what was done (hours actually worked, parts actually used). The plan stays intact: the
gap between the two can always be read.

### Tasks

A **task** is a step of the work order (for example "Replace the circulation pump", then "Validate a
test cycle").

1. In the tab, click <span class="ui">Add Task</span>.
2. Type or generate its number, a title, a sequence number (<span class="ui">Seq #</span>), the
   estimated hours, the description and, if needed, an asset specific to this step (a component of
   the equipment).
3. Save. Mark the task **done** (or reopen it) from the list; delete it from its menu.

A task cannot contain other tasks.

### Workers, materials and tools

- **Workers**: <span class="ui">Add Worker</span>, choose the employee and the hours.
  The same employee cannot appear twice in a phase: add hours instead.
- **Materials**: <span class="ui">Add Material</span>, choose the item and the quantity.
- **Tools**: <span class="ui">Add Tool</span>, the same way.

An item can appear only once per phase; increase the quantity instead of repeating it.

## Statuses

| Status | Meaning | Who moves it |
|---|---|---|
| <span class="statut">Draft</span> | The work order is being prepared. | — (starting state) |
| <span class="statut">Submitted</span> | Put forward for approval. | The user who holds this status's privilege. |
| <span class="statut">Approved</span> | Authorized; the plan is copied into the actual. | Same. |
| <span class="statut">In Progress</span> | The work has started. | Same. |
| <span class="statut">On Hold</span> | Suspended (missing part, equipment unavailable). | Same. |
| <span class="statut">Completed</span> | The work is done. Final. | Same. |
| <span class="statut">Cancelled</span> | Abandoned. Final. Possible from any non-final status. | Same. |

```mermaid
stateDiagram-v2
    state "Draft" as Brouillon
    state "Submitted" as Soumis
    state "Approved" as Approuvé
    state "In Progress" as En_cours
    state "On Hold" as En_attente
    state "Completed" as Terminé
    state "Cancelled" as Annulé
    [*] --> Brouillon
    Brouillon --> Soumis
    Soumis --> Approuvé
    Approuvé --> En_cours
    En_cours --> En_attente
    En_attente --> En_cours
    En_cours --> Terminé
    Brouillon --> Annulé
    Soumis --> Annulé
    Approuvé --> Annulé
    En_cours --> Annulé
    En_attente --> Annulé
```

Change the status from the record's <span class="ui">Status</span> tab or, in the list, with
<span class="ui">Change Status</span>. A status that is not available is simply not offered.

## Rules to know

- **Work only starts after approval**: you cannot go from <span class="statut">Draft</span>
  or <span class="statut">Submitted</span> to <span class="statut">In Progress</span>.
- **A work order is never completed without having been started**: <span class="statut">Completed</span>
  can only be reached from <span class="statut">In Progress</span>. This is what makes intervention
  durations reliable.
- The actual start and the actual end are **timestamped by the platform** on the move to
  <span class="statut">In Progress</span> (the first time only: a suspension followed by a resumption
  does not restart the clock) and to <span class="statut">Completed</span>.
- **The site is fixed at creation.**
- **The plan is copied into the actual only once**, at approval.
- A worker or an item can appear only once in the same phase.

## Print the work order sheet

The work order to take to the job site prints as a PDF.

1. Open the work order, then click the print icon or <span class="ui">Print</span> in the actions menu.
2. Choose the <span class="ui">Work Order</span> report.
3. Indicate the phase to print: <span class="statut">Planned</span> or <span class="statut">Actual</span>.
4. The PDF opens in a new tab: steps, materials, tools, workers and signature block.

In the list, the <span class="ui">Work Orders</span> report prints the rows of the list, within the
filters in force, limited by due date and by status. See
[Export, printing and import](../prendre-en-main/export-impression-import.md).

:::note[Shipped reports]
Reports are platform data: an administrator imports them and assigns them to roles. If you do not see
the report, ask them. See [Reports](../administration/rapports.md).
:::

## Learn more

- [Preventive maintenance](maintenance-preventive.md): work orders created automatically.
- [Assets, locations and meters](actifs-emplacements-compteurs.md)
- [Workforce](../main-doeuvre.md)
- Example: [Maintaining a washer-disinfector](../scenarios/maintenance-d-un-laveur-desinfecteur.md)
