// Les sections protégées de la documentation (ADR-018), lues dans protected/sections.json.
//
// Une section est un site Docusaurus à part : le site public ne contient rien d'elle (ni page, ni titre, ni
// fichier JS), puisque Docusaurus met le contenu de chaque page dans des fichiers /assets/js publics et les
// titres de toutes les pages dans le menu de chaque page. Chaque section est donc construite seule, dans
// build/<chemin>, et nginx la sert derrière oauth2-proxy, qui n'admet que les groupes Keycloak listés ici.
//
//   internal            -> /internal/          groupe /internal
//   client CL01         -> /clients/cl01/      groupes /clients/CL01 et /internal
//   partner PTN01       -> /partners/ptn01/    groupes /partners/PTN01 et /internal
//
// Utilisé par docusaurus.config.js (SITE=<id>) et scripts/protected-sites.mjs (construction, nginx).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'protected', 'sections.json');

// L'équipe interne lit toutes les sections.
export const INTERNAL_GROUP = '/internal';

const KINDS = {
  internal: () => ({id: 'internal', path: 'internal', groups: [INTERNAL_GROUP]}),
  client: (code) => ({id: `client-${code.toLowerCase()}`, path: `clients/${code.toLowerCase()}`,
    groups: [`/clients/${code}`, INTERNAL_GROUP]}),
  partner: (code) => ({id: `partner-${code.toLowerCase()}`, path: `partners/${code.toLowerCase()}`,
    groups: [`/partners/${code}`, INTERNAL_GROUP]}),
};

/** Les sections, chacune avec son id, son chemin, son baseUrl, son dossier source et ses groupes. */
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
