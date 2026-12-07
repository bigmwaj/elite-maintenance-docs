---
sidebar_position: 5
slug: /scenarios/washer-disinfector-maintenance
title: "Maintaining a washer-disinfector"
description: "Track a washer-disinfector as an asset, plan its preventive maintenance and handle a breakdown with a work order."
---

# Maintaining a washer-disinfector

The washer-disinfector is the heart of the MDRD: if it breaks down, the instruments are no longer washed. The biomedical department must maintain it at regular intervals, and react quickly when it fails. This is the platform's "maintenance by extension": the same tool that tracks the instruments also tracks the equipment that processes them.

## Before you start

:::note[Required privileges]
Asset manager (`STD-ASSET_MANAGER`) for the asset, maintenance planner (`STD-MAINTENANCE_PLANNER`) for the plan, biomedical technician (`STD-MAINTENANCE_TECHNICIAN`) and maintenance supervisor (`STD-MAINTENANCE_SUPERVISOR`) for the work orders, requester (`STD-REQUESTER`) to report a breakdown.
:::

## 1. The washer, an asset

1. Open <span class="ui">Assets</span> › <span class="ui">Locations</span> and check that the place exists (for example the MDRD's washing room). Otherwise, create it.
2. Open <span class="ui">Assets</span> › <span class="ui">Assets</span> and click <span class="ui">Add Asset</span>.
3. Choose the site (half of the asset's key), generate or enter the number, name the asset ("Washer-disinfector 1"), choose its location. Save.
4. Add its **meters** if needed (for example the number of cycles) in <span class="ui">Meters</span>, and its spare parts.

An asset never changes site: a move to another site creates a continuation of the asset at the other site. See [Assets, locations and meters](../maintenance/actifs-emplacements-compteurs.md).

## 2. The preventive plan

Open <span class="ui">Maintenance</span> › <span class="ui">Preventive Maintenance</span> and click <span class="ui">Schedule PM</span>.

1. In the <span class="ui">Identification</span> block, generate or enter the plan's code, give its name and its description ("Quarterly maintenance of the washer-disinfector").
2. In the <span class="ui">Scope</span> block, choose the site, the asset and the location.
3. In the <span class="ui">Schedule</span> block, set the <span class="ui">Frequency</span> and the <span class="ui">Next Due Date</span>. Also state the estimated hours.
4. Save.

## 3. The generated work order

Every day at 06:00 (UTC by default), the platform examines the plans and creates a **real preventive work order** for each plan that is due. The work order is created in the <span class="statut">Draft</span> status, with the plan's name, description, site, asset, location, estimated hours, due date and classifications. A parameter (lead days) of the background task lets it be created a few days before the due date; the administrator sets it in <span class="ui">System</span> › <span class="ui">Background tasks</span>. A work order can also be generated on demand from the plan's record.

If the plan fails, the platform logs it and the plan stays due; an error notification goes to the `STD-NOTIF_MAINTENANCE_ALERTS` group. A successful generation notifies `STD-NOTIF_MAINTENANCE_PLANNING`.

The planner opens the work order in <span class="ui">Maintenance</span> › <span class="ui">Work Orders</span>, adds the tasks, the workers and the parts, then submits it. The work order progresses: <span class="statut">Draft</span>, <span class="statut">Submitted</span>, <span class="statut">Approved</span>, <span class="statut">In Progress</span> (or <span class="statut">On Hold</span>), <span class="statut">Completed</span>. Each status change is governed by the role's privileges. See [Preventive maintenance](../maintenance/maintenance-preventive.md) and [Work orders](../maintenance/bons-de-travail.md).

## 4. A breakdown: the corrective work order

The washer shows an error in the middle of a cycle.

1. The attendant (or any requester) creates a work order: <span class="ui">Maintenance</span> › <span class="ui">Work Orders</span> › <span class="ui">Create Work Order</span>. They choose the site, the asset, the location and describe the breakdown, with a high or critical priority.
2. The `STD-NOTIF_MAINTENANCE_PLANNING` group is notified of the creation.
3. The supervisor approves and assigns the work order; the technician moves it to <span class="statut">In Progress</span>, records the hours and the parts in the phases, then moves it to <span class="statut">Completed</span>. A work order's status changes notify `STD-NOTIF_MAINTENANCE_EXECUTION`.
4. The <span class="ui">Work Histories</span> tab of the asset's record keeps track of everything that was done on the washer.

:::tip[Think of the MDRD]
During the breakdown, tell the attendants which groups of the reprocessing order are waiting for a wash: change the group's routine, or move it to another washer by adding a move operation. See [Routines](../retraitement/gammes.md).
:::

## Rules to know

- A generated work order always has a site and its number is unique within that site.
- A due plan that could not generate its work order stays due: it will be picked up at the next run.
- Work orders change status according to the role's privileges (a technician cannot approve everything).

## Learn more

- [Maintenance overview](../maintenance/apercu.md)
- [Preventive maintenance](../maintenance/maintenance-preventive.md)
- [Background tasks](../administration/systeme.md)
