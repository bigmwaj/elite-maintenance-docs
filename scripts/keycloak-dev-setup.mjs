// La configuration des sections protégées (ADR-018) dans le realm elite-csp du Keycloak du dev.
//
//   node scripts/keycloak-dev-setup.mjs
//
// Crée ce qui manque, met à jour le reste :
//   - les rôles du realm internal_users, client_users, partner_users ;
//   - les groupes /clients/CL01 et /partners/PTN01 ;
//   - le client confidentiel docs-oauth2-proxy (PKCE S256, mapper des groupes en chemin complet), avec un
//     NOUVEAU secret à chaque exécution ;
//   - le secret Kubernetes elite-maintenance-docs-oauth2-proxy (client-secret, cookie-secret), remplacé,
//     puis le redémarrage du pod du site pour qu'oauth2-proxy le relise (les sessions ouvertes tombent).
// Aucun secret n'est affiché. Les comptes de test : scripts/keycloak-dev-users.mjs, à lancer après.
//
// DEV SEULEMENT : Keycloak sur http://localhost:8180, site sur http://localhost:3000. Le compte
// d'administration est lu dans le secret Kubernetes keycloak-server-admin (namespace auth-server).
import {execFileSync} from 'node:child_process';
import crypto from 'node:crypto';

const KC = 'http://localhost:8180';
const REALM = 'elite-csp';
const SITE = 'http://localhost:3000';
const NS = 'elite-maintenance-dev';
const K8S_SECRET = 'elite-maintenance-docs-oauth2-proxy';
const DEPLOYMENT = 'docs-deployment';

const kubectl = (...args) => execFileSync('kubectl', args, {encoding: 'utf8'});
const adminData = JSON.parse(kubectl('get', 'secret', 'keycloak-server-admin', '-n', 'auth-server', '-o', 'jsonpath={.data}'));
const pick = (re) => {
  const key = Object.keys(adminData).find((k) => re.test(k));
  if (!key) throw new Error(`secret keycloak-server-admin : aucune clé ${re}`);
  return Buffer.from(adminData[key], 'base64').toString();
};

const tokenRes = await fetch(`${KC}/realms/master/protocol/openid-connect/token`, {
  method: 'POST',
  body: new URLSearchParams({
    client_id: 'admin-cli', grant_type: 'password', username: pick(/^KEYCLOAK_ADMIN$/), password: pick(/PASSWORD/),
  }),
});
if (!tokenRes.ok) throw new Error(`jeton d'administration : ${tokenRes.status}`);
const {access_token: token} = await tokenRes.json();

async function api(method, path, body) {
  const res = await fetch(`${KC}/admin/realms/${REALM}${path}`, {
    method,
    headers: {Authorization: `Bearer ${token}`, 'Content-Type': 'application/json'},
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok && res.status !== 409) throw new Error(`${method} ${path} : ${res.status} ${text}`);
  return {status: res.status, json: text ? JSON.parse(text) : null};
}

// Les rôles du realm : le type de la personne.
const ROLES = {
  internal_users: "L'équipe interne : lit toutes les sections protégées de la documentation.",
  client_users: 'Un client : lit la section de son groupe /clients/<CODE>.',
  partner_users: 'Un partenaire : lit la section de son groupe /partners/<CODE>.',
};
for (const [name, description] of Object.entries(ROLES)) {
  const r = await api('POST', '/roles', {name, description});
  console.log(`rôle ${name} : ${r.status === 409 ? 'existe' : 'créé'}`);
}

// Les groupes : l'organisation, sous /clients ou /partners.
async function ensureGroup(parentName, childName) {
  const findParent = async () => (await api('GET', `/groups?search=${parentName}&exact=true`)).json
    .find((g) => g.path === `/${parentName}`);
  let parent = await findParent();
  if (!parent) {
    await api('POST', '/groups', {name: parentName});
    parent = await findParent();
  }
  const children = (await api('GET', `/groups/${parent.id}/children?max=1000`)).json;
  const exists = children.some((c) => c.name === childName);
  if (!exists) await api('POST', `/groups/${parent.id}/children`, {name: childName});
  console.log(`groupe /${parentName}/${childName} : ${exists ? 'existe' : 'créé'}`);
}
await ensureGroup('clients', 'CL01');
await ensureGroup('partners', 'PTN01');

// Le client d'oauth2-proxy.
const CLIENT_ID = 'docs-oauth2-proxy';
const clientSecret = crypto.randomBytes(24).toString('base64url');
const groupsMapper = {
  name: 'groups',
  protocol: 'openid-connect',
  protocolMapper: 'oidc-group-membership-mapper',
  consentRequired: false,
  config: {
    'full.path': 'true', 'claim.name': 'groups', 'id.token.claim': 'true', 'access.token.claim': 'true',
    'userinfo.token.claim': 'true', 'introspection.token.claim': 'true',
  },
};
const clientRep = {
  clientId: CLIENT_ID,
  name: 'Documentation (oauth2-proxy)',
  description: 'Sections protégées du site de documentation (ADR-018)',
  enabled: true,
  protocol: 'openid-connect',
  publicClient: false,
  clientAuthenticatorType: 'client-secret',
  secret: clientSecret,
  standardFlowEnabled: true,
  implicitFlowEnabled: false,
  directAccessGrantsEnabled: false,
  serviceAccountsEnabled: false,
  redirectUris: [`${SITE}/oauth2/callback`],
  webOrigins: [SITE],
  attributes: {'pkce.code.challenge.method': 'S256', 'post.logout.redirect.uris': `${SITE}/*`},
};
const existing = (await api('GET', `/clients?clientId=${CLIENT_ID}`)).json;
if (existing.length) {
  const id = existing[0].id;
  await api('PUT', `/clients/${id}`, {...existing[0], ...clientRep, protocolMappers: undefined});
  const mappers = (await api('GET', `/clients/${id}/protocol-mappers/models`)).json;
  if (!mappers.some((m) => m.name === 'groups')) await api('POST', `/clients/${id}/protocol-mappers/models`, groupsMapper);
  console.log(`client ${CLIENT_ID} : mis à jour (nouveau secret)`);
} else {
  await api('POST', '/clients', {...clientRep, protocolMappers: [groupsMapper]});
  console.log(`client ${CLIENT_ID} : créé`);
}

// Le secret Kubernetes du sidecar, remplacé, puis le pod redémarré pour qu'il le relise.
const cookieSecret = crypto.randomBytes(16).toString('hex');
const manifest = kubectl('create', 'secret', 'generic', K8S_SECRET, '-n', NS,
  `--from-literal=client-secret=${clientSecret}`, `--from-literal=cookie-secret=${cookieSecret}`,
  '--dry-run=client', '-o', 'yaml');
execFileSync('kubectl', ['apply', '-f', '-'], {input: manifest, stdio: ['pipe', 'inherit', 'inherit']});
try {
  kubectl('get', 'deployment', DEPLOYMENT, '-n', NS);
  execFileSync('kubectl', ['rollout', 'restart', `deployment/${DEPLOYMENT}`, '-n', NS], {stdio: 'inherit'});
} catch {
  console.log(`deployment ${DEPLOYMENT} absent : le secret servira au prochain helm upgrade`);
}
