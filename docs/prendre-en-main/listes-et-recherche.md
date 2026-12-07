---
sidebar_position: 3
slug: /get-started/lists-and-search
title: "Lists and search"
description: "Filter, sort and page through a list, build an advanced search and save your queries."
---

# Lists and search

Before the shift change, the unit head wants to see every reprocessing notice at their site that has been open for more than two days. The store keeper looks for the kits of a store room. Every list in Elite Maintenance is filtered, sorted and browsed the same way, and advanced search lets you keep a query to run again every day.

## Reading a list

A list shows a table: one row per record, one column per useful field. At the bottom, the paginator shows the range displayed ("1 – 25 of 120") and lets you choose the number of <span class="ui">Items per page</span>, go to the <span class="ui">Next page</span> or <span class="ui">Previous page</span>, or go to the <span class="ui">First page</span> or <span class="ui">Last page</span>.

The **pencil** on each row opens the record. It becomes <span class="ui">View</span> if you only have the read privilege.

## Sorting

Click a column header to sort the list; a second click reverses the direction. Columns that cannot be sorted (some classification fields, for example) do not react.

## Filtering by column

The row under the headers holds one filter field per column. Type a value: the list narrows. Several filters **add up** (AND).

A small **operator** button comes with the fields. It changes how the value is compared:

| Operator | Meaning |
|---|---|
| contains | The text contains the value (the default on a text field). |
| equals (exact) | The exact value. |
| does not equal | Anything but this value. |
| greater than, less than | Number comparison. |
| on or after, on or before | Date bounds. |
| is any of, is none of | Several values separated by commas. |
| is under (or is), is not under | On a classification: the node itself or its descendants. |
| has no value, has a value | The field is empty, or it is filled in. |

Some fields (status, active/inactive, yes/no) are filtered with a simple list of choices: <span class="ui">All</span>, <span class="ui">Active</span>, <span class="ui">Inactive</span>.

The <span class="ui">Reset the search</span> icon (a crossed-out filter) clears the filters and returns to the full list.

## Advanced search

The <span class="ui">Advanced search…</span> icon (a magnifying glass with a list) opens a window for searches that go beyond the column filters. When a search is in force, the icon takes the primary colour and its tooltip says so: <span class="ui">Advanced search… (a search is narrowing this list)</span>. That way, a narrowed list is never mistaken for the full list.

The window has three tabs: <span class="ui">Query</span>, <span class="ui">Sort</span> and <span class="ui">Help</span>.

### Groups and criteria

A search is made of **groups**. The rule is simple:

- the **criteria of one group** add up: they must **all** be true (<span class="ui">All of these conditions</span>);
- **groups** are joined by <span class="ui">OR</span>: a record that matches **a single** group is kept;
- one group is enough.

To build a group, click <span class="ui">Add a group</span>, then <span class="ui">Add a criterion</span>: choose the <span class="ui">Field</span>, the <span class="ui">Operator</span> and the <span class="ui">Value</span>. With no group, every row is listed.

:::tip[An example at the MDRD]
To see the reprocessing notices that are open **or** attached to a reprocessing order, create two groups, each with a criterion on the status.

To see the notices that are open **and** created by you, put two criteria in a single group.
:::

### Classification and attributes

For objects that can be classified (items, assets, workers, etc.), each group has two blocks besides the usual criteria:

- **Classification**: finds the records classified under a node of a system. Choose the <span class="ui">System</span>, then <span class="ui">Choose in the tree</span> to pick the classification; the "is under (or is)" operator includes the sub-classifications.
- **Classification attributes**: finds the records by the value of an attribute their classification gives them. Choose the classification, then the <span class="ui">Attribute</span> and its value. If the classification defines no attribute, the window says so.

These two blocks combine with the criteria of their group. In the selection tree, deactivated classifications are still offered: a search must be able to find records classified under a retired node.

### Sorting

