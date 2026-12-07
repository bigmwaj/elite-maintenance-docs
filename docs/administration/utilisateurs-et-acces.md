---
sidebar_position: 1
slug: /administration/users-and-access
title: "Users and access"
description: "Create accounts, compose roles and groups, limit the sites covered and track who did what."
---

# Users and access

A new attendant joins the medical device reprocessing department (MDRD). The OR store keeper changes jobs. A biomedical technician leaves the hospital. Each time, the administrator has to decide **who gets into the platform, what they see and what they can change**. This page explains how the platform answers these questions: accounts, roles, groups and privileges.

## Before you start

:::note[Required privileges]
The **Platform administrator** role (`STD-PLATFORM_ADMIN`) gives access to everything. To delegate, grant the privileges of the family concerned (`USER_READ` and `USER_WRITE`, `ROLE_READ` and `ROLE_WRITE`, `GROUP_READ` and `GROUP_WRITE`) and the matching menu privilege.
:::

The screens are under <span class="ui">Platform</span> › <span class="ui">Security</span>: <span class="ui">Users</span>, <span class="ui">Roles</span>, <span class="ui">Privileges</span>, <span class="ui">Groups</span> and <span class="ui">Audit Logs</span>.

## How the platform decides what a person can do

The principle is simple: **the platform, and the platform alone, decides**. Your organization's sign-in service proves who the person is; it grants no rights in Elite Maintenance. Rights come from the roles assigned to the account.

```mermaid
flowchart LR
  A[Contact] --> B[Account]
  B --> C[Roles]
  B --> D[Groups]
  D --> C
  C --> E[Privileges]
  C --> F[Sites covered]
  C --> G[Dashboards]
```

- An **account** is always linked to **a contact** (the person in the directory). There is no separate user name: the contact's code identifies the account.
- A **role** brings together privileges, sites and dashboards.
- A **group** brings together accounts and receives roles: all its members get them.
- A **privilege** opens a family of screens, for reading or for writing.

## Create an account

1. Check that the person exists in <span class="ui">Organization</span> › <span class="ui">Contacts</span>. Their **email** must be filled in, because it is used at the first sign-in.
2. Open <span class="ui">Security</span> › <span class="ui">Users</span> and choose <span class="ui">Add User</span>.
3. In the <span class="ui">Contact</span> field, type the name or pick it from the list with the search button.
4. Choose <span class="ui">Create User</span>.
5. Once the account is created, assign it roles (<span class="ui">Roles</span> tab) and, if needed, groups (<span class="ui">Groups</span> tab).
6. If the person works mostly at one site, choose their <span class="ui">Default site</span> (see below).

An account's contact can no longer be changed after creation: changing the contact would give another person all of the account's roles. To replace someone, create a new account.

### The first sign-in

At their first sign-in, the person authenticates with your organization's sign-in service. The platform then looks for **the account whose contact carries the same email, verified by that service**. If it finds it, it links the two for good; later sign-ins no longer need the email. Otherwise, the sign-in is refused and the home page says why.

:::tip[Keep in mind]
The contact's email must be **identical** to the one in the sign-in service. A typo in the contact is the most frequent cause of a refused first sign-in.
:::

### The base role of every account

Every new account automatically receives the **Core user** role (`STD-CORE_USER`). It gives what everyone needs: edit their own profile, save their list queries, export and print, read the figures of their dashboards and consult the lists of values and classifications that forms use. An account with no other role therefore sees little more than its profile and its home page.

### The default site

The <span class="ui">Default site</span> field is preselected in every form that asks for a site. Rule to know: it must be **one of the sites covered by the account's roles**. A new account has no role yet, so the field is available only after the account is saved and given a role that covers at least one site. If a role expires later, the record shows that the site is no longer covered; choose another one, or none.

## Deactivate or delete an account

The <span class="ui">Status</span> column of the user list shows whether the account is <span class="statut">Active</span> or <span class="statut">Inactive</span>. An inactive account is refused at sign-in (the person sees "your account on this platform is disabled") and no longer receives notifications. To remove access for someone who is leaving, also remove their roles and groups, or let their end date arrive. Deleting an account requires the `USER_DELETE` privilege.

