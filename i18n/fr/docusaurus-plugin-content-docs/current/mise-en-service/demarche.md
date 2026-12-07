---
sidebar_position: 1
title: "La démarche de mise en service"
description: "Les étapes, dans l'ordre, pour mettre Elite Maintenance en service dans un hôpital ou un centre de retraitement, et qui fait quoi."
---

# La démarche de mise en service

Votre hôpital (ou votre centre de retraitement) s'apprête à utiliser Elite Maintenance. Avant que le premier instrument soit pris en charge, il faut que la plateforme connaisse votre établissement : ses gens, ses magasins, ses instruments et ses gammes de retraitement. Cette page donne la marche à suivre, dans l'ordre, et dit qui fait quoi.

## Qui fait quoi

| Qui | Fait quoi |
|---|---|
| **Elite CSP** | Installe la plateforme dans le mode choisi (hôpital ou centre de retraitement), charge les données du mode (privilèges, rôles livrés, menus, tableaux de bord, modèles de notification, gammes de retraitement) et crée le compte de l'administrateur. |
| **L'administrateur de l'hôpital** | Fait tout le reste : organisation, accès, catalogue, magasins, stock de départ, gammes adaptées, formation des équipes. |

:::note[Droits nécessaires]
L'administrateur travaille avec le rôle livré d'administration (`STD-PLATFORM_ADMIN`), qui ouvre tous les écrans. Chaque étape ci-dessous indique les droits particuliers quand ils comptent.
:::

:::info[Centre de retraitement]
Le mode est fixé à l'installation et ne change pas. Si l'on vous annonce un centre de retraitement, comptez en plus les magasins mobiles, les routes et les établissements clients : ils sont signalés dans chaque étape. Voir [Les modes d'installation](../decouvrir/modes-d-installation.md).
:::

## La liste de contrôle

### 1. Avant l'arrivée de l'administrateur (Elite CSP)

- [ ] La plateforme est installée dans le bon mode.
- [ ] Les données livrées sont chargées : rôles `STD-`, groupes de notification, tableaux de bord, modèles de notification, gammes de retraitement.
- [ ] Le compte de l'administrateur existe et il peut se connecter.

### 2. Organisation et accès — [page 2](./organisation-et-acces.md)

- [ ] Le compte de l'organisation (nom, logo, courriel et téléphone de soutien).
- [ ] Le site de l'hôpital (un seul en mode hôpital).
- [ ] Les contacts, puis les comptes utilisateurs.
- [ ] Les rôles : partir des rôles `STD-`, ajouter les sites aux rôles, attribuer les rôles.
- [ ] Les groupes de notification : y mettre des membres.
- [ ] Les sites par défaut des utilisateurs.
- [ ] Les tableaux de bord des rôles.
- [ ] L'importation des paquets de rapports livrés.

### 3. Catalogue et magasins — [page 3](./catalogue-et-magasins.md)

- [ ] Les unités de mesure.
- [ ] Les magasins (le magasin fixe ; en centre, aussi les magasins mobiles) et leurs casiers.
- [ ] Les articles : instruments, kits (avec leur contenant et leurs composants) et consommables.
- [ ] Les outils et les kits physiques, créés puis préparés.
- [ ] Le stock de départ.
- [ ] La classification, si l'établissement en veut une.

### 4. Retraitement et mise à disposition — [page 4](./retraitement-et-mise-a-disposition.md)

- [ ] Les gammes de retraitement : vérifier les gammes livrées, les adapter à vos laveurs et autoclaves.
- [ ] Les rôles du retraitement et de la mise à disposition attribués aux bonnes personnes.
- [ ] En centre : les routes et les magasins mobiles.
- [ ] Une répétition à blanc, de bout en bout.

### 5. Le démarrage

- [ ] Former les équipes avec les parcours de la section [Scénarios](../scenarios/du-bloc-au-retraitement.md).
- [ ] Vérifier que chacun voit les menus de son travail (voir la [FAQ](../faq.md)).
- [ ] Faire passer les premiers instruments en prise en charge.

## Pour aller plus loin

- [Organisation et accès](./organisation-et-acces.md)
- [Catalogue et magasins](./catalogue-et-magasins.md)
- [Retraitement et mise à disposition](./retraitement-et-mise-a-disposition.md)
- [Rôles et profils](../decouvrir/roles-et-profils.md)
