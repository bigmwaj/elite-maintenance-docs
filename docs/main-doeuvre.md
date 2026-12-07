---
sidebar_position: 9
slug: /workforce
title: "Workforce"
description: "Workers, teams, crews, qualifications, certifications, schedules, vacations and holidays."
---

# Workforce

Who is qualified to run an autoclave? Who is on shift this weekend at the reprocessing unit? Is this
attendant's certification expiring next month? The **Workforce** module answers these questions: it
keeps the list of the people who carry out the work, their skills, their teams and their availability.

:::info[As an extension]
The workforce comes **as an extension** of reprocessing. It mainly describes the **staff of the
reprocessing unit** (attendants, reprocessing technicians, unit head) and their qualifications, then
those of biomedical maintenance; these people are then chosen on
[work orders](maintenance/bons-de-travail.md).
:::

## Before you start

:::note[Required privileges]
Workforce manager role (`STD-WORKFORCE_MANAGER`). The privileges are `WORKER_READ` /
`WORKER_WRITE` (workers), `TEAM_READ` / `TEAM_WRITE` (teams and crews),
`QUALIFICATION_READ` / `QUALIFICATION_WRITE` (qualifications and certifications) and `SCHEDULE_READ` /
`SCHEDULE_WRITE` (schedules, vacations and holidays).
:::

## The menu

Open <span class="ui">Workforce</span>: <span class="ui">Workers</span>, <span class="ui">Teams</span>,
<span class="ui">Crews</span>, <span class="ui">Qualifications</span>,
<span class="ui">Certifications</span>, <span class="ui">Schedules</span> and <span class="ui">Holidays</span>.

## Workers

A **worker** is a **person in the contact directory** who is given work. There is **one worker per
contact**: the person is known by their contact's code, and there is no second employee number.

1. Open <span class="ui">Workforce</span> › <span class="ui">Workers</span>, then click
   <span class="ui">Add Worker</span>.
2. In **Identification**, choose the <span class="ui">Contact</span> (list-icon button), the
   <span class="ui">Worker Type</span> (employee or contractor) and, if applicable, the
   <span class="ui">Company</span> (usually a contractor's).
3. In **Employment**, fill in the <span class="ui">Job Title</span>, the <span class="ui">Rate</span>
   (non-negative) and the <span class="ui">Supervisor</span> (another worker).
4. In **Team**, choose the <span class="ui">Team</span>.
5. Click <span class="ui">Create Worker</span>.

The record's tabs: <span class="ui">Qualifications</span> (those the person holds),
<span class="ui">Certifications</span>, <span class="ui">Vacations</span>, as well as
<span class="ui">Documents</span> and <span class="ui">Status</span>.

### Worker statuses

| Status | Meaning |
|---|---|
| <span class="statut">Active</span> | Employed and available. |
| <span class="statut">On Leave</span> | Extended absence (sick, parental, unpaid). |
| <span class="statut">Inactive</span> | Not engaged for the moment (a contractor between two contracts). |
| <span class="statut">Terminated</span> | End of employment. A worker can be rehired: they become <span class="statut">Active</span> again. |

The possible moves: <span class="statut">Active</span> ⇄ <span class="statut">On Leave</span>,
<span class="statut">Active</span> ⇄ <span class="statut">Inactive</span>, <span class="statut">On Leave</span> ⇄
<span class="statut">Inactive</span>, and each of these three states to <span class="statut">Terminated</span>.

### Rules to know

- **A worker record's contact and type no longer change** once the worker is created: changing the
  contact would transfer the person's schedules, qualifications, certifications and history to someone
  else.
- **A worker cannot be their own supervisor.**

## Qualifications and certifications

Two catalogues describe what a person can do:

- A **qualification** is a skill: "Operating a washer-disinfector", "Instrument inspection",
  "Packaging". You either hold it or you do not.
- A **certification** is an attestation **that can expire**: "Steam sterilization training", a
  first-aid certificate.

Open <span class="ui">Qualifications</span> or <span class="ui">Certifications</span>, then click
<span class="ui">Add Qualification</span> or <span class="ui">Add a certification</span>: type or
generate the code, the name and the description.

### Assign to a worker

- In the worker's <span class="ui">Qualifications</span> tab, tick the qualifications they hold.
- In the <span class="ui">Certifications</span> tab, click <span class="ui">Add a certification</span>
  and fill in the **issuing body**, the **issue date**, the **expiry date** and the **certificate
  number**. Leave the expiry empty if the certificate does not expire. An expired certification is
  marked <span class="statut">Expired</span>; <span class="ui">Edit or renew</span> updates its date.

Expired certifications **do not count** toward covering a requirement (see coverage, below).

## Crews

A **crew** (for example "Reprocessing technician" or "Biomedical technician") defines what is
**required** of the teams attached to it: a list of qualifications and certifications.

1. Open <span class="ui">Crews</span>, then click <span class="ui">Add a crew</span>.
2. Type or generate the code, then the name, and create it.
3. In the <span class="ui">Qualifications</span> tab, add each required qualification and its
   **minimum quantity**: the number of the team's workers who must hold it (without a minimum, it is
   desired without a team ever lacking it).
