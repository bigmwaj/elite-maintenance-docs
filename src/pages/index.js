import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ShareButtons from '@site/src/components/ShareButtons';

import styles from './index.module.css';

// L'hôpital au centre : le retraitement d'abord, ce qui le sert ensuite, le reste par extension.
// Chaque texte passe par translate() : l'anglais, langue par défaut, est le message par défaut ; le
// français vit dans i18n/fr/code.json (npm run write-translations -- --locale fr ajoute les nouveaux
// identifiants).
const CORE = [
  {
    title: translate({id: 'home.core.reprocessing.title', message: 'Reprocessing'}),
    to: '/docs/category/reprocessing',
    text: translate({
      id: 'home.core.reprocessing.text',
      message: 'From the operating room’s notices to reprocessing orders, from soaking and washing routines to follow-up tasks: every instrument traced, from collection to release.',
    }),
  },
  {
    title: translate({id: 'home.core.dispatch.title', message: 'Dispatch'}),
    to: '/docs/category/dispatch',
    text: translate({
      id: 'home.core.dispatch.text',
      message: 'Requests from the operating rooms and care units, reservations, the preparation and delivery of kits, tools and consumables — and their return.',
    }),
  },
  {
    title: translate({id: 'home.core.stock.title', message: 'Instruments and stock'}),
    to: '/docs/category/instruments-and-stock',
    text: translate({
      id: 'home.core.stock.text',
      message: 'The catalogue, the store rooms and their bins, the tools, the kits and their containers, and the stock that follows them at every movement.',
    }),
  },
];

const EXTENSIONS = [
  {
    title: translate({id: 'home.extension.maintenance.title', message: 'Equipment maintenance'}),
    to: '/docs/category/maintenance',
    text: translate({
      id: 'home.extension.maintenance.text',
      message: 'Washer-disinfectors, sterilizers, biomedical devices: work orders and preventive maintenance.',
    }),
  },
  {
    title: translate({id: 'home.extension.procurement.title', message: 'Procurement'}),
    to: '/docs/category/procurement',
    text: translate({
      id: 'home.extension.procurement.text',
      message: 'Purchase requests, purchase orders, receptions that feed the stock, invoices.',
    }),
  },
  {
    title: translate({id: 'home.extension.workforce.title', message: 'Workforce'}),
    to: '/docs/workforce',
    text: translate({
      id: 'home.extension.workforce.text',
      message: 'The staff, their teams, their qualifications and certifications, their schedules.',
    }),
  },
];

const START = [
  {label: translate({id: 'home.start.discover', message: 'Discover the platform'}), to: '/docs/discover/overview'},
  {label: translate({id: 'home.start.getStarted', message: 'Get started'}), to: '/docs/category/get-started'},
  {label: translate({id: 'home.start.commission', message: 'Commission a facility'}), to: '/docs/commissioning/approach'},
  {label: translate({id: 'home.start.scenarios', message: 'Step-by-step scenarios'}), to: '/docs/category/scenarios'},
  {label: translate({id: 'home.start.faq', message: 'Frequently asked questions'}), to: '/docs/faq'},
];

// Les liens s'écrivent avec l'adresse anglaise ; la table de docusaurus.config.js (customFields.docUrls)
// donne celle de la langue affichée.
function useDocUrl() {
  const {siteConfig} = useDocusaurusContext();
  const urls = siteConfig.customFields.docUrls;
  return (enUrl) => urls[enUrl] ?? enUrl;
}

function Card({title, to, text, accent}) {
  const docUrl = useDocUrl();
  return (
    <Link to={docUrl(to)} className={accent ? `${styles.card} ${styles.cardCore}` : styles.card}>
      <Heading as="h3" className={styles.cardTitle}>{title}</Heading>
      <p className={styles.cardText}>{text}</p>
      <span className={styles.cardMore}>
        <Translate id="home.card.more">Read the documentation →</Translate>
      </span>
    </Link>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const logo = useBaseUrl('/img/logo-elite-csp.svg');
  const docUrl = useDocUrl();
  // L'adresse de l'accueil dans la langue construite (/ ou /fr/), pour « Partager cette page ».
  const homeUrl = useBaseUrl('/');
  const metaTitle = translate({id: 'home.meta.title', message: 'The hospital reprocessing platform'});
  return (
    <Layout
      title={metaTitle}
      description={translate({
        id: 'home.meta.description',
        message: 'Documentation of Elite Maintenance, the hospital reprocessing platform: instrument reprocessing, dispatch, stock, and by extension maintenance.',
      })}>
      <header className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <img src={logo} alt="Elite CSP" className={styles.heroLogo} width="120" height="120" />
          <div>
            <p className={styles.heroKicker}>
              <Translate id="home.hero.kicker">Documentation</Translate>
            </p>
            <Heading as="h1" className={styles.heroTitle}>{siteConfig.title}</Heading>
            <p className={styles.heroTagline}>
              <Translate id="home.hero.tagline">Built for reprocessing. Ready for maintenance.</Translate>
            </p>
            <p className={styles.heroText}>
              <Translate id="home.hero.text">The platform that tracks the hospital’s surgical instruments and kits, from the operating room to the reprocessing unit, and back to the operating room.</Translate>
            </p>
            <div className={styles.heroButtons}>
              <Link className="button button--secondary button--lg" to="/docs/">
                <Translate id="home.hero.start">Get started</Translate>
              </Link>
              <Link className={`button button--outline button--lg ${styles.heroGhost}`} to={docUrl('/docs/reprocessing/overview')}>
                <Translate id="home.hero.overview">Reprocessing at a glance</Translate>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="container margin-vert--lg">
          <Heading as="h2" className={styles.sectionTitle}>
            <Translate id="home.section.core">At the heart of the hospital</Translate>
          </Heading>
          <div className={styles.grid}>
            {CORE.map((card) => (
              <Card key={card.to} {...card} accent />
            ))}
          </div>
        </section>

        <section className="container margin-vert--lg">
          <Heading as="h2" className={styles.sectionTitle}>
            <Translate id="home.section.extension">By extension</Translate>
          </Heading>
          <div className={styles.grid}>
            {EXTENSIONS.map((card) => (
              <Card key={card.to} {...card} />
            ))}
          </div>
        </section>

        <section className={styles.startBand}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              <Translate id="home.section.start">Getting started</Translate>
            </Heading>
            <ul className={styles.startList}>
              {START.map((item) => (
                <li key={item.to}>
                  <Link to={docUrl(item.to)}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="container margin-bottom--xl">
          <ShareButtons path={homeUrl} title={`${siteConfig.title} — ${metaTitle}`} />
        </div>
      </main>
    </Layout>
  );
}
