---
sidebar_position: 7
slug: /reprocessing/reports-and-indicators
title: "Reports, dashboards and notifications"
description: "The three shipped reprocessing reports, the operator's and requester's dashboards, and the notifications sent to the team."
---

# Reports, dashboards and notifications

The unit head wants a sheet to leave by the cart, to know on opening how many notices are waiting and which orders are under way, and for the team to be told when something starts. The reprocessing module ships all of that.

## The shipped reports

Three reports are shipped with the platform (their name starts with `STD-`).

| Report | Where | Who sees it | Content |
|---|---|---|---|
| **Reprocessing order** | An order's page, print button | Reprocessing operator, administrator | The header (site, store room, bin, collection routine, status, dates), the attached notices, the groups **as a tree** with their routine, status, partition value, their instruments (state, location, container, kit they belong to) and their operations (type, planned minutes, done by, done on), the disassembled kits taken out of the groups, and the follow-up tasks. A summary gives the number of instruments and of operations done. |
| **Reprocessing orders** (list) | The order list, print menu | Reprocessing operator, administrator | The list's rows, within the search and filters in force, with the number of orders. Three optional parameters: <span class="ui">Status</span>, <span class="ui">Created from</span>, <span class="ui">Created before</span>. |
| **Reprocessing notice** | A notice's page, print button | Reprocessing requester, operator, administrator | The origin, the reference, the store room, the status, the order the notice is attached to with its status, and the notes. |

The order sheet and the notice sheet are **quick-print**: each has a print button of its own in the page header. The list report is chosen from <span class="ui">Print…</span>. See [Export, printing and import](../prendre-en-main/export-impression-import.md).

:::note[If a report does not appear]
The shipped reports do not install themselves: an administrator must import them once (see [Reports](../administration/rapports.md)). A report is offered only to the roles that carry it.
:::

The order sheet is a good basis for the batch record: print it at the end of reprocessing, when the status is <span class="statut">Completed</span>.

## The dashboards

The dashboard is the user's home page; each dashboard is a tab there (see [Dashboard](../prendre-en-main/tableau-de-bord.md)). The reprocessing dashboards say **orders** and **notices** for what the screens call reprocessing orders and reprocessing notices: it is the same thing.

### "Reprocessing" (operator)

For the **Reprocessing operator** and the administrator.

| Element | What it shows |
|---|---|
| Open notices | The notices issued, not yet attached. |
| Orders in preparation | The orders collecting or in preparation, not yet started. |
| Orders under way | The orders started, not completed. |
| Follow-up tasks to do | The follow-up tasks to do; an order cannot be closed while any remain. |
| Groups to run | The groups of started orders still pending or in progress: the operations that remain. |
| Orders completed (30 days) | The orders completed in the last 30 days, closed or not. |
| Notices to take in charge (list) | The open notices, oldest first: code, origin, reference, store room, date, site. |
| Orders in progress (list) | The orders collecting, in preparation or started, oldest first. |
| Follow-up tasks to do (list) | Oldest first, each with its order. |
| Orders to close (list) | The <span class="statut">Completed</span> orders not yet closed. |

A second tab, "Instruments", brings together for the operator what they take from the inventory: the kits to prepare and the tools that are not operational or operational.

### "My reprocessing notices" (requester)

For the **Reprocessing requester**: the list of **their own** notices still open or attached, most recent first, with their status, their store room and the order they ended up in.

### Who sees what

Each indicator reads the data with **the person's own privileges**: someone who may not read orders sees a padlock instead of the figure.

## The notifications

Three events notify the team, in the bell at the top of the screen (see [Notifications](../prendre-en-main/notifications.md)). They are sent to the group **`STD-NOTIF_REPROCESSING`**, "Reprocessing: notices raised, orders started and completed", and to the administrators.

| Code | When | What the notification says | What it opens |
|---|---|---|---|
| `RPR-NOTICE-OPEN` | A notice is born: by hand, from a dispatch task, or when a return order is received. | "Reprocessing notice … - store room …": the site, the store room, the origin, who raised it. | The notice's page. |
| `RPR-ORDER-START` | An order starts. | "Reprocessing order … started": the store room, the site, who started it, the number of instruments (tools of kits included). | The order's page. |
| `RPR-ORDER-COMPLETE` | An order is completed. | "… completed": the number of instruments released, and a reminder to open the follow-up tasks if anything is left to do. | The order's page. |

**The group is shipped empty.** For the attendant and the unit head to receive these notifications, an administrator must add the members to it (<span class="ui">Security</span> › <span class="ui">Groups</span>). The text and recipient of the templates are set in <span class="ui">Configuration</span> › <span class="ui">Notification Templates</span> (see [Notifications](../administration/notifications.md)). The text is filled in when it is read: changing the template also changes the notifications already received.

## Learn more

- [The reprocessing cycle](./apercu.md)
- [Reprocessing orders](./prises-en-charge.md)
- [Dashboard](../prendre-en-main/tableau-de-bord.md)
- [Reports (administration)](../administration/rapports.md)