4. In the <span class="ui">Certifications</span> tab, add the required certifications: a single worker
   holding a valid certificate is enough to cover each one.

Removing a requirement from a crew is possible: the teams attached to it are no longer assessed on it.

## Teams

A **team** is a group of workers who work together under a lead.

1. Open <span class="ui">Teams</span>, then click <span class="ui">Add Team</span>.
2. Type or generate the code, the name, the description, and choose the <span class="ui">Crew</span>
   (optional: a team without a crew requires no qualification or certification).
3. Click <span class="ui">Create Team</span>.
4. In the <span class="ui">Workers</span> tab, **assign** the workers (<span class="ui">Assign Workers</span>).
5. Choose the <span class="ui">Team Lead</span> among the assigned workers: assign the workers first
   before choosing a lead.

### Skill coverage

The <span class="ui">Coverage</span> tab compares what the crew **requires** with what the team's
workers **hold**. Each requirement carries a **green** tick when it is covered, and an **amber**
signal when it is not; the screen shows for example "2 of 3 required". Expired certifications are
counted separately and do not cover the requirement.

Why amber and not red? An uncovered requirement is a signal to deal with, not an error: the team can
work, but it is missing someone qualified.

## Schedules

A **schedule** is a worker's **work shift**.

1. Open <span class="ui">Schedules</span>, then click <span class="ui">Add Schedule</span>.
2. Choose the <span class="ui">Worker</span>, or a **team** to create the same shift for each of its
   active workers (the team is not saved on the schedule).
3. Fill in the date, the <span class="ui">Shift Start</span>, the <span class="ui">Shift End</span>, the
   <span class="ui">Planned Hours</span>, the <span class="ui">Shift Type</span> (<span class="statut">Regular</span>,
   <span class="statut">Overtime</span>, <span class="statut">On call</span> or
   <span class="statut">Holiday</span>) and notes.
4. Click <span class="ui">Create Schedule</span>.

A team with no active worker has nobody to schedule: the platform refuses the creation.

## Vacations

In a worker's <span class="ui">Vacations</span> tab, click
<span class="ui">Add Vacation Period</span> and enter the start and the end (date and time). **The end
must be after the start.** A period is edited or deleted from the same list.

## Holidays

<span class="ui">Holidays</span> lists the days on which **no shift is scheduled**. Click
<span class="ui">Add Holiday</span> and enter the name, the date and the description.

## Learn more

- [Work orders](maintenance/bons-de-travail.md): workers are chosen there among the workforce's workers.
- [Roles and profiles](decouvrir/roles-et-profils.md)
- [Organization and sites](administration/organisation-et-sites.md): the contacts each worker depends on.
