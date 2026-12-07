---
sidebar_position: 9
slug: /administration/system
title: "System"
description: "Supervise the messages between the parts of the platform, set the background tasks and search the attached documents."
---

# System

The <span class="ui">System</span> menu is used to **supervise** the platform: check that its internal messages go out properly, and set the **scheduled tasks** that run with nobody in front of the screen (generating preventive work orders, purging history). It is for the administrator, not for everyday users.

## Before you start

:::note[Required privileges]
**Platform administrator** role. To delegate: `MESSAGE_READ` (messages) and `BACKGROUND_TASK_READ` / `BACKGROUND_TASK_WRITE` (background tasks), with the matching menu privileges.
:::

## Outbox messages and message topics

When one part of the platform must inform another (an accepted reception that credits stock, a received order that opens a reprocessing notice, a notification), it drops a **message** into a shared outbox, which then passes it on. The two supervision screens are **read-only**.

### Outbox messages

<span class="ui">System</span> › <span class="ui">Outgoing Messages</span> lists the messages, newest first. Filter by service, by status, by topic and by day of creation. Opening a row shows the whole message: its content, its identifier and its last error.

| Status | Meaning |
|---|---|
| <span class="statut">Pending</span> | Recorded, not yet picked up. |
| <span class="statut">Sending</span> | Being passed on. |
| <span class="statut">Sent</span> | Passed on. |
| <span class="statut">Error</span> | Passing it on failed. |
| <span class="statut">Cancelled</span> | Never sent, kept for the record. |

The useful columns: <span class="ui">Attempts</span>, <span class="ui">Last Error</span> and <span class="ui">Next Attempt</span>. A row marked <span class="ui">Never retried</span> is an **unreadable** message: it is kept for investigation and is not sent again.

What to remember:

- When the transmission channel is unavailable, the platform **never gives up**: it tries again at longer and longer intervals, in order, until it gets through. A few rows in <span class="statut">Error</span> during an outage are normal; an <span class="statut">Error</span> status that lasts with no change in **Attempts** is worth a call to technical support.
- A message is passed on **at least once**: the receiver knows how to ignore a duplicate.
- Sent messages are purged after **seven days**; messages in error are kept.

### Message topics

<span class="ui">System</span> › <span class="ui">Message Topics</span> groups the outbox by **topic**, with the number of messages per status, the services concerned, the <span class="ui">Last Written</span> and the <span class="ui">Last Sent</span>. A count opens the list of messages of that topic and that status. Only messages still kept count: a message sent then purged no longer appears.

## Background tasks

Some work is done **on its own, at set times**: these are background tasks. <span class="ui">System</span> › <span class="ui">Background tasks</span> lists them, with their schedule, their state and their runs.

### The three tasks

| Task | What it does | Default schedule (UTC) | Parameter |
|---|---|---|---|
| Preventive work order generation | Creates the preventive work orders of each active maintenance plan that has fallen due. | Every day at 06:00 | <span class="ui">Lead time (days)</span>, 0 by default: plans falling due within this number of days are generated now. |
| Notification purge | Deletes notifications older than the retention period, read or not. | Every day at 03:00 | <span class="ui">Retention (days)</span>, 30 by default. |
| Background task run purge | Deletes the history of runs older than the retention period. | Every day at 03:30 | <span class="ui">Retention (days)</span>, 90 by default. |

### Times are in UTC

**All schedules are in Coordinated Universal Time (UTC)**, not Quebec time: 06:00 UTC falls at 01:00 or 02:00 in the morning depending on the season. Adjust the schedule accordingly. Likewise, "today" for preventive generation is the UTC date.

### Change a task's schedule

1. Open the task.
2. In <span class="ui">Schedule</span>, enter the schedule as a **six-field cron**: second, minute, hour, day of month, month, day of week. Example: `0 0 3 * * *` for every day at 03:00 UTC. The <span class="ui">Common schedules</span> menu offers the frequent cases (every 15 minutes, every hour, every day at 03:00 or 06:00, every Sunday, the first of the month); the screen spells the schedule out in plain words.
3. Tick or untick <span class="ui">Enabled</span>. A disabled task is <span class="statut">Not scheduled (disabled)</span>: it no longer starts on its own.
4. Set the task's <span class="ui">Parameters</span>: each value has a default, recalled under the field, and <span class="ui">Back to the default</span> restores it.
5. Save. The service applies the schedule and the parameters within 30 seconds.

A <span class="ui">Back to the default schedule</span> link undoes your change; the list flags the tasks whose schedule differs from the default.

### Run now

<span class="ui">Run now</span> asks for an immediate run: it starts within a few seconds (the screen says up to 30 s) and the screen shows who asked for it. If the task is already **running**, the request waits for the run to end.

### Run history

A task's <span class="ui">Runs</span> section lists each of its runs: the <span class="ui">Trigger</span> (<span class="statut">Scheduled</span> or <span class="statut">Manual</span>), the start time, the <span class="ui">Duration</span>, the person who asked for it, the instance that did it, and the <span class="ui">Result</span>: <span class="statut">Running</span>, <span class="statut">Succeeded</span> or <span class="statut">Failed</span>. The result of a successful run says what it did (the number of work orders generated, notifications purged…).

### Rules to know

- **Only one run at a time** per task: if a run is still in progress at the next time, that occurrence is skipped.
- If the platform was stopped at the scheduled time, the missed occurrences are run only **once** when it is back.
- A run whose end is never reported is given up as <span class="statut">Failed</span> after two hours.
- If the service concerned is unavailable at the scheduled time, the run is <span class="statut">Failed</span> at once; the next occurrence will try again.

:::tip[When preventive generation falls behind]
Preventive maintenance plans that are overdue because a generation failed are reported by the `MNT-PM-GENERATE-ERROR` notification (see [Notifications](./notifications.md)). Then check the task's history for the cause.
:::

## Documents

<span class="ui">Analytic</span> › <span class="ui">Documents</span> lets you **search all the files attached** to the platform's records (instrument photos, certificates, signed slips…), whatever screen they were added from.

1. Choose a <span class="ui">Service</span>: only those that hold documents are offered.
2. If needed, narrow down to one entity (or leave <span class="ui">All entities</span>).
3. Run the search and download the file you want.

Each file can also be found on the record page of the record it is attached to (<span class="ui">Documents</span> tab); the analysis screen is mostly useful for finding a file when you no longer know what it was attached to.

## Learn more

- [Notifications](./notifications.md)
- [Reprocessing reports and indicators](../retraitement/rapports-et-indicateurs.md)
- [Preventive maintenance](../maintenance/maintenance-preventive.md)
