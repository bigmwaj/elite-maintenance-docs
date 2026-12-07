// Le pied de chaque page de documentation, précédé de « Partager cette page » (site public seulement :
// ShareButtons ne rend rien dans une section protégée).
import React from 'react';
import Footer from '@theme-original/DocItem/Footer';
import ShareButtons from '@site/src/components/ShareButtons';

export default function FooterWrapper(props) {
  return (
    <>
      <ShareButtons />
      <Footer {...props} />
    </>
  );
}
