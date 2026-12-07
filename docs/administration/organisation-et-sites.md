---
sidebar_position: 2
slug: /administration/organization-and-sites
title: "Organization and sites"
description: "Fill in the hospital's identity, keep the contact directory and manage the sites."
---

# Organization and sites

Before the first instrument is reprocessed, the platform must know **who the organization is** (its name, its logo, who to call when there is a problem), **who the people and companies** it works with are, and **where** it works (its sites). These three pieces of information are set under <span class="ui">Organization</span> and <span class="ui">Configuration</span>.

## Before you start

:::note[Required privileges]
**Platform administrator** role. To delegate: `ACCOUNT_READ`/`ACCOUNT_WRITE` for the account, `CONTACT_READ`/`CONTACT_WRITE` for contacts, `SITE_READ`/`SITE_WRITE` for sites, with the matching menu privileges.
:::

## The organization's account

Open <span class="ui">Organization</span> › <span class="ui">Account</span>. The record brings together:

| Field | What it does |
|---|---|
| <span class="ui">Name</span> | The organization's name, shown on the home page and in <span class="ui">About</span>. |
| <span class="ui">Slogan</span> | Shown under the welcome message of the home page. |
| <span class="ui">Logo</span> | Shown on the public home page. PNG, JPEG, GIF or WebP formats; a wide logo looks best. Use <span class="ui">Upload logo</span>, <span class="ui">Replace logo</span> or <span class="ui">Remove logo</span>. |
| <span class="ui">Support email</span> | Shown to every user, in the footer and in <span class="ui">About</span>. |
| <span class="ui">Support phone</span> | Shown the same way. Digits, spaces, dots, hyphens and parentheses only, with an optional `+` at the start. |
| <span class="ui">Support link</span> | An address starting with `https://`. |

The support details can be read **without signing in**: put the hospital's help desk line there, not a personal number.

The installation's <span class="ui">Operating mode</span> (hospital or reprocessing center) is shown on the record, but it is **set at installation**: it is not changed here. See [Installation modes](../decouvrir/modes-d-installation.md).

:::tip[The logo]
A logo in WebP format shows on screen but **does not appear on printed reports**. Prefer PNG or JPEG.
:::

## Contacts

<span class="ui">Organization</span> › <span class="ui">Contacts</span> is the platform's directory: the **people** and **companies** the hospital does business with. It feeds:

- **user accounts** (one account = one contact);
- the workforce's **workers**;
- **vendors**, tool owners and purchase requesters.

Each contact has a <span class="ui">Type</span> (<span class="ui">Person</span> or <span class="ui">Company</span>), a **code**, a name, means of communication (email, phones) and addresses. Contacts can also be classified (<span class="ui">Classification</span> tab, see [Classification](./classification.md)).

### Create a contact

1. Choose <span class="ui">Add Contact</span>.
2. Fill in the code (or generate it with the button to the right of the field) and the <span class="ui">Name</span>, <span class="ui">Communication</span> and <span class="ui">Addresses</span> sections.
3. Choose <span class="ui">Create Contact</span>.

A valid email address is required. For a person who will have an account, it must be **exactly** the one in the sign-in service (see [Users and access](./utilisateurs-et-acces.md)).

:::warning[The code and the type no longer change]
A contact's code is its identity: other records refer to it (workers, vendors, tools, requesters). It is **frozen** after creation, like the type. To correct a wrong code, create another contact.
:::

## Sites

<span class="ui">Configuration</span> › <span class="ui">Sites</span> lists the organization's **sites**: the facilities where work is done. Almost everything is attached to a site: store rooms, stock, work orders, purchase orders, transfer orders. A site carries a <span class="ui">Code</span>, a <span class="ui">Name</span>, a <span class="ui">Type</span>, an <span class="ui">Address</span> and a <span class="ui">Description</span>.

### Create a site

1. Choose <span class="ui">Add Site</span>.
2. Enter the code or generate it with the <span class="ui">Generate site code</span> button, then the name and the type.
3. Choose <span class="ui">Create Site</span>.

On creation, the platform opens **two technical store rooms** for the site: a store room of type `VIRTUAL` with code `OUT` (stock leaving) and a store room of type `ADDED_TO_KIT` with code `KIT` (what is physically in kits). You have nothing to do; they are used for stock issues and kit preparation (see [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md)). The new site is also added automatically to the Platform administrator role.

### Rules to know

- **A site's code is frozen.** It is written in thousands of records. To correct a wrong code, deactivate the site and create another one.
- A site is never deleted: <span class="ui">Deactivate</span> keeps it on every record that already mentions it, but it can no longer be chosen for a new one.
- No site ships preinstalled: each installation creates its own.
- Generated numbers (work orders, purchase orders, etc.) are counted **per site**: see [Numbering](./numerotation.md).

:::info[Hospital (intra-hospital)]
There is **only one active site**. The platform refuses to create a second one while an active site exists, and the screen no longer offers <span class="ui">Add Site</span> or copying. Deactivate the existing site first if the hospital changes site.
:::

:::info[Reprocessing center]
A center serves several facilities: create one site per facility or per installation of the center.
:::

### After creation: who sees this site

A role covers **only** the sites ticked in its <span class="ui">Sites</span> tab. Tick the new site for each role that must work there, then offer it as the <span class="ui">Default site</span> to the people concerned. See [Users and access](./utilisateurs-et-acces.md).

## Learn more

- [Commissioning: organization and access](../mise-en-service/organisation-et-acces.md)
- [Store rooms and bins](../instruments-et-stock/magasins-et-casiers.md)
- [Vendors](../approvisionnement/fournisseurs.md)
