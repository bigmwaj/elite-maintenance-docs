---
sidebar_position: 6
slug: /get-started/notifications
title: "Notifications"
description: "The bell, unread messages, opening a message and the link to the record concerned."
---

# Notifications

A reprocessing notice has just been opened for a return from the OR, or a reprocessing order has started: the platform alerts the people concerned without their having to watch the lists. These messages arrive in the **bell** in the header.

## Who receives what

Notifications are sent to **groups** of people (for example, the group that follows tool intakes or the one that follows stock alerts), according to a **template** defined by the administrator. You receive only what concerns the groups you are a member of. Platform administrators receive every notification.

Content and recipients are set in [Notifications (administration)](../administration/notifications.md).

## The bell

The bell is in the header. When you have unread messages, a **badge** shows how many. The platform reads this number again regularly, on every page change and when you come back to the browser tab. It does not do so while the tab is hidden.

Click the bell: a menu shows your **ten latest** notifications. Each one shows:

- an **icon** (the template's or, failing that, an icon according to the outcome: <span class="ui">Success</span>, <span class="ui">Error</span> or <span class="ui">Information</span>);
- a **title**;
- a **description**, limited to two lines.

The menu offers <span class="ui">Mark all as read</span> and <span class="ui">See all</span>. If there is nothing: "No notifications."

## Opening a message

Click a notification (or give it the keyboard focus and press Enter or Space): it is **marked as read** and its full message opens in a window.

## Going to the record concerned

When the notification points to a record, a **button** is shown on its row:

- <span class="ui">Open the record</span>: opens the record in the platform, and marks the notification as read;
- <span class="ui">Open the link in a new tab</span>: for a notification that comes from an outside system, opens the address in a new tab.

Clicking this button does not also reopen the message window. No button? Then the notification has no usable link.

## The Notifications page

<span class="ui">See all</span> opens the <span class="ui">Notifications</span> page: "What was sent to you during the last month", paged, working the same way as the bell's menu, with the <span class="ui">Mark all as read</span> button.

## Rules to know

- **Notifications are kept for one month.** Read or not, they are then deleted automatically.
- **The text is composed when it is opened.** If the administrator corrects a template's text, the notifications already received show the new version.
- If a notification's template has been deleted, it shows: "The template of this notification no longer exists". It then has no text and no link.
- If loading fails, the platform says so ("Notifications could not be loaded.") without taking you off your page.
- A notification is **information**, not a task: it does not replace following the lists and statuses.

## Learn more

- [Finding your way around](./se-reperer.md)
- [Notifications (administration)](../administration/notifications.md)
