# ADR-018 -- Protected sections of the documentation site: one build per audience, behind oauth2-proxy

Status: Accepted for local trials (2026-12-07). Go-live (the Helm sidecar, the production realm and its secrets) is in
preparation.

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

## Consequences
- A section is never part of the public site, so it cannot leak through a JS chunk, a menu, the sitemap or the AI
  assistant; the build checks it.
- One more build per section: the build time grows with the number of clients and partners.
- Links: a protected page reaches the public site by absolute path; a public page never links to a protected one.
- The image now contains confidential documentation: it must stay in a private repository.
- The current Helm release (no oauth2-proxy) serves the public site unchanged and keeps protected paths closed.

## Open (go-live)
- The oauth2-proxy sidecar in `helm/elite-maintenance-docs` (secure cookie, client and cookie secrets from the
  environment's secrets), the production realm `elite-maintenance-docs` (internal team federated from Google
  Workspace, client and partner accounts by invitation).
- A landing page `/espace` sending a signed-in reader to their section(s).
- Moving the Drive functional specs into the internal section (and pointing `backend-design-doc-agent` at it).
