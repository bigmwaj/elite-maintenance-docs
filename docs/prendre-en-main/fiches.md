---
sidebar_position: 4
slug: /get-started/record-pages
title: "Records and their tabs"
description: "Create and edit a record, generate a code, choose a linked value, attach documents, track the status and classify."
---

# Records and their tabs

A reprocessing notice has just arrived at the MDRD. The attendant opens a record, attaches the photo of a damaged instrument, adds a note for the evening team and moves the notice to the next step. All of these actions go through the **record**: the page of one entry, with its tabs. The records of every module (notices, reprocessing orders, kits, tools, work orders, purchase orders…) all work the same way.

## Creating or editing a record

1. From a list, click the add button (for example <span class="ui">Add</span>) to create, or the pencil on a row to edit.
2. Fill in the form. Required fields show a message such as "… is required" when they are empty.
3. Click <span class="ui">Save</span> in the page header. A message confirms the creation or the update.

Unsaved changes are not lost by accident: see [Finding your way around](./se-reperer.md).

The platform also keeps who created the record and who last changed it, with the dates ("Created by… on…", "Changed by… on…").

## Tabs loaded on first visit

A record is often made of a main form and several tabs: <span class="ui">Documents</span>, <span class="ui">Notes</span>, <span class="ui">Status</span>, <span class="ui">Classification</span>, lines, reservations, and so on. **A tab loads its data only the first time you open it**, which makes opening the record fast. A tab you have already opened stays up to date during your visit.

:::note
The writing tabs (Documents, Notes, Status, Classification) follow your write privileges on the page: without them, you read but you do not change anything.
:::

## Generated codes

Most records carry a unique number (notice number, reprocessing order, work order, tool number…). A <span class="ui">Generate</span> button (the hash icon) next to the field proposes the **next number in the sequence**. You can also type it yourself: **generating a code is a help, not an obligation**, and the field stays editable until you save.

Rules to know:

- **Numbering is per site** for objects that belong to a site: a work order `WO000001` at site A and a `WO000001` at site B are two different orders. The number **and the site** together form the record's identity.
- **Choose the site first.** The generate button stays disabled until the site is chosen: "Choose the site first: codes are numbered per site". If you change the site after generating a code, the code is cleared.
- **The site no longer changes after creation**, because it is part of the record's identity.
- A number already in use is refused ("The number … is already in use").

The sequences (prefix, length) are set in <span class="ui">Configuration</span> › <span class="ui">Numbering Sequences</span>; see [Numbering](../administration/numerotation.md).

## Choosing a linked value

Many fields point to another record: a site, a store room, an item, a contact, a vendor. Two gestures exist, and they combine:

- **Type in the field.** A list of suggestions appears; choose the right row. If the list is empty, nothing matches or you do not have the privilege to read that list.
- **The list button** (<span class="ui">Browse sites</span>, <span class="ui">Browse items</span>, <span class="ui">Browse store rooms</span>…). It opens a paged **selection window**, with its own filters. Choose the row, then confirm with <span class="ui">Select</span>. This button is always the same list icon: if it opens a selection window, that is the one.

On a read-only record, the browse buttons are removed: choosing a value is editing.

:::tip[Store rooms and bins]
A store room is chosen **within the record's site**, and a <span class="ui">Bin / Location</span> within its store room. So choose the site first, then the store room, then the bin.
:::

Dates and times are entered in the `YYYY-MM-DD HH:mm` format or with the calendar (the <span class="ui">Pick a date and a time</span> button), with the shortcuts <span class="ui">Yesterday</span>, <span class="ui">Today</span>, <span class="ui">Tomorrow</span>, <span class="ui">Now</span>.

## The Documents tab

The <span class="ui">Documents</span> tab keeps the files attached to the record: the photo of a damaged instrument, a technical sheet, an inspection report.

1. Click <span class="ui">Attach a document</span>.
2. Drop the file in the area provided, or click to look for it. An empty or oversized file is refused, with the limit stated.
3. If needed, give a title: it replaces the file name in the list.
4. Confirm: the document is uploaded.

