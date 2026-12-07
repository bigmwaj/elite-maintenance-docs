---
sidebar_position: 4
slug: /instruments-and-stock/kits
title: "Surgical kits"
description: "Create a tray, prepare it from the store room's stock, put it into service, take content out of it and disassemble it."
---

# Surgical kits

Osteosynthesis tray no. 7 must contain its 42 instruments, its box and two sterile drapes. If a
pair of forceps is missing, the OR discovers it at the incision. The platform's **kits** exist so that this
check happens at the MDRD, before surgery: a physical kit knows exactly what it contains, what it is
missing, and whether it is usable.

Tell two things apart:

- the **kit item** (the definition: "osteosynthesis tray") and its composition, which are set in
  the [catalogue](articles.md);
- the **physical kit** (tray no. 7), which is a *tool* whose item is a kit. This
  page describes it.

:::note[Required privileges]
Store keeper role (`STD-STORE_KEEPER`): `TOOL_READ` / `TOOL_WRITE`, `TOOL_STOCK_READ` / `TOOL_STOCK_WRITE`,
and the privilege of the target status (`TOOL_STATUS_OPERATIONAL`, `TOOL_STATUS_DISASSEMBLED`,
`TOOL_STATUS_DISMANTLED`…). Preparation also reads items (`ITEM_READ`).
:::

## Create a physical kit

1. Open <span class="ui">Inventory</span> › <span class="ui">Tools</span> (or
   <span class="ui">Tool Stock</span>) and click <span class="ui">Create Kit</span>.
2. Choose the <span class="ui">Site</span>: the store rooms offered are those of this site.
3. Choose the <span class="ui">Store Room</span> and, if the store room has bins, the
   <span class="ui">Bin / Location</span> (optional).
4. Choose the <span class="ui">Item</span>: only items of type <span class="ui">Kit</span> are
   offered.
5. Type the kit's <span class="ui">Tool Number</span>, or click the generate button (it
   requires the site to be chosen). The number is **always editable**: generating is a help, not an
   obligation. A number already used at the site is refused and the message shows on the field.
6. If needed, type the <span class="ui">Serial Number</span>, then click
   <span class="ui">Create</span>.

The kit is born <span class="statut">Not assembled</span>, **empty**. The **kit's store room** chosen here is
important: it is from it, and from it alone, that preparation takes the instruments and the consumables.

:::note
For a kit to be prepared at a site, that site must have its <span class="ui">Added to kit</span> store room
(the platform opens it when the site is created: see [Store rooms and bins](magasins-et-casiers.md)).
:::

## A kit's statuses

A kit has **its own statuses**, in addition to the five statuses of an ordinary tool (see [Tools](outils.md)).

| Status | Meaning | Who moves it there |
|---|---|---|
| <span class="statut">Not assembled</span> | The kit exists but is empty: nothing has been prepared. | Creation. |
| <span class="statut">Assembled</span> | A preparation plan has been executed: the kit contains its instruments, but is not yet allowed to be used. | The system, when the preparation is executed (**Issue**). |
| <span class="statut">Operational</span> | The kit is complete (at least its accepted quantities) and can be used. | An operator, from the <span class="ui">Status</span> tab. |
| <span class="statut">Not operational</span> | Something is missing below the accepted threshold, or the operator took it out of service. | The system (shortage found) or an operator. |
| <span class="statut">Disassembled</span> | The kit is taken apart; its container stays inside. | An operator, or reprocessing. |
| <span class="statut">Dismantled</span> | The kit is destroyed: its container is taken out and scrapped. **Terminal.** | An operator. |

```mermaid
stateDiagram-v2
    state "Not assembled" as NonAssemble
    state "Assembled" as Assemble
    state "Operational" as Operationnel
    state "Not operational" as HorsService
    state "Disassembled" as Desassemble
    state "Dismantled" as Demantele
    state "Retired" as Reforme
    [*] --> NonAssemble
    NonAssemble --> Assemble : Issue
    Assemble --> Operationnel
    Operationnel --> HorsService
    HorsService --> Operationnel
    Assemble --> HorsService
    Assemble --> Desassemble
    Operationnel --> Desassemble
    HorsService --> Desassemble
    Desassemble --> Assemble : Issue
    Assemble --> Demantele
    Operationnel --> Demantele
    HorsService --> Demantele
    Desassemble --> Demantele
    NonAssemble --> Reforme
```

