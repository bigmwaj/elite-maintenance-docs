---
sidebar_position: 7
slug: /administration/reports
title: "Reports"
description: "Manage the catalogue of printable reports, import the shipped packages, choose who can print what."
---

# Reports

The transfer slip that goes with the instruments to the OR, the MDRD's reprocessing order sheet, the purchase order sent to the vendor: these are **reports**. Each report is attached to **one object** of the platform and prints as a PDF from the print button of that object's page. The administrator manages the **catalogue**: which reports exist, where they are shown, who can print them.

## Before you start

:::note[Required privileges]
To manage the catalogue: `REPORT_DESIGN_READ` and `REPORT_DESIGN_WRITE`. **Uploading a template or a subreport, or importing a package, also requires the Platform administrator role**: a template contains expressions run by the platform, which justifies this restriction. To **print**, you need the `PRINT_READ` privilege (in the Core user role), the right to read the object printed, and a role to which the report is assigned.
:::

Screen: <span class="ui">Platform</span> › <span class="ui">Configuration</span> › <span class="ui">Reports</span>.

## The concepts

| Concept | Meaning |
|---|---|
| **Object** (<span class="ui">Object</span>) | What the report prints: a work order, a reprocessing order, a purchase order… The list of objects is the one the part of the platform concerned offers. |
| **Scope** (<span class="ui">Scope</span>) | <span class="ui">Item page (one record)</span>: the report prints **the open record**. <span class="ui">List page (the rows)</span>: it prints **the rows of the list**, with the saved query, filters and sort in force, up to 5,000 rows (beyond that, the platform asks you to narrow it down). |
| **Kind** (<span class="ui">Kind</span>) | <span class="statut">System</span>: shipped with the platform. <span class="statut">Custom</span>: created by you. |
| **Quick print** (<span class="ui">Quick print</span>) | The report has its own button in the page header, which prints it in one click with the default values. |

### System reports

A <span class="statut">System</span> report **cannot be deleted**: you deactivate it. Its files, its object and its parameters change only by **importing its package again**. What stays editable: its name, its documentation, its translations, its active state, its order, quick print and its roles. The creation form creates custom reports only.

## Import report packages

A **package** is a zip archive containing a description file `report.json` and the report's files (template, subreports, words). It is the normal way to install the shipped reports and to move a report from one installation to another.

1. In the list, choose <span class="ui">Import report packages</span>.
2. Choose **one or more** zip files.
3. Follow the progress: one row per package. Each package is imported **separately**: a refused package is shown with its reason, and the next ones go through. <span class="ui">Stop</span> skips those that have not started.
4. A single package imported opens its report; several packages reload the list.

Rules to know:

- The import **creates** the report if it does not exist, or **updates** the one with the same **code**. The code is therefore what matches a package to a report.
- Roles travel **by their name**: a role unknown to this installation makes the package be refused.
- The template is **compiled on upload**: a compilation error is refused with the compiler's message.
- A package is read within limits (100 files, 50 MB).
- <span class="ui">Export the package</span>, on a report's record, produces the matching archive.
- **The platform imports no report on its own**: it is up to you to import the shipped packages.

## Create or edit a report

On a report's record:

1. **Identification**: code (frozen once saved), name and documentation. The titles and descriptions users read are **translations** (English and French).
2. **<span class="ui">What it prints</span>**: the object and the scope.
3. **Quick print**: tick it and, if you like, choose the button's icon (`print` by default). A quick-print report must give a **default value to each of its required parameters**, otherwise saving reports which ones are missing.
4. **<span class="ui">Parameters</span>** tab: what the print dialog asks for, in order.
5. **<span class="ui">Files</span>** tab: the template, the subreports and the words.
6. The **roles** tab: who can print.

### Parameters

Each parameter has a name (letters, digits and underscores, starting with a letter), a type (<span class="ui">Text</span>, <span class="ui">Date</span>, <span class="ui">Number</span>, <span class="ui">Yes / no</span> or <span class="ui">Choice</span>), a translated label and hint, a <span class="ui">Required</span> flag, a <span class="ui">Pattern</span> (a regular expression the value must match) and a <span class="ui">Default Value</span>.

The **default value** can be:

- a **fixed text**;
- a **token**: `{me}` (the person printing), `{mySite}` (their default site), `{today}` or `{today-30}` (today, with an offset in days);
- an **expression** between `#{` and `}` that reads the printed record, the person and the date (for example a date computed from the record). Only reading values is allowed: an expression cannot call anything else.

A <span class="ui">Choice</span> parameter **always** takes its options from a **platform domain** (see [Platform domains](./domaines-plateforme.md)). A status's domain offers one choice per status. A fixed default value must be one of the domain's options at the time of saving.

