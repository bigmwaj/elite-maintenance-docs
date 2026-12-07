// Le contrôle d'accès des sections protégées (ADR-018, décision révisée), exécuté par nginx (njs).
//
// Chaque section est fermée par `auth_request /_auth/<id>`, dont la location appelle check() avec la règle
// de la section ($elite_section_role, $elite_section_group, écrits par scripts/protected-sites.mjs).
// check() demande à oauth2-proxy (127.0.0.1:4180) qui est connecté, puis applique la règle :
//
//   rôle internal_users                          -> admis partout (l'équipe interne)
//   rôle de la section ET groupe de la section   -> admis (client_users + /clients/CL01, etc.)
//   sinon                                        -> 403, la page « Accès refusé »
//
// oauth2-proxy (fournisseur keycloak-oidc) donne les groupes du jeton (claim groups, chemins complets) et
// les rôles du realm préfixés de « role: », tous dans l'en-tête X-Auth-Request-Groups. Pourquoi njs : nginx
// n'a qu'un auth_request par location, oauth2-proxy ne sait que « l'un des groupes », et un `if` de nginx
// s'évalue avant l'auth_request : seul un script peut exiger un rôle ET un groupe.

const OAUTH2_PROXY_AUTH = 'http://127.0.0.1:4180/oauth2/auth';
const INTERNAL_ROLE = 'internal_users';

async function check(r) {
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
    // oauth2-proxy injoignable : 500, que la section transforme en « Accès refusé » (503).
    r.error(`docs-authz: oauth2-proxy injoignable (${e})`);
    r.return(500);
    return;
  }

  // 401 : pas de session (la section envoie à la connexion). Toute autre réponse d'erreur : une panne.
  if (reply.status === 401 || reply.status === 403) {
    r.return(reply.status);
    return;
  }
  if (reply.status < 200 || reply.status >= 300) {
    r.error(`docs-authz: réponse inattendue d'oauth2-proxy (${reply.status})`);
    r.return(500);
    return;
  }

  const groups = (reply.headers.get('X-Auth-Request-Groups') || '').split(',').map((g) => g.trim());
  const has = (g) => groups.indexOf(g) !== -1;
  const role = r.variables.elite_section_role;
  const group = r.variables.elite_section_group;

  const allowed = has(`role:${INTERNAL_ROLE}`) || (role !== '' && group !== '' && has(`role:${role}`) && has(group));

  // Qui lit : repris par auth_request_set dans le journal d'accès (user.email).
  const email = reply.headers.get('X-Auth-Request-Email');
  if (email) r.headersOut['X-Auth-Request-Email'] = email;

  r.return(allowed ? 204 : 403);
}

export default {check};
