---
sidebar_position: 8
slug: /instruments-and-stock/units-of-measure
title: "Units of measure"
description: "The units in which item quantities are expressed, their families and their base unit."
---

# Units of measure

A detergent is counted in litres, a suture in units, sterile drapes in dozens, tubing
in metres. The **units of measure** catalogue tells the platform what each quantity means, and how
to go from one unit to another of the same family (a dozen is twelve units).

The menu is <span class="ui">Inventory</span> › <span class="ui">Units of Measure</span>.

:::note[Required privileges]
Inventory manager role (`STD-INVENTORY_MANAGER`): `UNIT_OF_MEASURE_READ` to view,
`UNIT_OF_MEASURE_WRITE` to create and edit.
:::

## Families and the base unit

Each unit belongs to a **family**: what it measures.

| Family | Example of units shipped |
|---|---|
| <span class="ui">Count</span> | EA (each), DZ (dozen), PR (pair) |
| <span class="ui">Mass</span> | KG, G, MG, LB, OZ, T |
| <span class="ui">Volume</span> | L, ML, M3, GAL |
| <span class="ui">Length</span> | M, CM, MM, FT, IN |
| <span class="ui">Area</span> | CM2, MM2, FT2… |
| <span class="ui">Time</span> | S, MIN, H, D, WK |

Within a family, one unit is **the base unit**: the one all the others relate to. Each
other unit carries a **factor to the base unit**: "how many base units one of these units
represents" (a dozen: 12; a gram: 0.001 kg). A family has **at most one base unit**; its factor
is 1.

A unit converts only **within its family**: you do not convert litres into kilograms.

## Why it matters at the hospital

- An **item** has a unit (that of its stock). A movement can be entered in another unit of the
  family: the platform converts it into the stock unit and keeps the mention "Entered as…".
- A **reception** can be entered in a unit other than the order's (the delivery arrives in
  cases of twelve, the purchase order is in units): the quantity received is converted, and it is the **quantity
  in base unit** that is compared with what was ordered. See [Receptions](../approvisionnement/receptions.md).
- A **tool** is counted only in units of the <span class="ui">Count</span> family; a **service** and a
  **kit** in "EA — Each". See [The item catalogue](articles.md).

## Create a unit

1. Click <span class="ui">Add Unit of Measure</span>.
2. In the <span class="ui">Identification</span> block, type the <span class="ui">Code</span> and the
   <span class="ui">Name</span>.
3. In the <span class="ui">Conversion</span> block, choose the <span class="ui">Family</span>, the
   <span class="ui">Factor to Base Unit</span> (strictly greater than zero) and tick
   <span class="ui">Base Unit</span> if it is the reference unit of its family.
4. Click <span class="ui">Create Unit of Measure</span>.

The list flags a family's base unit ("Its family measures against this unit").

## A frozen code, a single editable field

Once the unit is created, **only the name can be changed**. The code, the family, the factor and the base unit flag are
what every quantity already recorded in this unit was converted by: changing them would reinterpret
every existing figure. To correct one of them, **deactivate the unit and create another one**.

The delete action of the list **deactivates** the unit (<span class="ui">Deactivate Unit of Measure</span>);
it is never deleted. A deactivated unit "is no longer in use": it is no longer offered.

## Rules to know

| What the platform refuses | Why |
|---|---|
| Converting between two different families. | "These units do not measure the same thing." |
| A quantity that would round to zero in the stock unit. | It would be lost. |
| A quantity too large to be recorded in the stock unit. | The figure would not fit. |
| An inactive unit. | It is no longer in use. |
| A zero or negative factor. | It must be greater than zero. |

If a family has no base unit defined, the platform **does not stop** you from working: it then takes
the line's own unit, so as not to block an order because of a gap in the catalogue.

## Learn more

- [The item catalogue](articles.md).
- [Item stock](stock-d-articles.md): movements entered in another unit.
- [Go-live: catalogue and store rooms](../mise-en-service/catalogue-et-magasins.md).
