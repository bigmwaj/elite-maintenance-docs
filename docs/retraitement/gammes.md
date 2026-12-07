---
sidebar_position: 6
slug: /reprocessing/routines
title: "Reprocessing routines"
description: "Design the routines that groups of instruments follow (partition routines and treatment routines) and know the six shipped routines."
---

# Reprocessing routines

At the MDRD, the way to reprocess is written down: soak, wash, rinse, load the washer-disinfector, package. That procedure is a **routine**: the sequence of operations a group of instruments follows, or the rule that splits a group into sub-groups. The platform does not invent your procedures; it follows them, step by step, and records who did what.

The menu is <span class="ui">Reprocessing</span> › <span class="ui">Routines</span>. **Routines are common to every site**: a routine is designed once and used everywhere.

## Before you start

:::note[Required privileges]
View: `REPROCESSING_ROUTINE_READ`. Create and change: `REPROCESSING_ROUTINE_WRITE`. Shipped roles: **Reprocessing operator** and administrator.
:::

## The two kinds of routines

| | **Partition** routine | **Treatment** routine |
|---|---|---|
| Purpose | Sort a group into sub-groups. It does nothing else. | Say which operations to perform, in order. |
| Holds | A partition **criterion** and **one next routine per value** of the criterion. | A **linear list of operations** (at least one). |
| Used for | An order's collection routine, and partitioning a group. | What a group follows during execution. |

The **kind** is chosen at creation and never changes.

### The criteria of a partition routine

| Criterion | Values, each of which needs a next routine | Particularity |
|---|---|---|
| <span class="ui">Manual cleaning recommended</span> | <span class="ui">Manual cleaning</span> and <span class="ui">Machine cleaning</span> | Read from each tool's item. **Assembled kits are disassembled first** so that their tools are sorted one by one. |
| <span class="ui">Instrument kind (kit / tool)</span> | <span class="ui">Kits</span> and <span class="ui">Tools</span> | Nothing is disassembled: kits stay whole. |

### The three operation types of a treatment routine

| Type | When it is run |
|---|---|
| <span class="ui">Standard</span> | "Done and time-stamped, nothing moves": soaking, washing, drying, inspection… |
| <span class="ui">Move</span> | Moves the group to a store room and bin chosen **at the time of execution**. |
| <span class="ui">Disassembly</span> | Takes apart every assembled kit of the group. |

## The six shipped routines

They carry the `STD-` prefix: that is how they are told apart from the ones you add.

| Code | Label | Kind | Content |
|---|---|---|---|
| `STD-SOAKING` | Soaking | Partition, criterion <span class="ui">Instrument kind (kit / tool)</span> | <span class="ui">Kits</span> → `STD-KIT-SOAKING`; <span class="ui">Tools</span> → `STD-TOOL-SOAKING` |
| `STD-KIT-SOAKING` | Kit soaking | Treatment | 1. Open the kit; 2. Add the soaking product |
| `STD-TOOL-SOAKING` | Tool soaking | Treatment | 1. Place the tools in a soaking tray; 2. Spray the tray's contents with XYZ; 3. Cover the tray |
| `STD-REPROCESSING` | Reprocessing | Partition, criterion <span class="ui">Manual cleaning recommended</span> | <span class="ui">Manual cleaning</span> → `STD-MANUAL-CLEANING`; <span class="ui">Machine cleaning</span> → `STD-MACHINE-CLEANING` |
| `STD-MANUAL-CLEANING` | Manual cleaning | Treatment | 1. Place the instruments in the manual cleaning tray |
| `STD-MACHINE-CLEANING` | Machine cleaning | Treatment | 1. Load the instruments into the washer-disinfector; 2. Close the washer-disinfector; 3. Program the washer-disinfector for 2 hours; 4. Start the washer-disinfector |

All their operations are of type <span class="ui">Standard</span>. They are **starting points**: "XYZ" is a product to replace with yours, and none includes a move or drying. You can adapt them to your procedures, or rather create your own beside them; the platform does not touch what you have changed.

