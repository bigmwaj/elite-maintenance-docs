---
sidebar_position: 1
slug: /commissioning/approach
title: "The commissioning process"
description: "The steps, in order, to put Elite Maintenance into service in a hospital or a reprocessing center, and who does what."
---

# The commissioning process

Your hospital (or your reprocessing center) is about to use Elite Maintenance. Before the first instrument goes into a reprocessing order, the platform has to know your facility: its people, its store rooms, its instruments and its reprocessing routines. This page gives the steps to follow, in order, and says who does what.

## Who does what

| Who | Does what |
|---|---|
| **Elite CSP** | Installs the platform in the chosen mode (hospital or reprocessing center), loads the mode's data (privileges, shipped roles, menus, dashboards, notification templates, reprocessing routines) and creates the administrator's account. |
| **The hospital administrator** | Does everything else: organization, access, catalogue, store rooms, opening stock, adapted routines, team training. |

:::note[Required privileges]
The administrator works with the shipped administration role (`STD-PLATFORM_ADMIN`), which opens every screen. Each step below states the specific privileges when they matter.
:::

:::info[Reprocessing center]
The mode is set at installation and does not change. If you are told it is a reprocessing center, also plan for the mobile store rooms, the routes and the client facilities: they are flagged in each step. See [Installation modes](../decouvrir/modes-d-installation.md).
:::

## The checklist

### 1. Before the administrator arrives (Elite CSP)

- [ ] The platform is installed in the right mode.
- [ ] The shipped data is loaded: `STD-` roles, notification groups, dashboards, notification templates, reprocessing routines.
- [ ] The administrator's account exists and can sign in.

### 2. Organization and access — [page 2](./organisation-et-acces.md)

- [ ] The organization's account (name, logo, support email and phone).
- [ ] The hospital's site (only one in hospital mode).
- [ ] The contacts, then the user accounts.
- [ ] The roles: start from the `STD-` roles, add the sites to the roles, assign the roles.
- [ ] The notification groups: add members to them.
- [ ] The users' default sites.
- [ ] The roles' dashboards.
- [ ] Importing the shipped report packages.

### 3. Catalogue and store rooms — [page 3](./catalogue-et-magasins.md)

- [ ] The units of measure.
- [ ] The store rooms (the fixed store room; in a center, the mobile store rooms too) and their bins.
- [ ] The items: instruments, kits (with their container and their components) and consumables.
- [ ] The tools and the physical kits, created and then prepared.
- [ ] The opening stock.
- [ ] The classification, if the facility wants one.

### 4. Reprocessing and dispatch — [page 4](./retraitement-et-mise-a-disposition.md)

- [ ] The reprocessing routines: check the shipped routines, adapt them to your washers and autoclaves.
- [ ] The reprocessing and dispatch roles assigned to the right people.
- [ ] In a center: the routes and the mobile store rooms.
- [ ] A dry run, from start to finish.

### 5. Go-live

- [ ] Train the teams with the walkthroughs in the [Scenarios](../scenarios/du-bloc-au-retraitement.md) section.
- [ ] Check that everyone sees the menus for their job (see the [FAQ](../faq.md)).
- [ ] Put the first instruments through a reprocessing order.

## Learn more

- [Organization and access](./organisation-et-acces.md)
- [Catalogue and store rooms](./catalogue-et-magasins.md)
- [Reprocessing and dispatch](./retraitement-et-mise-a-disposition.md)
- [Roles and profiles](../decouvrir/roles-et-profils.md)
