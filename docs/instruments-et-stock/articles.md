---
sidebar_position: 1
slug: /instruments-and-stock/items
title: "The item catalogue"
description: "Describe the instruments, surgical kits, their containers and the consumables in the hospital's catalogue."
---

# The item catalogue

At the MDRD, everything starts from the catalogue. Before you can prepare a laparoscopy tray, the platform
has to know what a "laparoscopy tray" is: which instruments it is made of, which box it is stored in, which
consumables go with it. The **Items** catalogue answers these questions.
An item describes a *kind* of thing (the Kocher forceps, the tray, the sterile drape); the physical
copies live in the [Tools](outils.md) and [Kits](kits.md) pages.

The menu is <span class="ui">Inventory</span> › <span class="ui">Items</span>.

:::note[Required privileges]
View: Store keeper role (`STD-STORE_KEEPER`) or Inventory manager role (`STD-INVENTORY_MANAGER`),
privilege `ITEM_READ`. Create and edit: `ITEM_WRITE`.
:::

## The four item types

| Type | What it is for at the hospital | Held in |
|---|---|---|
| <span class="ui">Standard Material</span> | A consumable or a supply: sterile drapes, gauze, sterilization pouches, detergent. | [Item stock](stock-d-articles.md) |
| <span class="ui">Standard Service</span> | A service you order or invoice (for example a calibration). It has no stock. | No stock |
| <span class="ui">Tool</span> | A kind of instrument or container: the forceps, the scissors, the sterilization box. Each copy is tracked individually. | [Tool stock](stock-d-outils.md) |
| <span class="ui">Kit</span> | A surgical tray or box: a definition that lists its components. | [Tool stock](stock-d-outils.md) (physical kits) |

The type is chosen at creation and **never changes**. An item entered with the wrong type is deactivated,
then created again under a new number: that way the history stays attached to the right thing.

## Create an item

1. Open <span class="ui">Inventory</span> › <span class="ui">Items</span> and click
   <span class="ui">Add Item</span>.
2. In the <span class="ui">Identification</span> block, type the number in the
   <span class="ui">Item</span> field, or click the generate button (tag icon) to draw it from the
   numbering. Generating is a help, never an obligation (see [Numbering](../administration/numerotation.md)).
3. Choose the <span class="ui">Type</span> and type the <span class="ui">Description</span>.
4. In the <span class="ui">Stocking</span> block, choose the <span class="ui">Unit of Measure</span> and,
   if you know it, the <span class="ui">Unit Cost</span>.
5. In the <span class="ui">Manufacturer</span> block, fill in the <span class="ui">Manufacturer</span> and the
   <span class="ui">Manufacturer Part Number</span>.
6. Click <span class="ui">Create Item</span>.

