# ADR-018 -- Protected sections of the documentation site: one build per audience, behind oauth2-proxy

Status: Accepted for local trials (2026-12-07); access model revised the same day (see "Revised decision"). The Helm
sidecar is in the chart, enabled in dev against the realm `elite-csp`. Go-live (production realm settings and secrets)
is in preparation.

## Context
The documentation site (this repository, Docusaurus, served by nginx; `saas-docs/` of the platform repository when this was decided) is public. Three audiences need documentation that
is not: the **internal team** (the solution as designed and built, kept today in the Google Drive folder
"92 - Elite Maintenance"), each **client** (its own section) and each **partner** (its own section). The internal team
reads every section; a client or a partner reads the public site and its own section only, and must not learn that
another client exists. Only the internal team writes.

A static Docusaurus build cannot be partly protected by filtering paths: the content of every page sits in public
`/assets/js/*.js` chunks, every page's menu lists the titles of every page, and the sitemap and the AI assistant's
index (`ai-agent-index.json`, ADR-017) list them too.

## Initial decision
**One Docusaurus build per audience.** `protected/sections.json` lists the sections (`internal`, `client` + code,
`partner` + code, title, one language). `docusaurus.config.js` builds the public site by default and, with
`SITE=<id>`, one section alone: its pages (`protected/<path>/`) under its own `baseUrl` (`/internal/`,
`/clients/<code>/`, `/partners/<code>/`), no home page, no sitemap, `noindex`, a "Confidential" banner, no public
translations. `npm run build` builds the public site, then each section into `build/<path>`
(`scripts/protected-sites.mjs`), and **fails if the public build contains anything of a section** (its source path or
its title). The AI index and the sitemap read the public build only.

**Access is a group of the Keycloak realm `elite-maintenance-docs`, enforced by oauth2-proxy in front of nginx.**
Groups `/internal`, `/clients/<CODE>`, `/partners/<CODE>`, released in a `groups` claim (group membership mapper, full
path) to the confidential client `docs-oauth2-proxy`. nginx serves each section in a `location ^~ <baseUrl>` guarded by
`auth_request` to oauth2-proxy's `/oauth2/auth?allowed_groups=<section group>,/internal` -- generated from
`sections.json` into `.generated/protected-locations.conf`. No session: 302 to `/oauth2/start`, back to the page after
the Keycloak login. Wrong group: 403 with the public "Access denied" page (`/access-denied`). Protected responses are
`private, no-store` and `X-Robots-Tag: noindex`; the access log names the reader (`user.email`, from
`X-Auth-Request-Email`). Sign-out ends oauth2-proxy's session and Keycloak's (`backend-logout-url`).

**Groups, not scopes.** A scope is requested by the client application, not held by a person: with one client
(oauth2-proxy) asking for every scope, deciding who reads what would mean conditioning scopes on roles -- groups under
another name. A group is what an administrator assigns to an account, and adding a client is a group and a line in
`sections.json`, no code.

**oauth2-proxy runs beside nginx on `127.0.0.1:4180`** (a sidecar in the pod; `network_mode: service:docs` in the local
bench). nginx names an IP, so it starts without it -- and **without it, every protected section stays closed** (the
authorization subrequest fails). The image carries the protected documentation, which is acceptable because the image
repository is private.

**Local bench**: `docker-compose.protected.yml` (the production image, oauth2-proxy, Keycloak 26 importing
`keycloak/elite-maintenance-docs-realm.json`, test accounts `interne`, `cl01`, `ptn01`, `sansacces`). Test
secrets only. Test sections: `CL01` and `PTN01`, a welcome page each.

## Revised decision (2026-12-07): realm `elite-csp`, a role for the type, a group for the organisation
The "Initial decision" above stands for the builds, the bench, the sidecar and the closed-by-default behaviour. Access
changes as follows.

**Realm `elite-csp`**, the company realm, instead of a realm of its own (`elite-maintenance-docs`).

**The reader's type is a realm role; the organisation is a group.** Realm roles `internal_users`, `client_users`,
`partner_users` (the type, which an administrator assigns to an account); groups `/clients/<CODE>` and
`/partners/<CODE>` (which client or partner). A section admits:

| Section | Admitted |
|---|---|
| `/internal/` | role `internal_users` |
| `/clients/<code>/` | role `client_users` **and** group `/clients/<CODE>`; or role `internal_users` |
| `/partners/<code>/` | role `partner_users` **and** group `/partners/<CODE>`; or role `internal_users` |

The type was first asked for as a *scope* (`internal_users`, ...). It stays a role: a scope is requested by the client
application, not held by a person (see "Groups, not scopes" above), so it cannot tell two readers apart. The realm's
client scopes `elite-internal`, `elite-partner`, `elite-client` are not used for this.

**The rule is enforced by njs, not by oauth2-proxy alone.** oauth2-proxy only checks "any of these groups", nginx has
one `auth_request` per location, and an nginx `if` runs before the `auth_request`: none of them can require a role
*and* a group. Each section's `auth_request` therefore goes to a small njs handler (`nginx-docs-authz.js`, module
loaded by the image) that calls oauth2-proxy's `/oauth2/auth` on `127.0.0.1:4180`, reads `X-Auth-Request-Groups`
(the `groups` claim, full paths, plus the realm roles as `role:<name>` -- keycloak-oidc provider) and answers 204, 401
or 403. oauth2-proxy unreachable: 500, served as the "Access denied" page with 503. `sections.json` is unchanged: the
role and group of a section derive from its kind and code.

**Local bench**: realm `keycloak/elite-csp-realm.json`, accounts `interne`, `cl01`, `ptn01`, and three refused ones:
`cl01sanstype` (group without role), `ptn01groupecl01` (a partner in `/clients/CL01`), `sansacces`.

## Consequences
- A section is never part of the public site, so it cannot leak through a JS chunk, a menu, the sitemap or the AI
  assistant; the build checks it.
- One more build per section: the build time grows with the number of clients and partners.
- Links: a protected page reaches the public site by absolute path; a public page never links to a protected one.
- The image now contains confidential documentation: it must stay in a private repository.
- Without the sidecar (`oauth2Proxy.enabled: false`, test and prod until go-live), the Helm release serves the public
  site unchanged and keeps protected paths closed (the "Access denied" page, 503).

## Open (go-live)
- Done: the oauth2-proxy sidecar in `helm/elite-maintenance-docs` (`oauth2Proxy.*`, secret
  `elite-maintenance-docs-oauth2-proxy`), enabled in dev against the dev realm `elite-csp` (roles, groups and client
  `docs-oauth2-proxy` created there).
- Production: the client `docs-oauth2-proxy`, the three roles and the groups in the production realm `elite-csp`
  (internal team federated from Google Workspace, client and partner accounts by invitation), its secret, and
  `oauth2Proxy` enabled in test and prod (https issuer and redirect).
- A landing page `/espace` sending a signed-in reader to their section(s).
- Moving the Drive functional specs into the internal section (and pointing `backend-design-doc-agent` at it).
