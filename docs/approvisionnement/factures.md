---
sidebar_position: 5
slug: /procurement/invoices
title: "Invoices"
description: "Enter a vendor invoice against a purchase order and get it approved after matching against the receptions."
---

# Invoices

The filter vendor sends its invoice. Before paying it, you must make sure you pay neither for more
than was **received**, nor at a higher price than was **ordered**. The **vendor invoice** is entered
against a purchase order, then automatically **matched** against what was ordered and received.

:::info[As an extension]
Purchasing comes **as an extension** of reprocessing. The invoice is the last step of the chain:
purchase request, purchase order, reception, invoice.
:::

## Before you start

:::note[Required privileges]
Buyer (`STD-BUYER`) or Procurement manager (`STD-PROCUREMENT_MANAGER`) role: `INVOICE_READ` / `INVOICE_WRITE`, and
`INVOICE_STATUS_<STATUS>` for each status change (submit, approve, reject, pay, cancel).
:::

An invoice is attached to a **purchase order**, which must have been placed with the vendor: it must
be <span class="statut">Ordered</span>, <span class="statut">Partially Received</span>,
<span class="statut">Received</span> or <span class="statut">Closed</span>. The invoice's site and
vendor are the purchase order's: you do not choose them. A purchase order without a site must first be
given one.

## Enter an invoice

1. Open <span class="ui">Procurement</span> › <span class="ui">Invoices</span>, then click
   <span class="ui">Enter Invoice</span>.
2. In **Identification**, choose the **purchase order** (search by purchase order number or vendor).
   The site and the vendor are shown.
3. Type or generate the **invoice number** (yours, numbered per site) and the **Vendor Invoice #**
   (the one printed on the vendor's invoice).
4. In **Dates and amounts**, fill in the **invoice date**, the **due date** (optional) and the **tax
   amount** as printed. The **subtotal** and the **total** are computed from the lines.
5. Click <span class="ui">Create Invoice</span>.

The vendor's number is **unique per vendor**: the same paper invoice cannot be entered twice. The due
date cannot precede the invoice date.

## Invoice lines

In the <span class="ui">Lines</span> tab, each invoice line matches **one purchase order line** (the
same purchase order line can appear only once on the invoice). For each purchase order line, you see
what is **Ordered** and what is **Received / invoiced**.

- <span class="ui">Add Line</span>: choose the purchase order line (<span class="ui">Purchase order line</span>),
  then the invoiced quantity and unit price.
- <span class="ui">Prefill from receipts</span>: adds one line per purchase order line **received and
  not yet invoiced**, at the quantity left to invoice and at the **ordered price**. It is a help: then
  correct the lines according to the vendor's invoice. If everything received is already invoiced, the
  screen tells you so.

## Statuses

| Status | Meaning | Who moves it |
|---|---|---|
| <span class="statut">Draft</span> | Invoice being entered. | — (starting state) |
| <span class="statut">Submitted</span> | Sent for approval. Requires at least one line. | The user who holds the status's privilege. |
| <span class="statut">Rejected</span> | Refused; it goes back to its author for correction. A **reason** is required. | Same. |
| <span class="statut">Approved</span> | Matched and accepted. | Same. |
| <span class="statut">Paid</span> | The invoice has been paid. Final. | Same. |
| <span class="statut">Cancelled</span> | Abandoned, from <span class="statut">Draft</span> or <span class="statut">Rejected</span>. | Same. |

```mermaid
stateDiagram-v2
    state "Draft" as Brouillon
    state "Submitted" as Soumise
    state "Approved" as Approuvée
    state "Rejected" as Rejetée
    state "Cancelled" as Annulée
    state "Paid" as Payée
    [*] --> Brouillon
    Brouillon --> Soumise
    Soumise --> Approuvée
    Soumise --> Rejetée
    Rejetée --> Soumise
    Brouillon --> Annulée
    Rejetée --> Annulée
    Approuvée --> Payée
```

## Matching at approval

Approving an invoice triggers a **three-way match**: the invoice, the purchase order and the
receptions. For each line:

- **The invoiced quantity cannot exceed** what was **received and not yet invoiced** by an approved
  invoice. You do not pay for what has not arrived.
- **The invoiced unit price cannot exceed** the purchase order's price.

If a line breaks a rule, **approval is refused** with a message naming the line, the quantity or the
price at fault, and the invoice stays submitted. When everything agrees, the invoiced quantities are
carried over to the purchase order lines, so that the next invoice cannot invoice the same goods twice.
Two invoices of the same purchase order approved at the same time cannot share the same quantity.

An approved invoice is also announced to the rest of the platform, for what follows (finance).

## Rules to know

- **An invoice can only be changed, or deleted, while it is** <span class="statut">Draft</span> or
  <span class="statut">Rejected</span>. Deleting an invoice deletes its lines.
- **The site, the purchase order and the vendor** of an invoice are fixed at creation.
- The invoice number is unique per site, and the vendor number per vendor.
- Rejection **requires a reason**.

:::note[What the platform does not do]
The invoice carries the <span class="statut">Paid</span> status, but the platform **does not record
the payment** itself (date, method, amount paid): it tracks the state of the invoice.
:::

## Learn more

- [Purchase orders](bons-de-commande.md)
- [Receptions](receptions.md): what is received sets what can be invoiced.
- [Vendors](fournisseurs.md)