A typical path: collection with `STD-REPROCESSING` → G1 splits into a manual cleaning group and a machine cleaning group. Another path: collection with `STD-SOAKING` → a kits group and a tools group, each with its own soaking.

## Create a routine

1. Click <span class="ui">New routine</span>.
2. Enter the <span class="ui">Code</span> (or click <span class="ui">Generate the code</span>, or let the platform generate it), the <span class="ui">Label</span> (required) and the <span class="ui">Description</span>. Choose the <span class="ui">Kind</span>. The code and the kind never change after creation.
3. Tick **Active** or not.
4. **Treatment routine**: <span class="ui">Operations</span> tab.
   1. Click <span class="ui">Add an operation</span>.
   2. Fill in the <span class="ui">Label</span>, the <span class="ui">Type</span>, the <span class="ui">Planned minutes</span> and the <span class="ui">Instructions</span> (read by the operator behind the (i)).
   3. Click <span class="ui">Apply to the list</span>.
   4. Reorder with the <span class="ui">Move up</span> / <span class="ui">Move down</span> arrows: **the order of the list is the order of execution**, strictly linear.
5. **Partition routine**: <span class="ui">Partition</span> tab. Choose the <span class="ui">Partition criterion</span>, then, for each value, the <span class="ui">Next routine for: …</span>. Changing the criterion clears the routines already chosen.
6. Click <span class="ui">Create routine</span>.

The platform checks before saving: a treatment routine has at least one operation, every operation a label, every value of the criterion a next routine. Apply or cancel the operation being edited before saving.

### The next routines of a partition

A value's next routine must be **active**, cannot be the routine itself, and no chain of partition routines may lead back to the routine being saved. A partition routine can name another partition routine (the sub-group is sorted again) or a treatment routine.

## Translations: what the operator reads

Each routine has a title and a description **per language** (**Display** tab), and each operation its title and instructions. Without a translation in the user's language, they read the label and instructions entered above. A French-speaking operator therefore reads "Lavage en machine" even if the label is written in English.

## Deactivate or delete

- To withdraw a routine from the choices, untick **Active**: it is no longer offered.
- You cannot **delete** a routine that a group follows or a partition names: the platform refuses. Deactivate it.
- **A group following a deactivated routine** prevents its order from starting (the platform names the group and the routine); choose another routine for it in preparation.
- Changing a routine does not change groups **already started**: their operations are a copy made at the start.

## Design a routine for a washer-disinfector or an autoclave

The platform **does not model machines**. There is no "washer" object in the routine, no programmed cycle and no reading from the machine. Write down what the operator **does** and leave the proof in the attachments.

1. **One operation per action**: "Load the instruments into the washer-disinfector", "Choose the program", "Start the cycle", "Unload and inspect". They are all of type <span class="ui">Standard</span>: they are ticked one after the other.
2. **The time**: set the operation's <span class="ui">Planned minutes</span> (for example 120 for the cycle), so that the team sees the order of magnitude.
3. **The instructions**: put in the <span class="ui">Instructions</span> the program to choose, the maximum load, the temperature to check.
4. **The moves**: if the group changes room after the cycle (from the soiled area to the clean area, to packaging), add a <span class="ui">Move</span> operation: the operator will choose the destination store room and bin when doing it.
5. **The proof**: the cycle ticket, the photo of the screen and the load number are attached to the order (<span class="ui">Documents</span> tab); a remark about the load is noted on the group (<span class="ui">Notes</span>). A non-compliant cycle becomes a [follow-up task](./taches-de-suivi.md).

Maintaining the machine itself is another subject: the machine is a maintenance asset, with no automatic link to the routine. See [Maintenance of a washer-disinfector](../scenarios/maintenance-d-un-laveur-desinfecteur.md).

## Rules to know

- A treatment routine has no criterion and no next routines; a partition routine has no operations.
- A move **names no store room in the routine**: it is chosen at execution.
- A routine is common to every site: no restriction by site.
- An order's collection routine must be an active partition routine.

## Learn more

- [Reprocessing orders](./prises-en-charge.md)
- [Groups and routine execution](./groupes-et-execution.md)
- [Setting up reprocessing](../mise-en-service/retraitement-et-mise-a-disposition.md)
