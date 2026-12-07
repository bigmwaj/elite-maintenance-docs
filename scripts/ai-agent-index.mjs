// Écrit build/ai-agent-index.json : l'index de la documentation que lit l'assistant IA (ADR-017, 7).
//
// Une entrée par page et par langue, lue dans le site construit (build/docs/** et build/fr/docs/**) plutôt que
// dans les sources, pour que les chemins et les ancres soient exactement ceux que le navigateur ouvre :
//
//   { "lang": "en", "path": "/docs/maintenance/work-orders", "title": "Work orders",
//     "description": "...", "sections": [{ "title": "Close a work order", "anchor": "close-a-work-order" }],
//     "text": "le texte de la page, réduit" }
//
// L'assistant construit chaque lien à partir de son adresse configurée (elite.ai-agent.docs.base-url) et de ces
// chemins ; le modèle n'écrit jamais d'URL. Lancé par `npm run build`, après Docusaurus.
//
// C'est un contrat avec la plateforme (dépôt elite-maintenance, ai-agent-service, DocsIndex) : son format est
// décrit dans contracts/README.md, porte une version (SCHEMA_VERSION) et est vérifié par
// scripts/check-ai-agent-index.mjs à chaque construction.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = path.join(ROOT, 'build');
const OUT = path.join(BUILD, 'ai-agent-index.json');
const MAX_TEXT = 4000;
// La version du format, que l'assistant vérifie : la changer est une rupture du contrat (contracts/README.md).
const SCHEMA_VERSION = 1;

const LOCALES = [
  {lang: 'en', dir: path.join(BUILD, 'docs'), prefix: '/docs'},
  {lang: 'fr', dir: path.join(BUILD, 'fr', 'docs'), prefix: '/fr/docs'},
];

const decode = (text) => text
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/​/g, '');

const stripTags = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

const attribute = (tag, name) => {
  const match = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? decode(match[1] ?? match[2] ?? match[3] ?? '') : null;
};

function page(file, locale) {
  const html = fs.readFileSync(file, 'utf8');
  const article = html.match(/<article[\s\S]*?<\/article>/i)?.[0];
  if (!article) return null;
  const relative = path.relative(locale.dir, path.dirname(file)).split(path.sep).join('/');
  const pagePath = relative ? `${locale.prefix}/${relative}` : `${locale.prefix}/`;
  const title = stripTags(article.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '')
    || decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').split(' | ')[0]);
  const descriptionTag = html.match(/<meta[^>]*\bname=(?:"description"|description)[^>]*>/i)?.[0];
  const sections = [...article.matchAll(/<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi)]
    .map(([, , attrs, inner]) => ({title: stripTags(inner), anchor: attribute(`<x ${attrs}>`, 'id')}))
    .filter((s) => s.title && s.anchor);
  const text = stripTags(article);
  return {
    lang: locale.lang,
    path: pagePath,
    title,
    description: descriptionTag ? attribute(descriptionTag, 'content') : null,
    sections,
    text: text.length > MAX_TEXT ? `${text.slice(0, MAX_TEXT)}…` : text,
  };
}

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name === 'index.html') files.push(full);
  }
  return files;
}

const pages = [];
for (const locale of LOCALES) {
  for (const file of walk(locale.dir).sort()) {
    // The category pages (generated lists of links) say nothing a search should find.
    if (file.includes(`${path.sep}category${path.sep}`)) continue;
    const entry = page(file, locale);
    if (entry) pages.push(entry);
  }
}
if (pages.length === 0) throw new Error(`No documentation page found under ${BUILD}: run docusaurus build first`);

fs.writeFileSync(OUT, `${JSON.stringify({schemaVersion: SCHEMA_VERSION, generatedAt: new Date().toISOString(), pages}, null, 1)}\n`);
console.log(`ai-agent-index.json: ${pages.length} page(s)`);
