// Un type d'élément de barre en plus : custom-accessMenu, le menu d'accès (connexion, sections protégées).
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import AccessMenu from '@site/src/components/AccessMenu';

export default {
  ...ComponentTypes,
  'custom-accessMenu': AccessMenu,
};
