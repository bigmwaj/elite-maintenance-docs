# Guide de rédaction — documentation Elite Maintenance

Ce guide vaut pour toute page du site, en anglais (`docs/`) comme en français
(`i18n/fr/docusaurus-plugin-content-docs/current/`). Il existe pour que la documentation se lise comme un seul
ouvrage, quel que soit l'auteur de la page.

## 1. Le positionnement : l'hôpital au centre

Elite Maintenance est **la plateforme du retraitement hospitalier**. Sa raison d'être est le
**retraitement des dispositifs médicaux réutilisables** — les instruments et les kits chirurgicaux —
et leur **mise à disposition** aux blocs opératoires et aux unités de soins. Tout le reste — la
maintenance des équipements, l'approvisionnement, la main-d'œuvre — vient **par extension** : la
plateforme le fait parce que l'hôpital en a besoin autour du retraitement, pas l'inverse.

Concrètement :

- On parle **de l'hôpital et de ses gens** : l'unité de retraitement des dispositifs médicaux (URDM,
  la « stérilisation centrale »), le bloc opératoire, les unités de soins, le magasin, le service
  biomédical. Le lecteur est préposé au retraitement, répartiteur, magasinier, chef d'unité,
  infirmière-chef du bloc, technicien biomédical, acheteur ou administrateur — **pas informaticien**.
- Chaque page commence par **la situation hospitalière** qu'elle sert (« Le bloc a terminé une
  chirurgie ; les instruments sont dans la salle… »), puis montre comment la plateforme y répond.
- Le slogan du produit est : **« Conçue pour le retraitement. Prête pour la maintenance. »**

## 2. Les deux modes d'installation

Une installation est **un hôpital** (mode intra-hospitalier, le mode par défaut) **ou un centre de
retraitement** qui sert plusieurs établissements. Le mode est fixé à l'installation et ne change pas.
Ce qui en dépend se signale ainsi :

```md
:::info[Centre de retraitement]
Ce qui n'existe ou ne s'applique qu'en centre de retraitement.
:::

:::info[Hôpital (intra-hospitalier)]
Ce qui n'existe ou ne s'applique qu'à l'intérieur d'un hôpital.
:::
```

Les différences essentielles : en hôpital, un seul site actif et un seul magasin **fixe** actif ; la
mise à disposition se fait par des **ordres** (Planifié → Préparé → Livré). En centre de retraitement,
la mise à disposition passe par des **ordres de transfert** (envoi et retour), des **avis de retour**,
des **groupages**, des **routes** et des **tournées**, avec des magasins **mobiles** (chariots,
véhicules).

## 3. Ton et langue

- Français, registre professionnel, vocabulaire québécois quand il existe (« courriel », « magasin »,
  « bon de travail », « bon de commande »).
- Les procédures s'écrivent à l'**impératif** (« Ouvrez… », « Choisissez… », « Enregistrez »).
- Des phrases courtes. Une idée par paragraphe. Pas de jargon technique : jamais de « microservice »,
  « API », « endpoint », « Kafka », « base de données », « JSON », « token ». On dit « la plateforme »,
  « l'écran », « la fiche », « la liste ».
- **N'inventez rien.** Une fonction n'est décrite que si elle existe dans l'application. En cas de
  doute, vérifiez dans le code de la plateforme, dépôt `elite-maintenance` (`frontend/src/app/features/...`, `backend/...`), ou
  dans le fichier de libellés `frontend/public/assets/i18n/fr.json`. Ce qui n'existe pas encore n'est pas mentionné.
- **Le site est bilingue, l'anglais par défaut.** Une page ajoutée ou modifiée dans `docs/` (anglais)
  l'est aussi, dans le même changement, dans `i18n/fr/docusaurus-plugin-content-docs/current/` (même
  chemin, nom de fichier français). En anglais, les
  libellés d'écran et les statuts sont ceux de `frontend/public/assets/i18n/en.json` (dépôt `elite-maintenance`) ; la page anglaise
  porte un `slug` anglais (`slug: /reprocessing/notices`), les liens visent les mêmes fichiers que la
  page française ; un lien vers une ancre exige le même identifiant ASCII sur le titre dans
  les deux langues (`## Statuts {#statuts}` / `## Statuses {#statuts}`), jamais un identifiant accentué. Voir la section « Deux langues » du `README.md`.

