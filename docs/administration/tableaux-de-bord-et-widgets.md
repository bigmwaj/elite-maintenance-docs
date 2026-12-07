---
sidebar_position: 6
slug: /administration/dashboards-and-widgets
title: "Dashboards and widgets"
description: "Design the dashboards each role sees on opening, from a library of widgets."
---

# Dashboards and widgets

The head of the MDRD wants to see on arrival how many reprocessing orders are in progress and how many follow-up tasks are overdue. The store keeper wants to see the items below the reorder threshold. The administrator composes these views: the **dashboards** shown to each role, built with **widgets**.

## Before you start

:::note[Required privileges]
**Platform administrator** role, or `DASHBOARD_READ` and `DASHBOARD_WRITE` with the menu privileges of the <span class="ui">Dashboards</span> and <span class="ui">Widgets</span> screens. The dashboard each person **views** does not require these rights: it is enough that one of their roles shows it.
:::

Screens: <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Dashboards</span> and <span class="ui">Widgets</span>.

## How it works

- A **widget** is a piece of the **library**: a figure, a list or an indicator. It belongs to no dashboard.
- A **dashboard** is a layout of **sections**, in which widgets are **placed**.
- The same widget can be placed on as many dashboards as you like.
- A dashboard is **assigned to roles**: each person sees one tab per dashboard, across all their roles.

:::warning[Editing a widget edits it everywhere]
A widget is shared. Editing it changes **every** dashboard that places it, and a widget still placed somewhere cannot be deleted. For a variant, create a new widget.
:::

## The three types of widgets

| Type | What it shows | Source |
|---|---|---|
| <span class="ui">Metric</span> | A figure prepared in advance by a service (items below the threshold, open work orders…), with its icon. | A **metric** you choose, and a scope: <span class="ui">All sites</span>, <span class="ui">My sites</span> or <span class="ui">My default site</span>. |
| <span class="ui">List</span> | The first rows of a list screen (up to 50), with the columns chosen. | A <span class="ui">List screen</span> and criteria. |
| <span class="ui">KPI</span> | A figure computed over a screen's rows, compared with a target. | A screen, a <span class="ui">Measure</span> (<span class="ui">Count</span>, <span class="ui">Sum</span>, <span class="ui">Average</span>, <span class="ui">Minimum</span>, <span class="ui">Maximum</span> or <span class="ui">Share (%)</span>), a measured field, a <span class="ui">Target</span>, a <span class="ui">Warning threshold</span> and a <span class="ui">Critical threshold</span>. It shows as <span class="statut">On track</span>, <span class="statut">Watch</span> or <span class="statut">Critical</span>. |

### Create a widget

1. Open <span class="ui">Widgets</span> and choose <span class="ui">Add a widget</span>, or, from a dashboard's layout, <span class="ui">New widget…</span>.
2. In the identification, enter the code (or generate it), the **name** (for designers) and, if needed, documentation that is **never** shown to users.
3. Choose the type, then the source in the <span class="ui">Data</span> section.
4. In the display section, enter the **title** and the **description** in English and French. The description is shown to users behind a small information icon: write it for the person reading the dashboard (what is counted, why it matters).
5. Save. The <span class="ui">Preview</span> tab shows the widget with **your** data.

### The criteria of a list or KPI widget

<span class="ui">Criteria…</span> opens the advanced search. These are the same criteria as the lists': what the widget counts is exactly what the screen would list with these filters. Tokens can be used: `{today}`, `{today-7}` for dates, `{me}` for a person, `{mySite}` for the default site of **each reader**. A token with no value (for example `{mySite}` for someone with no default site) matches **nothing** rather than widening the result. For a list widget, <span class="ui">Columns</span> chooses the columns (none: all of them), and <span class="ui">Rows per page</span> limits the number of rows.

### Everyone sees their own data

A widget reads **the data of the person looking at it**: if it shows a list they are not allowed to open, they see a padlock (<span class="ui">You may not see this data</span>) instead of the figures. The designer's metric picker offers only the metrics **you** can read: a missing metric is one you lack the rights for.

