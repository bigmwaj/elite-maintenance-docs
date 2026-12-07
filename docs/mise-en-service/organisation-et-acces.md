---
sidebar_position: 2
slug: /commissioning/organization-and-access
title: "Organization and access"
description: "Declare the organization, the site, the contacts, the accounts, the roles, the notification groups, the dashboards and the reports."
---

# Organization and access

Before an instrument goes into a reprocessing order, the platform must know **who the hospital is** and **who is allowed to do what**. This page follows the order to respect: the organization, the site, the people, their accounts, their roles, then what makes their day easier (notifications, dashboards, reports).

## Before you start

:::note[Required privileges]
Shipped administration role (`STD-PLATFORM_ADMIN`). It holds every privilege, including importing report packages.
:::

## 1. The organization's account

Open <span class="ui">Platform</span> › <span class="ui">Organization</span> › <span class="ui">Account</span>.

1. Enter the organization's name and its welcome message (the slogan).
2. Click <span class="ui">Upload logo</span> (PNG, JPEG, GIF or WebP; a wide logo displays best).
3. Fill in the support email and phone: they appear in the footer.
4. Save.

The logo and the name are also the header of every printed report.

## 2. The site

Open <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Sites</span> and create the hospital's site.

:::info[Hospital (intra-hospital)]
A hospital has **only one active site**. The platform refuses to create a second one while an active site exists. A deactivated site no longer counts.
:::

:::info[Reprocessing center]
A center can declare several active sites.
:::

When the site is created, the platform opens two technical store rooms for you: <span class="ui">Out of stores</span> (code `OUT`) and <span class="ui">Added to kit</span> (code `KIT`). Do not look for them in your pick lists: they serve the platform's processes (issues, kits). The new site is also added automatically to the administration role, and to no other.

A site code cannot be corrected: if it is wrong, deactivate the site and create another one.

## 3. The contacts

Open <span class="ui">Platform</span> › <span class="ui">Organization</span> › <span class="ui">Contacts</span>. A contact is a person (or a company: vendor, tool owner). **Every person who will sign in must have a contact**; you can also import them from a workbook (see [Export, printing and import](../prendre-en-main/export-impression-import.md)).

The contact's email matters: at the first sign-in, the platform recognizes the person by this email. It cannot be changed from the person's profile page.

## 4. The user accounts

Open <span class="ui">Platform</span> › <span class="ui">Security</span> › <span class="ui">Users</span> and create an account for each contact who signs in.

- A new account automatically receives the base role `STD-CORE_USER`: their profile, their saved queries, exports and printing.
- The platform keeps **no password**: the person signs in with the facility's account, and their email must be the same as their contact's. The Elite CSP team makes sure these sign-in accounts exist.
- An account with no job role opens the application, but almost no menu.

See [Users and access](../administration/utilisateurs-et-acces.md).

## 5. The roles

Open <span class="ui">Platform</span> › <span class="ui">Security</span> › <span class="ui">Roles</span>. The shipped roles carry the `STD-` prefix.

| Job at the hospital | Shipped role |
|---|---|
| MDRD attendant and MDRD head | `STD-REPROCESSING_OPERATOR` |
| Operating room, units that report instruments | `STD-REPROCESSING_REQUESTER` |
| Dispatcher | `STD-DISPATCHER` |
| Requester of equipment dispatch for an intervention | `STD-DISPATCH_REQUESTER` |
| Store keeper | `STD-STORE_KEEPER`, `STD-INVENTORY_MANAGER` |
| Buyer | `STD-BUYER`, `STD-PROCUREMENT_MANAGER` |
| Biomedical technician | `STD-MAINTENANCE_TECHNICIAN` (and `STD-MAINTENANCE_SUPERVISOR`, `STD-MAINTENANCE_PLANNER`, `STD-MAINTENANCE_MANAGER`) |
| Work request | `STD-REQUESTER` |
| Asset and reliability management | `STD-ASSET_MANAGER`, `STD-RELIABILITY_ENGINEER` |
| Workforce | `STD-WORKFORCE_MANAGER` |
| Audit | `STD-AUDITOR` |