A kit is never "to be scrapped" or "scrapped" itself: its container is, at
dismantling. A <span class="statut">Not assembled</span> kit can be <span class="statut">Retired</span>
as long as it is empty.

A kit that **is not in service** (<span class="statut">Not assembled</span>,
<span class="statut">Assembled</span>, <span class="statut">Disassembled</span>) can be transferred but not
issued. A <span class="statut">Dismantled</span> kit no longer moves.

## Prepare a kit

Preparation composes the kit from the stock of its store room. It is offered for a
<span class="statut">Not assembled</span>, <span class="statut">Disassembled</span> or
<span class="statut">Not operational</span> kit, **or for an <span class="statut">Operational</span> kit that does not
yet have its full quantity** on some component (topping it up leaves it operational).

### Open the page

From the <span class="ui">Tools</span> list, click the row's <span class="ui">Prepare Kit</span> action,
or on the kit's page the icon of the same name. The <span class="ui">Prepare Kit</span> page
has the <span class="ui">General</span>, <span class="ui">Composition</span>,
<span class="ui">Tools</span> and <span class="ui">Materials</span> tabs.

- <span class="ui">Composition</span>: one row per component, with the <span class="ui">Quantity</span>, the
  <span class="ui">Accepted quantity</span>, what is <span class="ui">Included</span> and what is
  <span class="ui">Remaining</span>, recalculated as you change the plan.
- <span class="ui">Tools</span> and <span class="ui">Materials</span>: what the kit already contains
  (with where it <span class="ui">Came from</span>), then the **issue plan**: the lines you add.

### The draft plan