## 4. Les libellés d'écran

- Utilisez **exactement** les libellés de l'interface en français (fichier `fr.json`) : menus, boutons,
  onglets, champs, statuts.
- Un élément d'interface (menu, bouton, onglet, champ) s'écrit `<span class="ui">Enregistrer</span>`.
- Un statut s'écrit `<span class="statut">En collecte</span>`.
- Un chemin de menu : `<span class="ui">Retraitement</span> › <span class="ui">Prises en charge</span>`.

Vocabulaire de référence (libellés de l'application) :

| Notion | Libellé à l'écran |
|---|---|
| Module dispatch | Mise à disposition (Demandes, Ordres / Ordres de transfert, Avis de retour, Groupages, Routes, Tournées, Tâches) |
| Module retraitement | Retraitement (Avis, Prises en charge, Tâches, Gammes) |
| Inventaire | Articles, Stock d'articles, Stock d'outils, Entrée d'outils, Outils, Magasins, Unités de mesure |
| Maintenance | Actifs (Actifs, Emplacements, Compteurs), Maintenance (Bons de travail, Maintenance préventive) |
| Approvisionnement | Fournisseurs, Demandes d'achat, Bons de commande, Réceptions, Factures |
| Main-d'œuvre | Employés, Équipes, Corps de métier, Qualifications, Certifications, Horaires, Jours fériés |
| Plateforme | Sécurité (Utilisateurs, Rôles, Privilèges, Groupes, Journaux d'audit), Organisation (Compte, Contacts), Configuration (Sites, Configurations de numérotation, Systèmes de classification, Modèles d'attributs, Domaines plateforme, Tableaux de bord, Widgets, Rapports, Modèles de notification), Analytique (Documents) |
| Système | Messages sortants, Sujets des messages, Tâches de fond |
| Casier | « Casier / Emplacement » (un emplacement dans un magasin) |

## 5. Structure d'une page

```md
---
sidebar_position: 2
title: Titre court
description: Une phrase qui dit à quoi sert la page (apparaît dans les index).
---

# Titre

Un paragraphe : la situation à l'hôpital, et ce que la page permet de faire.

## Avant de commencer
Ce qu'il faut avoir (données, rôle). Les droits nécessaires dans un encadré `:::note[Droits nécessaires]`.

## <Faire quelque chose>
1. Étape…
2. Étape…

## Règles à connaître
Ce que la plateforme refuse, et pourquoi (dit en clair, pas le message technique).

## Statuts
Un tableau (statut, signification, qui le fait passer) et, si utile, un diagramme Mermaid.

## Pour aller plus loin
Liens vers les pages voisines.
```

- Les droits se citent par **rôle livré** (par exemple « Opérateur de retraitement ») et, entre
  parenthèses, le code du privilège pour l'administrateur (`REPROCESSING_ORDER_WRITE`). Les rôles
  livrés portent le préfixe `STD-` dans la plateforme (`STD-REPROCESSING_OPERATOR`).
- Encadrés disponibles : `:::tip`, `:::note`, `:::info`, `:::warning`, `:::danger`. Un titre s'écrit entre crochets : `:::tip[Mon titre]` ; `:::tip Mon titre` s'affiche tel quel.
- Diagrammes : blocs ` ```mermaid ` (`stateDiagram-v2` pour les statuts, `flowchart LR` pour un
  parcours). Libellés simples, sans guillemets ni parenthèses dans les nœuds.

## 6. Pièges de MDX (la compilation échoue sinon)

- Les accolades `{` `}` et les chevrons `<` `>` dans le texte courant sont interprétés : mettez-les
  **en code** (`` `{today}` ``, `` `{me}` ``) ou échappez-les (`\{`, `&lt;`).
- Les seules balises HTML autorisées dans le texte sont `<span class="ui">` et `<span class="statut">`,
  bien fermées.
- Les liens internes sont **relatifs et pointent vers un fichier `.md` qui existe** (liste ci-dessous) ;
  un lien cassé fait échouer la construction du site.

## 7. Les pages du site (liens autorisés)

```
docs/intro.md
docs/decouvrir/vue-d-ensemble.md
docs/decouvrir/modes-d-installation.md
docs/decouvrir/concepts-cles.md
docs/decouvrir/roles-et-profils.md
docs/prendre-en-main/connexion-et-profil.md
docs/prendre-en-main/se-reperer.md
docs/prendre-en-main/listes-et-recherche.md
docs/prendre-en-main/fiches.md
docs/prendre-en-main/export-impression-import.md
docs/prendre-en-main/notifications.md
docs/prendre-en-main/tableau-de-bord.md
docs/retraitement/apercu.md
docs/retraitement/avis.md
docs/retraitement/prises-en-charge.md
docs/retraitement/groupes-et-execution.md
docs/retraitement/taches-de-suivi.md
docs/retraitement/gammes.md
docs/retraitement/rapports-et-indicateurs.md
docs/mise-a-disposition/apercu.md
docs/mise-a-disposition/demandes.md
docs/mise-a-disposition/ordres-intra-hospitaliers.md
docs/mise-a-disposition/ordres-de-transfert.md
docs/mise-a-disposition/avis-de-retour.md
docs/mise-a-disposition/groupages-routes-tournees.md
docs/mise-a-disposition/taches.md
docs/instruments-et-stock/articles.md
docs/instruments-et-stock/magasins-et-casiers.md
docs/instruments-et-stock/outils.md
docs/instruments-et-stock/kits.md
docs/instruments-et-stock/stock-d-articles.md
docs/instruments-et-stock/stock-d-outils.md
docs/instruments-et-stock/entree-d-outils.md
docs/instruments-et-stock/unites-de-mesure.md
docs/maintenance/apercu.md
docs/maintenance/actifs-emplacements-compteurs.md
docs/maintenance/bons-de-travail.md
docs/maintenance/maintenance-preventive.md
docs/approvisionnement/fournisseurs.md
docs/approvisionnement/demandes-d-achat.md
docs/approvisionnement/bons-de-commande.md
docs/approvisionnement/receptions.md
docs/approvisionnement/factures.md
docs/main-doeuvre.md
docs/administration/utilisateurs-et-acces.md
docs/administration/organisation-et-sites.md
docs/administration/classification.md
docs/administration/domaines-plateforme.md
docs/administration/numerotation.md
docs/administration/tableaux-de-bord-et-widgets.md
docs/administration/rapports.md
docs/administration/notifications.md
docs/administration/systeme.md
docs/mise-en-service/demarche.md
docs/mise-en-service/organisation-et-acces.md
docs/mise-en-service/catalogue-et-magasins.md
docs/mise-en-service/retraitement-et-mise-a-disposition.md
docs/scenarios/du-bloc-au-retraitement.md
docs/scenarios/centre-retour-d-un-etablissement.md
docs/scenarios/preparer-un-kit.md
docs/scenarios/kit-incomplet-ou-instrument-perdu.md
docs/scenarios/maintenance-d-un-laveur-desinfecteur.md
docs/scenarios/reapprovisionner-les-consommables.md
docs/glossaire.md
docs/faq.md
```

Depuis `docs/retraitement/avis.md`, le lien vers les kits s'écrit `../instruments-et-stock/kits.md`.

## 8. Les sections protégées

Les sections protégées (`protected/`, voir le README) ont leurs propres lecteurs, mais suivent ce guide
pour le ton, les libellés d'écran et la structure d'une page. Quatre règles en plus :

- **Rien d'une section protégée ne passe dans le site public** — ni texte, ni capture, ni lien. Un client
  ne doit pas apprendre l'existence d'un autre client, ni un partenaire celle d'un client.
- **La section interne** documente la solution comme elle est conçue et construite (ce que tenait le
  dossier Google Drive « 92 - Elite Maintenance ») ; elle s'écrit en français.
- **Un espace client ou partenaire** parle à ce client ou à ce partenaire : sa configuration, ses
  procédures, ses particularités. Ce qui vaut pour tous les établissements va dans le site public.
- Une section a **une seule langue**, celle de `protected/sections.json`. Elle renvoie au site public par
  son adresse complète (`/fr/docs/...`, `/docs/...`), jamais par un chemin de fichier.

## 9. Vérifier

```bash
npm run build      # échoue sur un lien cassé ou une erreur MDX
npm start          # http://localhost:3000, rechargement à chaud
npm run start:protected -- internal   # une section protégée, http://localhost:3001
```
