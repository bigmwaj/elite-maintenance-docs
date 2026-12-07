// Les sections protégées de la documentation (ADR-018), lues dans protected/sections.json.
//
// Une section est un site Docusaurus à part : le site public ne contient rien d'elle (ni page, ni titre, ni
// fichier JS), puisque Docusaurus met le contenu de chaque page dans des fichiers /assets/js publics et les
// titres de toutes les pages dans le menu de chaque page. Chaque section est donc construite seule, dans
// build/<chemin>, et nginx la sert derrière oauth2-proxy et le realm Keycloak elite-csp.
//
// Qui lit quoi (ADR-018, décision révisée) : le TYPE de la personne est un rôle du realm, l'organisation
// (le client ou le partenaire) est un groupe. Il faut les deux, sauf pour l'équipe interne, qui lit tout.
//
//   internal            -> /internal/          rôle internal_users
//   client CL01         -> /clients/cl01/      rôle client_users ET groupe /clients/CL01, ou internal_users
//   partner PTN01       -> /partners/ptn01/    rôle partner_users ET groupe /partners/PTN01, ou internal_users
//
// Utilisé par docusaurus.config.js (SITE=<id>) et scripts/protected-sites.mjs (construction, nginx).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'protected', 'sections.json');

// Les rôles du realm elite-csp qui portent le type de la personne. L'équipe interne lit toutes les sections.
export const ROLES = {internal: 'internal_users', client: 'client_users', partner: 'partner_users'};

// role et group : ce qu'il faut, en plus d'internal_users qui suffit partout. null pour la section interne.
const KINDS = {
  internal: () => ({id: 'internal', path: 'internal', role: null, group: null}),
  client: (code) => ({id: `client-${code.toLowerCase()}`, path: `clients/${code.toLowerCase()}`,
    role: ROLES.client, group: `/clients/${code}`}),
  partner: (code) => ({id: `partner-${code.toLowerCase()}`, path: `partners/${code.toLowerCase()}`,
    role: ROLES.partner, group: `/partners/${code}`}),
};

/** Les sections, chacune avec son id, son chemin, son baseUrl, son dossier source, son rôle et son groupe. */
export function protectedSections() {
  const {sections} = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  // La section interne existe toujours : c'est elle qui déclare la variable $elite_docs_user de nginx.
  if (!sections.some((s) => s.kind === 'internal')) throw new Error('protected/sections.json : la section interne manque');
  const seen = new Set();
  return sections.map((s) => {
    const kind = KINDS[s.kind];
    if (!kind) throw new Error(`protected/sections.json : type inconnu « ${s.kind} »`);
    if (s.kind === 'internal' ? s.code : !/^[A-Z0-9][A-Z0-9-]*$/.test(s.code ?? '')) {
      throw new Error(`protected/sections.json : code invalide pour ${s.kind} (« ${s.code ?? ''} »)`);
    }
    if (!['fr', 'en'].includes(s.locale)) throw new Error(`protected/sections.json : langue invalide (« ${s.locale} »)`);
    const derived = kind(s.code);
    if (seen.has(derived.id)) throw new Error(`protected/sections.json : section ${derived.id} déclarée deux fois`);
    seen.add(derived.id);
    const sourceDir = path.join('protected', ...derived.path.split('/'));
    if (!fs.existsSync(path.join(ROOT, sourceDir, 'index.md'))) {
      throw new Error(`protected/sections.json : ${sourceDir}/index.md manquant pour la section ${derived.id}`);
    }
    return {...s, ...derived, baseUrl: `/${derived.path}/`, sourceDir};
  });
}

/** La section construite (SITE=<id>), ou null pour le site public. */
export function currentSection() {
  const id = process.env.SITE;
  if (!id || id === 'public') return null;
  const section = protectedSections().find((s) => s.id === id);
  if (!section) throw new Error(`SITE=${id} : aucune section de ce nom dans protected/sections.json`);
  return section;
}