You build a **draft**: for each tool component, choose the precise tool (an operational,
free tool of the kit's store room); for each material, the quantity, the origin bin. Until
you validate, nothing is saved.

### Propose a plan

The <span class="ui">Propose a plan</span> button fills the draft for you, **from the kit's store room
alone**:

- the free, operational tools, by number;
- the materials up to the quantity on hand **less** the reserved quantity **less** what the draft
  already draws; in a store room with bins, the fullest bins first.

The proposal saves nothing: check it and change it. What the store room cannot cover is listed
in the <span class="ui">Not available in the kit's store room</span> block ("X still missing of Y
needed"): find the rest elsewhere, or validate the kit at its accepted quantities.

### Validate

The <span class="ui">Validate</span> button **saves** the plan and checks it:

- a line that can **never** run (an item that is not a component, a tool that is not operational,
  a tool of another site, a tool that is not in the kit's store room…) is refused, and **nothing is saved**;
- a defect that can change (stock that has become insufficient) is **saved** and listed in the
  <span class="ui">Problems</span> block; it blocks <span class="ui">Issue</span> until it is resolved.

### Issue

The <span class="ui">Issue</span> button executes the saved plan: all the withdrawals are made, and the kit
becomes <span class="statut">Assembled</span>. The platform asks for confirmation (<span class="ui">Issue
Kit</span>): the action cannot be undone from this screen.

It is refused if, once executed, a component would remain **below its accepted quantity**, or if it would
take a component beyond the quantity the kit takes. A plan only **adds** to the kit: to take something
out, use the kit's contents (below).

### Put into service

An <span class="statut">Assembled</span> kit is not yet usable. An operator makes it
<span class="statut">Operational</span> from the <span class="ui">Status</span> tab of its page. The platform
refuses if a component does not reach its accepted quantity, **or if the container is not in the kit** (it is
counted as a component at 1).

## A kit's contents

On the kit's page, the <span class="ui">Composition</span> tab (or the header's
<span class="ui">Included tools and materials</span> icon) shows the actual state:

| Column or state | Meaning |
|---|---|
| <span class="ui">Req. qty</span> | Quantity required by the composition. |
| <span class="ui">Acc. qty</span> | Accepted quantity (the usable minimum). |
| <span class="ui">Inc. qty</span> | Quantity actually included. |
| <span class="ui">Complete</span> | Everything is there. |
| <span class="ui">Usable</span> | Above the accepted minimum, without being complete. |
| <span class="ui">Below accepted</span> | Below the minimum: the kit cannot be used. |

The <span class="ui">Tools</span> and <span class="ui">Materials</span> tables offer actions per row,
**whatever the kit's status**:

| Action | Effect |
|---|---|
| <span class="ui">Return to a store room</span> (tool) | The tool leaves the kit and goes back to a store room. |
| <span class="ui">Replace with another tool</span> | The tool goes back to a store room, and a **replacement** of the same item, operational and free, **taken from that same store room**, enters the kit. A single operation. |
| <span class="ui">Return to a store room</span> (material) | The quantity given (at most what the kit holds) goes back to stock. |
| <span class="ui">Scrap</span> (material) | The material is thrown away, **with a mandatory reason**. |

By default, a return goes **back where the thing came from** (the <span class="ui">Came from</span> column says so);
if the origin is unknown, choose a store room. You can name another one, as long as it is real and at the
kit's site.

### A shortage is detected by itself

If, after a removal, an <span class="statut">Operational</span> kit falls **below an accepted quantity**,
the platform makes it <span class="statut">Not operational</span> by itself (message "Kit below its accepted
quantities"). A kit in another status keeps its status. This is what
prevents an incomplete tray from being sent to the OR.

## Disassemble or dismantle

These two actions are done through the <span class="ui">Status</span> tab, from an
<span class="statut">Assembled</span>, <span class="statut">Operational</span> or
<span class="statut">Not operational</span> kit:

| Action | What happens | Next |
|---|---|---|
| **Disassemble** → <span class="statut">Disassembled</span> | All the kit's tools **except its container**, and all the materials, go back to stock in the kit's store room and bin. The container **stays attached** to the kit. | A new preparation assembles it again. |
| **Dismantle** → <span class="statut">Dismantled</span> (also from <span class="statut">Disassembled</span>) | As above, but **the container also comes out and is scrapped**. | Terminal: the kit is no longer prepared and no longer moves. |

All the checks are made before anything moves: for example, a kit whose container is no longer in the
kit cannot be taken apart.

A <span class="statut">Not assembled</span> kit can be retired only if it still contains nothing.

### Disassembly by reprocessing

Reprocessing also disassembles kits, **within a reprocessing order**, on the move to
<span class="statut">In preparation</span> when the collection routine is a manual cleaning. In that case,
the kit's tools, except the container, are put away
in the kit's bin, the consumables go back to stock, the kit becomes
<span class="statut">Disassembled</span>, and each instrument becomes an instrument to reprocess in its own
right. The container stays in the kit: it appears in the group, and moving it moves the kit. See
[Reprocessing orders](../retraitement/prises-en-charge.md) and
[Groups and execution](../retraitement/groupes-et-execution.md).

:::info
A kit in reprocessing is **held** like any tool: any movement outside the reprocessing order
is refused until it is completed or cancelled (see [Tools](outils.md)). A kit without its container cannot
enter reprocessing.
:::

## The "Kit preparation" report

The <span class="ui">Kit preparation</span> report (code `STD-RPT-INV-KIT-PREP`) is printed from the
<span class="ui">Tool Stock</span> list. It lists the **not operational** kits of a store room with their
composition, then the tools and materials missing to complete them, checking the stock of that store room
and, if needed, other store rooms of the site. Parameters:

- <span class="ui">Site</span>: by default, your site;
- <span class="ui">Store room</span>: the store room whose kits are listed;
- <span class="ui">Provision store rooms</span>: other store rooms of the site, their codes separated by commas.

A "virtual" or "added to kit" store room is refused: it holds no stock useful for completing
a kit. The report is offered to the administrator, the Store keeper, the Inventory manager, the
Dispatcher and the Reprocessing operator. See [Export, print, import](../prendre-en-main/export-impression-import.md).

## Rules to know

| What the platform refuses | Why |
|---|---|
| A kit number already used at the site. | The tool number is unique per site. |
| A preparation plan that takes content out. | A plan only adds; use Return, Replace or Scrap. |
| A tool or material from a store room other than the kit's. | Preparation is done in the kit's store room. |
| A cost of its own for a kit. | Its cost is that of its components. |
| Putting into service a kit below its accepted quantities. | An incomplete tray must not go to the OR. |

## Learn more

- [The item catalogue](articles.md): composition, container, accepted quantities.
- [Tool stock](stock-d-outils.md): kits appear there like other tools.
- [Prepare a kit](../scenarios/preparer-un-kit.md) and [Incomplete kit or lost instrument](../scenarios/kit-incomplet-ou-instrument-perdu.md).
