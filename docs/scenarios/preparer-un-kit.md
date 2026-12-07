---
sidebar_position: 3
slug: /scenarios/prepare-a-kit
title: "Prepare a kit"
description: "Rebuild a kit after its reprocessing, from the issue plan to putting it in service."
---

# Prepare a kit

The laparoscopy tray has been reprocessed: its tools are washed and stored loose in the store room. For the next OR, it has to be **rebuilt**: put each component back in its container, according to the planned composition. The platform calls this "preparing the kit".

## Before you start

:::note[Required privileges]
Store keeper or operator (`STD-STORE_KEEPER`, `STD-REPROCESSING_OPERATOR`): read and write on the tools (`TOOL_READ`, `TOOL_WRITE`) and on tool stock (`TOOL_STOCK_WRITE`), as well as on item stock for the consumables.
:::

Have at hand:

- The physical kit, in the <span class="statut">Not assembled</span> or <span class="statut">Disassembled</span> status (which is the case after reprocessing), or <span class="statut">Not operational</span> because something was missing.
- The kit's instruments **in the kit's store room**. The plan draws only from the store room where the kit is: a tool from another store room is refused.

## Rebuilding the kit

1. Open <span class="ui">Inventory</span> › <span class="ui">Tool Stock</span>, choose the kit and open its <span class="ui">Prepare Kit</span> page.
2. Read the <span class="ui">Composition</span> tab: for each component, <span class="ui">Req. qty</span> (required), <span class="ui">Acc. qty</span> (accepted) and <span class="ui">Inc. qty</span> (included). The state is <span class="ui">Complete</span>, <span class="ui">Usable</span> or <span class="ui">Below accepted</span>.
3. Click <span class="ui">Propose a plan</span>. The platform adds lines to your plan: free and operational tools by number, consumables within the available stock, the best-stocked shelves first. **Nothing is saved at this stage.**
4. Check the lines, in the <span class="ui">Tools</span> and <span class="ui">Materials</span> tabs. Correct them: choose another tool, change a quantity.
5. Read the <span class="ui">Not available in the kit's store room</span> section: it lists what the store room cannot cover. Find the rest elsewhere and transfer it into the kit's store room, or decide to validate the kit at its accepted quantities.
6. Click <span class="ui">Validate</span>. Validating **saves** the plan. A line that can never run is refused and nothing is saved; a line that may become stale is saved and flagged in the <span class="ui">Problems</span> section.
7. Click <span class="ui">Issue</span> and confirm: the platform runs the saved plan, performs every issue and the kit becomes <span class="statut">Assembled</span>.

:::tip[A plan only adds]
To remove a tool or a material from a kit, use <span class="ui">Return to a store room</span>, <span class="ui">Replace with another tool</span> or <span class="ui">Scrap</span> in the kit's <span class="ui">Composition</span> tab. See [Incomplete kit or lost instrument](./kit-incomplet-ou-instrument-perdu.md).
:::

## Putting it in service

After the issue, an operator puts the kit in service: a status change to <span class="statut">Operational</span>. It is accepted only if **each component reaches its accepted quantity**, container included. Only a kit that was already <span class="statut">Operational</span> before the issue (a top-up) stays so; every other kit comes out <span class="statut">Assembled</span> and waits for that status change.

See the complete life cycle in [Kits](../instruments-et-stock/kits.md).

## Rules to know

- The issue is refused as long as a component would stay below its accepted quantity.
- An <span class="statut">Operational</span> kit that is still incomplete (below the full quantity of a component) can also be topped up; it stays operational.
- A <span class="statut">Not assembled</span>, <span class="statut">Assembled</span> or <span class="statut">Disassembled</span> kit can be transferred, but not dispatched as long as it is not in service.
- A tool held by a reprocessing order cannot go into a kit: complete the reprocessing order or remove the tool from it first.

## Learn more

- [Kits](../instruments-et-stock/kits.md)
- [Tool stock](../instruments-et-stock/stock-d-outils.md)
- [From the OR to reprocessing](./du-bloc-au-retraitement.md)
