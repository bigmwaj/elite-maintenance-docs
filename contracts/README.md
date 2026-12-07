# Contrat avec la plateforme

Ce site est publié séparément de la plateforme Elite Maintenance (dépôt `elite-maintenance`, ADR-019 de ce dépôt-là),
mais la plateforme en dépend sur quatre points. **Les changer est un changement de la plateforme** : il se fait dans les
deux dépôts ensemble.

| Ce que la plateforme attend | Où elle le lit |
|---|---|
| **L'adresse du site** | `environment.docsUrl` du frontend (le lien « Documentation » de la page d'accueil) ; Helm `global.docsUrl` et Compose `ELITE_DOCS_URL` pour l'assistant IA (`elite.ai-agent.docs.base-url`) |
| **Les accueils `/docs/` et `/fr/docs/`** | le frontend et l'assistant construisent eux-mêmes ces deux adresses |
| **L'index `/ai-agent-index.json`** | l'assistant IA (`ai-agent-service`, classe `DocsIndex`), au démarrage puis toutes les heures |
| **Le royaume Keycloak `elite-maintenance-docs`** | les sections protégées (ADR-018) ; distinct du royaume de la plateforme |

## L'index de l'assistant IA

`npm run build` l'écrit dans `build/ai-agent-index.json` (`scripts/ai-agent-index.mjs`), puis le vérifie
(`scripts/check-ai-agent-index.mjs`). Il ne contient que le site public : jamais une section protégée.

```json
{
 "schemaVersion": 1,
 "generatedAt": "2026-12-07T15:00:00.000Z",
 "pages": [
  {
   "lang": "fr",
   "path": "/fr/docs/retraitement/avis",
   "title": "Avis de retraitement",
   "description": "…",
   "sections": [{"title": "Statuts", "anchor": "statuts"}],
   "text": "le texte de la page, réduit à 4 000 caractères"
  }
 ]
}
```

| Champ | Règle |
|---|---|
| `schemaVersion` | `1`. Toute autre valeur est refusée par la plateforme, qui garde alors sa dernière copie lisible |
| `generatedAt` | date ISO-8601 |
| `pages` | non vide ; une entrée par page et par langue |
| `lang` | `en` ou `fr` |
| `path` | commence par `/docs/` (`en`) ou `/fr/docs/` (`fr`) ; c'est le chemin que le navigateur ouvre. `/docs/` et `/fr/docs/` doivent exister |
| `title` | non vide |
| `description` | texte ou `null` |
| `sections` | liste de `{title, anchor}` ; `anchor` est l'identifiant du titre dans la page, non vide, sans espace ni `#` (il peut être accentué : Docusaurus le dérive du titre quand la page n'en donne pas) |
| `text` | texte |

La plateforme ignore un champ qu'elle ne connaît pas : **ajouter un champ ne rompt rien**. Retirer ou renommer un
champ, changer son type ou sa règle, c'est une nouvelle `schemaVersion`.

## Le fichier de référence

`contracts/ai-agent-index.json` est un index court mais réel (les deux langues, des sections). **Le même fichier,
octet pour octet**, est dans la plateforme : `backend/ai-agent-service/src/test/resources/contracts/ai-agent-index.json`.

- Ici, `npm run build` vérifie le fichier de référence puis l'index construit (même forme, accueils présents) ;
  `npm run check:contract` vérifie le fichier de référence seul.
- Là-bas, `DocsIndexContractTest` vérifie que l'assistant le lit et y trouve des pages dans chaque langue.

## Faire évoluer le format

1. Changer le format dans la plateforme d'abord : `DocsIndex` lit la nouvelle version (et l'ancienne, le temps du
   déploiement), avec le nouveau fichier de référence.
2. Déployer la plateforme.
3. Ici : `scripts/ai-agent-index.mjs` (`SCHEMA_VERSION`), `scripts/check-ai-agent-index.mjs`, ce document et le
   fichier de référence, identique à celui de la plateforme.
4. Publier le site.

Dans l'ordre inverse, l'assistant refuserait l'index et répondrait avec sa dernière copie, puis sans lien précis.