## Roles

Open <span class="ui">Security</span> › <span class="ui">Roles</span>. A role's record has up to six tabs:

| Tab | What it contains |
|---|---|
| <span class="ui">Role</span> | The name and the description. |
| <span class="ui">Users</span> | The accounts that have this role, with their dates. |
| <span class="ui">Groups</span> | The groups that receive this role. |
| <span class="ui">Privileges</span> | What the role allows. |
| <span class="ui">Sites</span> | The sites the role covers. |
| <span class="ui">Dashboards</span> | The dashboards the role shows (visible if you can list dashboards). |

The record's copy button creates a new role from an existing one: it is the right way to build an in-house role from a shipped role.

### Sites covered: empty means no site

In the <span class="ui">Sites</span> tab, tick the sites the role covers. **A role with no site ticked covers no site**; it does not cover "all sites". A person's sites are the union of the sites of all their current roles. This information feeds the default site and the "my sites" scope of dashboards.

A site created later is added automatically to the Platform administrator role only. For the other roles, tick it yourself.

### A role's dashboards

The <span class="ui">Dashboards</span> tab chooses which ones the role shows. Each person sees one tab per dashboard, across all their roles. See [Dashboards and widgets](./tableaux-de-bord-et-widgets.md).

## Groups

A group is used to handle **several people at once**: "all MDRD attendants", "the OR night team". Open <span class="ui">Security</span> › <span class="ui">Groups</span>, create the group, add its members (<span class="ui">Users</span> tab) and its roles (<span class="ui">Roles</span> tab). A person's privileges are the union of those of their direct roles and those of their groups' roles.

Groups are also used as **notification recipients**: see [Notifications](./notifications.md).

## Start and end dates

Each assignment (user ↔ role, user ↔ group, group ↔ role) can carry an <span class="ui">Activation date</span> and an <span class="ui">Expiration date</span>. The assignment is in one of three states, shown in the <span class="ui">Status</span> column:

| Status | Meaning |
|---|---|
| <span class="statut">Scheduled</span> | The activation date is in the future: nothing is granted yet. |
| <span class="statut">Active</span> | The assignment is in force today. |
| <span class="statut">Expired</span> | The expiration date has passed: nothing is granted any more. |

This is the right answer for a replacement, an internship or a fixed-term contract: set the end date when you make the assignment rather than thinking about it later. **An end date earlier than the start date is refused.**

## Privileges

A privilege is written in capitals: a family and a right, for example `REPROCESSING_ORDER_WRITE`. The <span class="ui">Security</span> › <span class="ui">Privileges</span> screen lists them read-only, with the service concerned; you do not create them, they ship with the platform.

Four kinds of privileges coexist:

- **Read and write** (`<FAMILY>_READ`, `<FAMILY>_WRITE`): read opens the screen and its data, write lets you create, edit and delete. They protect the data itself.
- **Menu** (`MENU_<SCREEN>`): it **shows** the entry in the menu and authorizes the screen's address. It does not protect data. A user who has `CONTACT_READ` to feed a choice field can use that field without seeing the Contacts screen in their menu.
- **Status** (`<FAMILY>_STATUS_<STATUS>`): the right to **move** a record to a precise status. It is separate from the right to edit it. For example, an attendant can edit a reprocessing order without being able to close it.
- **Special**: for example `PROFILE_SIGN_IN_MANAGE`, which shows the "Manage my sign-in" link of the profile. A demonstration installation can remove it from the Core user role.

:::warning[A role must contain the reads its forms need]
When a screen calls another part of the platform, it does so **with the person's rights**. Approving a purchase order requires, besides write access to purchase orders, read access to items, units of measure, store rooms, tools, sites and contacts. A role missing one of them gets a refusal in the middle of the work. When composing a role, think of the "supporting" reads as much as the job's own rights.
:::

The Platform administrator role is special: it grants **every privilege, present and future**, without having to assign them to it. No other role can imitate it.

## Shipped roles

Shipped roles carry the `STD-` prefix and read apart from the ones you add. They are a starting point: copy one to adapt it rather than editing it.

