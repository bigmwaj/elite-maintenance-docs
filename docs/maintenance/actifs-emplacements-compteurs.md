---
sidebar_position: 2
slug: /maintenance/assets-locations-meters
title: "Assets, locations and meters"
description: "Describe the hospital's equipment, where it is, its meters, its spare parts and its moves."
---

# Assets, locations and meters

The biomedical department must be able to answer three questions about a washer-disinfector: **where
is it**, **in what condition** and **how many cycles has it run** since its last upkeep. That is the
job of assets, locations and meters.

:::info[As an extension]
These screens serve maintenance, which comes **as an extension** of reprocessing. They describe the
equipment around the reprocessing unit: washer-disinfectors, sterilizers and autoclaves, sealers,
biomedical equipment, technical installations.
:::

## Before you start

:::note[Required privileges]
Asset manager role (`STD-ASSET_MANAGER`) to keep the register. The privileges are
`ASSET_READ` / `ASSET_WRITE`, `LOCATION_READ` / `LOCATION_WRITE` and `METER_READ` / `METER_WRITE`.
Without the write privilege, records open read-only.
:::

You need at least one site ([Organization and sites](../administration/organisation-et-sites.md)) and,
for assets, at least one location.

## Locations

A **location** is a physical or logical place: the washing room, the sterilization area, the
technical room. An asset is always at a location of the same site as itself.

1. Open <span class="ui">Assets</span> › <span class="ui">Locations</span>, then click
   <span class="ui">Add Location</span>.
2. Choose the **site**, then type the code or generate it.
3. Give it a name, a type (<span class="statut">Physical</span>, <span class="statut">Virtual</span>,
   <span class="statut">Storage</span>, <span class="statut">Production</span> or
   <span class="statut">Utility</span>) and, if needed, a parent location.
4. Click <span class="ui">Create Location</span>.

A location can also carry meters (<span class="ui">Meters</span> tab).

## Create an asset

1. Open <span class="ui">Assets</span> › <span class="ui">Assets</span>, then click
   <span class="ui">Add Asset</span>.
2. In **Identification**, choose the site, then the asset number (typed or generated) and the name.
3. In **Nature and criticality**, specify the type: <span class="statut">Equipment</span>,
   <span class="statut">Vehicle</span>, <span class="statut">Building</span> or
   <span class="statut">Tool</span>, and its criticality.
4. In **Assignment**, choose the <span class="ui">Location</span> and, if applicable, the <span class="ui">Parent Asset</span>
   (the washer-disinfector this asset is a component of, for example).
5. In **Equipment** and **Value and depreciation**, fill in the manufacturer, the serial number, the
   model number, the installation and warranty end dates, the purchase cost, the residual value and
   the useful life.
6. Click <span class="ui">Create Asset</span>.

The record's other tabs:

| Tab | Content |
|---|---|
| <span class="ui">Classification</span> | How the asset is filed under your [classification systems](../administration/classification.md). |
| <span class="ui">Spare Parts</span> | The catalogue items used for this asset, with the usual quantity (<span class="ui">Add spare part</span>). |
| <span class="ui">Meters</span> | The meters attached to the asset (see below). |
| <span class="ui">Move History</span> | Each move of the asset: date, original and new location and parent. |
| <span class="ui">Work Histories</span> | The work orders recorded for this asset. |
| <span class="ui">Documents</span>, <span class="ui">Notes</span>, <span class="ui">Status</span> | Attachments, notes, status change. |

### Register a tool as an asset

A maintainable tool from the inventory (a tool that needs regular upkeep) can also be tracked as an
asset. Click <span class="ui">Register a tool as an asset</span> in the list, choose the site, the
tool, then the location: the asset takes the tool's site and number, and you complete the rest
afterwards. See [Tools](../instruments-et-stock/outils.md).

## Asset statuses

| Status | Meaning | Who moves it |
|---|---|---|
| <span class="statut">Active</span> | In service. | The user, from the <span class="ui">Status</span> tab or <span class="ui">Change Status</span>. |
| <span class="statut">Inactive</span> | Idle, put back into service when needed. | The user. |
| <span class="statut">Under Repair</span> | Out of action for repair; the normal back-and-forth of maintenance. | The user. |
| <span class="statut">Decommissioned</span> | Taken out of service for good. Possible from any operating state. | The user. |
| <span class="statut">Disposed</span> | Physically gone. **Final**, and only after <span class="statut">Decommissioned</span>. | The user. |
| <span class="statut">Moved</span> | The asset has left its site for another (see below). | **The platform alone**: nobody can choose it or leave it by hand. |

```mermaid
stateDiagram-v2
    state "Active" as Actif
    state "Inactive" as Inactif
    state "Under Repair" as En_réparation
    state "Decommissioned" as Déclassé
    state "Disposed" as Mis_au_rebut
    [*] --> Actif
    Actif --> Inactif
    Inactif --> Actif
    Actif --> En_réparation
    En_réparation --> Actif
    Inactif --> En_réparation
    En_réparation --> Inactif
    Actif --> Déclassé
    Inactif --> Déclassé
    En_réparation --> Déclassé
    Déclassé --> Mis_au_rebut
```

