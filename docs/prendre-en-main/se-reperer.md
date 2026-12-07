---
sidebar_position: 2
slug: /get-started/finding-your-way
title: "Finding your way around"
description: "Home page, menu, breadcrumb, page header, moving between records and refused pages."
---

# Finding your way around

The dispatcher has to go from a reprocessing order to a dispatch request, then check a kit in the store room. Every page of Elite Maintenance follows the same layout: once you know it, you can find your way everywhere.

## The home page

Once you are signed in, the home page presents your organization ("Welcome to…") and **cards**, one per module you have access to, grouped under <span class="ui">Business modules</span> and <span class="ui">Support features</span>. A card opens the first page of the module that your privileges let you open. A card shows <span class="ui">Coming soon</span> when the module is not available yet, and <span class="ui">You don't have access to this module</span> when your roles do not open it. The <span class="ui">Go to Dashboard</span> button takes you to your [dashboard](./tableau-de-bord.md).

## The side menu

The menu on the left shows **only what your roles open to you**. A module appears only if at least one of its pages is open to you. The <span class="ui">Toggle navigation</span> button in the header collapses it.

:::note[Why is a menu missing?]
A page opens when you hold the privilege to read its data **and** the privilege to display its menu entry. If a colleague sees a page that you do not, compare your roles in the <span class="ui">Access</span> tab of your [profile](./connexion-et-profil.md). A link to a page that is not open to you leads to the <span class="ui">Access denied</span> page (see below).
:::

## The breadcrumb

Under the header, the breadcrumb (<span class="ui">Breadcrumb</span>) shows where you are, for example <span class="ui">Reprocessing</span> › <span class="ui">Orders</span> › <span class="ui">Edit</span>. It follows the menu path down to the current page.

## The page header

Every page has the same header:

- the page's **icon** and **title**, the same icon as its menu entry;
- on a **list**, a short description of the object it manages;
- on a **record**, the **record's number**: "Number: **value**". When the object belongs to a site, the site is part of it: "Site: **SITE0001** · Asset Number: **AST00042**". A three-level record, such as stock, adds the store room: site, store room, item number;
- the page's action buttons (Save, Add, Print…), and on the right the <span class="ui">More actions</span> menu.

### The More actions menu

The three-dot menu (<span class="ui">More actions</span>) **repeats every action of the header**, in groups separated by a line:

1. **What creates**: Add or Save, the page's other ways of creating, then import (see [Export, printing and import](./export-impression-import.md)).
2. **What works on the data**: <span class="ui">Advanced search…</span>, <span class="ui">Reset the search</span>, <span class="ui">Export</span> and the page's own actions.
3. **The way out**: Cancel or Back.

A read-only user does not see the first group.

## Read-only pages

If you can **read** a page without being able to **write** to it, the platform hides nothing; it blocks changes:

- on a list, the pencil becomes <span class="ui">View</span>;
- on a record, the fields are greyed out and the browse buttons (the list icon that opens a selection) are removed;
- the buttons to add, save, upload, change status and import do not appear.

## Leaving a record with unsaved changes

If you leave a record after changing fields without saving, the platform **asks you to confirm first**. This applies when you click a link, the menu, Back, and even when you close the browser tab. Nothing is lost by accident.

Changes you have just saved do not, of course, trigger the question.

## Moving from one record to another

When you open a record from a list, navigation buttons appear in the header:

| Button | Action |
|---|---|
| `\|<` <span class="ui">First record</span> | Goes to the first record in the list. |
| `<` <span class="ui">Previous record</span> | Moves back one record. |
| `>` <span class="ui">Next record</span> | Moves forward one record. |
| `>\|` <span class="ui">Last record</span> | Goes to the last record. |
| <span class="ui">Back to the list</span> | Returns to the list, with your filters. |

A counter shows your position (for example "3 / 12"). The records follow the list as you filtered and sorted it. Two safeguards:

- if the current record has unsaved changes, the platform asks whether you want to <span class="ui">Discard</span> them before changing records;
- if the list has changed since you opened it (records added, deleted or reordered), the next record may not be found: the platform then offers <span class="ui">Back to the list</span> so you can see it as it is now.

## The footer

The footer shows the copyright and your organization's **technical support**: a phone number (<span class="ui">Call support</span>) and an email address (<span class="ui">Email support</span>). Each appears only if it is filled in. The <span class="ui">About</span> page repeats these contact details.

## The Access denied page

If you open a page you do not have the privilege for, or if the page's main data is refused to you, the platform shows **Access denied**: "You don't have the required role or permission to view this page." The <span class="ui">Back to dashboard</span> or <span class="ui">Back to the application</span> button takes you somewhere safe.

In a form, a refusal on a **secondary list** (the list of choices of a field, for example) does **not** make you leave the page: the field tells you it has no access to the list, and what you have entered is kept.

To get access, ask your administrator for the appropriate role (see [Roles and profiles](../decouvrir/roles-et-profils.md)).

## Learn more

- [Lists and search](./listes-et-recherche.md)
- [Records: tabs, codes, statuses](./fiches.md)
- [Notifications](./notifications.md)
