---
sidebar_position: 5
slug: /get-started/export-print-import
title: "Export, printing and import"
description: "Get data out as a spreadsheet, print a report as a PDF and load records from a spreadsheet."
---

# Export, printing and import

Before the monthly meeting, management asks for the list of non-operational kits in each store room, as a spreadsheet. The dispatcher has to print an order's transfer slip before leaving. The store keeper receives a file of a hundred items from the vendor to load. Three needs, three tools: **export**, **printing** and **import**.

## Exporting to a spreadsheet

Export produces an **XLSX** file from a list. It is in the <span class="ui">More actions</span> menu of the list's header, under <span class="ui">Export</span>.

:::note[Required privileges]
Seeing the submenu requires the export read privilege (`EXPORT_READ`). Creating or changing exports and models also requires the write privilege (`EXPORT_WRITE`). In every case, **an export shows only what you can already list**: without the privilege to read purchase orders, you do not export purchase orders.
:::

### The two notions

- An **export model** describes **which objects and which fields** go into the file: the list's main object and, if needed, its dependencies (the lines of a purchase order, for example). For each ticked field, you give a **column header**, and each object has a **sheet name**. Fields are reordered with <span class="ui">Move up</span> and <span class="ui">Move down</span>.
- A **custom export** is **a model run over a saved query** of the same list: the model says which columns, the query says which rows (see [Lists and search](./listes-et-recherche.md)).

### Running an export

1. Open the list's <span class="ui">More actions</span> menu, then <span class="ui">Export</span>.
2. The submenu lists the screen's custom exports (the list loads only when it is opened). A padlock marks a private export, a globe a public one. If there are none: <span class="ui">No custom export yet</span>.
3. Click the one that suits you: the file downloads.

### Creating your own exports

In the same submenu:

- <span class="ui">Export models…</span>: create a <span class="ui">New model</span>. The <span class="ui">Objects and fields</span> section is where you tick the fields. You must tick **at least one field of the main object**, give each sheet a distinct name (31 characters at most, none of `/ ? * : [ ]`) and each ticked field a header.
- <span class="ui">Custom exports…</span>: create a <span class="ui">New custom export</span> by choosing a model and a query. The <span class="ui">New query…</span> button lets you build the query on the spot.

### Private, public, copy

Models and custom exports follow the rule of saved queries:

- **private**: only you see it and change it;
- **public**: visible to everyone, but **nobody can change or delete it any more**; to make it evolve, <span class="ui">Copy</span> makes a copy ("Copy of…");
- a **public** custom export **requires a public model and a public saved query**: otherwise the other users could not run it;
- a model or a query **used by an export** cannot be deleted.

### Limit

An export handles **at most 5,000 rows** of the main object. Beyond that, the platform refuses and asks you to **narrow the query**: add a filter (a site, a period) and run it again.

## Printing a report

Reports are PDF documents (order sheet, notice sheet, list of orders, kit preparation…) designed by your administrator. A report is attached to a **list page** (it prints the rows of the list) or to a **record** (it prints the open record). You see only **the reports assigned to your roles**.

### Printing

1. Open the list or the record, then click the print icon in the header, or choose <span class="ui">Print…</span> in the <span class="ui">More actions</span> menu.
2. The <span class="ui">Print</span> window lists the reports available for this page. If there are none: "No report can be printed from this screen."
3. Choose a report. The window of its **parameters** opens, with the report's title and description.
4. Fill in the parameters: dates, lists of choices, check boxes, numbers, texts. Required fields are marked, and some texts must follow a format. The default values offered are calculated for you and for the record (your default site, today's date…).
5. Choose the <span class="ui">Language</span>: the report is printed in that language.
6. Click <span class="ui">Print</span>. The PDF opens **in a new tab**; if your browser blocks it, it downloads.

When you print from a **list**, the report uses the screen's filters, search and sort: you print what you see, up to 5,000 rows (beyond that, the platform asks you to narrow the list).

### Quick-print buttons

Your administrator can mark some reports as **quick print**. They then appear as **a separate button** in the header, with their own icon, and run in one click with the default values, without a parameters window. These buttons, like the list of reports, appear only after the **first opening** of the print list on the page: opening a page therefore costs no needless request.

### If printing is refused

- "You are not allowed to print this report.": the report is not assigned to your roles.
- "The report could not be printed.": try again, then report it to your administrator.
- A report's header shows your organization's logo and name. If the logo is not in a compatible format, the report prints without a logo.

Report design is described in detail in [Reports (administration)](../administration/rapports.md).

## Importing from a spreadsheet

Import loads or updates **several records at once** from an **XLSX** file. It is offered on the lists that provide it, in the <span class="ui">More actions</span> menu (first group), under the name <span class="ui">Import</span> followed by the object (for example "Import items"). It requires the page's write privilege.

### The window's three steps

**1. Get the template.** Click <span class="ui">Download template</span>. The spreadsheet contains one column per field, an example row and an <span class="ui">Instructions</span> sheet describing what each column accepts. If the object has several sheets (an item and its kit components, for example), the window names them: **they load in order**, so that a row of one sheet can refer to a row created higher up in the same file.

**2. Upload the file.** Drop the completed spreadsheet in the area provided, or click to look for it. Only **.xlsx** files are accepted, **up to 10 MB**. An empty file, one that is too large or one that is not a spreadsheet is refused with a message. Click <span class="ui">Start import</span>.

**3. Follow the report.** The import **carries on in the background**: you can close the window and come back later. The window's list of reports (<span class="ui">Refresh import history</span>) shows the import in progress ("Importing…"), then its result.

### What does each row do?

Each row of the spreadsheet states what it asks for in its **Operation** column. Four values exist:

| Operation | Effect |
|---|---|
| <span class="ui">Sync</span> | **Empty column**: the record is **added if it is new**, **updated if it already exists**. |
| <span class="ui">Add</span> | Creates the record. |
| <span class="ui">Update</span> | Changes an existing record. |
| <span class="ui">Delete</span> | Deletes the record (or deactivates it, for objects the platform never deletes). |

One file can mix several operations. As for the columns, the platform uses each column's header to find the field: **do not change the template's headers**.

### The import report

Each import produces a **report**:

- a summary: "12 rows imported", or "9 of 12 rows imported — 3 failed", or "Nothing was imported";
- the start date and, for a file with several sheets, the count per sheet;
- the <span class="ui">Download report</span> button: the import's detailed report, to read to find out why rows were refused. Correct those rows in your file, then run it again;
- the <span class="ui">Delete report</span> button: removes the report from the list. **Records already imported are not affected.**

:::tip
The summary separates imported rows from failed ones. Correct the file and run it again to load only what is missing, thanks to the empty column (<span class="ui">Sync</span>), which adds or updates without error.
:::

## Learn more

- [Lists and search](./listes-et-recherche.md)
- [Records: tabs, codes, statuses](./fiches.md)
- [Reports (administration)](../administration/rapports.md)
- [Reprocessing reports and indicators](../retraitement/rapports-et-indicateurs.md)
