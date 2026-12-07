---
sidebar_position: 5
slug: /administration/numbering
title: "Numbering"
description: "Set the prefix, the length and the next number of the codes the platform generates, site by site."
---

# Numbering

A reprocessing order, a work order, a purchase order, a tool: each record carries a **business code** that appears on labels, printed slips and exchanges with vendors. The platform generates it from a **sequence**: a prefix, a number that goes up, a number of digits. The <span class="ui">Numbering Sequences</span> screen lets you set these sequences, for example so that the MDRD's reprocessing orders are called `URDM-000001`.

## Before you start

:::note[Required privileges]
**Platform administrator** role. To delegate: `SEED_CONFIG_READ` and `SEED_CONFIG_WRITE`, with `MENU_SEED_CONFIG`.
:::

Screen: <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Numbering Sequences</span>.

## Read the list

Each row is a sequence. It shows:

| Column | Meaning |
|---|---|
| <span class="ui">Service</span> | The part of the platform the record belongs to. |
| <span class="ui">Entity</span> | The type of record numbered. |
| <span class="ui">Site</span> | The row's site, or <span class="ui">Default (all sites)</span>. |
| <span class="ui">Prefix</span> | The letters that start the code. |
| <span class="ui">Code Length</span> | The number of digits of the number (zero-padded on the left). |
| <span class="ui">Current Sequence</span> | The last number assigned. |

## Edit a sequence

1. Open the row you want.
2. Change the <span class="ui">Code Prefix (optional)</span>, the <span class="ui">Code Length</span> or the <span class="ui">Current Sequence</span>.
3. Choose <span class="ui">Update</span>.

A row's service, entity and site **cannot be changed**.

:::warning[Move the sequence forward, never back]
If you set the sequence back, the platform will generate a code **already in use**. When generating, it skips a number a record already carries and asks for another one, but do not rely on it: only move forward. Changing the prefix does not rename existing records; only the following codes adopt it.
:::

## Numbering per site

Records that belong to a site are numbered **within that site**: work order `WO000001` at site A and the one at site B are two different work orders, and the code is unique only within its site. Numbered per site: assets, locations, meters, store rooms, tools, work orders, maintenance plans, preventive maintenance generations, purchase requests, purchase orders and receptions. Contacts, items, workers and the other shared records are numbered across the whole platform.

For a record numbered per site:

- The row without a site, <span class="ui">Default (all sites)</span>, is the **definition**: it is never incremented. It is the model from which a site's row is copied **at its first code**.
- Each site then has its own row, created automatically at the first code generated, and its own counter. Sites do not get in each other's way.
- To change the prefix or the length for **all future sites**, edit the definition. For an existing site, edit that site's row.
- In a database that existed before per-site numbering, the definition keeps the old shared counter: each site's first code continues after it and cannot collide with an old code.

## Generate a code on a record page

On a record page, the button with the label icon (`tag`) generates the next code. The code stays **editable**: generating is a help, not an obligation. For a record numbered per site, the button stays disabled until a site is chosen, and a code generated for one site is cleared if the site is changed in the form.

## Rules to know

- If the part of the platform that keeps the sequences is unavailable, **creating a coded record is impossible**: the record page shows an error instead of saving. Try again a little later.
- A number assigned is **used up** even if the record is not created in the end: there can therefore be gaps in the series.
- A sequence that does not exist yet is created when first needed with the record's default values; you can set it afterwards.

## Learn more

- [Organization and sites](./organisation-et-sites.md)
- [Commissioning: catalogue and store rooms](../mise-en-service/catalogue-et-magasins.md)
