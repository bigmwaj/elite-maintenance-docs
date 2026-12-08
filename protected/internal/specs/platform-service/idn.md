---
title: "IDN — Identité, connexions et profil"
sidebar_label: "IDN — Identité, connexions et profil"
sidebar_position: 5
description: "Couche métier de la fonction IDN du service Plateforme : domaines de valeur, objets métier, fonctionnalités, règles et événements."
---

# IDN — Identité, connexions et profil

Fonction du [service Plateforme (PLT)](./index.md).

## Vue d'ensemble

La fonction répond à la question « qui est l'utilisateur connecté ? » et lui donne accès à son propre compte.
Elle relie les comptes du fournisseur d'identité aux utilisateurs de la plateforme, fournit à la passerelle
d'API l'identité et les droits qu'elle inscrit dans le jeton de plateforme, tient l'historique des connexions
et offre à chacun son profil.

La **résolution d'identité** et l'enregistrement des connexions sont réservés à la passerelle : ils exigent la
portée `platform.identity.resolve`, que seul porte son jeton de service et que le joker « `*` » des privilèges
(SEC/BL/BO03) n'ouvre pas, et sont refusés à tout appel venu de l'extérieur. La passerelle demande une
résolution chaque fois qu'elle émet un jeton de plateforme, à la connexion puis à chaque renouvellement.

Le **profil** n'est pas un objet métier : c'est la vue que l'utilisateur connecté a de son propre compte
(SEC/BL/BO01) et de son contact (CTC/BL/BO01). L'utilisateur y est toujours désigné par le code de contact de
son jeton, jamais par un paramètre de la demande, si bien qu'aucune fonctionnalité du profil ne peut viser le
compte d'un autre. Ces fonctionnalités sont rangées sous l'identité, leur description indiquant l'objet
réellement manipulé ; elles exigent les privilèges `PROFILE_READ` et `PROFILE_WRITE`, que porte le rôle
STD-CORE_USER donné à chaque utilisateur à sa création. Ce rôle porte aussi le privilège
`PROFILE_SIGN_IN_MANAGE`, qui ouvre depuis le profil la gestion de sa connexion chez le fournisseur
d'identité (IDN/BL/BO01/XEP02/ED01).

## Domaines de valeur

| Ref | Nom | Intitulé |
|---|---|---|
| IDN/BL/VD01 | `IdentityResolutionResponse.Outcome` | Résultat de la résolution d'identité |
| IDN/BL/VD02 | — (texte) | Résultat d'une connexion |

### IDN/BL/VD01 — Résultat de la résolution d'identité

