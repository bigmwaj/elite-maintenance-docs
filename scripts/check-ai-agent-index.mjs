// Vérifie le contrat de l'index de l'assistant IA (contracts/README.md) : le fichier de référence
// contracts/ai-agent-index.json, puis l'index que la construction vient d'écrire (build/ai-agent-index.json).
//
// Le fichier de référence est le même, octet pour octet, que celui que lit le test de la plateforme
// (dépôt elite-maintenance, backend/ai-agent-service/src/test/resources/contracts/ai-agent-index.json) : la
// plateforme vérifie qu'elle sait le lire, ce dépôt-ci vérifie que ce qu'il publie a la même forme.
//
//   node scripts/check-ai-agent-index.mjs            le fichier de référence et build/ai-agent-index.json
//   node scripts/check-ai-agent-index.mjs --contract le fichier de référence seul (sans construction)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTRACT = path.join(ROOT, 'contracts', 'ai-agent-index.json');
const BUILT = path.join(ROOT, 'build', 'ai-agent-index.json');
const SCHEMA_VERSION = 1;
const LANGS = {en: '/docs/', fr: '/fr/docs/'};

function check(file, {built}) {
  const problems = [];
  const fail = (message) => problems.push(message);
  let index;
  try {
    index = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${path.relative(ROOT, file)}: unreadable (${error.message})`);
  }
  if (index?.schemaVersion !== SCHEMA_VERSION) fail(`schemaVersion is ${index?.schemaVersion}, expected ${SCHEMA_VERSION}`);
  if (typeof index?.generatedAt !== 'string' || Number.isNaN(Date.parse(index.generatedAt))) fail('generatedAt is not an ISO date');
  if (!Array.isArray(index?.pages) || index.pages.length === 0) fail('pages is not a non-empty array');
  for (const [i, page] of (Array.isArray(index?.pages) ? index.pages : []).entries()) {
    const at = `pages[${i}] (${page?.path})`;
    if (!(page?.lang in LANGS)) fail(`${at}: lang "${page?.lang}" is not en or fr`);
    else if (typeof page.path !== 'string' || !page.path.startsWith(LANGS[page.lang])) fail(`${at}: path does not start with ${LANGS[page.lang]}`);
    if (typeof page?.title !== 'string' || !page.title.trim()) fail(`${at}: no title`);
    if (page?.description !== null && typeof page?.description !== 'string') fail(`${at}: description is neither text nor null`);
    if (typeof page?.text !== 'string') fail(`${at}: text is not text`);
    if (!Array.isArray(page?.sections)) fail(`${at}: sections is not an array`);
    for (const [j, section] of (Array.isArray(page?.sections) ? page.sections : []).entries()) {
      if (typeof section?.title !== 'string' || !section.title.trim()) fail(`${at}: sections[${j}] has no title`);
      if (typeof section?.anchor !== 'string' || !/^[^\s#]+$/.test(section.anchor)) fail(`${at}: sections[${j}] anchor "${section?.anchor}" is empty or holds a space or a #`);
    }
  }
  // The platform links every answer to the documentation's home in the user's language (DocsIndex.home):
  // the site must publish both.
  if (built) {
    for (const home of Object.values(LANGS)) {
      if (!index.pages?.some((page) => page.path === home)) fail(`no page at ${home}, which the platform links to`);
    }
  }
  if (problems.length) {
    throw new Error(`${path.relative(ROOT, file)} breaks the AI index contract (contracts/README.md):\n - ${problems.join('\n - ')}`);
  }
  console.log(`[contract] ${path.relative(ROOT, file)}: ${index.pages.length} page(s), schemaVersion ${SCHEMA_VERSION}`);
}

check(CONTRACT, {built: false});
if (!process.argv.includes('--contract')) check(BUILT, {built: true});
