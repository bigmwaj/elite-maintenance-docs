// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import {urlMapFor} from './scripts/locale-urls.mjs';
import {currentSection} from './scripts/protected-sections.mjs';

// Documentation utilisateur d'Elite Maintenance, la plateforme du retraitement hospitalier.
// Charte graphique d'Elite CSP : couleur #AC5055 (le rouge du logo), police Roboto -- les mêmes que
// l'application (frontend/src/styles/_variables.scss, dépôt elite-maintenance), pour qu'on passe de l'une à l'autre sans rupture.

// La langue construite : Docusaurus la passe à chaque construction de locale.
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en';

// Chaque langue a ses propres adresses (le slug de chaque page). Les liens du menu, du pied de page et de
// la page d'accueil s'écrivent avec l'adresse anglaise ; u() la traduit dans la langue construite, et
// refuse une adresse qui ne correspond à aucune page.
const DOC_URLS = urlMapFor(locale);
const u = (enUrl) => {
  const url = DOC_URLS[enUrl];
  if (!url) throw new Error(`docusaurus.config.js : aucune page à l'adresse ${enUrl}`);
  return url;
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Elite Maintenance',
  tagline: 'Built for reprocessing. Ready for maintenance.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // L'adresse publique du site ; à ajuster par installation (valeur Helm ingress.host).
  url: 'https://docs.elite-maintenance.ca',
  baseUrl: '/',

  // La page d'accueil traduit ses liens avec la même table (src/pages/index.js).
  customFields: {docUrls: DOC_URLS},

  organizationName: 'elite-csp',
  projectName: 'elite-maintenance-docs',

  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
    // Les identifiants de titre explicites (### Acteur {#ast}), dont les specs internes se servent pour
    // leurs ancres. Activés par défaut, mais perdus dès que markdown est déclaré ici : à redire.
    mdx1Compat: {headingIds: true},
  },

  // Deux langues, comme l'application : l'anglais, langue par défaut (servi à la racine), et le
  // français (servi sous /fr/). Les pages françaises vivent dans i18n/fr/docusaurus-plugin-content-docs,
  // aux mêmes chemins que docs/ ; les libellés du thème (menu, pied de page, catégories, page d'accueil)
  // dans les autres fichiers JSON de i18n/fr.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en-CA'},
      fr: {label: 'Français', htmlLang: 'fr-CA'},
    },
  },

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
      type: 'text/css',
    },
  ],

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // L'image de partage (Open Graph, carte X) : 1200 x 630, aux couleurs de la charte.
      image: 'img/social-card.png',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Elite Maintenance',
        logo: {
          alt: 'Elite CSP',
          src: 'img/logo-elite-csp.svg',
        },
        items: [
          {type: 'doc', docId: 'intro', position: 'left', label: 'Documentation'},
          {to: u('/docs/category/reprocessing'), position: 'left', label: 'Reprocessing'},
          {to: u('/docs/category/dispatch'), position: 'left', label: 'Dispatch'},
          {to: u('/docs/category/scenarios'), position: 'left', label: 'Scenarios'},
          {to: u('/docs/glossary'), position: 'right', label: 'Glossary'},
          {type: 'localeDropdown', position: 'right'},
          // Connexion, puis Interne / Clients / Partenaires selon le compte (src/components/AccessMenu).
          {type: 'custom-accessMenu', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        logo: {
          alt: 'Elite CSP',
          src: 'img/logo-elite-csp.svg',
          width: 48,
          height: 48,
        },
        links: [
          {
            title: 'At the heart of the hospital',
            items: [
              {label: 'Instrument reprocessing', to: u('/docs/category/reprocessing')},
              {label: 'Dispatch', to: u('/docs/category/dispatch')},
              {label: 'Instruments and stock', to: u('/docs/category/instruments-and-stock')},
            ],
          },
          {
            title: 'By extension',
            items: [
              {label: 'Equipment maintenance', to: u('/docs/category/maintenance')},
              {label: 'Procurement', to: u('/docs/category/procurement')},
              {label: 'Workforce', to: u('/docs/workforce')},
            ],
          },
          {
            title: 'Getting started',
            items: [
              {label: 'Get started', to: u('/docs/category/get-started')},
              {label: 'Commission a facility', to: u('/docs/category/commissioning')},
              {label: 'Glossary', to: u('/docs/glossary')},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Elite CSP Inc. ${locale === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}`,
      },
      mermaid: {
        theme: {light: 'base', dark: 'dark'},
        options: {
          themeVariables: {
            primaryColor: '#ffedec',
            primaryBorderColor: '#ac5055',
            primaryTextColor: '#40000a',
            lineColor: '#7c2b32',
            fontFamily: 'Roboto, Helvetica Neue, Arial, sans-serif',
          },
        },
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

// Une section protégée (ADR-018) : SITE=<id> construit le site de cette section seule -- ses pages sous son
// baseUrl, dans sa langue, sans page d'accueil, sans sitemap, sans rien du site public. Le site public ne
// contient donc rien d'elle ; nginx la sert derrière oauth2-proxy (scripts/protected-sites.mjs).
const SECTION_LABELS = {
  fr: {
    banner: 'Confidentiel',
    publicDocs: 'Documentation publique',
    rights: 'Tous droits réservés. Diffusion restreinte.',
  },
  en: {
    banner: 'Confidential',
    publicDocs: 'Public documentation',
    rights: 'All rights reserved. Restricted distribution.',
  },
};

function protectedConfig(section) {
  const labels = SECTION_LABELS[section.locale];
  return {
    ...config,
    title: `Elite Maintenance — ${section.title}`,
    baseUrl: section.baseUrl,
    // Jamais indexé : <meta name="robots" content="noindex, nofollow"> sur chaque page (et nginx ajoute
    // X-Robots-Tag).
    noIndex: true,
    customFields: {section: {id: section.id, kind: section.kind, code: section.code ?? null}},
    i18n: {
      defaultLocale: section.locale,
      locales: [section.locale],
      // Un dossier qui n'existe pas : les traductions du site public (i18n/fr) ne s'appliquent pas ici. Les
      // libellés du thème restent traduits par Docusaurus lui-même.
      path: 'i18n-protected',
      localeConfigs: {[section.locale]: config.i18n.localeConfigs[section.locale]},
    },
    presets: [
      [
        'classic',
        /** @type {import('@docusaurus/preset-classic').Options} */
        ({
          docs: {
            path: section.sourceDir,
            sidebarPath: './sidebars.js',
            routeBasePath: '/',
            showLastUpdateTime: false,
          },
          blog: false,
          // Pas de src/pages : la page d'accueil et la page d'accès refusé sont celles du site public.
          pages: false,
          sitemap: false,
          theme: {customCss: './src/css/custom.css'},
        }),
      ],
    ],
    themeConfig: {
      ...config.themeConfig,
      announcementBar: {
        id: `confidential-${section.id}`,
        content: `<strong>${labels.banner}</strong> — ${section.title}`,
        isCloseable: false,
      },
      navbar: {
        ...config.themeConfig.navbar,
        items: [
          {type: 'doc', docId: 'index', position: 'left', label: section.title},
          // Des adresses hors du site de la section (le site public, oauth2-proxy) : en HTML brut, puisque
          // Docusaurus ajouterait le baseUrl de la section à un lien to/href.
          {type: 'html', position: 'right', value: `<a class="navbar__item navbar__link" href="${section.locale === 'fr' ? '/fr/docs/' : '/docs/'}">${labels.publicDocs}</a>`},
          // Les autres sections lisibles par le compte, et la déconnexion (src/components/AccessMenu).
          {type: 'custom-accessMenu', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        logo: config.themeConfig.footer.logo,
        copyright: `© ${new Date().getFullYear()} Elite CSP Inc. ${labels.rights}`,
      },
    },
  };
}

const section = currentSection();
export default section ? protectedConfig(section) : config;
