---
sidebar_position: 9
title: "Main-d'œuvre"
description: "Les employés, les équipes, les corps de métier, les qualifications, les certifications, les horaires, les congés et les jours fériés."
---

# Main-d'œuvre

Qui est qualifié pour faire fonctionner un autoclave ? Qui est de quart cette fin de semaine à l'unité
de retraitement ? La certification de ce préposé arrive-t-elle à échéance le mois prochain ? Le module
**Main-d'œuvre** répond à ces questions : il tient la liste des personnes qui exécutent les travaux, leurs
compétences, leurs équipes et leur disponibilité.

:::info[Par extension]
La main-d'œuvre vient **par extension** du retraitement. Elle décrit surtout le **personnel de l'unité de
retraitement** (préposés, techniciens en retraitement, chef d'unité) et leurs qualifications, puis celui de
la maintenance biomédicale ; ces personnes sont ensuite choisies sur les
[bons de travail](maintenance/bons-de-travail.md).
:::

## Avant de commencer

:::note[Droits nécessaires]
Rôle Gestionnaire du personnel (`STD-WORKFORCE_MANAGER`). Les privilèges sont `WORKER_READ` /
`WORKER_WRITE` (employés), `TEAM_READ` / `TEAM_WRITE` (équipes et corps de métier),
`QUALIFICATION_READ` / `QUALIFICATION_WRITE` (qualifications et certifications) et `SCHEDULE_READ` /
`SCHEDULE_WRITE` (horaires, congés et jours fériés).
:::

## Le menu

Ouvrez <span class="ui">Main-d'œuvre</span> : <span class="ui">Employés</span>, <span class="ui">Équipes</span>,
<span class="ui">Corps de métier</span>, <span class="ui">Qualifications</span>,
<span class="ui">Certifications</span>, <span class="ui">Horaires</span> et <span class="ui">Jours fériés</span>.

## Les employés

Un **employé** est une **personne du répertoire des contacts** à qui l'on confie du travail. Il y a
**un seul employé par contact** : la personne est connue par le code de son contact, et il n'y a pas de
second numéro d'employé.

1. Ouvrez <span class="ui">Main-d'œuvre</span> › <span class="ui">Employés</span>, puis cliquez sur
   <span class="ui">Ajouter un employé</span>.
2. Dans **Identification**, choisissez le <span class="ui">Contact</span> (bouton à icône de liste), le
   <span class="ui">Type d'employé</span> (employé ou sous-traitant) et, s'il y a lieu, l'<span class="ui">Entreprise</span>
   (en général celle d'un sous-traitant).
3. Dans **Emploi**, renseignez le <span class="ui">Titre du poste</span>, le <span class="ui">Taux</span> (non négatif) et le
   <span class="ui">Superviseur</span> (un autre employé).
4. Dans **Équipe**, choisissez l'<span class="ui">Équipe</span>.
5. Cliquez sur <span class="ui">Créer l'employé</span>.

Les onglets de la fiche : <span class="ui">Qualifications</span> (celles que la personne détient),
<span class="ui">Certifications</span>, <span class="ui">Congés</span>, ainsi que <span class="ui">Documents</span>
et <span class="ui">Statut</span>.

### Statuts d'un employé

| Statut | Signification |
|---|---|
| <span class="statut">Actif</span> | À l'emploi et disponible. |
| <span class="statut">En congé</span> | Absence prolongée (maladie, parental, sans solde). |
| <span class="statut">Inactif</span> | Pas engagé pour le moment (un sous-traitant entre deux contrats). |
| <span class="statut">Licencié</span> | Fin d'emploi. Un employé peut être réembauché : il redevient <span class="statut">Actif</span>. |

Les passages possibles : <span class="statut">Actif</span> ⇄ <span class="statut">En congé</span>,
<span class="statut">Actif</span> ⇄ <span class="statut">Inactif</span>, <span class="statut">En congé</span> ⇄
<span class="statut">Inactif</span>, et chacun de ces trois états vers <span class="statut">Licencié</span>.

### Règles à connaître

- **Le contact et le type d'une fiche d'employé ne changent plus** une fois l'employé créé : changer de
  contact transférerait à quelqu'un d'autre les horaires, les qualifications, les certifications et
  l'historique de la personne.
- **Un employé ne peut pas être son propre superviseur.**

## Les qualifications et les certifications

Deux catalogues décrivent ce qu'une personne sait faire :

- Une **qualification** est une compétence : « Opération d'un laveur-désinfecteur », « Inspection des
  instruments », « Conditionnement ». Elle se détient ou non.
- Une **certification** est une attestation **qui peut expirer** : « Formation en stérilisation à
  la vapeur », une attestation de premiers soins.

Ouvrez <span class="ui">Qualifications</span> ou <span class="ui">Certifications</span>, puis cliquez sur
<span class="ui">Ajouter une qualification</span> ou <span class="ui">Ajouter une certification</span> :
saisissez ou générez le code, le nom et la description.

### Attribuer à un employé

- Dans l'onglet <span class="ui">Qualifications</span> de l'employé, cochez les qualifications qu'il détient.
- Dans l'onglet <span class="ui">Certifications</span>, cliquez sur <span class="ui">Ajouter une certification</span> et
  renseignez l'**organisme émetteur**, la **date d'émission**, la **date d'expiration** et le
  **numéro de certificat**. Laissez l'expiration vide si le certificat n'expire pas. Une certification
  échue est marquée <span class="statut">Expirée</span> ; <span class="ui">Modifier ou renouveler</span> en met
  la date à jour.

Les certifications échues **ne comptent pas** pour couvrir une exigence (voir la couverture, plus bas).

## Les corps de métier

Un **corps de métier** (par exemple « Technicien en retraitement » ou « Technicien biomédical ») définit
ce qu'on **exige** des équipes qui s'y rattachent : une liste de qualifications et de certifications.

1. Ouvrez <span class="ui">Corps de métier</span>, puis cliquez sur <span class="ui">Ajouter un corps de métier</span>.
2. Saisissez ou générez le code, puis le nom, et créez-le.
3. Dans l'onglet <span class="ui">Qualifications</span>, ajoutez chaque qualification requise et sa
   **quantité minimale** : le nombre d'employés de l'équipe qui doivent la détenir (sans minimum, elle est
   souhaitée sans qu'une équipe n'en manque jamais).
4. Dans l'onglet <span class="ui">Certifications</span>, ajoutez les certifications requises : un seul employé
   détenant un certificat valide suffit à couvrir chacune.

Retirer une exigence d'un corps de métier est possible : les équipes qui y sont rattachées ne sont plus
évaluées sur elle.

## Les équipes

Une **équipe** est un groupe d'employés qui travaillent ensemble sous un chef.

1. Ouvrez <span class="ui">Équipes</span>, puis cliquez sur <span class="ui">Ajouter une équipe</span>.
2. Saisissez ou générez le code, le nom, la description et choisissez le <span class="ui">Corps de métier</span>
   (facultatif : une équipe sans corps de métier ne requiert aucune qualification ni certification).
3. Cliquez sur <span class="ui">Créer l'équipe</span>.
4. Dans l'onglet <span class="ui">Employés</span>, **affectez** les employés (<span class="ui">Affecter des employés</span>).
5. Choisissez le <span class="ui">Chef d'équipe</span>, parmi les employés affectés : affectez d'abord les
   employés avant de choisir un chef.

### La couverture des compétences

L'onglet <span class="ui">Couverture</span> compare ce que le corps de métier **exige** à ce que les employés de
l'équipe **détiennent**. Chaque exigence porte une coche **verte** quand elle est couverte, et un
signal **ambre** quand elle ne l'est pas ; l'écran affiche par exemple « 2 sur 3 requis ». Les
certifications échues sont comptées à part et ne couvrent pas l'exigence.

Pourquoi cette couleur ambre et non rouge ? Une exigence non couverte est un signal à traiter, pas une erreur :
l'équipe peut travailler, mais il lui manque quelqu'un de qualifié.

## Les horaires

Un **horaire** est un **quart de travail** d'un employé.

1. Ouvrez <span class="ui">Horaires</span>, puis cliquez sur <span class="ui">Ajouter un horaire</span>.
2. Choisissez l'<span class="ui">Employé</span>, ou une **équipe** pour créer le même quart pour chacun de ses
   employés actifs (l'équipe n'est pas enregistrée sur l'horaire).
3. Renseignez la date, le <span class="ui">Début du quart</span>, la <span class="ui">Fin du quart</span>, les
   <span class="ui">Heures prévues</span>, le <span class="ui">Type de quart</span> (<span class="statut">Normal</span>,
   <span class="statut">Heures supplémentaires</span>, <span class="statut">Sur appel</span> ou
   <span class="statut">Jour férié</span>) et des notes.
4. Cliquez sur <span class="ui">Créer l'horaire</span>.

Une équipe sans employé actif n'a personne à planifier : la plateforme refuse la création.

## Les congés

Dans l'onglet <span class="ui">Congés</span> d'un employé, cliquez sur
<span class="ui">Ajouter une période de congé</span> et saisissez le début et la fin (date et heure). **La fin
doit être postérieure au début.** Une période se modifie ou se supprime depuis la même liste.

## Les jours fériés

<span class="ui">Jours fériés</span> liste les jours où **aucun quart n'est planifié**. Cliquez sur
<span class="ui">Ajouter un jour férié</span> et indiquez le nom, la date et la description.

## Pour aller plus loin

- [Bons de travail](maintenance/bons-de-travail.md) : les intervenants y sont choisis parmi les employés.
- [Rôles et profils](decouvrir/roles-et-profils.md)
- [Organisation et sites](administration/organisation-et-sites.md) : les contacts, dont chaque employé dépend.