Other limits: a KPI reads every row but is refused beyond 5,000 rows; a list widget shows 50 at most.

## Design a dashboard

1. Open <span class="ui">Dashboards</span> and choose <span class="ui">Add a dashboard</span>.
2. Enter the code, the name and a <span class="ui">Position</span> (the smallest comes first among the tabs), then the title in two languages.
3. Save, then open the <span class="ui">Layout</span> tab.
4. Choose <span class="ui">Add a section</span>. A section has an optional title, a **width** and a <span class="ui">Compact widgets</span> flag.
5. In the section, choose <span class="ui">Place a widget</span> and take it from the library.
6. Open the dashboard's <span class="ui">Roles</span> tab and tick those that must see it (or do it from the <span class="ui">Dashboards</span> tab of each role).

### Width, in quarters

The page is divided into **four quarters**. A section asks for **one to four quarters** of the page width (<span class="ui">A quarter</span>, <span class="ui">Half</span>, <span class="ui">Three quarters</span>, <span class="ui">Full width</span>); it takes the full width by default. Narrower sections **share a row**. Likewise, a widget asks for one to four quarters **of its section**, which decides how many widgets fit side by side. Each row is then stretched to the full width: no column is left empty.

### Compact sections

A section marked <span class="ui">Compact widgets</span> shows each of its widgets on **a single line** (label and figure side by side). It is the right choice for a band of key figures at the top of the page or a side column. The metric widgets of the shipped dashboards are placed in compact sections, with their metric's icon.

In the layout, each section can be moved (<span class="ui">Move before</span>, <span class="ui">Move after</span>), edited or deleted; each placed widget can be edited, opened in the library or **removed from the section** (it stays in the library). An empty section takes no room on the dashboard.

### Copy a dashboard

The copy takes the sections, the placement of the widgets and the name, which you can change afterwards. The widgets are **shared, not duplicated**.

## Translations

A widget, a dashboard and a section each have a **name** (for designers) and **translations** of their title and description, one per language. Each user reads the text in their language, otherwise another one, otherwise the name. A KPI widget can also carry a translated unit.

## Shipped dashboards

The platform ships dashboards for each job, under `STD-` codes. Among them: <span class="ui">Reprocessing</span> and <span class="ui">My reprocessing notices</span>, <span class="ui">Dispatch</span> and <span class="ui">My dispatch requests</span>, <span class="ui">Instruments</span>, <span class="ui">Stores</span>, <span class="ui">Tool crib</span>, <span class="ui">Purchasing</span>, <span class="ui">Receiving</span>, <span class="ui">Maintenance operations</span>, <span class="ui">My work</span>, <span class="ui">Asset health</span>, <span class="ui">Platform administration</span> and <span class="ui">Accounts review</span>. Each is assigned to the shipped role whose job warrants it; the Platform administrator also sees all the managers' dashboards.

:::danger[Do not edit a shipped dashboard or widget]
Shipped dashboards and widgets are **rewritten each time the setup script is applied again**: any change you make to them is then lost, and a widget or dashboard the script no longer declares is deleted. For a variant, **create your own elements, under your own codes**, without the `STD-` prefix. Only role assignments are added and never removed: removing a role from a shipped dashboard in the script does not remove it from a database that already had it.
:::

A role sees the figures of a dashboard if its read privileges cover what the widgets read. When you compose a dashboard for a role, check that the role holds read access to each screen and each metric placed (see [Users and access](./utilisateurs-et-acces.md)).

## On the reader's side

Users find their dashboards under <span class="ui">Dashboards</span>. A tab loads only when it is opened; the refresh button reads it again.

## Learn more

- [Dashboard (user side)](../prendre-en-main/tableau-de-bord.md)
- [Users and access](./utilisateurs-et-acces.md)
- [Reprocessing indicators](../retraitement/rapports-et-indicateurs.md)
