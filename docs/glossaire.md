---
sidebar_position: 13
slug: /glossary
title: "Glossary"
description: "The platform's business terms, in alphabetical order, each with a pointer to the page that explains it."
---

# Glossary

Terms are listed in alphabetical order. Each definition points to the page that covers it.

## A

**Asset.** A piece of equipment or an installation maintained by the biomedical department (washer-disinfector, autoclave). Its key is the site and its number. See [Assets, locations and meters](./maintenance/actifs-emplacements-compteurs.md).

## B

**Bin / Location.** A storage place inside a store room. It may be flagged as an investigation bin or a transfer reception bin. See [Store rooms and bins](./instruments-et-stock/magasins-et-casiers.md).

**Block.** See *Hold*.

## C

**Classification system.** A hierarchy of classes offered to every record. See [Classification](./administration/classification.md).

**Container.** The tool a kit is stored in (tray, box). It identifies the kit once disassembled and stays in the kit when it is disassembled. See [Kits](./instruments-et-stock/kits.md).

**Custom export.** An Excel workbook defined by an export model and a saved query of the same list. See [Export, printing and import](./prendre-en-main/export-impression-import.md).

## D

**Dispatch order.** In a hospital, the document that moves equipment from one store room to another: Planned, Prepared, Delivered. See [Intra-hospital orders](./mise-a-disposition/ordres-intra-hospitaliers.md).

**Dispatch request.** The request for equipment for a procedure, from its creation to its approval. It generates an order. See [Requests](./mise-a-disposition/demandes.md).

## F

**Fixed / mobile store room.** A store room is a place where instruments are kept. A mobile store room is a cart or a vehicle. A hospital has only one active fixed store room. See [Store rooms and bins](./instruments-et-stock/magasins-et-casiers.md).

**Follow-up task.** A task of a reprocessing order that explains a situation (lost instrument, incident); it blocks the closing as long as it is open. See [Follow-up tasks](./retraitement/taches-de-suivi.md).

## G

**Group (reprocessing).** A subset of the instruments of a reprocessing order that follows one routine. The first one, G1, is the collection group. See [Groups and execution](./retraitement/groupes-et-execution.md).

## H

**Hold.** The lock put on an instrument in a reprocessing order: any movement that does not come from the reprocessing order is refused. Also called a block. See [Reprocessing orders](./retraitement/prises-en-charge.md).

## I

**Instrument.** A tool or a kit taken in by reprocessing. See [Reprocessing overview](./retraitement/apercu.md).

**Investigation task.** A task of a transfer order, required to receive a line into an investigation bin. See [Dispatch tasks](./mise-a-disposition/taches.md).

**Item.** A kind of object in the catalogue, of four types: tool, kit, standard material (consumable) and standard service. It is not deleted, it is deactivated. See [Items](./instruments-et-stock/articles.md).

## K

**Kit.** A tray of instruments: an item of type kit defines its composition, a physical kit is a tool of that type. See [Kits](./instruments-et-stock/kits.md).

## M

**Meter.** A meter or gauge of an asset (hours, cycles) whose readings can trigger maintenance. See [Assets, locations and meters](./maintenance/actifs-emplacements-compteurs.md).

## N

**Notice (reprocessing).** The report that instruments in a store room need to be reprocessed. It is open, then attached to a reprocessing order or closed. See [Reprocessing notices](./retraitement/avis.md).

**Notification group.** A group of users whose name starts with `NOTIF_`: its members receive the notifications of an area. See [Notifications](./administration/notifications.md).

## O

**Operation.** A step of a treatment routine: standard, move or disassembly. See [Routines](./retraitement/gammes.md).

## P

**Partition.** Splitting a group into sub-groups by a criterion (manual cleaning, instrument kind), each with its next routine. See [Routines](./retraitement/gammes.md).

**Platform domain.** A named list of values. Custom domains are the administrator's; system domains go with the statuses. See [Platform domains](./administration/domaines-plateforme.md).

**Preventive maintenance.** A plan that generates a preventive work order for an asset on a fixed date. See [Preventive maintenance](./maintenance/maintenance-preventive.md).

**Privilege.** A specific right, such as reading or writing a type of record. Roles are sets of them. See [Users and access](./administration/utilisateurs-et-acces.md).

**Purchase request.** The internal request to buy items; once approved, it gives a purchase order. See [Purchase requests](./approvisionnement/demandes-d-achat.md).

## R

**Report.** A printable document (sheet, list) defined in the report catalogue. See [Reports](./administration/rapports.md).

**Reprocessing order.** The envelope that carries the instruments of a store room from their collection to the end of their treatment. See [Reprocessing orders](./retraitement/prises-en-charge.md).

**Reservation.** Stock set aside for an approved request or one awaiting approval. See [Requests](./mise-a-disposition/demandes.md).

**Return notice.** In a center, the report that instruments can be collected at a store room; the dispatcher turns it into a return order. See [Return notices](./mise-a-disposition/avis-de-retour.md).

**Role.** A set of privileges, sites and dashboards assigned to users. Shipped roles carry the `STD-` prefix. See [Roles and profiles](./decouvrir/roles-et-profils.md).

**Route.** In a center, a route template: a sequence of stops, the first being the loading stop. See [Shipments, routes and runs](./mise-a-disposition/groupages-routes-tournees.md).

**Routine.** The sequence of operations a group follows (treatment routine) or the rule that splits it (partition routine). See [Routines](./retraitement/gammes.md).

**Run.** In a center, the execution of a route on a date, by a vehicle and its agent. See [Shipments, routes and runs](./mise-a-disposition/groupages-routes-tournees.md).

## S

**Saved query.** A search (criteria and sort) saved for a list, private or public. See [Lists and search](./prendre-en-main/listes-et-recherche.md).

**Shipment.** In a center, a grouping of transfer orders of the same type between the same two store rooms: one route segment. See [Shipments, routes and runs](./mise-a-disposition/groupages-routes-tournees.md).

**Site.** The place of the organization that records belong to. A hospital has only one active site. See [Organization and sites](./administration/organisation-et-sites.md).

## T

**Tool.** A real, numbered object, an instance of an item of type tool; its number is unique per site. See [Tools](./instruments-et-stock/outils.md).

**Transfer order.** In a center, a send order (generated when a request is approved) or a return order. See [Transfer orders](./mise-a-disposition/ordres-de-transfert.md).

## W

**Widget.** A card on a dashboard: a figure, a list or an indicator. See [Dashboards and widgets](./administration/tableaux-de-bord-et-widgets.md).

**Work order.** A maintenance job on an asset, with its tasks, its workers and its parts. See [Work orders](./maintenance/bons-de-travail.md).