| Role (code) | Who it is for |
|---|---|
| Platform administrator (`STD-PLATFORM_ADMIN`) | Full access. It also receives every notification and can print every report. |
| Core user (`STD-CORE_USER`) | Given to every account: profile, saved queries, exports, printing, reading dashboards. |
| Reprocessing operator (`STD-REPROCESSING_OPERATOR`) | Takes charge of instruments and conducts their reprocessing; also holds the inventory rights its steps call on. |
| Reprocessing requester (`STD-REPROCESSING_REQUESTER`) | Reports instruments to reprocess (notices). |
| Dispatcher (`STD-DISPATCHER`) | Handles dispatch requests and their delivery; reads and writes reprocessing notices. |
| Dispatch requester (`STD-DISPATCH_REQUESTER`) | Requests intervention equipment and confirms its receipt. |
| Store keeper (`STD-STORE_KEEPER`) | Runs the store rooms, stock, tools and receiving. |
| Inventory manager (`STD-INVENTORY_MANAGER`) | Manages the item catalogue, stock levels and store rooms. |
| Buyer (`STD-BUYER`) | Purchase requests, purchase orders and vendors. |
| Procurement manager (`STD-PROCUREMENT_MANAGER`) | Purchasing, spending and the vendor base. |
| Maintenance manager (`STD-MAINTENANCE_MANAGER`) | Manages maintenance operations. |
| Maintenance planner (`STD-MAINTENANCE_PLANNER`) | Plans and schedules the work. |
| Maintenance supervisor (`STD-MAINTENANCE_SUPERVISOR`) | Supervises the execution of the work. |
| Maintenance technician (`STD-MAINTENANCE_TECHNICIAN`) | Carries out the tasks. |
| Requester (`STD-REQUESTER`) | Submits work requests. |
| Asset manager (`STD-ASSET_MANAGER`) | Manages the asset register and asset health. |
| Reliability engineer (`STD-RELIABILITY_ENGINEER`) | Analyses failures. |
| Workforce manager (`STD-WORKFORCE_MANAGER`) | Teams, schedules and certifications. |
| Auditor (`STD-AUDITOR`) | Read-only access for auditing. |

:::note[The exact names]
Roles are stored with the English descriptions above; the French edition of this table translates them. In the <span class="ui">Roles</span> screen, search by code.
:::

:::info[Hospital (intra-hospital)]
The Dispatcher and Dispatch requester roles receive the rights on dispatch **orders** (read, write, statuses <span class="statut">Planned</span>, <span class="statut">Prepared</span>, <span class="statut">Delivered</span>).
:::

:::info[Reprocessing center]
The same roles receive the rights on transfer orders, return notices, shipments and runs.
:::

## Track who did what

### The audit log

<span class="ui">Security</span> › <span class="ui">Audit Logs</span> is a **read-only** history of changes to security and accounts: creating, editing and deleting roles, assigning privileges, sites and dashboards, user ↔ role, user ↔ group and group ↔ role assignments (with their dates before and after), creating and deactivating accounts, changing the default site, report roles and report files. Each line shows <span class="ui">When</span>, <span class="ui">Actor</span>, <span class="ui">Action</span> and the object touched. An assignment that changes nothing writes nothing.

Nothing other than security and accounts is logged there yet: changes to a reprocessing order or a work order do not appear.

### Sign-in history

Each person finds their own sign-ins in <span class="ui">My profile</span> › <span class="ui">Sign-in history</span>. Only attempts resolved to an account are recorded: an attempt whose email matches no account is not kept.

## Rules to know

- An account's email cannot be changed from the profile: it is what links the first sign-in.
- The platform holds no password. The <span class="ui">Manage my sign-in</span> link of the profile leads to the account page of your sign-in service, for holders of `PROFILE_SIGN_IN_MANAGE`.
- The sites covered by a role are **information**: no screen filters its lists by them yet.
- A role change can take a few minutes to reach the session of someone already signed in; if in doubt, ask them to sign in again.

## Learn more

- [Roles and profiles](../decouvrir/roles-et-profils.md)
- [Organization and sites](./organisation-et-sites.md)
- [Commissioning: organization and access](../mise-en-service/organisation-et-acces.md)
- [Signing in and your profile](../prendre-en-main/connexion-et-profil.md)
