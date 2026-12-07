---
sidebar_position: 6
slug: /scenarios/restock-consumables
title: "Restocking the consumables"
description: "From the low stock to the reception that credits the stock: purchase request, purchase order and reception."
---

# Restocking the consumables

The MDRD's store keeper sees that the soaking product and the sterilization packaging are running out. They must be ordered before the next soaking cycle stops. This walkthrough goes from the low stock alert to the reception that puts stock back.

## Before you start

:::note[Required privileges]
Store keeper (`STD-STORE_KEEPER`) for the stock and the reception, buyer (`STD-BUYER`) or procurement manager (`STD-PROCUREMENT_MANAGER`) for the purchase requests and the purchase orders. Approving a purchase order also requires reading the items, units, store rooms, tools, sites and contacts: the shipped roles provide for this.
:::

```mermaid
flowchart LR
  A[Low stock] --> B[Purchase request]
  B --> C[Purchase order]
  C --> D[Ordered]
  D --> E[Reception]
  E --> F[Stock credited]
```

## 1. The low stock alert

When a consumable falls below its reorder point, the platform sends the `INV-STOCK-LOW` notification to the members of the `STD-NOTIF_STOCK_ALERTS` group. The stock level is also shown in <span class="ui">Inventory</span> › <span class="ui">Item Stock</span>; filter the list to see only the low stocks.

If a consumable was issued with no recorded stock, it goes below zero (<span class="ui">Negative stock</span>): the platform does not refuse the issue, but it notifies (`INV-STOCK-NEGATIVE`) so that the stock is corrected.

## 2. The purchase request

1. Open <span class="ui">Procurement</span> › <span class="ui">Purchase Requests</span> and create a request. The site is chosen first; the requester and the destination store room are free fields, **checked only at approval**.
2. Add the lines: item, quantity, unit, estimated price. To add several items at once, use the batch add: each item becomes a line of quantity 1 at the item's cost, and duplicates are added up.
3. Submit the request, then have it approved.

**At approval**, the platform checks each line against the catalogue (the item exists, its type, the unit), as well as the site, the requester and the destination store room. An unknown reference stops the approval, with the name of the faulty value. The lines are corrected, then you try again. See [Purchase requests](../approvisionnement/demandes-d-achat.md).

## 3. The purchase order

Approving the request generates the **purchase order**. The buyer opens it in <span class="ui">Procurement</span> › <span class="ui">Purchase Orders</span>, chooses the vendor and checks the lines, then has it approved and then moved to <span class="statut">Ordered</span>.

Unlike the request, **adding a line to a purchase order consults the catalogue**: the item and the unit must be valid, and the catalogue must answer. See [Purchase orders](../approvisionnement/bons-de-commande.md).

## 4. The reception

The delivery driver arrives with the boxes. Open <span class="ui">Procurement</span> › <span class="ui">Receptions</span>.

1. Create a reception on the purchase order. Only an <span class="statut">Ordered</span> or <span class="statut">Partially Received</span> order can be received. The reception's site is the order's.
2. In the quantity tabs (materials, services, tools), enter the quantity received for each line, the store room and the bin if needed. A store room and its bin are checked on entry: the reception is not saved if the store room does not exist. You can enter it in another unit of the same family as the line (the platform converts).
3. Move the reception to <span class="statut">Received</span>. A message to inventory then credits the store room's stock: the stock is updated a few moments later, so the list may not show it right away.

:::warning[What the platform refuses]
- A reception on an order that is not waiting for goods (not ordered yet, already received, closed or cancelled).
- A quantity that exceeds what remains to be received on the line.
- A delivery split across several sites: that is two receptions.
:::

:::tip[Tools in the delivery?]
The **tool** lines do not create tools right away: they open a tool intake request where the store keeper names each tool received before posting it. See [Tool intake](../instruments-et-stock/entree-d-outils.md).
:::

The reception's last price becomes the stock's last cost. See [Receptions](../approvisionnement/receptions.md) and [Item stock](../instruments-et-stock/stock-d-articles.md).

## Learn more

- [Vendors](../approvisionnement/fournisseurs.md)
- [Invoices](../approvisionnement/factures.md)
- [Item stock](../instruments-et-stock/stock-d-articles.md)
