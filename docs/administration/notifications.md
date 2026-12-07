---
sidebar_position: 8
slug: /administration/notifications
title: "Notifications"
description: "Set which events send a notification, to whom, with which text, and fill the recipient groups."
---

# Notifications

A reprocessing order has just been started at the MDRD; a reprocessing notice has just been reported; a consumable's stock falls below its threshold. Who needs to know, and how? That is what **notification templates** set. They decide the text, the link and **the group of people** who get the bell. This page is the administrator's side; the user's side (the bell, the list) is in [Notifications](../prendre-en-main/notifications.md).

## How it works

When an event occurs (a status changes, a threshold is crossed, a generation fails), the platform publishes a **notification code** and a list of **keys and values** (the record's number, the site, the status…). The **template** carrying that code decides the rest:

```mermaid
flowchart LR
  A[Event] --> B[Code and values]
  B --> C[Template with the same code]
  C --> D[Recipient group]
  D --> E[Each member's bell]
```

Each member of the group **at the time of sending** receives a notification. In addition, **every active account holding the Platform administrator role** receives it, whatever the template's group. No other role is consulted: only group membership counts. A deactivated account, or one whose group membership is not in force today, receives nothing.

## Before you start

:::note[Required privileges]
`NOTIFICATION_TEMPLATE_READ` and `NOTIFICATION_TEMPLATE_WRITE` with the matching menu (included in the Platform administrator role). Filling the groups requires the security rights (see [Users and access](./utilisateurs-et-acces.md)).
:::

Screen: <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Notification Templates</span>.

## What you can do, and cannot do

- You **edit** or **delete** a template.
- You **do not create** a template from the application: there is no add button and no copy. Templates are created by the platform (at installation); applying their script again restores a deleted template, without touching the existing ones. Ask the person who installs the platform.
- A template's **code** is never changed: it is what the services publish. A template whose code nobody publishes simply sends nothing. The platform does not check that the code exists.

## Edit a template

Open the template, then set:

| Field | Role |
|---|---|
| **Code** | The code the services publish. Shown, never changed. |
| **Name** and **documentation** | For you alone. **List in the documentation the keys the code carries**, one per line, as `key : label`; the platform does not check it, but it is your record of the keys available. |
| **Outcome** (<span class="ui">Sending</span>) | <span class="ui">Success</span>, <span class="ui">Error</span>, <span class="ui">Success or error</span> or <span class="ui">Information</span>. The template sends only when the act reported has that outcome. <span class="ui">Information</span> is for notifications that only inform, such as those from an external system. |
| **Scope** | <span class="ui">Internal</span> or <span class="ui">External</span>. A template sends only on events of its scope. |
| **Recipient group** | The group each of whose members receives the notification. |
| **Link** (<span class="ui">Link</span>) | The page the recipient opens from the notification. |
| **Icon** | The name of a Material icon, for example `build`, or a single key in braces. Empty: the icon of the link's page, otherwise the outcome's. |
| **Active** | An inactive template sends nothing. |
| **Translations** | Title and description, in English and French. |

### The text, with keys

In the title, the description and the link, a key in braces is **replaced by its value**: `{orderCode}`, `{siteCode}`. A key with no value stays written as it is. Nothing else is interpreted.

The text is filled **when it is read**, not when it is sent: editing a template therefore also changes the notifications already received. If a template is deleted, the notifications already received show the message "The template of this notification no longer exists", with no text and no link.

### The link

- For an **internal** template: a page of the application, starting with a single `/`, with keys, for example `/reprocessing/orders/{orderId}/edit`.
- For an **external** template: a full address starting with `https://`, or a single key such as `{link}` when the event supplies the whole address. It opens in a new tab.
- Empty: a notification without a link.

A link that, once filled, is not a page of the application (internal) or not an `https` address (external) is ignored.

When you enter the link of an internal template, the default icon is that of the menu entry it points to.

## Recipient groups

A template only **names** a group; it is up to you to **fill it**. The platform creates the groups **empty**. Open <span class="ui">Security</span> › <span class="ui">Groups</span>, choose the group, then add its members in the <span class="ui">Users</span> tab. A group a template uses cannot be deleted.

A group stands for an **audience**, not a person: all its members receive everything its templates send. For a person to receive only the notifications that concern them, add them only to the groups of their job.

| Group | Audience | Codes it receives |
|---|---|---|
| `STD-NOTIF_REPROCESSING` | The reprocessing desk | `RPR-NOTICE-OPEN`, `RPR-ORDER-START`, `RPR-ORDER-COMPLETE` |
| `STD-NOTIF_DISPATCH_DESK` | The dispatcher's work | `DSP-DRQ-SUBMIT`, and depending on the mode `DSP-TRO-RECEIVE` |
| `STD-NOTIF_DISPATCH_FOLLOWUP` | The requester's follow-up | `DSP-DRQ-APPROVE`, `DSP-DRQ-REVISE`, `DSP-DRQ-CANCEL`, and depending on the mode `DSS-DOR-DELIVER`, `DSP-TRO-DEPART`, `DSP-SHP-DEPART` |
| `STD-NOTIF_MAINTENANCE_PLANNING` | Work to plan | `MNT-WO-CREATE`, `MNT-PM-GENERATE` |
| `STD-NOTIF_MAINTENANCE_EXECUTION` | Progress of the work | `MNT-WO-STATUS` |
| `STD-NOTIF_MAINTENANCE_ALERTS` | A plan left overdue because of a failure | `MNT-PM-GENERATE-ERROR` |
| `STD-NOTIF_PURCHASING` | Purchasing | `PRC-PR-APPROVE`, `PRC-PO-APPROVE`, `PRC-INV-APPROVE` |
| `STD-NOTIF_RECEIVING` | Receiving | `PRC-RCP-ACCEPT`, `INV-TIR-OPEN` |
| `STD-NOTIF_STOCK_ALERTS` | Stock anomalies | `INV-STOCK-LOW`, `INV-STOCK-NEGATIVE` |
| `STD-NOTIFICATIONS` | Information coming from an external system | `EXT-INFO` |

The demonstration accounts delivered with the installation are already members of the groups of their job.

## Shipped notifications

| Code | When it is sent |
|---|---|
| `RPR-NOTICE-OPEN` | A reprocessing notice is reported. |
| `RPR-ORDER-START` | A reprocessing order is started. |
| `RPR-ORDER-COMPLETE` | A reprocessing order is completed. |
| `DSP-DRQ-SUBMIT` | A dispatch request is submitted. |
| `DSP-DRQ-APPROVE` | A request is approved. |
| `DSP-DRQ-REVISE` | A request is sent back for revision. |
| `DSP-DRQ-CANCEL` | A request is cancelled. |
| `MNT-WO-CREATE` | A work order is created. |
| `MNT-WO-STATUS` | An operator changes the status of a work order. |
| `MNT-PM-GENERATE` | A preventive work order is generated. |
| `MNT-PM-GENERATE-ERROR` | The generation of a preventive work order fails. |
| `PRC-PR-APPROVE` | A purchase request is approved. |
| `PRC-PO-APPROVE` | A purchase order is approved. |
| `PRC-INV-APPROVE` | A vendor invoice is approved. |
| `PRC-RCP-ACCEPT` | A reception is accepted. |
| `INV-TIR-OPEN` | A tool intake request is opened following a reception. |
| `INV-STOCK-LOW` | A balance falls below its reorder threshold. |
| `INV-STOCK-NEGATIVE` | A debit takes an item's balance below zero (once per crossing). |
| `EXT-INFO` | An external system sends information (generic external template: title, message, icon and link come from the event). |

:::info[Hospital (intra-hospital)]
`DSS-DOR-DELIVER`: a dispatch order is delivered to the intervention room; the request is then completed.
:::

:::info[Reprocessing center]
`DSP-TRO-DEPART` (a transfer order has left), `DSP-TRO-RECEIVE` (a transfer order is received) and `DSP-SHP-DEPART` (a shipment has left).
:::

Only a change made by an **operator** triggers status notifications; a change made by the system sends none. A refused approval sends nothing.

## Retention

Notifications are kept for **one month**, read or not, then purged by a configurable background task (see [System](./systeme.md)).

## Learn more

- [Notifications (user side)](../prendre-en-main/notifications.md)
- [Users and access](./utilisateurs-et-acces.md)
- [System](./systeme.md)
