---
sidebar_position: 1
slug: /get-started/sign-in-and-profile
title: "Signing in and your profile"
description: "Open a session, choose your language, keep your profile up to date and sign out."
---

# Signing in and your profile

The evening shift begins at the MDRD. The attendant arrives at the workstation, opens Elite Maintenance and needs to find her tools: the reprocessing notices to handle, the reprocessing orders in progress. This page explains how to open your session, set your language and keep your profile up to date.

## Opening a session

Elite Maintenance has no password of its own. You sign in through your **organization's sign-in service** (the one your hospital already uses for its other applications).

1. Open the Elite Maintenance address in your browser.
2. Click <span class="ui">Login</span>.
3. Identify yourself with your organization's sign-in service.
4. You return to Elite Maintenance, on the page you had asked for.

The platform links your sign-in to **your Elite Maintenance account** through your **email address**, provided your identity provider has **verified** it. It is your account's privileges (your roles) that decide what you see, not the sign-in service.

### If sign-in is refused

You can be authenticated correctly and still be refused by the platform. A message explains why on the home page.

| Message | What it means | What to do |
|---|---|---|
| There is no account on this platform for your email address | No platform account carries your email address. | Ask an administrator to create your account. |
| More than one account on this platform uses your email address | The email address is shared by several accounts. | Ask an administrator to correct the situation. |
| Your identity provider has not verified your email address | Without a verified email address, the platform cannot recognize you. | Have your email address verified with your organization's sign-in service. |
| Your account on this platform is disabled | Your account exists but is disabled. | Ask an administrator to reactivate it. |
| Your account could not be checked just now | A temporary outage. | Try again in a moment. |
| Your sign-in was not accepted | Refusal with no further detail. | Try again, then contact your administrator. |

:::tip
The sign-in attempts linked to your account are kept: you will find them in the <span class="ui">Sign-in history</span> tab of your profile.
:::

## Choosing your language

Elite Maintenance is available in **French** and **English**. The language switcher (<span class="ui">Change language</span>) is in the header. When you change language, the page reloads: this is intentional, so that dates, numbers and menus all switch to the new language.

You can also save a **preferred language** in your profile. It applies when the platform opens, **on a browser where you have not made any choice yet**. If you have already chosen a language with the switcher in the header, that choice wins.

## Your profile

Open the user menu in the header (<span class="ui">User menu</span>), then <span class="ui">Profile</span>. The <span class="ui">My profile</span> page has three tabs.

### Profile tab

- **Photo**: click <span class="ui">Upload</span> to choose a PNG, JPEG or WebP image of 2 MB or less. <span class="ui">Remove</span> deletes the photo.
- **Contact code, Type and Email**: displayed, not editable. The email address cannot be changed here, because it is what links your sign-in to your account.
- **Title, First name, Last name**, **Work phone**, **Home phone**, **Work address**, **Home address**.
- **Default site**: the site the platform preselects in your forms and in searches (see [Lists and search](./listes-et-recherche.md)). The list offers only the sites your roles cover. If the saved site is no longer covered, a warning tells you so. Choose <span class="ui">No default site</span> to have none.
- **Preferred language**: <span class="ui">Use my browser's language</span>, English or Français.

Save with <span class="ui">Save</span> in the page header.

If your administrator allows it, a <span class="ui">Password & sign-in</span> box offers the <span class="ui">Manage my sign-in</span> button. It opens, in a new tab, your sign-in service's page where you manage your password and your authentication methods. If the box is missing, this option is not open to you.

### Access tab

It lists, read-only, your **roles**, your **groups**, the **sites** you cover and your **privileges**. This is where to check why a menu or a button does not appear for you.

### Sign-in history tab

Your latest sign-in attempts resolved to your account, successful or refused.

## The About page

From the user menu, <span class="ui">About</span> presents:

- the product and its slogan, "Built for reprocessing. Ready for maintenance.";
- your organization (name, slogan, logo) under <span class="ui">Installation</span>;
- the <span class="ui">Operating mode</span>: <span class="ui">Intra-hospital</span> or <span class="ui">Reprocessing center</span> (see [Installation modes](../decouvrir/modes-d-installation.md));
- <span class="ui">Support</span>: the technical support contact details, or an invitation to contact your administrator.

## The inconsistent configuration page

If, after signing in, you land on a page titled **The configuration of the solution is not consistent**, it is not a problem with your account. The screen and the server do not agree on the operating mode (intra-hospital or reprocessing center), or the server does not state it. The page shows the interface's mode and the server's. The application stays unavailable until it is corrected: **contact your administrator**. Only changing the language and signing out are offered.

## Signing out

Open the user menu, then click <span class="ui">Logout</span>. Your session is closed and you are taken back to the home page. On a shared workstation (an MDRD workstation, for example), always sign out when you leave.

If your session expires while you are working, the platform sends you back to sign in; you then return to the page you were on.

## Learn more

- [Finding your way around](./se-reperer.md)
- [Roles and profiles](../decouvrir/roles-et-profils.md)
- [Users and access](../administration/utilisateurs-et-acces.md)
