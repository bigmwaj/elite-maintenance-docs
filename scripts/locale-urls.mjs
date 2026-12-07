// Les adresses de chaque page dans les deux langues, lues dans le front matter des pages : la seule
// source de vérité est le `slug` de chaque fichier (docs/ pour l'anglais, langue par défaut,
// i18n/fr/... pour le français).
//
// Utilisé par docusaurus.config.js (les liens du menu, du pied de page et de la page d'accueil pointent
// vers l'adresse de la langue construite) et par scripts/locale-redirects.mjs (la table de redirections
// de nginx, qui envoie une adresse d'une langue vers son équivalent dans l'autre).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EN_DIR = path.join(ROOT, 'docs');
const FR_DIR = path.join(ROOT, 'i18n', 'fr', 'docusaurus-plugin-content-docs', 'current');
// routeBasePath du plugin docs (docusaurus.config.js).
const DOCS_BASE = '/docs';

function markdownFiles(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return markdownFiles(p);
    return /\.mdx?$/.test(e.name) ? [p] : [];
  });
}

function slugOf(file) {
  const fm = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const line = fm?.[1].split(/\r?\n/).find((l) => /^slug:/.test(l));
  return line ? line.replace(/^slug:\s*/, '').replace(/^["']|["']$/g, '').trim() : null;
}

// L'adresse que Docusaurus donne à une page : son slug absolu, sinon son chemin de fichier.
function urlOf(file, relPath) {
  const slug = slugOf(file);
  if (slug) {
    if (!slug.startsWith('/')) throw new Error(`${file}: slug relatif non pris en charge (${slug})`);
    return slug === '/' ? `${DOCS_BASE}/` : DOCS_BASE + slug;
  }
  const noExt = relPath.replace(/\.mdx?$/, '').split(path.sep).join('/');
  return `${DOCS_BASE}/${noExt.replace(/(^|\/)index$/, '$1')}`;
}

/** Une entrée par page : { file, en, fr } -- `fr` vaut `en` pour une page non traduite. */
export function localeUrls() {
  return markdownFiles(EN_DIR).map((file) => {
    const rel = path.relative(EN_DIR, file);
    const frFile = path.join(FR_DIR, rel);
    const en = urlOf(file, rel);
    const fr = fs.existsSync(frFile) ? urlOf(frFile, rel) : en;
    return {file: rel.split(path.sep).join('/'), en, fr};
  });
}

/** Adresse anglaise → adresse dans `locale` (sans le préfixe /fr/, que Docusaurus ajoute). */
export function urlMapFor(locale) {
  return Object.fromEntries(localeUrls().map(({en, fr}) => [en, locale === 'fr' ? fr : en]));
}
