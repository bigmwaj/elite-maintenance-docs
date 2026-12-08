---
sidebar_position: 2
title: "Serveur d'authentification"
description: "La configuration de Keycloak et d'oauth2-proxy pour les sections protégées de la documentation, point par point."
---

# Configuration du serveur d'authentification

Les sections protégées de la documentation (ADR-018) s'ouvrent après une connexion au **Keycloak**, realm
**`elite-csp`**. Le **rôle** d'un compte dit son type (interne, client ou partenaire) ; son **groupe** dit
quel client ou quel partenaire.

| Section | Admis |
|---|---|
| `/internal/` | rôle `internal_users` |
| `/clients/<code>/` | rôle `client_users` **et** groupe `/clients/<CODE>` ; ou `internal_users` |
| `/partners/<code>/` | rôle `partner_users` **et** groupe `/partners/<CODE>` ; ou `internal_users` |

Tout autre compte connecté voit la page « Accès refusé » (403).

En dev, `node scripts/keycloak-dev-setup.mjs` applique les étapes 2 à 5 et 7 ; les autres environnements
se configurent à la main, en suivant cette page.

## 1. Le realm

Le realm `elite-csp`, déjà utilisé par la plateforme. Rien n'y change pour la documentation, sauf ce qui
suit.

## 2. Les rôles du realm

*Realm roles › Create role* :

| Rôle | Pour |
|---|---|
| `internal_users` | l'équipe interne : toutes les sections |
| `client_users` | un client : la section de son groupe `/clients/<CODE>` |
| `partner_users` | un partenaire : la section de son groupe `/partners/<CODE>` |

Des **rôles**, pas des client scopes : un scope est demandé par l'application, il ne dit rien de la personne.

## 3. Les groupes

*Groups* : deux groupes parents, `clients` et `partners`, puis un sous-groupe par organisation, nommé de
son **code en majuscules** :

```
/clients/CL01
/partners/PTN01
```

Le code est celui de `protected/sections.json` ; la section est servie sous le code en minuscules
(`/clients/cl01/`).

## 4. Le client `docs-oauth2-proxy`

*Clients › Create client* :

| Réglage | Valeur |
|---|---|
| Client type | OpenID Connect |
| Client ID | `docs-oauth2-proxy` |
| Client authentication | **On** (client confidentiel) |
| Standard flow | On ; Direct access grants, Implicit flow, Service accounts : Off |
| Valid redirect URIs | `<adresse du site>/oauth2/callback`, **exactement** (pas de `*`) |
| Valid post logout redirect URIs | `<adresse du site>/*` |
| Web origins | `<adresse du site>` |
| *Advanced* › PKCE Method | `S256` |

Adresse du site en dev : `http://localhost:3000`.

Le secret du client est sous *Credentials*. Il ne s'écrit nulle part ailleurs que dans le secret
Kubernetes (étape 7).

## 5. Le mapper des groupes

*Clients › docs-oauth2-proxy › Client scopes › docs-oauth2-proxy-dedicated › Add mapper › By configuration ›
Group Membership* :

| Réglage | Valeur |
|---|---|
| Name | `groups` |
| Token Claim Name | `groups` |
| Full group path | **On** (`/clients/CL01`, pas `CL01`) |
| Add to ID token, access token, userinfo, token introspection | On |

Les rôles du realm, eux, arrivent par le client scope par défaut **`roles`** (claim `realm_access.roles`) :
il doit rester dans les *Client scopes* du client, en *Default*.

## 6. Les comptes

Pour chaque personne, *Users*, puis son compte :

- **Role mapping › Assign role** : son rôle de type, un seul.
- **Groups › Join group** : son organisation (`/clients/<CODE>` ou `/partners/<CODE>`). Pas de groupe pour
  un interne.
- Un **courriel** renseigné et vérifié : oauth2-proxy refuse un compte sans courriel, et nginx inscrit
  ce courriel au journal d'accès.

Un compte de `/clients/CL01` sans `client_users`, ou un `partner_users` placé dans `/clients/CL01`, est
refusé : il faut le rôle **et** le groupe qui vont ensemble.

En dev, `node scripts/keycloak-dev-users.mjs` crée six comptes de test (`interne`, `cl01`, `ptn01` et trois
cas refusés ; mot de passe = nom d'utilisateur). **Jamais en test ni en production.**

## 7. Le secret Kubernetes

Dans le namespace du site, avant le `helm upgrade` :

```bash
kubectl create secret generic elite-maintenance-docs-oauth2-proxy -n elite-maintenance-dev \
  --from-literal=client-secret='<secret du client docs-oauth2-proxy>' \
  --from-literal=cookie-secret="$(openssl rand -hex 16)"
```

- `client-secret` : celui de l'étape 4. S'il est régénéré dans Keycloak, mettre à jour le secret puis
  redémarrer le pod.
- `cookie-secret` : 16, 24 ou 32 octets. Le changer déconnecte tout le monde.

## 8. Les valeurs Helm

Le sidecar oauth2-proxy du chart `elite-maintenance-docs` (bloc `oauth2Proxy`) :

| Valeur | Dev | Test / production |
|---|---|---|
| `enabled` | `true` | `true` au go-live (sinon sections fermées, page « Accès refusé » en 503) |
| `issuerUrl` | `http://localhost:8180/realms/elite-csp` | `https://<keycloak>/realms/elite-csp` |
| `internalUrl` | `http://keycloak-server.auth-server.svc.cluster.local:8180` | vide si le pod joint Keycloak à l'adresse publique |
| `redirectUrl` | `http://localhost:3000/oauth2/callback` | `https://<site>/oauth2/callback` |
| `cookieSecure` | `false` (http) | `true` |
| `clientId`, `existingSecret`, `cookieName`, `cookieExpire` | par défaut : `docs-oauth2-proxy`, `elite-maintenance-docs-oauth2-proxy`, `_elite_docs`, `8h` | idem |

`internalUrl` sert quand le navigateur et le pod voient Keycloak à deux adresses différentes : la page de
connexion utilise `issuerUrl`, l'échange du code et les clés utilisent `internalUrl`.

## 9. Vérifier

1. `kubectl get pods -n elite-maintenance-dev -l app=docs` : `2/2 Running`.
2. Une section sans session (`/clients/cl01/`) renvoie vers la page de connexion « Sign in to elite-csp ».
3. Après la connexion, la matrice attendue avec les comptes de test :

| Compte | `/internal/` | `/clients/cl01/` | `/partners/ptn01/` |
|---|---|---|---|
| `interne` | 200 | 200 | 200 |
| `cl01` | 403 | 200 | 403 |
| `ptn01` | 403 | 403 | 200 |
| `cl01sanstype`, `ptn01groupecl01`, `sansacces` | 403 | 403 | 403 |

## Pannes connues

| Symptôme | Cause |
|---|---|
| Keycloak : *Invalid parameter: redirect_uri* | `redirectUrl` différente de la *Valid redirect URI* du client |
| Connexion réussie, puis 403 partout | rôle ou groupe manquant ; mapper sans *Full group path* ; scope `roles` retiré |
| Page « Accès refusé » en **503** | oauth2-proxy absent ou en panne (`kubectl logs <pod> -c oauth2-proxy`) |
| Boucle de connexion en dev | `cookieSecure: true` sur un site en http |
| Pod en `CreateContainerConfigError` | secret `elite-maintenance-docs-oauth2-proxy` absent du namespace |
