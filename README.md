# Documentation Elite Maintenance

Le site de documentation utilisateur d'**Elite Maintenance**, la plateforme du retraitement hospitalier
d'Elite CSP. Construit avec [Docusaurus](https://docusaurus.io/), en anglais et en français, aux couleurs de la charte
Elite CSP (`#AC5055`, Roboto, le logo hexagonal).

Ce dépôt est **indépendant de la plateforme** (dépôt `elite-maintenance`) : il a son historique, sa CI et son
déploiement, et le faire évoluer ne touche pas la plateforme (ADR-019 de la plateforme). Les seuls points qui
les lient sont décrits dans **[contracts/README.md](contracts/README.md)** : l'adresse du site, les chemins `/docs/` et
`/fr/docs/`, et l'index que lit l'assistant IA.

Avant d'écrire ou de modifier une page, lisez **[GUIDE-REDACTION.md](GUIDE-REDACTION.md)** : le
positionnement (l'hôpital au centre, le retraitement d'abord, la maintenance par extension), le ton, les
libellés d'écran et la liste des pages.

## Organisation

Les pages anglaises sont dans `docs/`, les françaises aux mêmes chemins dans
`i18n/fr/docusaurus-plugin-content-docs/current/` ; les noms de fichiers sont français dans les deux.

```
docs/
  intro.md                  Accueil de la documentation
  decouvrir/                La plateforme, les deux modes, les notions clés, les rôles
  prendre-en-main/          Ce qui est commun à tous les écrans
  retraitement/             Le cœur : avis, prises en charge, groupes, gammes, tâches de suivi
  mise-a-disposition/       Demandes, ordres, ordres de transfert, groupages, tournées, tâches
  instruments-et-stock/     Articles, magasins, outils, kits, stocks, entrée d'outils
  maintenance/              Par extension : actifs, bons de travail, maintenance préventive
  approvisionnement/        Par extension : achats, réceptions, factures
  main-doeuvre.md           Par extension : le personnel
  administration/           Pour l'administrateur
  mise-en-service/          Préparer un établissement
  scenarios/                Parcours de bout en bout
  glossaire.md, faq.md
contracts/                  Le contrat avec la plateforme (l'index de l'assistant IA)
helm/elite-maintenance-docs Le chart Helm du site
adr/                        Les décisions propres au site (ADR-018 : les sections protégées)
.github/workflows/          docs.yml (construction, image, déploiement), docker-build.yml (l'image)
src/pages/index.js          La page d'accueil
src/pages/access-denied.js  La page « Accès refusé » des sections protégées
src/components/AccessMenu/  Le menu d'accès de l'en-tête : connexion, Interne, Clients, Partenaires, compte
protected/                  Les sections protégées (Interne, Client, Partenaire), voir plus bas
src/components/ShareButtons « Partager cette page » (icônes), pages de doc publiques et accueil
src/theme/DocItem/Footer    Le pied de page des pages de doc, qui l'affiche
src/css/custom.css          La charte (couleurs, police, libellés .ui et .statut)
static/img/                 Logo Elite CSP (SVG), favicon, image de partage (social-card.png)
```

Une page s'ajoute dans son dossier avec un `sidebar_position` ; le menu latéral se construit seul.

## Écrire en local

Avec Node 24 (`.nvmrc`) :

```bash
npm ci
npm start            # http://localhost:3000, rechargement à chaud
npm run build        # la vérification complète : échoue sur un lien cassé ou une erreur MDX
npm run serve        # sert le site construit
```

Sans Node, avec Docker seulement :

```bash
docker compose up --build    # http://localhost:3000, rechargement à chaud
docker compose down
```

## Image et déploiement

- **Image** : `Dockerfile` (multi-étapes : Node construit le site, puis `nginx-unprivileged` le sert sur
  le port 8080, `/healthz` pour les sondes, en-têtes de sécurité dans `nginx-security-headers.conf`).

  ```bash
  docker build -t elite-maintenance-docs .
  docker run --rm -p 3000:8080 elite-maintenance-docs
  ```