For each document, you can **download** it (<span class="ui">Download</span>), see its **details** (<span class="ui">Details</span>: type, size, who uploaded it and when, a preview when there is one) or **delete** it (<span class="ui">Delete</span>). Deleting also removes the stored file and cannot be undone.

Attached **photos** are shown in a viewer (<span class="ui">Images</span>) where you move from one image to the next. This is what lets you, for example, open the photo of a tool or a kit from a dispatch request line.

## The Notes tab

The <span class="ui">Notes</span> tab is for leaving a word for the team: some context, an instruction, an anomaly.

- <span class="ui">Add a note</span>: give a title (optional) and the text. A note cannot be empty.
- <span class="ui">Edit note</span> and <span class="ui">Delete note</span> on each row. An edited note carries the mention "edited" with the date of the last change.

## The Status tab

Some objects follow a **life cycle**: a notice goes from <span class="statut">Open</span> to <span class="statut">Attached</span> or <span class="statut">Closed</span>, a reprocessing order from <span class="statut">Collecting</span> to <span class="statut">In preparation</span>, and so on. The <span class="ui">Status</span> tab shows the **current status**, since when it has held, and the **history** of changes (effective date, previous status, new status, memo, date and author).

### Changing the status

1. Click <span class="ui">Change status</span>.
2. Choose the <span class="ui">New status</span>. The list offers only the **statuses the life cycle allows you to move to** and for which **you hold the privilege**: changing a status is a privilege separate from the privilege to edit the record.
3. If the status calls for it, enter the **memo** (required for some statuses: the message says so). The memo is limited in length.
4. If needed, give the **effective date**: the date on which the change actually took effect, possibly earlier than today.
5. If the status is refined into several **values** (a refinement defined by your administrator), choose the value; the default value is preselected. It changes neither the life cycle nor the rules, only the label shown.
6. Confirm: "Status changed."

What you may see instead of the button:

- <span class="ui">Not yours to change</span>: there are next statuses, but your roles do not let you choose any of them. Ask an administrator for the status privilege you need.
- <span class="ui">Final status</span>: the record has reached the end of its life cycle and can no longer be changed.

Some changes are made by the platform itself (a notice moving to <span class="statut">Attached</span> when it is attached to a reprocessing order, for example): they have no button.

:::note[The history may lag by a few moments]
The change you have just made shows **right away** in the history, even if the official history is not up to date yet: the platform keeps the changes you have just made for one minute. Refreshing a little later shows the full history.
:::

## The Classification tab

**Classification** files a record in the organization's classification systems (by device family, by surgical specialty, by criticality…). A record can be classified in **several branches** of the same system.

1. Open the <span class="ui">Classification</span> tab.
2. Click <span class="ui">Add a classification</span> and choose a system.
3. In the tree, choose the classification (<span class="ui">Classify in…</span>). Branches already used no longer appear there.
4. The branch's trail is shown (family › sub-family › …). The <span class="ui">Change classification</span> button changes it, <span class="ui">Not classified</span> (the cross) removes it.
5. The **attributes** the classification brings are shown below, one field per attribute, with their bounds (<span class="ui">Between</span>, <span class="ui">At least</span>, <span class="ui">At most</span>) and required fields marked. Fill them in.
6. Save the record.

Rules to know:

- A **deactivated** classification is not offered for a new classification; one the record already holds may stay.
- The attributes of two different branches are **two separate fields**, with two values, even if they have the same name.
- A record whose tab was not opened is not changed: its classification is kept as it is.
- Branch titles are **those at the time of classification**: if the administrator later renames a node, the record keeps showing the old title until the next save that updates it.

In the record's <span class="ui">Identification</span> block, the classifications are summarized on one line, separated by a middle dot (the full detail in the tooltip). The <span class="ui">Edit the classifications</span> button leads to the tab and, if you can write, opens the add menu directly.

## Learn more

- [Lists and search](./listes-et-recherche.md)
- [Export, printing and import](./export-impression-import.md)
- [Classification (administration)](../administration/classification.md)
- [Key concepts](../decouvrir/concepts-cles.md)
