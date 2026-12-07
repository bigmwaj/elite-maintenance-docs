---
sidebar_position: 3
slug: /instruments-and-stock/tools
title: "Tools (instruments)"
description: "Track each instrument individually, from its reception to its retirement, with its condition, its location and its history."
---

# Tools (instruments)

A surgical instrument has a life: it is bought, enters the sterile store, goes to surgery, comes back soiled,
goes through reprocessing, wears out, and ends up retired. The platform tracks each copy by its **tool
number**. This page describes a tool's page and what you can — or cannot — do with it.

The menu is <span class="ui">Inventory</span> › <span class="ui">Tools</span>.

:::note[Required privileges]
Store keeper role (`STD-STORE_KEEPER`): `TOOL_READ` to view, `TOOL_WRITE` to edit. Each
status change also requires the privilege of the target status (for example `TOOL_STATUS_NOT_OPERATIONAL`).
:::

## One tool, one number, one item

- A **tool** is a physical copy of an [item](articles.md) of type <span class="ui">Tool</span>:
  Kocher forceps no. 14 is a tool, "Kocher forceps" is the item.
- The **tool number is unique per site**: `TOL000014` can exist at site A and at site B. A
  tool's key is therefore the pair site + number, and the page header shows
  <span class="ui">Site</span> · <span class="ui">Tool</span>.
- There is **no "Add tool" button**. Tools come into being in two ways: at the reception of a
  delivery (see [Tool intake](entree-d-outils.md)) or, for a kit, through the
  <span class="ui">Create Kit</span> button (see [Kits](kits.md)). The empty list says so: "Receive a
  delivery to create some."

## A tool's page

The tabs: <span class="ui">Tool</span>, <span class="ui">Classification</span>,
<span class="ui">Status</span>, <span class="ui">Movements</span>, <span class="ui">Composition</span>
(kits only), <span class="ui">Asset</span> (maintainable tools only), <span class="ui">Documents</span>
and <span class="ui">Notes</span>.

### Identification and location (read-only, except the serial number)

- <span class="ui">Site</span>, <span class="ui">Tool</span> (the number), <span class="ui">Serial Number</span>
  (editable: you can enter it afterwards when nobody had read it off the plate) and
  <span class="ui">Item</span> (number and description).
- The <span class="ui">Location</span> block: <span class="ui">Store Room</span>,
  <span class="ui">Bin / Location</span>, <span class="ui">Current location</span> and
  <span class="ui">Status</span>. A tool issued from the store room appears in the "Out of stores" store room
  of its site (see [Store rooms and bins](magasins-et-casiers.md)).
- The <span class="ui">Classification</span> tab shows, read-only, the classifications **of the item**:
  a tool is classified through its item.

### Editable details

The <span class="ui">Details</span> block: <span class="ui">Rate</span>, <span class="ui">Purchase Cost</span>,
<span class="ui">Acquisition Date</span> and <span class="ui">Acquisition Cost</span>. The latter is
**this tool's share** of the reception's cost: the platform split it so that the shares
add up exactly. Changing it breaks that sum.

### Responsibility: vendor and owner

The <span class="ui">Responsibility</span> block keeps two contacts:

- the <span class="ui">Vendor</span>: the company that sold the instrument (a person is refused);
- the <span class="ui">Ownership</span> (optional): the owning company, for example in the case
  of an instrument lent or on consignment from a manufacturer.

Contacts are chosen from a list (browse button), never as free text: the contact's code
is the reference. The page also keeps **the contact's name**, so that the tool list shows it
without an extra call. A tool created before the name was added shows the code instead.

### Wear and expiration

The <span class="ui">Automatic scrapping settings</span> block tracks the useful life:

| Field | Meaning |
|---|---|
| <span class="ui">Expiration date</span> | The date after which the tool should no longer be used. |
| <span class="ui">Expiration extension</span> (months) | Months granted beyond the expiration (a month counts 30 days). |
| <span class="ui">Extended expiration date</span> | Calculated by the platform, read-only. |
| <span class="ui">Max usage hours</span> / <span class="ui">Max usage count</span> | The limits **defined on the item** ("Set on the item"), read-only. Empty: no limit. |
| <span class="ui">Total usage hours</span> / <span class="ui">Total usage count</span> | What the tool has already accumulated. |
| <span class="ui">Usage hours extension</span> / <span class="ui">Usage count extension</span> | Margin granted once the limit is reached. |