- **CI/CD** : `.github/workflows/docs.yml` (l'image : `docker-build.yml`). Sur une pull request, le site et le chart Helm sont vérifiés
  et l'image construite et analysée. Sur `main`, l'image est publiée
  (`docker.io/<namespace>/elite-maintenance:docs-sha-<court>`, `docs-latest`). Le déploiement se lance
  à la main (Actions › docs › Run workflow, environnement `dev`, `staging` ou `prod`), ou
  automatiquement en dev si la variable de dépôt `DOCS_AUTO_DEPLOY_DEV` vaut `true`.

  Le dépôt GitHub a besoin, comme celui de la plateforme : des secrets `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`
  et, par environnement GitHub (`dev`, `staging`, `prod`), `KUBECONFIG_B64` ; des variables `DOCKERHUB_NAMESPACE` et
  `DOCS_AUTO_DEPLOY_DEV`. L'image va dans le dépôt Docker Hub de la plateforme (`elite-maintenance:docs-*`), qui
  doit rester privé : elle contient les sections protégées.

- **Helm** : `helm/elite-maintenance-docs`, une release à part (`elite-maintenance-docs`) dans le
  namespace de l'environnement de la plateforme (`elite-maintenance-<dev|test|prod>`) :

  | Environnement | Fichier de valeurs | Accès |
  | ------------- | ------------------ | ----- |
  | dev           | `values-dev.yaml`  | `LoadBalancer`, port 3000 : `http://localhost:3000` (Docker Desktop) |
  | staging       | `values-test.yaml` | `ClusterIP` + Ingress à activer (`ingress.*`) |
  | prod          | `values-prod.yaml` | 2 répliques, `ClusterIP` + Ingress TLS à activer |

  À la main (les commandes se copient telles quelles, sans rien remplacer) :

  ```powershell
  docker build -t docker.io/bigmwaj/elite-maintenance:docs-local .
  helm upgrade --install elite-maintenance-docs helm/elite-maintenance-docs `
    -n elite-maintenance-dev -f helm/elite-maintenance-docs/values-dev.yaml `
    --set image.tag=local
  ```

  - Le chart prend déjà le dépôt `docker.io/bigmwaj/elite-maintenance` (`image.repository` dans `values.yaml`)
    et ajoute le préfixe `docs-` au tag : `image.tag=local` donne l'image `docs-local`, celle construite
    juste avant. Le `docker build` doit donc précéder le `helm upgrade`, sinon le pod ne trouve pas l'image.
  - Pour un autre compte Docker Hub, changez le nom dans le `docker build` **et** ajoutez
    `--set image.repository=docker.io/<compte>/elite-maintenance` (avec le vrai nom du compte : un
    `<compte>` laissé tel quel donne un pod en `InvalidImageName`).
  - Vérification : `kubectl get pods -n elite-maintenance-dev -l app=docs` doit montrer `Running 2/2`
    (nginx et oauth2-proxy).

  En dev, le chart ajoute le sidecar **oauth2-proxy** (`oauth2Proxy.enabled` dans `values-dev.yaml`),
  branché sur le realm **`elite-csp`** du Keycloak du dev. Il lit le secret
  `elite-maintenance-docs-oauth2-proxy` (clés `client-secret` et `cookie-secret`), qui doit exister avant le
  `helm upgrade`. Le secret du client est celui du client `docs-oauth2-proxy` du realm (console Keycloak ›
  Clients › docs-oauth2-proxy › Credentials) :

  ```bash
  kubectl create secret generic elite-maintenance-docs-oauth2-proxy -n elite-maintenance-dev \
    --from-literal=client-secret='<secret du client docs-oauth2-proxy>' \
    --from-literal=cookie-secret="$(openssl rand -hex 16)"
  ```

  Sur un Keycloak de dev neuf, `node scripts/keycloak-dev-setup.mjs` fait tout cela d'un coup : rôles,
  groupes, client `docs-oauth2-proxy` (avec un nouveau secret à chaque exécution), secret Kubernetes, puis
  redémarrage du pod.

  Pour essayer la connexion sur le dev, `node scripts/keycloak-dev-users.mjs` crée dans `elite-csp` les
  comptes de test du banc local (`interne`, `cl01`, `ptn01` et trois comptes refusés ; mot de passe = nom
  d'utilisateur). Dev seulement.

  En test et en prod, le sidecar reste désactivé (sections fermées) jusqu'au go-live : il faudra le realm
  de production, son secret, et `oauth2Proxy.issuerUrl` / `redirectUrl` en https.

## Sections protégées : Interne, Client, Partenaire

À côté du site public, la documentation a des **sections protégées** (ADR-018), lisibles après connexion
seulement :

| Section | Adresse | Lue par (realm Keycloak `elite-csp`) |
|---|---|---|
| Interne | `/internal/` | le rôle `internal_users` (l'équipe interne) |
| Client `<code>` | `/clients/<code>/` | le rôle `client_users` **et** le groupe `/clients/<CODE>` ; ou `internal_users` |
| Partenaire `<code>` | `/partners/<code>/` | le rôle `partner_users` **et** le groupe `/partners/<CODE>` ; ou `internal_users` |

Le **rôle** du realm dit le type de la personne (interne, client, partenaire) ; le **groupe** dit quel client
ou quel partenaire. Un compte de `/clients/CL01` sans le rôle `client_users`, ou un partenaire placé dans
`/clients/CL01`, est refusé.

**Chaque section est un site Docusaurus à part**, construit seul dans `build/<chemin>` : Docusaurus met le
contenu des pages dans des fichiers `/assets/js` publics et les titres de toutes les pages dans le menu,
si bien qu'une section filtrée par nginx dans le site public resterait lisible. Le site public ne contient
donc rien d'elles, et `npm run build` le vérifie (`[protected] site public vérifié`) ; l'index de
l'assistant IA (`ai-agent-index.json`) et le sitemap ne lisent que lui.

```
protected/sections.json            la liste des sections (type, code, titre, langue)
protected/internal/                les pages de la section interne
protected/clients/<code>/          les pages d'un client (code en minuscules)
protected/partners/<code>/         les pages d'un partenaire
scripts/protected-sections.mjs     lit sections.json (chemin, baseUrl, rôle et groupe de chaque section)
scripts/protected-sites.mjs        construit les sections, vérifie le site public, écrit le bloc nginx
scripts/keycloak-dev-setup.mjs     rôles, groupes, client et secret Kubernetes dans le Keycloak du dev
scripts/keycloak-dev-users.mjs     les comptes de test dans le realm elite-csp du Keycloak du dev
nginx-docs-authz.js                le contrôle d'accès (njs) : rôle ET groupe, ou internal_users
keycloak/                          le realm de test elite-csp (banc local seulement)
docker-compose.protected.yml       le banc local : le site, oauth2-proxy, Keycloak
```

- **Ajouter un client ou un partenaire** : une entrée dans `protected/sections.json`, son dossier avec un
  `index.md`, et son groupe dans le realm `elite-csp` (`/clients/<CODE>` ou `/partners/<CODE>`). Chaque
  compte reçoit ce groupe **et** son rôle de type (`client_users` ou `partner_users`). Aucun code ne change.
- **Écrire dans une section** : `npm run start:protected -- internal` (ou `client-cl01`, `partner-ptn01`)
  la sert sur `http://localhost:3001` avec rechargement à chaud, sans connexion. Une section a une seule
  langue (`locale` dans `sections.json`) ; ses pages suivent le guide de rédaction.
- **Jamais de lien du site public vers une section protégée.** Une page protégée renvoie au site public par
  son adresse complète (`/fr/docs/...`) ; ses liens internes visent ses propres fichiers, et `npm run build`
  les vérifie section par section.
- **L'accès** : nginx sert chaque section derrière `auth_request` vers un petit script njs
  (`nginx-docs-authz.js`, le JavaScript de nginx). Le script demande à **oauth2-proxy**, qui écoute à côté
  de lui sur `127.0.0.1:4180`, qui est connecté : oauth2-proxy lui rend les groupes du jeton Keycloak
  (claim `groups`) et les rôles du realm (préfixés `role:`). Le script applique ensuite la règle de la
  section, rôle **et** groupe. Pourquoi un script : oauth2-proxy ne sait vérifier que « l'un des groupes »,
  et un `if` de nginx s'évalue avant l'`auth_request`. Sans session : la connexion Keycloak, puis retour à
  la page. Sans le bon rôle ou le bon groupe : la page publique « Accès refusé » (`/access-denied`).
  **Sans oauth2-proxy, les sections restent fermées** (la page « Accès refusé », en 503). Dans Kubernetes,
  oauth2-proxy est un sidecar du pod (`oauth2Proxy.*` dans les valeurs du chart) ; ses sessions vivent dans
  le cookie, si bien que plusieurs répliques les partagent. Les réponses sont `private, no-store` et
  `noindex` ; le journal d'accès nomme le lecteur (`user.email`).
- **Le menu d'accès**, dans l'en-tête du site public et de chaque section (`src/components/AccessMenu`,
  type de barre `custom-accessMenu`) : « Se connecter » sans session ; sinon **Interne**, **Clients** et
  **Partenaires** (des listes déroulantes) selon ce que le compte peut lire, puis un menu à son nom avec
  « Se déconnecter ». Il lit `GET /_elite/session` (nginx, `docs-authz.js`), qui applique la même règle aux
  sections de `.generated/protected-sections.json`, copié dans l'image à côté du script njs : le site public
  ne contient toujours aucun nom de section, et un client ne voit que les siennes. Sans oauth2-proxy (ou
  avec `npm start`), le menu ne s'affiche pas.

### Essayer en local

Avec Docker :

```bash
docker compose -f docker-compose.protected.yml up --build
```

| Adresse | Compte (identifiant = mot de passe) |
|---|---|
| `http://localhost:3100/docs/` | aucun : le site public |
| `http://localhost:3100/internal/` | `interne` (rôle `internal_users`) |
| `http://localhost:3100/clients/cl01/` | `cl01` (rôle `client_users`, groupe `/clients/CL01`), et `interne` |
| `http://localhost:3100/partners/ptn01/` | `ptn01` (rôle `partner_users`, groupe `/partners/PTN01`), et `interne` |
| partout refusé | `cl01sanstype` (le groupe sans le rôle), `ptn01groupecl01` (un partenaire dans `/clients/CL01`), `sansacces` (ni rôle ni groupe) |
| `http://localhost:8181/` | la console Keycloak (`admin` / `admin`) |

« Se déconnecter », dans le menu au nom du compte, ferme la session d'oauth2-proxy et celle de Keycloak.
Le realm et les secrets du banc sont des valeurs de test, publiques par construction : la production a son
propre realm et ses propres secrets (à préparer avec le go-live ; le sidecar oauth2-proxy du chart Helm est
prêt, activé en dev).

## Partager une page sur les réseaux sociaux

Au bas de chaque page de documentation **publique** et de la **page d'accueil**, la rangée « Partager
cette page » propose des icônes : LinkedIn, Facebook, X, Bluesky, Reddit, WhatsApp, le courriel,
« Partager… » (le partage du système, affiché seulement si le navigateur l'offre, sur mobile surtout) et
« Copier le lien ». Le nom de chaque réseau s'affiche au survol (`title`) et est lu par les lecteurs d'écran
(`aria-label`). Les icônes sont les tracés de Font Awesome Free (CC BY 4.0), copiés dans
`src/components/ShareButtons/icons.js`. La rangée n'apparaît jamais dans une section protégée.

**De simples liens, pas de widget.** Chaque bouton ouvre l'adresse de partage de la plateforme avec
l'adresse de la page : aucun script tiers (la CSP de `nginx-security-headers.conf` reste inchangée), aucun
pistage du lecteur. L'aperçu affiché par la plateforme (titre, description, image) vient des balises
Open Graph que Docusaurus écrit dans chaque page : le `title` et la `description` du front matter, et
l'image `themeConfig.image` de `docusaurus.config.js`.

**Ce qui vaut pour toutes les plateformes**

- **Le site doit être joignable depuis Internet** à l'adresse de `url` (`docusaurus.config.js`) : c'est le
  robot de la plateforme qui lit la page pour en faire l'aperçu. Tant que le site n'est servi qu'en local
  ou sur Docker Desktop, le partage ouvre bien la plateforme, mais sans aperçu.
- **L'image de partage** est `static/img/social-card.png` (1200 × 630 px, le format qu'attendent
  LinkedIn, Facebook et X), déclarée dans `themeConfig.image`. Une page peut avoir la sienne (`image:`
  dans son front matter, même format, texte lisible en petit).
- **Chaque page a une `description`** dans son front matter : c'est le texte de l'aperçu.
- **Les aperçus sont mis en cache** par les plateformes. Après un changement de titre, de description ou
  d'image, on force la relecture avec l'outil de chaque plateforme (ci-dessous).

**Les tâches par plateforme**

| Plateforme | Une fois | À chaque publication ou changement |
|---|---|---|
| **LinkedIn** | Créer la page entreprise Elite CSP et y mettre l'adresse du site. Aucune application ni clé à déclarer pour le bouton. | Vérifier l'aperçu dans le **Post Inspector** (`linkedin.com/post-inspector`), qui relit aussi la page. Publier depuis la page entreprise plutôt qu'un profil personnel. |
| **Facebook** | Créer la Page Elite CSP. Facultatif : vérifier le domaine dans le Business Manager (Meta), pour garder la maîtrise des aperçus du domaine. Aucune application nécessaire (`fb:app_id` n'est pas requis). | Vérifier et rafraîchir l'aperçu dans le **Sharing Debugger** (`developers.facebook.com/tools/debug`), « Scrape Again ». |
| **X (Twitter)** | Créer le compte Elite CSP. Rien à déclarer : Docusaurus écrit déjà `twitter:card` (grande image). Facultatif : ajouter `twitter:site` (le compte) dans `themeConfig.metadata`. | X n'a plus d'outil public d'aperçu : composer le message sans l'envoyer pour voir la carte. Le cache se renouvelle de lui-même (environ 7 jours). |
| **Bluesky** | Créer le compte. Facultatif : prendre le domaine comme identifiant (`@elite-maintenance.ca`, enregistrement DNS TXT `_atproto`), gage d'authenticité. | Bluesky lit l'aperçu au moment de la composition : vérifier la carte avant d'envoyer. |
| **Reddit** | Créer un compte de marque et lire les règles des communautés visées (beaucoup refusent l'autopromotion). | Publier dans une communauté pertinente, en participant à la discussion ; pas de publication en série. |
| **WhatsApp** | Rien : le lien ouvre l'application avec le titre et l'adresse. Facultatif : WhatsApp Business et une chaîne Elite CSP. | L'aperçu suit le cache de Meta : le rafraîchir dans le Sharing Debugger. |
| **TikTok** | Créer un compte professionnel (Business) Elite CSP et mettre l'adresse du site dans la bio. **TikTok n'a pas d'adresse de partage d'un lien** : on y arrive par « Partager… » sur mobile ou « Copier le lien ». | Publier de **courtes vidéos verticales** (9:16, 15 à 60 s) qui montrent un geste de la plateforme, et renvoient à la page par la bio ou un commentaire épinglé. La vidéo de formation peut en fournir les extraits. |
| **Courriel** | Rien. | Rien : le courriel s'ouvre avec le titre en objet et l'adresse dans le corps. |

**À ne jamais faire** : partager une adresse de section protégée (`/internal/`, `/clients/…`,
`/partners/…`). Elle n'a pas de bouton de partage et reste fermée à qui n'a pas le bon groupe, mais son
adresse révélerait l'existence d'un client ou d'un partenaire (ADR-018).

## Versionner la documentation

Le site publie aujourd'hui une seule version, celle de `docs/`. Quand une version du produit doit être
figée :

```bash
npm run docusaurus docs:version 1.0
```

`docs/` est alors copié dans `versioned_docs/version-1.0/` ; le sélecteur de version s'ajoute dans
`docusaurus.config.js` (élément `docsVersionDropdown` de la barre de navigation).

## Deux langues : anglais et français

Le site est bilingue, comme l’application. L’**anglais** est la langue par défaut, servi à la racine
(`/docs/reprocessing/notices`) ; le **français** sous `/fr/`, avec des adresses françaises
(`/fr/docs/retraitement/avis`). Le sélecteur de langue est dans la barre de navigation.

```
docs/                                             les pages anglaises (langue par défaut)
docs/**/_category_.json                           les catégories du menu latéral, en anglais
i18n/fr/docusaurus-plugin-content-docs/current/   les pages françaises, aux mêmes chemins que docs/
i18n/fr/docusaurus-plugin-content-docs/current.json  les catégories du menu latéral, en français
i18n/fr/docusaurus-theme-classic/{navbar,footer}.json la barre de navigation et le pied de page
i18n/fr/code.json                                 la page d’accueil (identifiants home.*) et le thème
```

- **Une page modifiée dans une langue se modifie aussi dans l’autre**, dans le même changement. Une page
  sans traduction française s’affiche en anglais dans le site français.
- Les libellés d’écran et les statuts sont ceux de l’application dans chaque langue
  (`frontend/public/assets/i18n/en.json`, `fr.json` du dépôt `elite-maintenance`), jamais une traduction libre.
- **Chaque page anglaise porte son adresse anglaise** dans son front matter (`slug: /reprocessing/notices`),
  une page française garde son chemin de fichier (ou son `slug`). Une page anglaise ajoutée prend un slug
  anglais ; une catégorie est une page `index.md` (une par langue, avec `<DocCardList />`), car
  Docusaurus ne traduit pas l’adresse d’une catégorie générée.
- **Les liens entre pages visent le fichier** (`../retraitement/avis.md`) : Docusaurus le résout en
  l’adresse de chaque langue. Le menu, le pied de page et la page d’accueil s’écrivent avec l’adresse
  anglaise, que `scripts/locale-urls.mjs` traduit (`u('/docs/glossary')` dans `docusaurus.config.js`,
  `docUrl()` dans `src/pages/index.js`) ; une adresse sans page fait échouer la construction.
- **Les redirections entre langues sont générées** : `npm run build` écrit
  `.generated/locale-redirects.conf` (`scripts/locale-redirects.mjs`), une table nginx qui répond par
  une 301 à une adresse anglaise sous `/fr/` (`/fr/docs/reprocessing/notices` →
  `/fr/docs/retraitement/avis`) et à une adresse française sans `/fr/` (`/docs/retraitement/avis` →
  `/docs/reprocessing/notices`, ce qui garde aussi les liens du temps où le français était à la racine).
  C’est ce qui fait fonctionner le sélecteur de langue, qui garde le chemin ; `npm start` ne l’a pas.
- Un lien vers une ancre (`page.md#x`) exige un identifiant explicite **ASCII** sur le titre, le même dans les deux langues
  (`## Statuts {#statuts}` / `## Statuses {#statuts}`) : un identifiant accentué (`{#règles-à-connaître}`)
  fait échouer la compilation MDX.
- Un texte ajouté à la page d’accueil passe par `translate()`/`<Translate>` ; `npm run write-translations -- --locale fr`
  ajoute alors son identifiant à `i18n/fr/code.json`, où il se traduit. Le message par défaut, dans le
  code, est l’anglais ; un libellé du menu ou du pied de page aussi, dans `docusaurus.config.js`.
- `npm start` ne sert qu’une langue (`npm start -- --locale fr` pour le français) ; `npm run build`
  construit les deux et vérifie leurs liens.
