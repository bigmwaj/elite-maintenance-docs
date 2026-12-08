import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

// La page que nginx sert quand une section protégée refuse le compte connecté (ADR-018) : la session existe,
// mais le compte n'a pas le groupe de la section. Publique, et dans les deux langues à la fois : nginx la sert
// à la place de la section, quelle que soit sa langue. « Changer de compte » ferme la session (oauth2-proxy,
// puis Keycloak) et revient à l'accueil.
//
// nginx la sert sous l'adresse demandée (/internal/…), avec le statut 403 ou 503. Docusaurus, qui ne connaît
// pas cette adresse, afficherait « Page introuvable » en prenant la main dans le navigateur : le script
// ci-dessous, exécuté pendant la lecture de la page, avant celui de Docusaurus, ramène l'adresse affichée à
// /access-denied. Le statut et l'URL demandée restent ceux du journal de nginx.
// (/fr/access-denied, la page servie en français, garde son adresse.)
const KEEP_ROUTE = `if (!/\\/access-denied\\/?$/.test(location.pathname)) history.replaceState(null, '', '/access-denied');`;

export default function AccessDenied() {
  return (
    <Layout title="Accès refusé — Access denied" noFooter={false}>
      <Head>
        <script>{KEEP_ROUTE}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">Accès refusé</Heading>
        <p>
          Votre compte n'a pas accès à cette section de la documentation. Si vous pensez qu'il le devrait,
          adressez-vous à votre contact chez Elite CSP.
        </p>
        <Heading as="h2">Access denied</Heading>
        <p>
          Your account does not have access to this section of the documentation. If you believe it should,
          contact your Elite CSP representative.
        </p>
        <p>
          <Link className="button button--primary margin-right--md" to="pathname:///oauth2/sign_out?rd=/">
            Changer de compte — Switch account
          </Link>
          <Link className="button button--secondary" to="/docs/">
            Documentation publique — Public documentation
          </Link>
        </p>
      </main>
    </Layout>
  );
}
