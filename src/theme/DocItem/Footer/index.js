// Le pied de chaque page de documentation, précédé de « Partager cette page » (site public seulement :
// ShareButtons ne rend rien dans une section protégée).
import React from 'react';
import Footer from '@theme-original/DocItem/Footer';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import ShareButtons from '@site/src/components/ShareButtons';

export default function FooterWrapper(props) {
  const {siteConfig} = useDocusaurusContext();
  const {metadata} = useDoc();
  return (
    <>
      <ShareButtons path={metadata.permalink} title={`${metadata.title} — ${siteConfig.title}`} />
      <Footer {...props} />
    </>
  );
}
