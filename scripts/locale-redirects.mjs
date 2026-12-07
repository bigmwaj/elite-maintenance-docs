// Génère la table de redirections de nginx entre les deux langues : .generated/locale-redirects.conf.
//
// Chaque langue a ses adresses (/docs/reprocessing/notices, /fr/docs/retraitement/avis). Le sélecteur de
// langue de Docusaurus garde le chemin et ne change que le préfixe : il envoie donc de
// /docs/reprocessing/notices vers /fr/docs/reprocessing/notices. La table répond à ces adresses par une
// redirection 301 vers la bonne page :
//
//   /fr/<adresse anglaise>   ->  /fr/<adresse française>    (le passage de l'anglais au français)
//   /<adresse française>     ->  /<adresse anglaise>        (le passage du français à l'anglais, et les
//                                                            anciens liens, du temps où le français
//                                                            était servi à la racine)
//
// Une adresse qui est déjà une vraie page de la langue n'est jamais redirigée. Lancé par `npm run build`
// et par le Dockerfile ; nginx.conf inclut le fichier.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {localeUrls} from './locale-urls.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '.generated', 'locale-redirects.conf');

const pages = localeUrls();
const enUrls = new Set(pages.map((p) => p.en));
const frUrls = new Set(pages.map((p) => `/fr${p.fr}`));

const entries = new Map();
const add = (from, to) => {
  for (const f of from.endsWith('/') ? [from] : [from, `${from}/`]) {
    if (entries.has(f) && entries.get(f) !== to) throw new Error(`${f} redirigé vers deux pages`);
    entries.set(f, to);
  }
};
for (const {en, fr} of pages) {
  if (fr === en) continue;
  if (!frUrls.has(`/fr${en}`)) add(`/fr${en}`, `/fr${fr}`);
  if (!enUrls.has(fr)) add(fr, en);
}

const lines = [...entries].sort().map(([from, to]) => `    ${JSON.stringify(from)} ${JSON.stringify(to)};`);
const conf = `# Généré par scripts/locale-redirects.mjs -- ne pas modifier à la main.
# Une adresse d'une langue -> la même page dans l'autre (voir nginx.conf).
# Les adresses dépassent les 64 octets d'un seau par défaut : nginx refuserait de démarrer.
map_hash_bucket_size 256;
map_hash_max_size 4096;

map $uri $elite_locale_redirect {
    default "";
${lines.join('\n')}
}
`;
fs.mkdirSync(path.dirname(OUT), {recursive: true});
fs.writeFileSync(OUT, conf);
console.log(`[locale-redirects] ${entries.size} redirections écrites dans ${path.relative(ROOT, OUT)}`);
