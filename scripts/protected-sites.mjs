// Les sections protégées de la documentation (ADR-018) : construction, contrôle de fuite, bloc nginx.
//
//   node scripts/protected-sites.mjs build        construit chaque section dans build/<chemin> (après le
//                                                 site public, que `docusaurus build` vide au préalable),
//                                                 vérifie que le site public ne contient rien d'elles, et
//                                                 écrit .generated/protected-locations.conf
//   node scripts/protected-sites.mjs start <id>   sert une section en développement (rechargement à chaud)
//   node scripts/protected-sites.mjs nginx        n'écrit que le bloc nginx
//
// Le bloc nginx : une location par section, fermée par auth_request vers njs (docs-authz.js), qui demande à
// oauth2-proxy les rôles et les groupes de la personne et applique la règle de la section (rôle ET groupe,
// ou internal_users). oauth2-proxy écoute sur 127.0.0.1:4180, à côté de nginx (même pod, ou
// network_mode: service:docs en local) : sans lui, l'autorisation échoue et la section reste fermée.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {protectedSections, ROLES, ROOT} from './protected-sections.mjs';

const BUILD = path.join(ROOT, 'build');
const NGINX_OUT = path.join(ROOT, '.generated', 'protected-locations.conf');
const SECTIONS_OUT = path.join(ROOT, '.generated', 'protected-sections.json');
const DOCUSAURUS = path.join(ROOT, 'node_modules', '@docusaurus', 'core', 'bin', 'docusaurus.mjs');

function docusaurus(args, section) {
  const result = spawnSync(process.execPath, [DOCUSAURUS, ...args], {
    cwd: ROOT,
    stdio: 'inherit',
    env: {...process.env, SITE: section.id},
  });
  if (result.status !== 0) throw new Error(`docusaurus ${args[0]} a échoué pour la section ${section.id}`);
}

function writeNginx(sections) {
  const blocks = sections.map((s) => `
# ${s.title} -- ${s.role ? `rôle ${s.role} et groupe ${s.group}, ou ` : ''}rôle ${ROLES.internal}
location = /_auth/${s.id} {
    internal;
    # La règle de la section, lue par docs-authz.js : vide pour la section interne (internal_users seul).
    set $elite_section_role "${s.role ?? ''}";
    set $elite_section_group "${s.group ?? ''}";
    js_content authz.check;
}

location ^~ ${s.baseUrl} {
    auth_request /_auth/${s.id};
    # Qui lit : le courriel du compte, dans le journal d'accès (user.email, nginx.conf).
    auth_request_set $elite_docs_user $sent_http_x_auth_request_email;
    # 401 : pas de session -> la connexion, qui ramène ici. 403 : pas le bon rôle ou groupe -> accès refusé.
    error_page 401 = @oauth2_sign_in;
    error_page 403 /access-denied;
    # oauth2-proxy injoignable (pas encore déployé, ou en panne) : l'autorisation échoue en 500. La section
    # reste fermée, avec la page d'accès refusé plutôt qu'une erreur brute ; 503 pour que la supervision
    # voie une panne, pas un refus.
    error_page 500 502 503 504 =503 /access-denied;
    # Ni cache partagé, ni indexation, ni copie dans un cache de navigateur après la déconnexion.
    include /etc/nginx/snippets/security-headers.conf;
    add_header Cache-Control "private, no-store" always;
    add_header X-Robots-Tag "noindex, nofollow" always;
    try_files $uri $uri/index.html $uri.html =404;
    error_page 404 ${s.baseUrl}404.html;
}
`).join('');
  const conf = `# Généré par scripts/protected-sites.mjs à partir de protected/sections.json -- ne pas modifier à la main.
# Inclus dans le server de nginx.conf. ^~ : les locations regex du site public (/assets/) ne passent
# jamais devant une section protégée.
${blocks}`;
  fs.mkdirSync(path.dirname(NGINX_OUT), {recursive: true});
  fs.writeFileSync(NGINX_OUT, conf);
  console.log(`[protected] bloc nginx de ${sections.length} section(s) écrit dans ${path.relative(ROOT, NGINX_OUT)}`);
  // La liste lue par /_elite/session (docs-authz.js) pour le menu d'accès de l'en-tête. Hors de build/ :
  // l'image la copie à côté du script njs, jamais dans le site public.
  const list = sections.map(({id, kind, code, title, baseUrl, role, group}) => ({id, kind, code: code ?? null, title, baseUrl, role, group}));
  fs.writeFileSync(SECTIONS_OUT, `${JSON.stringify(list, null, 2)}\n`);
  console.log(`[protected] liste des sections écrite dans ${path.relative(ROOT, SECTIONS_OUT)}`);
}

// Le site public ne doit rien contenir d'une section : ni ses fichiers sources (Docusaurus écrit
// @site/protected/... dans ses fichiers JS), ni son titre.
function checkNoLeak(sections) {
  const protectedDirs = new Set(sections.map((s) => path.join(BUILD, ...s.path.split('/'))));
  const needles = ['@site/protected', 'protected/sections.json', ...sections.map((s) => s.title)];
  const leaks = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!protectedDirs.has(full)) walk(full);
      } else if (/\.(html|js|json|xml|txt|css)$/.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf8');
        for (const needle of needles) if (text.includes(needle)) leaks.push(`${path.relative(ROOT, full)} : « ${needle} »`);
      }
    }
  };
  walk(BUILD);
  if (leaks.length) throw new Error(`Le site public contient des sections protégées :\n  ${leaks.join('\n  ')}`);
  console.log('[protected] site public vérifié : aucune section protégée');
}

const [command, id] = process.argv.slice(2);
const sections = protectedSections();

if (command === 'build') {
  if (!fs.existsSync(path.join(BUILD, 'index.html'))) throw new Error('Construisez d\'abord le site public (docusaurus build)');
  for (const section of sections) {
    const out = path.join(BUILD, ...section.path.split('/'));
    console.log(`[protected] construction de ${section.id} dans ${path.relative(ROOT, out)}`);
    docusaurus(['build', '--out-dir', out], section);
  }
  checkNoLeak(sections);
  writeNginx(sections);
} else if (command === 'start') {
  const section = sections.find((s) => s.id === id);
  if (!section) throw new Error(`Section inconnue « ${id ?? ''} » ; sections : ${sections.map((s) => s.id).join(', ')}`);
  docusaurus(['start', '--port', process.env.PORT ?? '3001', ...process.argv.slice(4)], section);
} else if (command === 'nginx') {
  writeNginx(sections);
} else {
  console.error('Usage : node scripts/protected-sites.mjs build | start <id> | nginx');
  process.exit(1);
}