| Code | Description |
|---|---|
| RESOLVED | Résolue : l'identité désigne un utilisateur actif ; seule valeur accompagnée de l'utilisateur et de ses droits. |
| UNKNOWN | Inconnue : aucune identité liée, et aucun utilisateur dont le contact porte le courriel vérifié. |
| AMBIGUOUS | Ambiguë : aucune identité liée, et plusieurs utilisateurs dont le contact porte ce courriel. |
| EMAIL_UNVERIFIED | Courriel non vérifié : aucune identité liée, et le fournisseur ne garantit pas le courriel (ou n'en donne pas) ; rien ne peut être lié. |
| DISABLED | Désactivé : l'utilisateur existe mais est désactivé. |

### IDN/BL/VD02 — Résultat d'une connexion

| Code | Description |
|---|---|
| ADMITTED | Connexion admise. |
| Valeur de IDN/BL/VD01 | Connexion refusée, avec le résultat de la résolution qui l'a refusée. Seul DISABLED désigne un utilisateur, et donc seul ce refus est conservé. |

Le résultat d'une connexion est un texte libre transmis par la passerelle, et non une énumération.

## Principaux objets métier

| Ref | Nom | Intitulé | Clé d'affaires | Capacités |
|---|---|---|---|---|
| IDN/BL/BO01 | `AppUserIdentity` | Identité | (issuer, subject) | — |
| IDN/BL/BO02 | `SignIn` | Connexion | Aucune : simple historique | — |

Capacités : **DOC** documents, **CLS** classification, **STA** suivi de statut, **SEQ** génération du code,
**IMP** import de données, **NOT** notes. Un tiret signifie qu'aucune capacité n'est portée.

### IDN/BL/BO01 — Identité

Une identité est un compte du fournisseur d'identité, désigné par l'émetteur et le sujet que ce fournisseur
lui attribue, rattaché à un utilisateur. Un utilisateur peut avoir une identité par fournisseur : changer de
fournisseur revient, pour la même personne, à se connecter par un autre émetteur et à gagner une seconde
identité ; rien d'autre sur la plateforme ne fait référence au sujet du fournisseur.

L'identité est créée une seule fois, par la résolution d'identité à la première connexion, et n'est jamais
modifiée ; aucune fonctionnalité ne la consulte, ne la modifie ni ne la supprime. Elle ne disparaîtrait
qu'avec son utilisateur, qui n'est jamais supprimé.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO01 | Utilisateur | `AppUser` | Utilisateur de la plateforme que l'identité désigne. | DOC, CLS, IMP |
| CTC/BL/BO01 | Contact | `Contact` | Contact de l'utilisateur, dont le courriel sert à lier une identité inconnue et dont le code est le nom d'utilisateur du jeton de plateforme. | DOC, CLS, SEQ, IMP, NOT |
| Fournisseur d'identité | Compte du fournisseur | — | Compte qui s'authentifie auprès du fournisseur. | — |

#### Cycle de vie

Sans objet : l'identité ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

### IDN/BL/BO02 — Connexion

Une connexion est une tentative de connexion par le navigateur qui désigne un utilisateur, admise ou refusée
(IDN/BL/VD02). La passerelle la rapporte après chaque aller-retour de connexion, sans attendre de réponse : un
historique qui ne peut être écrit ne fait jamais échouer une connexion. Elle n'est jamais modifiée. L'adresse
IP qu'elle porte est purement informative : un client peut la falsifier, et rien n'est décidé sur elle.

#### Relations

| Ref | Nom | Java | Description | Capacités |
|---|---|---|---|---|
| SEC/BL/BO01 | Utilisateur | `AppUser` | Utilisateur que la tentative désigne. | DOC, CLS, IMP |

#### Cycle de vie

Sans objet : la connexion ne porte pas de statut.

| Statut source | Statut cible | Conditions | Effets |
|---|---|---|---|
| — | — | — | — |

## Fonctionnalités

Pour chaque objet métier principal, la vue d'ensemble liste toutes ses fonctionnalités métiers, dont l'import
et l'export lorsqu'ils existent ; les fonctionnalités des autres capacités (documents, notes,
classification, génération du code) ne sont pas reprises. Les spécificités précisent les règles propres aux
fonctionnalités de la vue d'ensemble.

### IDN/BL/BO01 — Identité

#### Vue d'ensemble

| Ref | Description |
|---|---|
| IDN/BL/BO01/XEP01 | Résoudre une identité du fournisseur en utilisateur de la plateforme, en la liant à l'utilisateur lors de sa première connexion (appel interne de la passerelle). |
| IDN/BL/BO01/XEP02 | Consulter son profil. Objet : SEC/BL/BO01. |
| IDN/BL/BO01/XEP03 | Modifier son profil : son contact, son site par défaut et sa langue. Objet : SEC/BL/BO01 et CTC/BL/BO01. |
| IDN/BL/BO01/XEP04 | Afficher sa photo de profil. Objet : SEC/BL/BO01. |
| IDN/BL/BO01/XEP05 | Changer sa photo de profil par une image téléversée. Objet : SEC/BL/BO01. |
| IDN/BL/BO01/XEP06 | Supprimer sa photo de profil. Objet : SEC/BL/BO01. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/VR01 | Sans identité liée pour le couple (émetteur, sujet), le courriel doit être garanti vérifié par le fournisseur et non vide ; sinon le résultat est EMAIL_UNVERIFIED. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/VR02 | Sans identité liée, exactement un utilisateur doit avoir un contact portant ce courriel, comparé sans tenir compte de la casse ni des espaces de début et de fin : aucun donne UNKNOWN, plusieurs donnent AMBIGUOUS. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/VR03 | L'utilisateur doit être actif, qu'il soit déjà lié ou retrouvé par son courriel ; sinon le résultat est DISABLED, et aucune identité n'est liée à un utilisateur désactivé. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/NR01 | Un refus n'est pas une erreur : la résolution rend toujours un résultat (IDN/BL/VD01). |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/BR01 | Une identité déjà liée désigne son utilisateur sans consulter le courriel : un courriel changé chez le fournisseur ne fait ni perdre ni déplacer le compte. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/BR02 | Une identité résolue donne à la passerelle le code du contact de l'utilisateur, ses rôles effectifs à la date du jour (directs ou par ses groupes, au sens de SEC/BL/BO01/XEP01), les privilèges que ces rôles accordent, chacun une fois et triés par nom, ou le seul joker « `*` » si l'un de ces rôles accorde tous les privilèges (SEC/BL/BO03), les sites qu'ils couvrent, sa langue préférée, la présence d'une photo, le nom affiché de son contact et le nom de son site par défaut. Ces deux noms n'entrent pas dans le jeton : la passerelle les donne à l'application web avec la session, pour qu'un formulaire propose l'utilisateur connecté et son site sans relire le contact ni le site. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/BR03 | Le site par défaut et son nom ne sont rendus que si le site figure parmi les sites couverts ; sinon ils sont rendus vides, sans que le site soit effacé de l'utilisateur. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/PC01 | À la première connexion d'une identité inconnue, l'identité (émetteur, sujet) est enregistrée et liée à l'utilisateur. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/ED01 | La passerelle garde en cache le jeton de chaque utilisateur, pour au plus 10 000 utilisateurs, et le renouvelle une minute avant son expiration (durée de vie de cinq minutes par défaut, deux au minimum) : un changement de rôles, de privilèges ou de sites, ou une désactivation, s'applique au plus tard au renouvellement suivant. Les demandes simultanées d'un même utilisateur partagent une seule résolution. Seules les résolutions réussies sont gardées ; un refus est redemandé à chaque requête. La déconnexion vide le cache de l'utilisateur. |
| IDN/BL/BO01/XEP01 | IDN/BL/BO01/XEP01/ED02 | Pour la passerelle, un refus est un défaut d'authentification s'il s'agit d'une session du navigateur et un accès interdit s'il s'agit d'un jeton porteur ; un service Plateforme injoignable est une indisponibilité, qui garde la session. |
| IDN/BL/BO01/XEP02 | IDN/BL/BO01/XEP02/BR01 | Le profil réunit les informations du contact, dont son nom affiché, celles du compte (site par défaut tel qu'enregistré, langue préférée, présence d'une photo, date de création), les affectations de rôles et de groupes avec leurs dates, les sites couverts par les rôles effectifs et les privilèges effectifs. |
| IDN/BL/BO01/XEP02 | IDN/BL/BO01/XEP02/ED01 | Le lien « gérer ma connexion » du profil (mot de passe, moyens de connexion) passe par la passerelle, jamais par l'adresse du fournisseur d'identité : la passerelle ne le propose et ne l'ouvre qu'à l'utilisateur dont le jeton porte `PROFILE_SIGN_IN_MANAGE` ou le joker « `*` », et le conduit alors à la page de compte du fournisseur (passerelle : service de base, présentation générale). Le service Plateforme n'y prend part que par ce privilège, que portent STD-CORE_USER et STD-PLATFORM_ADMIN : le retirer à STD-CORE_USER ferme le lien aux utilisateurs, par exemple sur une installation de démonstration. |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/VR01 | Pour un contact de type personne, la civilité, le prénom et le nom sont obligatoires (CTC/BL/BO01/SEP01/MSG01 à MSG03). |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/VR02 | Un site par défaut non vide doit être l'un des sites couverts par les rôles effectifs de l'utilisateur (MSG01), sauf s'il est inchangé ; un site par défaut vide efface le site par défaut. |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/NR01 | Seuls la civilité, le prénom, le nom, les téléphones et les adresses du contact sont modifiables ; pour une entreprise, la civilité, le nom, le prénom et les coordonnées personnelles reçus sont ignorés. Le code, le type, le courriel, la raison sociale et les classements du contact restent ceux qu'a saisis un administrateur, car le courriel sert à lier une identité (XEP01). |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/NR02 | La langue préférée vaut en, fr ou rien ; une valeur vide efface la préférence. |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/PC01 | Le contact (CTC/BL/BO01) puis l'utilisateur (site par défaut et langue, SEC/BL/BO01) sont modifiés dans une même transaction : un refus du site par défaut annule toute la modification. |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/PC02 | Un site par défaut changé ou effacé écrit une entrée ACCOUNT_DEFAULT_SITE_CHANGED au journal d'audit (SEC/BL/BO05), comme une modification par un administrateur. |
| IDN/BL/BO01/XEP03, XEP05, XEP06 | IDN/BL/BO01/XEP03/PC03 | La modification du profil et le changement ou la suppression de la photo remettent à faux l'indicateur de synchronisation de l'utilisateur (SEC/BL/BO01/SEP04/NR02), dans la même transaction. |
| IDN/BL/BO01/XEP03 | IDN/BL/BO01/XEP03/MSG01 | `error.platform.defaultSiteNotCovered` : « Le site par défaut doit être couvert par les rôles actuels de l'utilisateur : `{0}` ». |
| IDN/BL/BO01/XEP04 | IDN/BL/BO01/XEP04/BR01 | La vignette de la photo est servie si elle a déjà été produite, la photo d'origine sinon ; elle est servie pour être affichée, sans mise en cache durable. |
| IDN/BL/BO01/XEP04 | IDN/BL/BO01/XEP04/MSG01 | `error.platform.profile.noPhoto` : « Ce compte n'a pas de photo » (introuvable). |
| IDN/BL/BO01/XEP05 | IDN/BL/BO01/XEP05/VR01 | La photo doit être une image PNG, JPEG ou WebP, reconnue par les premiers octets du fichier et non par son nom ni par le type déclaré (MSG01). Le SVG est refusé. |
| IDN/BL/BO01/XEP05 | IDN/BL/BO01/XEP05/VR02 | La photo ne doit pas dépasser 2 Mo (MSG02). |
| IDN/BL/BO01/XEP05 | IDN/BL/BO01/XEP05/PC01 | Le fichier est enregistré comme document de l'utilisateur (fonction ATT), avec la description « Profile photo », et l'utilisateur désigne ce document comme sa photo. Si l'utilisateur ne peut pas être enregistré, le document déposé est supprimé. |
| IDN/BL/BO01/XEP05 | IDN/BL/BO01/XEP05/PC02 | La photo précédente, s'il y en avait une, est supprimée avec son fichier une fois l'enregistrement de l'utilisateur validé. |
| IDN/BL/BO01/XEP05 | IDN/BL/BO01/XEP05/MSG01 | `error.platform.profile.photoType` : « Une photo de profil doit être une image PNG, JPEG ou WebP ». |
| IDN/BL/BO01/XEP05 | IDN/BL/BO01/XEP05/MSG02 | `error.platform.profile.photoTooLarge` : « Une photo de profil ne peut pas dépasser `{0}` Mo ». |
| IDN/BL/BO01/XEP06 | IDN/BL/BO01/XEP06/NR01 | Sans photo, la demande ne fait rien et réussit. |
| IDN/BL/BO01/XEP06 | IDN/BL/BO01/XEP06/PC01 | Le document de la photo et son fichier sont supprimés une fois l'enregistrement de l'utilisateur validé. |

:::warning[À valider]

- Aucune fonctionnalité ne permet de consulter ni de défaire les identités liées à un utilisateur ; une
  identité liée par erreur (par exemple après une correction du courriel d'un contact) ne peut être défaite
  qu'en base de données.

:::

### IDN/BL/BO02 — Connexion

#### Vue d'ensemble

| Ref | Description |
|---|---|
| IDN/BL/BO02/SEP01 | Enregistrer une tentative de connexion rapportée par la passerelle, admise ou refusée (appel interne). |
| IDN/BL/BO02/SEP05 | Consulter l'historique de ses propres connexions depuis son profil, par date décroissante. |

#### Spécificités

| Réf fonctionnalité | Réf règle | Description |
|---|---|---|
| IDN/BL/BO02/SEP01 | IDN/BL/BO02/SEP01/NR01 | La tentative ne désigne que l'utilisateur lié à l'identité (émetteur, sujet), ou à défaut l'unique utilisateur dont le contact porte le courriel garanti vérifié ; aucune identité n'est liée par cet enregistrement. Une tentative qui ne désigne aucun utilisateur n'est pas conservée, et la demande réussit tout de même. |
| IDN/BL/BO02/SEP01 | IDN/BL/BO02/SEP01/NR02 | Un émetteur, un agent utilisateur ou une adresse IP trop longs sont tronqués, sans refus. |
| IDN/BL/BO02/SEP01 | IDN/BL/BO02/SEP01/BR01 | La date de la connexion est celle de son enregistrement par le service Plateforme. |
| IDN/BL/BO02/SEP01 | IDN/BL/BO02/SEP01/ED01 | La passerelle rapporte les connexions par le navigateur (session) seulement, une fois la résolution d'identité faite ; les appels porteurs d'un jeton du fournisseur (intégrations, outils) ne sont pas rapportés, ni une connexion refusée parce que le service Plateforme était injoignable. L'adresse transmise est le premier relais de l'en-tête `X-Forwarded-For`, sinon l'adresse de la connexion. |
| IDN/BL/BO02/SEP05 | IDN/BL/BO02/SEP05/NR01 | Seules les connexions de l'utilisateur connecté sont rendues ; aucune fonctionnalité ne donne les connexions d'un autre utilisateur. |

:::warning[À valider]

- L'historique des connexions n'a aucune durée de conservation ; il croît sans limite.

:::

## Événements

| Réf fonctionnalité | Réf événement | Description |
|---|---|---|
| — | — | Aucun événement n'est publié par cette fonction. |
