---
sidebar_position: 1
slug: /discover/overview
title: "Overview"
description: "The life cycle of a surgical instrument in the hospital and the place of each Elite Maintenance module."
---

# Overview

## The hospital at the center

Every day, the operating room uses hundreds of reusable instruments: forceps, scissors, retractors,
most often brought together in **kits** (surgical boxes or trays) stored in a **container**. After
each procedure, these instruments must be reprocessed — soaked, washed, disinfected, inspected,
reassembled — before they can be used again. A missing instrument, an incomplete kit or poorly traced
reprocessing, and a procedure is delayed.

Elite Maintenance was designed for this work. At every moment, it answers three questions:

1. **Where is each instrument?** In which store room, which bin, which kit — and in what condition.
2. **What must be reprocessed, and how far along is it?** The notices issued, the reprocessing orders
   in progress, the step reached by each group of instruments.
3. **Will the operating room have what it needs?** Equipment requests, reservations, preparations and
   deliveries.

## The life cycle of an instrument

```mermaid
flowchart TB
    A[Procedure in the OR] --> B[Reprocessing notice]
    B --> C[Reprocessing order: collection]
    C --> D[Preparation: groups and routines]
    D --> E[Routine execution: soaking, washing, moves]
    E --> F[Reprocessing order completed: instruments released]
    F --> G[Follow-up: inspections, lost or damaged instrument]
    F --> H[Kit reassembled at the store room]
    H --> I[Dispatch request]
    I --> J[Reservation, preparation, delivery]
    J --> A
```

1. **The operating room finishes a procedure.** The instruments used are left in a store room or a
   room. Someone issues a [reprocessing notice](../retraitement/avis.md): "instruments need to be
   reprocessed, here".
2. **The reprocessing unit takes them in.** The attendant opens a
   [reprocessing order](../retraitement/prises-en-charge.md), collects the store room's tools and
   kits into it, then splits them into **groups** that will each follow a **routine** — the
   sequence of operations to perform (soaking, manual or machine washing, moves…).
3. **The routines are executed**, group by group, operation after operation. The platform moves the
   stock at each movement and **holds** the instruments: no other movement can touch them until the
   reprocessing order is completed.
4. **The reprocessing order is completed**, and the instruments are released. What remains to be
   done — a lost instrument, an inspection, an incomplete kit — is tracked by
   [follow-up tasks](../retraitement/taches-de-suivi.md) until closing.
5. **The store room reassembles the kits** ([prepare a kit](../instruments-et-stock/kits.md)) and
   puts them back in service.
6. **The operating room requests what it needs** for its next procedures
   ([dispatch request](../mise-a-disposition/demandes.md)); the dispatcher reserves, prepares and
   delivers. The cycle starts again.

## The modules

| Module | What it does for the hospital |
|---|---|
| **Reprocessing** | Notices, reprocessing orders, groups, routines and follow-up tasks: the reprocessing of instruments and kits. |
| **Dispatch** | Requests from the operating rooms and units, reservations, the orders that move equipment and bring it back. |
| **Inventory** | The catalogue (instruments, kits, consumables), store rooms and their bins, physical tools and kits, the stock of each and its history. |
| **Assets** and **Maintenance** | By extension: the hospital's equipment — washer-disinfectors, sterilizers, biomedical devices — and their work orders, preventive or corrective. |
| **Procurement** | By extension: purchase requests, purchase orders, receptions that feed the stock, invoices. |
| **Workforce** | By extension: employees, their teams, their qualifications and certifications, their schedules. |
| **Platform** and **System** | Administration: users, roles, sites, configuration, dashboards, reports, notifications, supervision. |

## What all modules have in common

All screens work the same way, which makes the platform quick to learn:

- a **list** with its filters, its advanced search and its saved queries;
- a **record page** with its tabs: documents and photos, notes, status and history, classification;
- **export** to Excel, **printing** of PDF reports and **import** from a workbook;
- **notifications** and a **dashboard** specific to each role;
- a **bilingual** interface, French and English.

All of this is described once and for all in [Getting started](../prendre-en-main/se-reperer.md).

## Learn more

- [The two installation modes](modes-d-installation.md): hospital or reprocessing center.
- [Key concepts](concepts-cles.md): site, store room, bin, tool, kit, container, hold…
- [Roles and profiles](roles-et-profils.md): who does what.
