// « Partager cette page » : une rangée d'icônes de partage, au bas de chaque page de doc publique et de la
// page d'accueil. Le nom de chaque réseau est dans title (l'infobulle) et aria-label (lecteurs d'écran).
//
// De simples liens vers l'adresse de partage de chaque plateforme : aucun script ni widget tiers (la CSP
// de nginx-security-headers.conf n'admet que le site lui-même), aucun pistage du lecteur. L'aperçu (titre,
// description, image) vient des balises Open Graph que Docusaurus écrit dans chaque page.
//
// TikTok n'a pas d'adresse de partage d'un lien : on l'atteint par « Partager… » (le partage du système,
// sur mobile surtout) ou « Copier le lien ». Les tâches à faire sur chaque plateforme sont dans le README.
//
// Jamais dans une section protégée (ADR-018) : le composant ne rend rien quand customFields.section existe.
import React, {useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import ICONS from './icons';
import styles from './styles.module.css';

const e = encodeURIComponent;

function Icon({name}) {
  const {w, h, d} = ICONS[name];
  return (
    <svg className={styles.icon} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <path fill="currentColor" d={d} />
    </svg>
  );
}

function shareLinks(url, title) {
  const titleAndUrl = `${title} ${url}`;
  return [
    {icon: 'linkedin', label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`},
    {icon: 'facebook', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`},
    {icon: 'x', label: 'X (Twitter)', href: `https://x.com/intent/post?url=${e(url)}&text=${e(title)}`},
    {icon: 'bluesky', label: 'Bluesky', href: `https://bsky.app/intent/compose?text=${e(titleAndUrl)}`},
    {icon: 'reddit', label: 'Reddit', href: `https://www.reddit.com/submit?url=${e(url)}&title=${e(title)}`},
    {icon: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/?text=${e(titleAndUrl)}`},
    {
      icon: 'email',
      label: translate({id: 'share.email', message: 'Email'}),
      href: `mailto:?subject=${e(title)}&body=${e(url)}`,
      sameWindow: true,
    },
  ];
}

/**
 * @param {{path: string, title: string}} props path : l'adresse de la page sur le site (avec sa langue),
 *   title : son titre, tel qu'il apparaîtra dans le message de partage.
 */
export default function ShareButtons({path, title}) {
  const {siteConfig} = useDocusaurusContext();
  // Le partage du système n'existe qu'au navigateur, et pas partout : décidé après le rendu.
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function'), []);

  if (siteConfig.customFields?.section) return null;

  const url = new URL(path, siteConfig.url).href;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers refusé (contexte non sécurisé, permission) : le lien reste dans la barre d'adresse.
    }
  };

  const share = () => navigator.share({title, url}).catch(() => {});

  const nativeLabel = translate({id: 'share.native', message: 'Share…'});
  const copyLabel = copied
    ? translate({id: 'share.copied', message: 'Link copied'})
    : translate({id: 'share.copy', message: 'Copy link'});

  return (
    <aside className={styles.share} aria-labelledby="share-title">
      <h2 id="share-title" className={styles.title}>
        {translate({id: 'share.title', message: 'Share this page'})}
      </h2>
      <ul className={styles.list}>
        {shareLinks(url, title).map((link) => (
          <li key={link.icon}>
            <a
              className={styles.button}
              href={link.href}
              title={link.label}
              aria-label={link.label}
              {...(link.sameWindow ? {} : {target: '_blank', rel: 'noopener noreferrer'})}>
              <Icon name={link.icon} />
            </a>
          </li>
        ))}
        {canShare && (
          <li>
            <button type="button" className={styles.button} onClick={share} title={nativeLabel} aria-label={nativeLabel}>
              <Icon name="share" />
            </button>
          </li>
        )}
        <li>
          <button type="button" className={styles.button} onClick={copy} title={copyLabel} aria-label={copyLabel}>
            <Icon name={copied ? 'check' : 'link'} />
          </button>
        </li>
      </ul>
    </aside>
  );
}
