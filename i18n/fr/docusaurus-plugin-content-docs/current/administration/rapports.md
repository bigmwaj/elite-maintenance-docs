---
sidebar_position: 7
title: "Rapports"
description: "Gérer le catalogue des rapports imprimables, importer les paquets livrés, choisir qui peut imprimer quoi."
---

# Rapports

Le bon de transfert qui accompagne les instruments au bloc, la fiche de prise en charge de l'URDM, le bon de commande envoyé au fournisseur : ce sont des **rapports**. Chaque rapport est rattaché à **un objet** de la plateforme et s'imprime en PDF depuis le bouton d'impression de la page de cet objet. L'administrateur gère le **catalogue** : quels rapports existent, où ils s'affichent, qui peut les imprimer.

## Avant de commencer

:::note[Droits nécessaires]
Pour gérer le catalogue : `REPORT_DESIGN_READ` et `REPORT_DESIGN_WRITE`. **Déposer un modèle ou un sous-rapport, ou importer un paquet, exige en plus le rôle Administrateur de la plateforme** : un modèle contient des expressions exécutées par la plateforme, ce qui justifie cette réserve. Pour **imprimer**, il faut le privilège `PRINT_READ` (dans le rôle Utilisateur de base), le droit de lire l'objet imprimé, et un rôle auquel le rapport est attribué.
:::

Écran : <span class="ui">Plateforme</span> › <span class="ui">Configuration</span> › <span class="ui">Rapports</span>.

## Les notions

| Notion | Signification |
|---|---|
| **Objet** (<span class="ui">Objet</span>) | Ce que le rapport imprime : un bon de travail, une prise en charge, un bon de commande… La liste des objets est celle que la partie concernée de la plateforme propose. |
| **Portée** (<span class="ui">Portée</span>) | <span class="ui">Page item (un enregistrement)</span> : le rapport imprime **la fiche ouverte**. <span class="ui">Page liste (les lignes)</span> : il imprime **les lignes de la liste**, avec la requête enregistrée, les filtres et le tri en cours, jusqu'à 5 000 lignes (au-delà, la plateforme demande de restreindre). |
| **Nature** (<span class="ui">Nature</span>) | <span class="statut">Système</span> : livré avec la plateforme. <span class="statut">Personnalisé</span> : créé par vous. |
| **Impression directe** (<span class="ui">Impression directe</span>) | Le rapport a son propre bouton dans l'en-tête de la page, qui l'imprime d'un clic avec les valeurs par défaut. |

### Les rapports de nature système

Un rapport <span class="statut">Système</span> ne peut **pas être supprimé** : on le désactive. Ses fichiers, son objet et ses paramètres ne changent qu'en **réimportant son paquet**. Restent modifiables : son nom, sa documentation, ses traductions, son état actif, son ordre, l'impression directe et ses rôles. Le formulaire de création ne crée que des rapports personnalisés.

## Importer des paquets de rapports

Un **paquet** est une archive zip qui contient un fichier de description `report.json` et les fichiers du rapport (modèle, sous-rapports, libellés). C'est la façon normale d'installer les rapports livrés et de transférer un rapport d'une installation à l'autre.

1. Dans la liste, choisissez <span class="ui">Importer des paquets de rapports</span>.
2. Choisissez **un ou plusieurs** fichiers zip.
3. Suivez la progression : une ligne par paquet. Chaque paquet est importé **séparément** : un paquet refusé est affiché avec sa raison, et les suivants passent. <span class="ui">Arrêter</span> laisse de côté ceux qui n'ont pas démarré.
4. Un paquet unique importé ouvre son rapport ; plusieurs paquets rechargent la liste.

Règles à connaître :

- L'import **crée** le rapport s'il n'existe pas, ou **met à jour** celui qui porte le même **code**. Le code est donc ce qui rapproche un paquet d'un rapport.
- Les rôles voyagent **par leur nom** : un rôle inconnu de cette installation fait refuser le paquet.
- Le modèle est **compilé au dépôt** : une erreur de compilation est refusée avec le message du compilateur.
- Un paquet est lu avec des limites (100 fichiers, 50 Mo).
- <span class="ui">Exporter le paquet</span>, sur la fiche d'un rapport, produit l'archive correspondante.
- **La plateforme n'importe aucun rapport toute seule** : à vous d'importer les paquets livrés.