For each role you will use:

1. Open the role and check the **sites** it covers. **A role with no site covers no site**: it does not mean "every site".
2. If your facility has specific needs, add or remove privileges. For a specific case, create a role of your own rather than changing a shipped role: a platform update could rewrite the shipped role.
3. Assign the role to the users (the role's users tab, or from the user's record), directly or through a group. An assignment can have a validity period; a period that ends before it starts is refused.

:::warning[Building a custom role]
Some actions need read privileges on other domains. For example, approving a purchase order also requires reading the items, the units, the store rooms, the tools, the sites and the contacts. A role that lacks one of them is refused in the middle of the task. Start from a shipped role: it is safer.
:::

## 6. The groups and the notification groups

Open <span class="ui">Platform</span> › <span class="ui">Security</span> › <span class="ui">Groups</span>. A group brings people together and is assigned roles: changing the group is then enough to change the privileges of all its members.

The shipped groups whose name starts with `STD-NOTIF_` are **notification groups**. They are shipped **empty**: as long as they have no member, nobody receives the corresponding notifications (except the administrators, who receive them all). Add the right people to them:

| Group | Receives in particular |
|---|---|
| `STD-NOTIF_REPROCESSING` | A reprocessing notice opened, a reprocessing order started or completed |
| `STD-NOTIF_DISPATCH_DESK` | A dispatch request submitted, an order received |
| `STD-NOTIF_DISPATCH_FOLLOWUP` | A request approved, revised or cancelled; an order or a shipment departing |
| `STD-NOTIF_STOCK_ALERTS` | A low stock, a negative stock |
| `STD-NOTIF_RECEIVING` | A reception accepted, a tool intake request opened |
| `STD-NOTIF_PURCHASING` | A purchase request or a purchase order approved |
| `STD-NOTIF_MAINTENANCE_PLANNING` | A work order created, a preventive maintenance generated |
| `STD-NOTIF_MAINTENANCE_EXECUTION` | A work order status change |
| `STD-NOTIF_MAINTENANCE_ALERTS` | A preventive maintenance generation error |

A notification group reaches **all** its members, never only the person the event concerns. See [Notifications](../administration/notifications.md) and [Notifications](../prendre-en-main/notifications.md).

## 7. The default site

On a user's record (or, for themselves, on their profile), the **default site** must be one of the sites their roles cover. A new account has none, since it has no role yet: assign the roles first, then set the site. This site prefills the forms and is used by the `{mySite}` filter of the lists.

## 8. The dashboards

The shipped dashboards are already linked to the roles: each person sees one tab per dashboard of their roles (for example the reprocessing operator's). Nothing to do, unless you want to remove one from a role or add one to it: open <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Dashboards</span>. See [Dashboards and widgets](../administration/tableaux-de-bord-et-widgets.md).

## 9. The shipped reports

The printable sheets (reprocessing order sheet, transfer slip, preparation plan…) come as **report packages** that you import once.

1. Open <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Reports</span>.
2. Click <span class="ui">Import report packages</span> and choose the files provided by Elite CSP. You can choose several: each one is imported in turn, and a refused package is reported without stopping the others.
3. Open an imported report: state the **roles** that can run it, and activate it. A shipped report cannot be deleted; you deactivate it.

Importing a package requires the administration role, because a report template contains expressions run by the platform. See [Reports](../administration/rapports.md).

## Rules to know

- A person with no contact cannot have an account.
- A role with no site gives access to no site.
- The default site must be one of the sites of the person's roles.
- Hospital mode refuses a second active site.

## Learn more

- [Catalogue and store rooms](./catalogue-et-magasins.md)
- [Organization and sites](../administration/organisation-et-sites.md)
- [Roles and profiles](../decouvrir/roles-et-profils.md)