### Documents and notes

Documents (photo of the instrument, certificate) and notes are attached to each tool, in their tabs.

### Details on the fly

In the other screens that name a tool or a kit (kits, requests, transfer orders), a
<span class="ui">Show images</span> / <span class="ui">Show details</span> button opens a preview:
the tool's photos, then its details, including those of its item. Each half is offered only to whoever can
read the corresponding object (`TOOL_READ`, `ITEM_READ`).

## A tool's statuses

The <span class="ui">Status</span> tab (or the <span class="ui">Change status</span> action of the list)
shows the condition, the history of changes and the possible moves. The history of a change just
made may take a moment to show: the panel keeps it in the meantime.

| Status | Meaning at the hospital |
|---|---|
| <span class="statut">Operational</span> | The instrument is usable. |
| <span class="statut">Not operational</span> | It is broken or faulty; it physically stays where it is. |
| <span class="statut">Retired</span> | It is permanently withdrawn. **Terminal**: a retired instrument that comes back is received again under a new number. |
| <span class="statut">To be scrapped</span> | Condemned, waiting to be thrown away. |
| <span class="statut">Scrapped</span> | Thrown away. Terminal. |

(The <span class="statut">Not assembled</span>, <span class="statut">Assembled</span>,
<span class="statut">Disassembled</span> and <span class="statut">Dismantled</span> statuses are those of
[kits](kits.md).)

```mermaid
stateDiagram-v2
    state "Operational" as Operationnel
    state "Not operational" as HorsService
    state "Retired" as Reforme
    state "To be scrapped" as AMettreAuRebut
    state "Scrapped" as MisAuRebut
    [*] --> Operationnel
    Operationnel --> HorsService
    HorsService --> Operationnel
    Operationnel --> Reforme
    HorsService --> Reforme
    Operationnel --> AMettreAuRebut
    HorsService --> AMettreAuRebut
    AMettreAuRebut --> Operationnel
    AMettreAuRebut --> HorsService
    AMettreAuRebut --> MisAuRebut
```

Making a tool <span class="statut">Not operational</span> **does not take it out of the store room** and does not reduce the
stock: broken forceps lying on the shelf are still on the shelf. On the other hand, the condition limits
movements:

| Condition | What you can do |
|---|---|
| <span class="statut">Operational</span> | Any movement. |
| <span class="statut">Not operational</span> | Transfer or return; **not issue**. |
| <span class="statut">To be scrapped</span> | No issue. |
| <span class="statut">Retired</span>, <span class="statut">Scrapped</span> | No movement at all. |

## Hold by reprocessing

When an instrument enters a reprocessing order, the platform **holds it**: its page
then shows the <span class="ui">Held by</span> field, with the reprocessing order's code. As long as the
hold lasts:

- the tool **refuses any movement that does not carry this code** as reference;
- it **is not counted as available**.

The hold is lifted when the reprocessing order is completed, cancelled, or when the instrument is removed from it.
This is what prevents, for example, sending to the OR an instrument that is in the middle of decontamination. See
[Reprocessing orders](../retraitement/prises-en-charge.md).

A tool **assigned to a kit** moves only through that kit's preparation plan (see [Kits](kits.md)).

## History: the Movements tab

Every movement (receipt, issue, return, transfer, reservation) of a tool is kept, with its date, its
type, the origin store room and the destination one, the current location and the reference. The columns can be
filtered. This tab answers "where has this instrument been?".
See also [Tool stock](stock-d-outils.md).

## The Asset tab

For a kind of tool marked <span class="ui">Maintainable</span>, the <span class="ui">Asset</span> tab shows
whether the tool has been registered as equipment to maintain, and lets you open that asset. See
[Assets](../maintenance/actifs-emplacements-compteurs.md). If the asset register cannot be reached, the
page says so rather than claiming the tool is not in it.

## Learn more

- [Tool intake](entree-d-outils.md): how received tools become pages.
- [Tool stock](stock-d-outils.md): availability, reservations, movements.
- [Kits](kits.md): tools assembled into trays.