## Créer ou modifier un rapport

Sur la fiche d'un rapport :

1. **Identification** : code (figé une fois enregistré), nom et documentation. Les titres et descriptions que lisent les utilisateurs sont des **traductions** (anglais et français).
2. **<span class="ui">Ce qu'il imprime</span>** : l'objet et la portée.
3. **Impression directe** : cochez-la et, si voulu, choisissez l'icône du bouton (`print` par défaut). Un rapport à impression directe doit donner une **valeur par défaut à chacun de ses paramètres obligatoires**, sinon la sauvegarde signale lesquels manquent.
4. Onglet **<span class="ui">Paramètres</span>** : ce que la boîte d'impression demande, dans l'ordre.
5. Onglet **<span class="ui">Fichiers</span>** : le modèle, les sous-rapports et les libellés.
6. Onglet des **rôles** : qui peut imprimer.

### Les paramètres

Chaque paramètre a un nom (lettres, chiffres et soulignés, en commençant par une lettre), un type (<span class="ui">Texte</span>, <span class="ui">Date</span>, <span class="ui">Nombre</span>, <span class="ui">Oui / non</span> ou <span class="ui">Choix</span>), un libellé et une aide traduits, un indicateur <span class="ui">Requis</span>, un <span class="ui">Format</span> (expression régulière que la valeur doit respecter) et une <span class="ui">Valeur par défaut</span>.

La **valeur par défaut** peut être :

- un **texte fixe** ;
- un **jeton** : `{me}` (la personne qui imprime), `{mySite}` (son site par défaut), `{today}` ou `{today-30}` (aujourd'hui, avec un décalage en jours) ;
- une **expression** entre `#{` et `}` qui lit l'enregistrement imprimé, la personne et la date (par exemple une date calculée à partir de la fiche). Seule la lecture de valeurs est permise : une expression ne peut rien appeler d'autre.

Un paramètre de type <span class="ui">Choix</span> prend **toujours** ses options dans un **domaine plateforme** (voir [Domaines plateforme](./domaines-plateforme.md)). Le domaine d'un statut propose un choix par statut. Une valeur par défaut fixe doit faire partie des options du domaine au moment de l'enregistrement.

Sur un rapport de **liste**, <span class="ui">Filtre les lignes par</span> transforme la valeur saisie en filtre : par exemple `dueDate:ge` retient les lignes dont l'échéance est supérieure ou égale à la valeur. Ce filtre s'ajoute à ceux de l'écran.

### Les fichiers

| Type | Rôle |
|---|---|
| <span class="ui">Modèle</span> | Le fichier principal du rapport, au format JasperReports 7. |
| <span class="ui">Sous-rapport</span> | Un morceau que le modèle place, atteint par un nom de paramètre. |
| <span class="ui">Libellés (bundle)</span> | Les mots du rapport, pour <span class="ui">Toutes les langues (fichier racine)</span>, <span class="ui">Anglais</span> ou <span class="ui">Français</span>. |

Un fichier déposé est enregistré aussitôt et **remplace** le fichier de même nature et de même nom. Un rapport sans modèle n'est proposé à personne. Les libellés d'un rapport se posent **par-dessus** ceux de la plateforme et du service ; une valeur de libellé ne commence ni ne finit par une espace.

Le rapport s'imprime dans la langue de la personne (ou celle choisie à l'impression). L'en-tête de la plateforme, avec le **logo et le nom de l'organisation**, est placé par chaque modèle livré : voir [Organisation et sites](./organisation-et-sites.md).

:::tip[Déposer des modèles]
Écrire un modèle demande un outil de conception de rapports (Jaspersoft Studio 7 ou plus). Ce travail dépasse l'administration courante : préférez les paquets livrés, et adaptez ensuite leurs libellés, leurs paramètres et leurs rôles.
:::

### Qui peut imprimer