Why go through <span class="statut">Decommissioned</span>? So that a piece of equipment never
disappears without the decision to retire it being recorded. The replacement of a disposed piece of
equipment is a **new asset**, with its own number and history.

## Move an asset

An asset's location and parent asset **are not changed in the record**: you change them by **moving**
the asset, which leaves a trace in the history. The same goes for the site.

1. In the asset list, click <span class="ui">Move</span> for the asset (or open it).
2. Follow the wizard's steps: <span class="ui">Site</span>, <span class="ui">Location</span>,
   <span class="ui">Parent Asset</span>, then <span class="ui">Summary</span>.
3. Enter the actual date of the move (not necessarily today) and, if needed, a memo.
4. Click <span class="ui">Move Asset</span>.

### Within the same site

Choose another location or another parent asset. **Sub-assets** move with the asset: the wizard warns
you about them. Only the site's locations are offered, and only assets already present at the chosen
location can serve as parent. Leave the parent empty to place the asset at the top level.

### To another site: two assets

An asset **never changes site**. Moving an autoclave from site A to site B therefore produces **two
assets**:

- The original asset **stays at site A** and moves to the <span class="statut">Moved</span> status.
- An asset at site B **continues** it: it becomes <span class="statut">Inactive</span> and keeps the
  origin of the move (its record shows "Moved from: Site … · Asset …").

Choose in the wizard:

- <span class="ui">Create a new asset</span>: a new number is opened at the target site (typed or
  generated with the target site's numbering). The copy takes the header, the classification and the
  spare parts, **but not** the meters, documents, notes or history.
- <span class="ui">Use an existing asset</span>: only the target site's assets in the
  <span class="statut">Moved</span> status are offered. This is the case of equipment returning to a
  site it had already left.

The platform refuses a move to another site in two cases:

- the asset still has **sub-assets**: move or detach them first;
- the asset is the registration of a **tool**: a tool cannot follow the asset from one site to another.

Asset statistics do not count <span class="statut">Moved</span> assets.

## Meters

A **meter** measures something about an asset or a location: a sterilizer's cycles, a washer's
running hours, a chamber's temperature, a filter's condition. It is attached to an asset, a location,
or both; at least one must remain.

### Add a meter

1. Open the asset's (or the location's) record, <span class="ui">Meters</span> tab.
2. Click <span class="ui">Add meter</span> and fill in the code, the name, the description and the
   reading type:

| Reading type | Use |
|---|---|
| <span class="statut">Continuous</span> | A running total that only increases: running hours, number of cycles. You can specify the <span class="ui">Rollover Value</span> (leave empty if the meter never goes back to zero). |
| <span class="statut">Gauge</span> | A value that goes up and down: temperature, pressure. |
| <span class="statut">Characteristic</span> | A state chosen from a list: "clean", "to be replaced". See below. |

3. Choose the <span class="ui">Unit of Measure</span> (continuous and gauge) or the
   <span class="ui">Platform domain</span> (characteristic).

The list of all meters is in <span class="ui">Assets</span> › <span class="ui">Meters</span>;
a meter's record lets you <span class="ui">Attach / Detach</span> it.

### Record a reading

In the meter, click <span class="ui">Record Reading</span>, enter the reading and its **date** (the day
it was taken, not today) and, if needed, a note. The **current reading** and the list of recent
readings are shown.

### Characteristic meter and platform domain

A <span class="statut">Characteristic</span> meter does not take a number: its reading is chosen from
the **active values of a platform domain** (for example a "Filter condition" domain listing Clean,
Clogged, To be replaced). Why? So that everyone records the condition the same way and the readings
stay comparable.

- The platform **checks each reading**: the value must be an active value of the domain.
- If an administrator deactivates a value, it is no longer accepted for new readings.
- A domain with no active value allows no reading.

Domains are defined in [Platform domains](../administration/domaines-plateforme.md).

:::warning[Platform unavailable]
Readings of characteristic meters need the list of values at the time of the reading. If the list
cannot be read, the reading is refused rather than recorded without a check.
:::

## Rules to know

- An asset must have a **site** and a **location** of the same site.
- An asset cannot be its own parent, and its parent must be at the same site.
- An asset's **site, location and parent** are changed by **moving** it, not by editing the record.
- An asset's number is unique **per site**: two sites may each have their own `AST00001`.
- A meter must remain attached to an asset or a location.

## Learn more

- [Work orders](bons-de-travail.md): an asset's work history comes from them.
- [Preventive maintenance](maintenance-preventive.md): a plan applies to an asset.
- [Tools](../instruments-et-stock/outils.md) and [Kits](../instruments-et-stock/kits.md): the inventory of instruments.
