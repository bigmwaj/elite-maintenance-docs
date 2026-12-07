// « Partager cette page » : une rangée de liens de partage au bas de chaque page du site public.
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
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

const e = encodeURIComponent;

function shareLinks(url, title) {
  const titleAndUrl = `${title} ${url}`;
  return [
    {id: 'linkedin', label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`},
    {id: 'facebook', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`},
    {id: 'x', label: 'X', href: `https://x.com/intent/post?url=${e(url)}&text=${e(title)}`},
    {id: 'bluesky', label: 'Bluesky', href: `https://bsky.app/intent/compose?text=${e(titleAndUrl)}`},
    {id: 'reddit', label: 'Reddit', href: `https://www.reddit.com/submit?url=${e(url)}&title=${e(title)}`},
    {id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/?text=${e(titleAndUrl)}`},
    {
      id: 'email',
      label: translate({id: 'share.email', message: 'Email'}),
      href: `mailto:?subject=${e(title)}&body=${e(url)}`,
      sameWindow: true,
    },
  ];
}

export default function ShareButtons() {
  const {siteConfig} = useDocusaurusContext();
  const {metadata} = useDoc();
  // Le partage du système n'existe qu'au navigateur, et pas partout : décidé après le rendu.
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function'), []);

  if (siteConfig.customFields?.section) return null;

  const url = new URL(metadata.permalink, siteConfig.url).href;
  const title = `${metadata.title} — ${siteConfig.title}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers refusé (contexte non sécurisé, permission) : rien à copier, le lien reste visible
      // dans la barre d'adresse.
    }
  };

  const share = () => navigator.share({title, url}).catch(() => {});

  return (
    <aside className={styles.share} aria-labelledby="share-title">
      <h2 id="share-title" className={styles.title}>
        {translate({id: 'share.title', message: 'Share this page'})}
      </h2>
      <ul className={styles.list}>
        {shareLinks(url, title).map((link) => (
          <li key={link.id}>
            <a
              className={styles.button}
              href={link.href}
              {...(link.sameWindow ? {} : {target: '_blank', rel: 'noopener noreferrer'})}>
              {link.label}
            </a>
          </li>
        ))}
        {canShare && (
          <li>
            <button type="button" className={styles.button} onClick={share}>
              {translate({id: 'share.native', message: 'Share…'})}
            </button>
          </li>
        )}
        <li>
          <button type="button" className={styles.button} onClick={copy} aria-live="polite">
            {copied
              ? translate({id: 'share.copied', message: 'Link copied'})
              : translate({id: 'share.copy', message: 'Copy link'})}
          </button>
        </li>
      </ul>
    </aside>
  );
}