Once created, the item offers the <span class="ui">Classification</span>,
<span class="ui">Requirements</span> (tool or kit only), <span class="ui">Composition</span> (kit only)
and <span class="ui">Documents</span> tabs (data sheets, manufacturer's instructions, photos).

## The item number and deactivation

- The **item number is frozen** from creation: other screens (orders, kits, transfer orders) cite it, and
  renaming it would make all those references point elsewhere.
- An item is **never deleted**. The delete action of the list **deactivates** it: it is no longer
  offered, but its number stays taken, which prevents a new item from inheriting the history of an old one.
- The unit of measure and a tool's usage limits are frozen with it: see below.

## An item's unit of measure

- A material chooses its unit in the [units of measure](unites-de-mesure.md) catalogue.
- A **tool** is measured in count units only (each, dozen, pair): an instrument is counted,
  not weighed.
- A **service** and a **kit** are always counted in "EA — Each": the platform imposes this unit and
  the field is shown read-only.

## What applies to a tool only

For an item of type <span class="ui">Tool</span>, the <span class="ui">Tool usage</span> block
appears:

| Field | Meaning | Can be changed after creation |
|---|---|---|
| <span class="ui">Maintainable</span> | The tool is worth repairing and tracking as an asset. An <span class="ui">Asset</span> tab then appears on every tool of this kind. | No |
| <span class="ui">Manual cleaning recommended</span> | This kind of instrument is normally cleaned by hand (narrow lumens, fragile instruments, robotics). | Yes |
| <span class="ui">Max usage hours</span> | Usage time beyond which the tool reaches its end of life. Empty: no limit. | No |
| <span class="ui">Max usage count</span> | Number of usage cycles, in the same way. | No |

**Why manual cleaning matters.** Reprocessing uses it: a reprocessing routine can separate the
instruments to be cleaned by hand from those that go to the washer-disinfector. For this separation to be
right, the right kind of instrument must carry the recommendation. See [Reprocessing routines](../retraitement/gammes.md).

The usage limits and the maintainable flag are frozen because every tool of this kind is measured
against them: changing them under tools already in service would change the meaning of their recorded usage.
A kind of tool that needs other limits is a new item.

## A kit: its composition and its container

An item of type <span class="ui">Kit</span> is only a **definition**: the list of what the tray must
contain. The physical copies are described in [Kits](kits.md).

### The Composition tab

Open the kit, <span class="ui">Composition</span> tab, then <span class="ui">Add component</span>.
For each component:

- the <span class="ui">Item</span>: an **active** material or tool. A service, another kit or the kit
  itself are refused;
- the <span class="ui">Quantity</span>: what a complete kit contains, in the component's unit;
- the <span class="ui">Accepted quantity</span>: the **minimum with which the kit remains usable** (never
  more than the quantity).

For a tool component, both quantities are **whole numbers**. A given item appears only once in the
composition. A component's item cannot be changed: another item is another component.

The accepted quantity is used to decide whether a physical kit can be put into service: a kit becomes
<span class="statut">Operational</span> only if each component reaches at least its accepted quantity
(see [Kits](kits.md)).

### The container

A surgical kit is stored in a box. This box is an item of type <span class="ui">Tool</span>:
it is the kit's <span class="ui">Container</span>. It is set in the
<span class="ui">Identification</span> block of the kit item.

Why it matters: the container **identifies the kit once taken apart**. When a kit is disassembled
for reprocessing, the container stays attached to the kit, which makes it possible to find it and put it back together.

Container rules:

- it must be an **active tool**;
- it appears automatically in the composition, at **quantity 1 and accepted quantity 1**, and can neither
  change quantity nor be removed from the composition;
- as long as **no physical kit** of this item exists, you can change it; as soon as a physical kit
  exists, it is **frozen** (you can still name a first one if there was none);
- a kit without its container cannot be disassembled: the container must be inside the kit.

## Requirements: who may handle this instrument

The <span class="ui">Requirements</span> tab (tools and kits only, once the item is saved) lists
the <span class="ui">Required competences</span>: the qualifications and certifications that anyone
who handles the item must hold.

1. Open the <span class="ui">Requirements</span> tab.
2. Choose the <span class="ui">Kind</span>: <span class="ui">Qualification</span> or
   <span class="ui">Certification</span>.
3. Choose the <span class="ui">Code</span> in the list, then click <span class="ui">Add</span>.
4. To remove a requirement, click the trash can on its row.

If you are not allowed to read the workforce catalogue, the field becomes a text field: then type
the exact code (see [Workforce](../main-doeuvre.md) for qualifications and certifications).

:::note
For now, these requirements **describe** the need; the platform does not use them yet to refuse
an action. A material or a service cannot have a requirement.
:::

## Classification, documents and copy

- The <span class="ui">Classification</span> tab files the item in one or more classification
  systems (surgical family, specialty, etc.). See [Classification](../administration/classification.md).
- The <span class="ui">Documents</span> tab keeps the item's files.
- The page also lets you **copy** an item, and **print** the reports provided for it.

## Import items and kit compositions

The import button of the <span class="ui">Items</span> list loads an Excel workbook with **two tabs**:

| Workbook tab | Content |
|---|---|
| `Item` | One item per row: number, description, unit, type, cost, manufacturer, maintainable, usage limits, manual cleaning recommended. |
| `Kit Component` | One component per row: kit number, component number, quantity, accepted quantity (empty: the whole quantity). |

The column headers stay in English: the platform uses them as reading keys. The
`Item` tab is loaded before `Kit Component`, so that a kit and its components can arrive in **a single
file**. Each row goes through the same rules as on screen (a kit required for the parent, an active
component, an accepted quantity at most equal to the quantity, whole numbers for tools). A kit's container is not
imported: it is set on the page. See [Export, print, import](../prendre-en-main/export-impression-import.md).

## Rules to know

| What the platform refuses | Why |
|---|---|
| A tool measured outside the "Count" family. | An instrument is counted. |
| A requirement on a material or a service. | Only tools and kits are handled by qualified people. |
| An accepted quantity greater than the quantity. | The usable minimum cannot exceed the complete content. |
| A decimal component for a tool. | You cannot have 1.5 forceps. |
| Changing the container of a kit that already has physical kits. | Each kit already prepared is identified by this container. |

## Learn more

- [Tools](outils.md): the physical copies of a kind of tool.
- [Kits](kits.md): prepare, put into service and disassemble a kit.
- [Units of measure](unites-de-mesure.md): the units and their families.
- [Prepare a kit](../scenarios/preparer-un-kit.md): the complete scenario.
