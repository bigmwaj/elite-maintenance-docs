---
sidebar_position: 4
slug: /administration/platform-domains
title: "Platform domains"
description: "Keep the platform's lists of values and refine statuses with values from your own vocabulary."
---

# Platform domains

The hospital has its own vocabulary. When a purchase request is <span class="statut">Rejected</span>, the buyer would like to know why: budget, unapproved vendor, non-compliant item. When a pressure meter is read, you want precise quality values, not free text. **Platform domains** are the **lists of values** that meet these needs.

## Before you start

:::note[Required privileges]
**Platform administrator** role. To delegate: `PLATFORM_DOMAIN_WRITE`. Reading (`PLATFORM_DOMAIN_READ`) is already in the Core user role, because every form must be able to read a list's values.
:::

Screen: <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Platform domains</span>.

## Two kinds of domain

| Kind | Who creates it | What it is for |
|---|---|---|
| <span class="statut">Custom</span> | You | Feeding classification attributes and meters; it can also feed the choice of a report parameter. |
| <span class="statut">System</span> | The platform, which ships it | Refining a **status** that the operator moves, or feeding the choice of a shipped report. |

A system domain carries **the exact name** of what it describes (for example the status of work orders). A system domain feeds neither an attribute nor a meter; it can, however, feed a report parameter choice. A domain's kind no longer changes after creation.

The platform ships a system domain for each status an operator moves (work orders, purchase requests and purchase orders, receptions, invoices, reprocessing orders, tools, etc.), and a few for the choices of shipped reports.

## Create a custom domain

1. Choose <span class="ui">Add Platform Domain</span>.
2. Enter the code, the **name** and the description. These two texts are for designers; users read the translated title, and the name only if there is no translation.
3. In the <span class="ui">Definition</span> section, choose the <span class="ui">Value type</span>, then, depending on the type, the <span class="ui">Decimals</span> or the <span class="ui">Maximum length</span>.
4. Choose <span class="ui">Create Platform Domain</span>. The record then invites you to add the values.

## Values and their groups

The <span class="ui">Values</span> tab lists the values; the <span class="ui">Group</span> filter isolates one group. Each value carries:

| Field | Role |
|---|---|
| <span class="ui">Group</span> | The value's grouping. Frozen after creation. Left empty, it is `DEFAULT`. |
| <span class="ui">Value</span> | What records store. |
| <span class="ui">Label</span>, <span class="ui">Description</span> | What users read, with the translations (the row's translation button). |
| <span class="ui">Position</span> | The display order. |
| <span class="ui">Active</span> | An inactive value is no longer offered, but stays readable where it is already used. |
| <span class="ui">Default Value</span> | The value proposed by default in its group. |

### Rules to know

- **A value is unique in its domain**, across all groups. The same text can, however, exist in two different domains.
- **Only one default value per group**, and it must be active. Naming a new default value takes it away from the old one. On a custom domain, the default is stored but no screen uses it yet.
- The **value** (the stored text) does not change with the language: only its translation changes.

## Refine a status with a value

This is what system domains are for. A record's status (for example <span class="statut">Rejected</span> for a purchase request) is set by the platform: it is what governs the workflow, the rights and the notifications. A system domain lets you **add a nuance** without touching that workflow.

In a system domain, each **group is a status**, and its values are the possible nuances of that status. Each group always has a default value. During a status change, the dialog offers the choice of value **only if that status has at least two active values**; the default value is preselected.

Examples for the <span class="statut">Rejected</span> status of a purchase request: "Insufficient budget", "Unapproved vendor".

What this changes, and what it does not:

- The status **alone** decides the workflow, the rights (`<FAMILY>_STATUS_<STATUS>`) and the notifications. A value decides nothing.
- The record and its history keep the chosen value, with its label as it was at the time of the change. Renaming the value later does not rewrite the history.
- If the status change is made **by the system** (and not by an operator), the value is cleared: the record is then shown under the label of the status itself.
- A status change with no value chosen is always possible.

### What you can change on a system domain

- Add values to an **existing** group, and edit their label, description, translations, order, activation and default value.
- Renaming a status's default value this way changes the label shown for that status when no nuance is chosen.

### What you cannot do

- **Create** a group: the groups of a system domain are the platform's statuses; a new one only arrives with a shipped update.
- **Delete** a value of a system domain: records may carry it. Deactivate it.
- Use a system domain for an attribute or a meter.
- Remove the default value from a group of a system domain.

## Translations

The domain and each of its values are translated into English and French (title and description). In the values table, editing a row sends back its translations as they are: an edited value therefore keeps its own.

## Where domains are used

- The choices of a classification attribute (see [Classification](./classification.md)).
- Assets' characteristic meters: the reading entered must belong to the **active** values of the meter's domain (see [Assets, locations and meters](../maintenance/actifs-emplacements-compteurs.md)).
- Refining a status, above.
- The options of a choice-type report parameter (see [Reports](./rapports.md)).

## Learn more

- [Classification](./classification.md)
- [Reports](./rapports.md)