L'onglet des rôles choisit les rôles autorisés. Une personne peut imprimer un rapport **actif** si l'un de ses rôles le porte, ou si elle est administrateur de la plateforme (qui peut ainsi essayer un rapport avant de l'attribuer). L'impression ne contourne pas les droits de lecture : un rapport de liste ne montre que ce que la personne peut lister.

## Les rapports livrés

Les rapports livrés ont le code `STD-RPT-…` et sont tous attribués au départ à l'Administrateur de la plateforme et aux rôles de leur métier.

| Rapport (code) | Objet, portée | Rôles livrés |
|---|---|---|
| Prise en charge (`STD-RPT-RPR-ORDER-SHEET`) | Prise en charge, fiche. Avis, groupes avec leurs instruments et opérations, tâches de suivi. Impression directe. | Opérateur de retraitement |
| Prises en charge (`STD-RPT-RPR-ORDER-LIST`) | Prise en charge, liste. | Opérateur de retraitement |
| Avis de retraitement (`STD-RPT-RPR-NOTICE-SHEET`) | Avis, fiche. Impression directe. | Opérateur et demandeur de retraitement |
| Préparation des kits (`STD-RPT-INV-KIT-PREP`) | Stock d'outils, liste. Les kits hors service d'un magasin et ce qu'il faut pour les compléter. | Magasinier, gestionnaire d'inventaire, répartiteur, opérateur de retraitement |
| Demande de mise à disposition (`STD-RPT-DSP-DRQ-SHEET`) | Demande, fiche. Impression directe. | Répartiteur, demandeur de mise à disposition |
| Demandes de mise à disposition (`STD-RPT-DSP-DRQ-LIST`) | Demande, liste. | Répartiteur |
| Tâches ouvertes (`STD-RPT-DSP-OPEN-TASKS`) | Tâches de mise à disposition, liste. | Répartiteur |
| Bon de travail et Bons de travail (`STD-RPT-MNT-WO-SHEET`, `STD-RPT-MNT-WO-LIST`) | Bon de travail, fiche et liste. | Technicien, superviseur, planificateur, gestionnaire de la maintenance, ingénieur fiabilité |
| Bon de commande (`STD-RPT-PRC-PO-SHEET`) | Bon de commande, fiche, tel qu'envoyé au fournisseur ; l'exemplaire sans prix sert au contrôle de la livraison. | Acheteur, gestionnaire des approvisionnements, magasinier, gestionnaire d'inventaire |

:::info[Hôpital (intra-hospitalier)]
Fiche d'ordre de dispatch (`STD-RPT-DSS-DOR-SHEET`) : le document qui accompagne l'ordre, avec les signatures de remise ; impression directe. Rôles : répartiteur et demandeur de mise à disposition.
:::

:::info[Centre de retraitement]
Sur les ordres de transfert : **Bon de transfert** (`STD-RPT-DSP-TRO-SHEET`, impression directe), **Bon de préparation** (`STD-RPT-DSP-TRO-PICK`, trié par casier d'origine) et **Planning des départs et retours** (`STD-RPT-DSP-TRO-PLANNING`). Sur les tournées : **Feuille de route** (`STD-RPT-DSP-RUN-ROADMAP`, impression directe), **Manifeste de chargement** (`STD-RPT-DSP-RUN-MANIFEST`), **Exécution de la tournée** (`STD-RPT-DSP-RUN-EXEC`), **Tournées du jour** (`STD-RPT-DSP-RUN-DAY`) et **Ponctualité des livraisons** (`STD-RPT-DSP-PUNCTUALITY`). Sur les routes : **Fiche itinéraire** (`STD-RPT-DSP-ROUTE-SHEET`). Enfin **Matériel mis à disposition** (`STD-RPT-DSP-EQUIP-OUT`) liste les kits et outils sortis et pas encore revenus. Ces rapports s'adressent au répartiteur ; le demandeur de mise à disposition a aussi le bon de transfert.
:::

## Pour aller plus loin

- [Export, impression et import](../prendre-en-main/export-impression-import.md)
- [Rapports et indicateurs du retraitement](../retraitement/rapports-et-indicateurs.md)
- [Utilisateurs et accès](./utilisateurs-et-acces.md)
