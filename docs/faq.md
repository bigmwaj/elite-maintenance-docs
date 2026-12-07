---
sidebar_position: 14
slug: /faq
title: "Frequently asked questions"
description: "The questions users ask, each with a short answer and a pointer to the page that explains it."
---

# Frequently asked questions

## Access and display

### Why can't I see a menu?
A menu is shown when your role holds **two** rights: the right to read the screen and the right to the menu. One of the two is probably missing. Ask your administrator to add the role that matches your job. See [Users and access](./administration/utilisateurs-et-acces.md).

### Why is a button missing (Add, Save, change the status)?
Write buttons appear only with the screen's write right. Without it, the list's pencil becomes a <span class="ui">View</span> button and the record page is read-only. A status change also needs a right of its own for the target status. See [Roles and profiles](./decouvrir/roles-et-profils.md).

### Why does a page answer "Forbidden"?
Your role does not cover that screen, or a link took you to an object whose menu is not open to you. Write to your administrator.

### How do I change the language?
With the selector in the header. Your preferred language can also be set on your profile; it applies only to a browser where you have not chosen one yet. The page reloads. See [Sign-in and profile](./prendre-en-main/connexion-et-profil.md).

### Why is my list empty with `{mySite}`?
`{mySite}` takes your default site. If your profile has none, the filter matches nothing (it is not ignored). Choose a default site on your profile, among the sites your roles cover. See [Lists and search](./prendre-en-main/listes-et-recherche.md).

### Why is my default site refused?
It must be one of your roles' sites. A new account has none, since it has no role yet: assign the roles first. See [Organization and access](./mise-en-service/organisation-et-acces.md).

### A role with no site: what does it see?
No site. A role that lists no site covers nothing. See [Organization and access](./mise-en-service/organisation-et-acces.md).

### Why does the platform send me to a "configuration error" page?
The application mode (hospital or center) is not the same in the interface and in the platform. This is a matter for the installation: let Elite CSP know. See [Installation modes](./decouvrir/modes-d-installation.md).

## Reprocessing

### Why is a tool refused in a movement?
Because it is **held** by a reprocessing order: as long as the instrument is in it, only the reprocessing order's movements are accepted. Finish the reprocessing order, or remove the instrument from its group. See [Reprocessing orders](./retraitement/prises-en-charge.md).

### Why can't I add an instrument to a reprocessing order?
Three causes: it is already in another unfinished reprocessing order; it is a kit without its container; the reprocessing order is no longer <span class="statut">Collecting</span>. See [Reprocessing orders](./retraitement/prises-en-charge.md).

### Why can't I create a second reprocessing order for my store room?
There is only **one collecting reprocessing order per store room**. Attach the new notices to the existing one. See [Reprocessing notices](./retraitement/avis.md).

### Why can't I move an instrument or create a group?
Groups are created and instruments moved only while the groups concerned are <span class="statut">Pending</span>. See [Groups and execution](./retraitement/groupes-et-execution.md).

### Why can't I close my reprocessing order?
A follow-up task is still <span class="statut">To do</span>. Do it, or cancel it. See [Follow-up tasks](./retraitement/taches-de-suivi.md).

### Why is my kit Not operational?
A kit becomes <span class="statut">Not operational</span> when it enters reprocessing while it was in service, or when a component falls below its accepted quantity. Reassemble it, then put it back in service. See [Prepare a kit](./scenarios/preparer-un-kit.md).

### Why does the kit refuse to become Operational?
Every component must reach its **accepted quantity**, container included. See [Kits](./instruments-et-stock/kits.md).

### Why doesn't my instrument from another store room appear in the kit plan?
The plan draws only on the kit's store room. First transfer the instrument into that store room. See [Prepare a kit](./scenarios/preparer-un-kit.md).

### Why can't a routine be saved?
A treatment routine needs at least one operation with a label; a partition routine needs a next routine for each value of the criterion. See [Routines](./retraitement/gammes.md).

## Dispatch

### Why can't the request be approved?
Every line must be fully covered by reservations, and the storage room and the planned departure must be filled in. See [Requests](./mise-a-disposition/demandes.md).

### Why can't I change a line of the request?
A line covered by an open reservation does not change: release the reservation first. See [Requests](./mise-a-disposition/demandes.md).

### Why doesn't the order move to Prepared (or leave)?
Every kit or tool line must name its actual tool and, if the store room has bins, its origin bin; and on delivery, its destination bin. See [Intra-hospital orders](./mise-a-disposition/ordres-intra-hospitaliers.md) and [Transfer orders](./mise-a-disposition/ordres-de-transfert.md).

### Why can't I receive my transfer order on its own?
An order in a shipment leaves and is received with its shipment; a shipment on a run follows its run. See [Shipments, routes and runs](./mise-a-disposition/groupages-routes-tournees.md).

### Why is receiving into an investigation bin refused?
The order first needs an investigation task that is not cancelled. See [Incomplete kit or lost instrument](./scenarios/kit-incomplet-ou-instrument-perdu.md).

## Organization and stock

### Why can't I create a second site in a hospital?
A hospital has only one active site. Deactivate the old one if you are asked to replace it. See [Organization and sites](./administration/organisation-et-sites.md).

### Why can't I create a second fixed store room?
Same rule: a hospital has only one active fixed store room. See [Store rooms and bins](./instruments-et-stock/magasins-et-casiers.md).

### Why is my stock negative?
Consumable issues are not refused for lack of recorded stock: the negative level signals that the stock needs correcting. Not for tools. See [Item stock](./instruments-et-stock/stock-d-articles.md).

### Why can't I change a code (site, store room, item)?
A code used as a reference is not renamed. Deactivate the record and create another.

### Why is receiving a purchase order refused?
The order must be <span class="statut">Ordered</span> or <span class="statut">Partially Received</span>, and the quantity must not exceed what is left to receive. See [Receptions](./approvisionnement/receptions.md).

## Notifications

### Who receives notifications?
The members of the template's notification group, plus all administrators. An empty group sends to nobody. See [Notifications](./administration/notifications.md).

### Why do I receive nothing when I should?
Check that you are a member of the right `NOTIF_` group, that the notification template is active and that your account is enabled. See [Notifications](./prendre-en-main/notifications.md).

## Reports

### Why doesn't my report appear in the print list?
It is not active, has no template, or none of your roles carries it. See [Reports](./administration/rapports.md).
