// Le menu d'accès de l'en-tête, sur le site public comme dans chaque section protégée (ADR-018).
//
// Il demande à nginx qui est connecté (GET /_elite/session, nginx-docs-authz.js) :
//   - pas de session          -> « Se connecter », qui ramène à la page courante ;
//   - connecté                -> Interne, Clients, Partenaires, selon les sections que la personne peut
//                                lire (la liste vient de nginx, filtrée : un client ne voit que les siens),
//                                puis un menu à son nom avec « Se déconnecter » ;
//   - pas de réponse exploitable (serveur de développement, oauth2-proxy absent) -> rien.
//
// Les sections sont des sites Docusaurus à part : les liens sont de simples <a href>, pas des <Link>, qui
// ajouteraient le baseUrl du site courant.
import React, {useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';

const LABELS = {
  fr: {signIn: 'Se connecter', signOut: 'Se déconnecter', internal: 'Interne', clients: 'Clients', partners: 'Partenaires', account: 'Compte'},
  en: {signIn: 'Sign in', signOut: 'Sign out', internal: 'Internal', clients: 'Clients', partners: 'Partners', account: 'Account'},
};

function useSession() {
  const [session, setSession] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch('/_elite/session', {credentials: 'same-origin', headers: {Accept: 'application/json'}})
      .then(async (res) => {
        const type = res.headers.get('Content-Type') || '';
        if (!type.includes('application/json')) return null;
        if (res.status === 401) return {authenticated: false};
        return res.ok ? res.json() : null;
      })
      .catch(() => null)
      .then((s) => alive && setSession(s));
    return () => { alive = false; };
  }, []);
  return session;
}

const isActive = (pathname, url) => pathname === url || pathname.startsWith(url);

// Un menu déroulant de la barre : s'ouvre au survol, et au clic (écran tactile, clavier).
function Dropdown({label, items, pathname, align = 'left'}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  const active = items.some((i) => i.url && isActive(pathname, i.url));
  return (
    <div ref={ref} className={`navbar__item dropdown dropdown--hoverable${align === 'right' ? ' dropdown--right' : ''}${open ? ' dropdown--show' : ''}`}>
      <a
        href="#"
        role="button"
        aria-haspopup="true"
        aria-expanded={open}
        className={`navbar__link${active ? ' navbar__link--active' : ''}`}
        onClick={(e) => { e.preventDefault(); setOpen(!open); }}>
        {label}
      </a>
      <ul className="dropdown__menu">
        {items.map((i) => (
          <li key={i.key}>
            {i.url
              ? <a className={`dropdown__link${isActive(pathname, i.url) ? ' dropdown__link--active' : ''}`} href={i.url}>{i.label}</a>
              : <span className="dropdown__link" style={{opacity: 0.7, cursor: 'default'}}>{i.label}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Dans le menu latéral (petits écrans) : des listes à plat, avec un intitulé par groupe.
function MobileGroup({label, items, pathname}) {
  return (
    <li className="menu__list-item">
      <span className="menu__link" style={{fontWeight: 600, cursor: 'default'}}>{label}</span>
      <ul className="menu__list">
        {items.map((i) => (
          <li key={i.key} className="menu__list-item">
            {i.url
              ? <a className={`menu__link${isActive(pathname, i.url) ? ' menu__link--active' : ''}`} href={i.url}>{i.label}</a>
              : <span className="menu__link" style={{opacity: 0.7}}>{i.label}</span>}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function AccessMenu({mobile = false}) {
  const {i18n} = useDocusaurusContext();
  const {pathname, search} = useLocation();
  const t = LABELS[i18n.currentLocale] ?? LABELS.en;
  const session = useSession();
  if (!session) return null;

  if (!session.authenticated) {
    const href = `/oauth2/start?rd=${encodeURIComponent(pathname + search)}`;
    return mobile
      ? <li className="menu__list-item"><a className="menu__link" href={href}>{t.signIn}</a></li>
      : <a className="navbar__item navbar__link" href={href}>{t.signIn}</a>;
  }

  const sections = session.sections ?? [];
  const toItem = (s) => ({key: s.url, label: s.title, url: s.url});
  const internal = sections.find((s) => s.kind === 'internal');
  const groups = [
    {label: t.clients, items: sections.filter((s) => s.kind === 'client').map(toItem)},
    {label: t.partners, items: sections.filter((s) => s.kind === 'partner').map(toItem)},
  ].filter((g) => g.items.length);
  const account = [
    ...(session.email && session.email !== session.user ? [{key: 'email', label: session.email}] : []),
    {key: 'signout', label: t.signOut, url: '/oauth2/sign_out?rd=/'},
  ];

  if (mobile) {
    return (
      <>
        {internal && (
          <li className="menu__list-item">
            <a className={`menu__link${isActive(pathname, internal.url) ? ' menu__link--active' : ''}`} href={internal.url}>{t.internal}</a>
          </li>
        )}
        {groups.map((g) => <MobileGroup key={g.label} label={g.label} items={g.items} pathname={pathname} />)}
        <MobileGroup label={session.user || t.account} items={account} pathname={pathname} />
      </>
    );
  }
  return (
    <>
      {internal && (
        <a className={`navbar__item navbar__link${isActive(pathname, internal.url) ? ' navbar__link--active' : ''}`} href={internal.url}>
          {t.internal}
        </a>
      )}
      {groups.map((g) => <Dropdown key={g.label} label={g.label} items={g.items} pathname={pathname} />)}
      <Dropdown label={session.user || t.account} items={account} pathname={pathname} align="right" />
    </>
  );
}
