---
sidebar_position: 7
slug: /instruments-and-stock/tool-intake
title: "Tool intake (instruments received)"
description: "Identify the instruments of a delivery one by one, then post them to tool stock."
---

# Tool intake (instruments received)

The vendor delivers twelve pairs of forceps and two trays. At the reception, you know that "twelve Kocher forceps"
have arrived; you do not yet know which one carries which number, which serial number, which bin it will go to.
Yet an instrument is tracked individually its whole life. The **tool intake request** is where you
identify each instrument of a delivery before officially entering it into stock.

The menu is <span class="ui">Inventory</span> › <span class="ui">Tool Intake</span> (the list is
titled <span class="ui">Tool Intake Requests</span>).

:::note[Required privileges]
Store keeper role (`STD-STORE_KEEPER`): `TOOL_STOCK_READ` to view, `TOOL_STOCK_WRITE` to prepare and
post (posting a line is a tool receipt).
:::

## Where a request comes from

You **do not create** tool intake requests. When a [reception](../approvisionnement/receptions.md) is
**accepted** (status <span class="statut">Received</span>) and contains **tool** lines, the platform opens
by itself **one request per delivery**, with **one line per tool line**. Material lines, for their part,
credit [item stock](stock-d-articles.md) directly.

A notification "Tools to prepare: reception …" is sent to the members of the `STD-NOTIF_RECEIVING` group
(see [Notifications](../prendre-en-main/notifications.md)).

**No tool is created** at this stage, and no movement is recorded: until the line is
posted, these instruments do not exist in stock.

## What a request shows

The page's tab shows: <span class="ui">Site</span>, the reception, the purchase order, the
<span class="ui">Vendor</span>, <span class="ui">Received By</span>, <span class="ui">Received Date</span>,
the <span class="ui">Status</span> and <span class="ui">Lines Pending / Total</span>. The other tabs:
<span class="ui">Tools (n)</span>, <span class="ui">Status</span>, <span class="ui">Documents</span> and
<span class="ui">Notes</span>.

Each line shows the store room, the bin, the item, the quantity (the **number of instruments** to prepare), its
status and its preparation state: <span class="ui">Ready to post</span>, a number of
<span class="ui">Problems</span>, or <span class="ui">Unsaved changes</span>.

## Prepare a line

1. Open the request, <span class="ui">Tools</span> tab, and click a line's chevron.
2. Fill in the values **of the line**, which serve as defaults for all its instruments:
   <span class="ui">Bin / Location</span> ("Room default": the store room's default bin),
   <span class="ui">Manufacturer</span>, <span class="ui">Model Number</span>,
   <span class="ui">Acquisition Date</span> (by default the reception date),
   <span class="ui">Made Date</span>, <span class="ui">Rate</span>,
   <span class="ui">Purchase Cost (each)</span> and <span class="ui">Acquisition Cost (each)</span>
   (by default the order's unit price).
3. In the table, **one row per instrument**: <span class="ui">Tool Number</span>,
   <span class="ui">Serial Number</span>, and, if this instrument is an exception, its
   <span class="ui">Bin / Location</span> ("As the line": the line's) and its
   <span class="ui">Made Date</span>. A bin can only be chosen in the line's store room.
4. To save time, <span class="ui">Generate numbers</span> fills in **the empty numbers** from the
   tool numbering. The numbers stay editable.
5. Click <span class="ui">Save</span>.

### Problems and refusals

On saving, two families of defects are distinguished:

| Family | Examples | What happens |
|---|---|---|
| **Refusal** (nothing is saved) | More instrument rows than the quantity. A tool number twice on the line. A bin that is not in the line's store room. A line already posted. | A message is shown, the line stays as it was. |
| **Problems** (saved, but they block posting) | An empty number. Fewer instruments prepared than the quantity. A number already taken at the site. A store room with bins where no bin is named. | The line is saved; the list of <span class="ui">Problems</span> is shown, the post button stays greyed out. |

While you have unsaved changes, the list of problems is hidden: save the
line to see what remains to be corrected. This lets you prepare a delivery **in several sittings**.

## Post a line

When the line is <span class="ui">Ready to post</span>, click
<span class="ui">Post</span>.

The platform **then creates the tools**, one by one, in the line's store room and bin, with the
delivery's vendor, the reception's reference, and the costs. All the instruments of the line are
created **together**: either all, or none. They enter [tool stock](stock-d-outils.md), with the
**last cost** taken from the line's price. A message announces it ("n tool(s) of … posted to
tool stock").

Before creating anything, the platform **checks everything again** against current data (another
user may have taken a number in the meantime) and refuses at the first anomaly.

A posted line is **locked**: its tool numbers become links to the pages of the
tools created, and its page shows who posted it. The tools themselves are then corrected
on their own page (see [Tools](outils.md)).

It is the **only** way, besides creating a kit, to bring a tool into being.

## The request's statuses

The request's status **is never set by hand**: it follows the lines.

| Status | Meaning |
|---|---|
| <span class="statut">Open</span> | No line is posted. |
| <span class="statut">Partially Posted</span> | At least one line is posted, but not all. |
| <span class="statut">Posted</span> | All the lines are posted. |

Lines have two statuses: <span class="statut">Pending</span> and <span class="statut">Posted</span>.

```mermaid
stateDiagram-v2
    state "Open" as Ouverte
    state "Partially Posted" as PartiellementComptabilisee
    state "Posted" as Comptabilisee
    [*] --> Ouverte
    Ouverte --> PartiellementComptabilisee : one line posted
    PartiellementComptabilisee --> Comptabilisee : all lines posted
    Ouverte --> Comptabilisee : all lines at once
```

## Prepare with Excel: the tools workbook

For a delivery of several dozen instruments, the workbook is the fastest. On the page:

1. <span class="ui">Download workbook</span>: an Excel file already prefilled, with a `Lines` tab (the
   pending lines) and a `Tools` tab (one instrument per row: line number, item, tool number,
   serial number, bin, dates, costs).
2. Fill it in (the numbers, serials, bins).
3. <span class="ui">Import workbook</span>: the values are **saved into the pending lines**,
   by the same path as entry on screen (same refusals, same problems).

Lines already posted are not taken up. The import does not post: it prepares. The workbook's
headers stay in English. See [Export, print, import](../prendre-en-main/export-impression-import.md).

## Rules to know

| What the platform refuses | Why |
|---|---|
| Posting a line that has a problem. | A tool must not be born without a number or with a number already taken. |
| Naming more instruments than the quantity received. | You do not create what was not delivered. |
| The same number twice on a line. | A number identifies a single instrument. |
| A bin outside the line's store room. | An instrument changes bin within its store room, not store room. |
| Changing the request's status by hand. | It is the system's. |
| A line already posted. | It is locked; the tools are corrected on their page. |

## Learn more

- [Receptions](../approvisionnement/receptions.md): where requests come from.
- [Tools](outils.md) and [Tool stock](stock-d-outils.md): what the lines create.
- [Numbering](../administration/numerotation.md): the generated numbers.
