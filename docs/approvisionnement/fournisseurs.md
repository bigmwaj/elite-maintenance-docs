---
sidebar_position: 1
slug: /procurement/vendors
title: "Vendors"
description: "The companies the hospital buys from, and how to declare them as vendors."
---

# Vendors

To buy cleaning consumables, washer-disinfector filters, rigid containers or replacement instruments,
the buyer must say **who** they are buying from. The vendor is the company to which purchase requests
and purchase orders are addressed.

:::info[As an extension]
Procurement comes **as an extension** of reprocessing: it keeps the reprocessing unit stocked with
consumables, instruments and spare parts. The platform keeps track of purchasing around the core
business; it does not replace it.
:::

## Before you start

:::note[Required privileges]
Buyer (`STD-BUYER`) or Procurement manager (`STD-PROCUREMENT_MANAGER`) role:
`VENDOR_READ` / `VENDOR_WRITE`. You must also be able to read contacts (`CONTACT_READ`) to choose the
company.
:::

A vendor is not a stand-alone record: it is a **company in the contact directory**
(<span class="ui">Platform</span> › <span class="ui">Organization</span> › <span class="ui">Contacts</span>),
of type <span class="statut">Company</span>. Create the company first (see
[Organization and sites](../administration/organisation-et-sites.md)), then declare it a vendor.

## Declare a vendor

1. Open <span class="ui">Procurement</span> › <span class="ui">Vendors</span>, then click
   <span class="ui">Add Vendor</span>.
2. In the <span class="ui">Company</span> field, type the code or the name, or browse the list with
   the list-icon button. Only companies are offered.
3. Leave <span class="ui">Active</span> switched on.
4. Click <span class="ui">Create Vendor</span>.

Once created, the vendor shows, read-only, the company's **email**, **phone** and **address**. To
correct them, edit the contact.

## Deactivate a vendor

In the list, deactivate the vendor that is no longer used. It disappears from the choices for new
purchases, but **old purchase orders stay intact**, and the contact is not touched: the same company
may remain an active vendor in another context.

## Rules to know

- **A vendor's company no longer changes once created**: changing the company would reassign every
  purchase order already issued, including those already delivered and paid. To change it, deactivate
  the vendor and create another one.
- A vendor is a **company**, not a person.
- A deactivated vendor is not deleted: it is deactivated.

## Learn more

- [Purchase requests](demandes-d-achat.md): the vendor is required before approval.
- [Purchase orders](bons-de-commande.md)
- [Invoices](factures.md): the invoice takes the vendor from the purchase order.