On a **list** report, <span class="ui">Filters the rows by</span> turns the value entered into a filter: for example `dueDate:ge` keeps the rows whose due date is greater than or equal to the value. This filter is added to the screen's filters.

### Files

| Type | Role |
|---|---|
| <span class="ui">Template</span> | The report's main file, in JasperReports 7 format. |
| <span class="ui">Subreport</span> | A piece the template places, reached by a parameter name. |
| <span class="ui">Labels (bundle)</span> | The report's labels, for <span class="ui">Every language (root file)</span>, <span class="ui">English</span> or <span class="ui">French</span>. |

A file uploaded is saved at once and **replaces** the file of the same kind and the same name. A report with no template is offered to nobody. A report's words are laid **on top of** those of the platform and the service; a word's value neither starts nor ends with a space.

The report prints in the person's language (or the one chosen at printing). The platform header, with the **organization's logo and name**, is placed by each shipped template: see [Organization and sites](./organisation-et-sites.md).

:::tip[Uploading templates]
Writing a template requires a report design tool (Jaspersoft Studio 7 or later). This work goes beyond day-to-day administration: prefer the shipped packages, then adapt their words, their parameters and their roles.
:::

### Who can print

The roles tab chooses the roles allowed. A person can print an **active** report if one of their roles carries it, or if they are a platform administrator (who can thus try a report before assigning it). Printing does not bypass read rights: a list report shows only what the person can list.

## Shipped reports

Shipped reports have the code `STD-RPT-…` and are all assigned at the start to the Platform administrator and to the roles of their job.

| Report (code) | Object, scope | Shipped roles |
|---|---|---|
| Reprocessing order (`STD-RPT-RPR-ORDER-SHEET`) | Reprocessing order, record. Notices, groups with their instruments and operations, follow-up tasks. Quick print. | Reprocessing operator |
| Reprocessing orders (`STD-RPT-RPR-ORDER-LIST`) | Reprocessing order, list. | Reprocessing operator |
| Reprocessing notice (`STD-RPT-RPR-NOTICE-SHEET`) | Notice, record. Quick print. | Reprocessing operator and requester |
| Kit preparation (`STD-RPT-INV-KIT-PREP`) | Tool stock, list. The out-of-service kits of a store room and what is needed to complete them. | Store keeper, inventory manager, dispatcher, reprocessing operator |
| Dispatch request (`STD-RPT-DSP-DRQ-SHEET`) | Request, record. Quick print. | Dispatcher, dispatch requester |
| Dispatch requests (`STD-RPT-DSP-DRQ-LIST`) | Request, list. | Dispatcher |
| Open tasks (`STD-RPT-DSP-OPEN-TASKS`) | Dispatch tasks, list. | Dispatcher |
| Work order and Work orders (`STD-RPT-MNT-WO-SHEET`, `STD-RPT-MNT-WO-LIST`) | Work order, record and list. | Technician, supervisor, planner, maintenance manager, reliability engineer |
| Purchase order (`STD-RPT-PRC-PO-SHEET`) | Purchase order, record, as sent to the vendor; the copy without prices is used to check the delivery. | Buyer, procurement manager, store keeper, inventory manager |

:::info[Hospital (intra-hospital)]
Dispatch order sheet (`STD-RPT-DSS-DOR-SHEET`): the document that goes with the order, with the hand-over signatures; quick print. Roles: dispatcher and dispatch requester.
:::

:::info[Reprocessing center]
On transfer orders: **Transfer slip** (`STD-RPT-DSP-TRO-SHEET`, quick print), **Preparation slip** (`STD-RPT-DSP-TRO-PICK`, sorted by origin bin) and **Departures and returns planning** (`STD-RPT-DSP-TRO-PLANNING`). On runs: **Road map** (`STD-RPT-DSP-RUN-ROADMAP`, quick print), **Loading manifest** (`STD-RPT-DSP-RUN-MANIFEST`), **Run execution** (`STD-RPT-DSP-RUN-EXEC`), **Runs of the day** (`STD-RPT-DSP-RUN-DAY`) and **Delivery punctuality** (`STD-RPT-DSP-PUNCTUALITY`). On routes: **Route sheet** (`STD-RPT-DSP-ROUTE-SHEET`). Finally **Equipment made available** (`STD-RPT-DSP-EQUIP-OUT`) lists the kits and tools that went out and have not come back yet. These reports are for the dispatcher; the dispatch requester also has the transfer slip.
:::

## Learn more

- [Export, printing and import](../prendre-en-main/export-impression-import.md)
- [Reprocessing reports and indicators](../retraitement/rapports-et-indicateurs.md)
- [Users and access](./utilisateurs-et-acces.md)