The <span class="ui">Sort</span> tab lets you choose the field (<span class="ui">Sort by</span>), then <span class="ui">Then by</span> to add sorts, and the <span class="ui">Direction</span>: <span class="ui">Ascending</span> or <span class="ui">Descending</span>. By default, <span class="ui">The list's own order</span> applies.

### Applying

<span class="ui">Apply</span> closes the window and narrows the list.

## Dynamic values

Instead of a fixed value, some fields accept a **dynamic value**, recalculated **each time** the search runs and **for the person running it**. Click the <span class="ui">Use a dynamic value</span> button next to the criterion's value. It appears only on fields that accept it.

| Value | Available on | Means |
|---|---|---|
| `{today}` | Date and date-time fields | Today. On a date-time field, the very start of the day. |
| `{today-7}`, `{today+3}` | Date and date-time fields | A number of days before (minus) or after (plus) today. In the window, enter the number in the <span class="ui">± days</span> box. |
| `{me}` | <span class="ui">Created by</span>, <span class="ui">Changed By</span> | You, the person running the search. |
| `{mySite}` | Site fields | Your default site, as set in your [profile](./connexion-et-profil.md). |

Examples:

- <span class="ui">Due Date</span> on or before `{today}`: everything due today or overdue.
- <span class="ui">Created</span> on or after `{today-7}`: everything created in the last seven days.
- <span class="ui">Created by</span> equals `{me}`: the records you created.
- <span class="ui">Site</span> equals `{mySite}`: the records of your own site.

Good to know:

- A saved query **keeps the dynamic value itself**, not the date or the name it stood for when it was saved. A shared query "Created by equals Me" therefore shows each person their own records, and "the last 7 days" are still the last 7 days the following month.
- "Today" is the current day in **UTC** (universal time). Depending on your time zone, it may change in the evening rather than at your midnight.
- **A dynamic value with no value matches nothing.** If you have no default site, a criterion on `{mySite}` returns **no** record (it does not return everything, and does not produce an error). Set your default site in your profile.
- The button is offered for comparisons with **a single value**, not for "contains", "is any of" or "is none of". With "is any of", you can still enter a dynamic value as one of the values in the list.

The window's <span class="ui">Help</span> tab repeats these explanations.

## Saved queries

A query you use often can be **saved**. In the advanced search window, the <span class="ui">Saved queries</span> area lists those of the screen; choose one to load its groups (<span class="ui">None — groups below</span> returns to a free search).

- **Save**: <span class="ui">Save as a new query</span>. Give a <span class="ui">Name</span> and choose the <span class="ui">Visibility</span>.
- **Update**: <span class="ui">Save the changes to this query</span>. The window shows <span class="ui">Modified since it was loaded</span> when you have changed a loaded query.
- **Default query**: <span class="ui">Make it my default for this list</span> applies the query every time the list opens. <span class="ui">Stop using it as my default</span> undoes it.
- **Delete** a saved query.

### Private or public

| Visibility | Who sees it | Can it be changed? |
|---|---|---|
| <span class="ui">Private</span> | You alone. | Yes, and you can delete it. |
| <span class="ui">Public</span> | Everyone. | **No**: a public query can be run or copied, not changed. |

<span class="ui">Make public</span> is **irreversible**: once public, you can no longer change it, make it private or delete it. To make it evolve, <span class="ui">Copy as a private query</span> creates a copy ("Copy of…") that you change as you wish. A query that belongs to someone else is handled the same way: you run it or copy it.

:::note
A saved query is also the basis of **custom exports** and of some **widgets**: see [Export, printing and import](./export-impression-import.md).
:::

## Rules to know

- A field that is refused to you does not block the page: the list of choices says you have no access to it.
- The lists you consult show you only what your roles let you read.
- When you change filters quickly, only the answer to the **last** request is shown: the list never shows rows that do not match the visible filters.

## Learn more

- [Records: tabs, codes, statuses](./fiches.md)
- [Export, printing and import](./export-impression-import.md)
- [Finding your way around](./se-reperer.md)
