// Les comptes de test des sections protégées (ADR-018) dans le realm elite-csp du Keycloak du dev.
//
//   node scripts/keycloak-dev-users.mjs
//
// Les mêmes comptes que le banc local (keycloak/elite-csp-realm.json), mot de passe = nom d'utilisateur :
// DEV SEULEMENT, jamais sur le Keycloak de test ou de production. Le script peut être relancé : il crée ce
// qui manque et remet les mots de passe. Il suppose que le realm a déjà les rôles internal_users,
// client_users, partner_users et les groupes /clients/CL01, /partners/PTN01.
//
// Le Keycloak du dev est joint sur http://localhost:8180 ; le compte d'administration est lu dans le secret
// Kubernetes keycloak-server-admin (namespace auth-server), sans être affiché.
import {execFileSync} from 'node:child_process';

const KC = 'http://localhost:8180';
const REALM = 'elite-csp';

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

// Les trois premiers sont admis ; les trois autres vérifient les refus (groupe sans rôle, rôle dans le
// groupe d'un autre type, ni l'un ni l'autre).
const USERS = [
  {username: 'interne', firstName: 'Équipe', lastName: 'Interne', roles: ['internal_users'], groups: []},
  {username: 'cl01', firstName: 'Client', lastName: 'CL01', roles: ['client_users'], groups: ['/clients/CL01']},
  {username: 'ptn01', firstName: 'Partenaire', lastName: 'PTN01', roles: ['partner_users'], groups: ['/partners/PTN01']},
  {username: 'cl01sanstype', firstName: 'Client sans type', lastName: 'CL01', roles: [], groups: ['/clients/CL01']},
  {username: 'ptn01groupecl01', firstName: 'Partenaire', lastName: 'dans CL01', roles: ['partner_users'], groups: ['/clients/CL01']},
  {username: 'sansacces', firstName: 'Sans', lastName: 'Accès', roles: [], groups: []},
];

const groupId = async (groupPath) => (await api('GET', `/group-by-path${groupPath}`)).json.id;
const findUser = async (username) => (await api('GET', `/users?username=${username}&exact=true`)).json;

for (const u of USERS) {
  let found = await findUser(u.username);
  if (!found.length) {
    await api('POST', '/users', {
      username: u.username, email: `${u.username}@docs.test`, emailVerified: true, enabled: true,
      firstName: u.firstName, lastName: u.lastName, requiredActions: [],
    });
    found = await findUser(u.username);
  }
  const id = found[0].id;
  await api('PUT', `/users/${id}/reset-password`, {type: 'password', value: u.username, temporary: false});
  if (u.roles.length) {
    const roles = await Promise.all(u.roles.map(async (r) => (await api('GET', `/roles/${r}`)).json));
    await api('POST', `/users/${id}/role-mappings/realm`, roles);
  }
  for (const g of u.groups) await api('PUT', `/users/${id}/groups/${await groupId(g)}`);

  const roles = (await api('GET', `/users/${id}/role-mappings/realm`)).json.map((r) => r.name).filter((n) => n.endsWith('_users'));
  const groups = (await api('GET', `/users/${id}/groups`)).json.map((g) => g.path);
  console.log(`${u.username} : rôles [${roles.join(', ')}], groupes [${groups.join(', ')}]`);
}
