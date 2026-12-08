// Le contrôle d'accès des sections protégées (ADR-018, décision révisée), exécuté par nginx (njs).
//
// check() : chaque section est fermée par `auth_request /_auth/<id>`, dont la location appelle check() avec
// la règle de la section ($elite_section_role, $elite_section_group, écrits par scripts/protected-sites.mjs).
// check() demande à oauth2-proxy (127.0.0.1:4180) qui est connecté, puis applique la règle :
//
//   rôle internal_users                          -> admis partout (l'équipe interne)
//   rôle de la section ET groupe de la section   -> admis (client_users + /clients/CL01, etc.)
//   sinon                                        -> 403, la page « Accès refusé »
//
// session() : GET /_elite/session, lu par le menu d'accès de l'en-tête (src/components/AccessMenu). Rend
// la personne connectée et les seules sections qu'elle peut lire, d'après la même règle, ou 401 sans
// session. La liste des sections (/etc/nginx/njs/protected-sections.json, générée à la construction) reste
// hors du site public : un client ne voit jamais le nom d'un autre.
//
// oauth2-proxy (fournisseur keycloak-oidc) donne les groupes du jeton (claim groups, chemins complets) et
// les rôles du realm préfixés de « role: », tous dans l'en-tête X-Auth-Request-Groups. Pourquoi njs : nginx
// n'a qu'un auth_request par location, oauth2-proxy ne sait que « l'un des groupes », et un `if` de nginx
// s'évalue avant l'auth_request : seul un script peut exiger un rôle ET un groupe.

import fs from 'fs';

const OAUTH2_PROXY_AUTH = 'http://127.0.0.1:4180/oauth2/auth';
const SECTIONS_FILE = '/etc/nginx/njs/protected-sections.json';
const INTERNAL_ROLE = 'internal_users';

// Qui est connecté, selon oauth2-proxy : {status} pour 401/403/panne, sinon {status: 200, groups, email, user}.
async function whoIs(r) {
  let reply;
  try {
    reply = await ngx.fetch(OAUTH2_PROXY_AUTH, {
      headers: {
        Cookie: r.headersIn.Cookie || '',
        'X-Forwarded-Host': r.headersIn.Host || '',
        'X-Forwarded-Uri': r.variables.request_uri,
        'X-Forwarded-Proto': r.variables.scheme,
      },
    });
  } catch (e) {
    r.error(`docs-authz: oauth2-proxy injoignable (${e})`);
    return {status: 500};
  }
  // 401 : pas de session. 403 : refusé par oauth2-proxy lui-même. Toute autre réponse d'erreur : une panne.
  if (reply.status === 401 || reply.status === 403) return {status: reply.status};
  if (reply.status < 200 || reply.status >= 300) {
    r.error(`docs-authz: réponse inattendue d'oauth2-proxy (${reply.status})`);
    return {status: 500};
  }
  const groups = (reply.headers.get('X-Auth-Request-Groups') || '').split(',').map((g) => g.trim()).filter(Boolean);
  return {
    status: 200,
    groups,
    email: reply.headers.get('X-Auth-Request-Email') || '',
    user: reply.headers.get('X-Auth-Request-Preferred-Username') || reply.headers.get('X-Auth-Request-User') || '',
  };
}

// La règle d'une section : internal_users partout ; sinon le rôle ET le groupe de la section.
function allows(groups, role, group) {
  const has = (g) => groups.indexOf(g) !== -1;
  return has(`role:${INTERNAL_ROLE}`) || (!!role && !!group && has(`role:${role}`) && has(group));
}

async function check(r) {
  const who = await whoIs(r);
  // Une panne : 500, que la section transforme en « Accès refusé » (503).
  if (who.status !== 200) {
    r.return(who.status);
    return;
  }
  // Qui lit : repris par auth_request_set dans le journal d'accès (user.email).
  if (who.email) r.headersOut['X-Auth-Request-Email'] = who.email;
  r.return(allows(who.groups, r.variables.elite_section_role, r.variables.elite_section_group) ? 204 : 403);
}

function json(r, status, body) {
  r.headersOut['Content-Type'] = 'application/json; charset=utf-8';
  r.headersOut['Cache-Control'] = 'private, no-store';
  r.return(status, JSON.stringify(body));
}

async function session(r) {
  const who = await whoIs(r);
  if (who.status === 401) {
    json(r, 401, {authenticated: false});
    return;
  }
  if (who.status !== 200) {
    json(r, 503, {error: 'unavailable'});
    return;
  }
  let sections = [];
  try {
    sections = JSON.parse(fs.readFileSync(SECTIONS_FILE, 'utf8'));
  } catch (e) {
    r.error(`docs-authz: ${SECTIONS_FILE} illisible (${e})`);
  }
  json(r, 200, {
    authenticated: true,
    user: who.user || who.email,
    email: who.email,
    sections: sections
      .filter((s) => allows(who.groups, s.role, s.group))
      .map((s) => ({kind: s.kind, code: s.code || null, title: s.title, url: s.baseUrl})),
  });
}

export default {check, session};
