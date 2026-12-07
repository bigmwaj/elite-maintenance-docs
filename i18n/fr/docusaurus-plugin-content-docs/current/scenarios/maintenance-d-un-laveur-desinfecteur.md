---
sidebar_position: 5
title: "Maintenance d'un laveur-désinfecteur"
description: "Suivre un laveur-désinfecteur comme un actif, planifier son entretien préventif et traiter une panne par un bon de travail."
---

# Maintenance d'un laveur-désinfecteur

Le laveur-désinfecteur est le cœur de l'URDM : s'il tombe en panne, les instruments ne sont plus lavés. Le service biomédical doit l'entretenir à intervalles réguliers, et réagir vite quand il flanche. C'est la « maintenance par extension » de la plateforme : le même outil qui suit les instruments suit aussi les équipements qui les traitent.

## Avant de commencer

:::note[Droits nécessaires]
Gestionnaire des actifs (`STD-ASSET_MANAGER`) pour l'actif, planificateur (`STD-MAINTENANCE_PLANNER`) pour le plan, technicien biomédical (`STD-MAINTENANCE_TECHNICIAN`) et superviseur (`STD-MAINTENANCE_SUPERVISOR`) pour les bons de travail, demandeur (`STD-REQUESTER`) pour signaler une panne.
:::

## 1. Le laveur, un actif

1. Ouvrez <span class="ui">Actifs</span> › <span class="ui">Emplacements</span> et vérifiez que le lieu existe (par exemple la salle de lavage de l'URDM). Sinon, créez-le.
2. Ouvrez <span class="ui">Actifs</span> › <span class="ui">Actifs</span> et cliquez sur <span class="ui">Ajouter un actif</span>.
3. Choisissez le site (la moitié de la clé de l'actif), générez ou saisissez le numéro, nommez l'actif (« Laveur-désinfecteur 1 »), choisissez son emplacement. Enregistrez.
4. Ajoutez au besoin ses **compteurs** (par exemple le nombre de cycles) dans <span class="ui">Compteurs</span>, et ses pièces de rechange.

Un actif ne change jamais de site : un déplacement vers un autre site crée une continuation de l'actif à l'autre site. Voir [Actifs, emplacements et compteurs](../maintenance/actifs-emplacements-compteurs.md).

## 2. Le plan préventif

Ouvrez <span class="ui">Maintenance</span> › <span class="ui">Maintenance préventive</span> et cliquez sur <span class="ui">Planifier une maintenance préventive</span>.

1. Dans le bloc <span class="ui">Identification</span>, générez ou saisissez le code du plan, donnez son nom et sa description (« Entretien trimestriel du laveur-désinfecteur »).
2. Dans le bloc <span class="ui">Portée</span>, choisissez le site, l'actif et l'emplacement.
3. Dans le bloc <span class="ui">Planification</span>, réglez la <span class="ui">Fréquence</span> et la <span class="ui">Prochaine échéance</span>. Indiquez aussi les heures estimées.
4. Enregistrez.

## 3. Le bon de travail généré

Chaque jour à 06:00 (heure UTC par défaut), la plateforme examine les plans et crée un **vrai bon de travail préventif** pour chaque plan échu. Le bon de travail est créé au statut <span class="statut">Brouillon</span>, avec le nom, la description, le site, l'actif, le lieu, les heures estimées, l'échéance et les classifications du plan. Un paramètre (jours d'avance) du travail de fond permet de le créer quelques jours avant l'échéance ; l'administrateur le règle dans <span class="ui">Système</span> › <span class="ui">Tâches de fond</span>. On peut aussi générer un bon à la demande depuis la fiche du plan.

Si le plan échoue, la plateforme le journalise et le plan reste échu ; une notification d'erreur part au groupe `STD-NOTIF_MAINTENANCE_ALERTS`. Une génération réussie notifie `STD-NOTIF_MAINTENANCE_PLANNING`.

Le planificateur ouvre le bon dans <span class="ui">Maintenance</span> › <span class="ui">Bons de travail</span>, ajoute les tâches, les employés et les pièces, puis le soumet. Le bon progresse : <span class="statut">Brouillon</span>, <span class="statut">Soumis</span>, <span class="statut">Approuvé</span>, <span class="statut">En cours</span> (ou <span class="statut">En attente</span>), <span class="statut">Terminé</span>. Chaque changement de statut est guidé par les droits du rôle. Voir [Maintenance préventive](../maintenance/maintenance-preventive.md) et [Bons de travail](../maintenance/bons-de-travail.md).

## 4. Une panne : le bon de travail correctif

Le laveur affiche une erreur au milieu d'un cycle.

1. Le préposé (ou n'importe quel demandeur) crée un bon de travail : <span class="ui">Maintenance</span> › <span class="ui">Bons de travail</span> › <span class="ui">Créer un bon de travail</span>. Il choisit le site, l'actif, l'emplacement et décrit la panne, avec une priorité haute ou critique.
2. Le groupe `STD-NOTIF_MAINTENANCE_PLANNING` est averti de la création.
3. Le superviseur approuve et assigne le bon ; le technicien le passe à <span class="statut">En cours</span>, note les heures et les pièces dans les phases, puis le passe à <span class="statut">Terminé</span>. Les changements de statut d'un bon notifient `STD-NOTIF_MAINTENANCE_EXECUTION`.
4. L'onglet <span class="ui">Historique des travaux</span> de la fiche de l'actif garde la trace de tout ce qui a été fait sur le laveur.

:::tip[Penser à l'URDM]
Pendant la panne, dites aux préposés quels groupes de la prise en charge attendent un lavage : changez la gamme du groupe, ou déplacez-le vers un autre laveur en ajoutant une opération de déplacement. Voir [Gammes](../retraitement/gammes.md).
:::

## Règles à connaître

- Un bon de travail généré a toujours un site et le numéro est unique au sein de ce site.
- Un plan échu qui n'a pas pu générer son bon reste échu : il sera repris à la prochaine exécution.
- Les bons de travail changent de statut selon les privilèges du rôle (un technicien ne peut pas tout approuver).

## Pour aller plus loin

- [Aperçu de la maintenance](../maintenance/apercu.md)
- [Maintenance préventive](../maintenance/maintenance-preventive.md)
- [Tâches de fond](../administration/systeme.md)
