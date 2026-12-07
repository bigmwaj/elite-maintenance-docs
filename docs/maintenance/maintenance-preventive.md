---
sidebar_position: 4
slug: /maintenance/preventive-maintenance
title: "Preventive maintenance"
description: "Plan the regular upkeep of equipment and let the platform create the work orders when they fall due."
---

# Preventive maintenance

The steam sterilizer must be checked every three months; the washer-disinfector, once a month. Nobody
should have to remember it: you describe the upkeep **once** in a **maintenance plan**, and the
platform creates the work order each time it falls due.

:::info[As an extension]
Preventive maintenance comes **as an extension** of reprocessing. It protects the equipment the
reprocessing unit depends on (washer-disinfectors, sterilizers, autoclaves, biomedical equipment) by
keeping it from breaking down in the middle of a busy day.
:::

## Before you start

:::note[Required privileges]
Maintenance planner role (`STD-MAINTENANCE_PLANNER`): `MAINTENANCE_PLAN_READ` / `MAINTENANCE_PLAN_WRITE`.
Automatic generation requires no privilege: it is done by the platform.
:::

You need a site and an [asset](actifs-emplacements-compteurs.md): a plan always names the asset it
maintains.

## Create a plan

1. Open <span class="ui">Maintenance</span> › <span class="ui">Preventive Maintenance</span>, then click
   <span class="ui">Schedule PM</span>.
2. In **Identification**, choose the **site**, then the plan code (<span class="ui">Generate plan code</span>
   or free entry), the name and the description.
3. In **Scope**, choose the <span class="ui">Asset</span> (required) and, if the plan covers a fixed
   point, the <span class="ui">Location</span>.
4. In **Schedule**, choose the <span class="ui">Frequency</span>:

| Frequency | For… |
|---|---|
| <span class="statut">Daily</span>, <span class="statut">Weekly</span>, <span class="statut">Monthly</span>, <span class="statut">Quarterly</span>, <span class="statut">Semi-Annual</span>, <span class="statut">Annual</span> | Upkeep at a calendar interval. |
| <span class="statut">Meter-Based</span> | Upkeep tied to usage; the platform computes no calendar due date (see below). |

5. Enter the <span class="ui">Frequency Value</span> ("every N periods": 2 with
   <span class="statut">Monthly</span> gives upkeep every two months), the
   <span class="ui">Next Due Date</span> and the <span class="ui">Estimated Hours</span>.
6. Click <span class="ui">Create Plan</span>.

A plan's site is fixed at creation. The <span class="ui">Classification</span> tab files the plan
under your [classification systems](../administration/classification.md).

## How work orders are generated

Generation is a **daily background task** of the platform, not an action for you to take.

1. **Every day at 06:00 UTC** (universal time; adjust to your time zone), the platform looks for the
   **active** plans whose next due date has arrived or passed.
2. For each one, it creates a **work order of type `PREVENTIVE` in the**
   <span class="statut">Draft</span> **status**, which takes from the plan: the name, the description,
   the site, the asset, the location, the estimated hours, the due date and the classifications. Its
   number comes from a numbering sequence of its own for generation (prefix `PMWO`), separate from the
   one for work orders created by hand.
3. It records the generation date on the plan and **moves the next due date forward** according to
   the frequency: a monthly plan due on March 1 will be due on April 1.
4. It sends the `MNT-PM-GENERATE` notification to the members of the planning group (see
   [Notifications](../prendre-en-main/notifications.md)).

The work order created is a **draft**: a planner reviews it, then lets it follow its normal course
(see [Work orders](bons-de-travail.md)).

### Generate right away

In the list, <span class="ui">Generate Now</span> creates a plan's work order without waiting for the
next run; a message confirms: "Work order generated from ‹ plan name ›".

### Generate ahead of time: lead days

By default, a plan is only generated on its due date. The administrator can set the **lead days**
parameter (`leadDays`, 0 by default) so that work orders are created a few days earlier, giving the
technician time to prepare parts and tools. It is set, like the run time, in
<span class="ui">System</span> › <span class="ui">Background tasks</span> (see
[System](../administration/systeme.md)). A run missed because the platform was stopped is caught up
**only once**.

### Generation history

The plan's <span class="ui">Generated Work Orders</span> tab lists each work order created: its number
and the date and time of generation. If none has been created yet, the tab says so.

## Rules to know

- **Each plan is handled on its own.** If generation fails for one plan, the others are still
  generated; the failed plan **stays due** and will be retried on the next run. Administrators are
  then notified (`MNT-PM-GENERATE-ERROR`).
- **"Meter-Based" plan**: after a generation, the platform sets no next due date. To trigger the next
  cycle, enter the next due date in the plan yourself.
- **The due date is read in universal time (UTC)**: a plan due "today" is due according to the UTC date.
- A generated work order **is not changed by the plan afterwards**: changing the plan only affects
  work orders to come.

## Learn more

- [Work orders](bons-de-travail.md)
- [Assets, locations and meters](actifs-emplacements-compteurs.md)
- [System](../administration/systeme.md): set the generation time and lead days.
