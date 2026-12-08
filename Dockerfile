# Image de production du site de documentation d'Elite Maintenance.
#
# Deux étapes : Docusaurus construit le site statique, puis nginx le sert. Contrairement à l'image du
# frontend de la plateforme, la construction se fait ici : elle n'a besoin que de Node et des sources de ce dépôt, si
# bien que `docker build` suffit, sur un poste comme en CI (.github/workflows/docs.yml).
#
#   docker build -t elite-maintenance-docs .
#   docker run --rm -p 3000:8080 elite-maintenance-docs     # http://localhost:3000

# Étape 1 : le site statique. Node 24, celle de .nvmrc (la version du frontend de la plateforme) ; Docusaurus 3
# demande Node 20 ou plus.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Étape 2 : le même runtime que le frontend de la plateforme -- nginx-unprivileged (uid 101, port 8080, pid et fichiers
# temporaires sous /tmp), pour que le pod tourne avec un système de fichiers racine en lecture seule.
# Épinglé sur une version mineure de la ligne stable, comme le Dockerfile du frontend de la plateforme.
FROM nginxinc/nginx-unprivileged:1.30-alpine

# Le server block d'origine écoute aussi sur 8080 et répondrait par la page d'accueil de nginx.
# worker_processes auto compterait les cœurs du nœud, pas la limite du pod : deux suffisent pour des
# fichiers statiques. Le grep fait échouer la construction si la ligne n'est pas trouvée.
# njs (le module JavaScript de nginx, livré dans l'image) fait le contrôle d'accès des sections protégées.
USER root
RUN rm -f /etc/nginx/conf.d/default.conf \
 && sed -i 's/^worker_processes .*;/worker_processes 2;/' /etc/nginx/nginx.conf \
 && grep -q '^worker_processes 2;' /etc/nginx/nginx.conf \
 && sed -i '1i load_module modules/ngx_http_js_module.so;' /etc/nginx/nginx.conf \
 && test -f /etc/nginx/modules/ngx_http_js_module.so
USER 101

COPY --chown=101:101 --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/elite-maintenance-docs.conf
COPY nginx-security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY nginx-docs-authz.js /etc/nginx/njs/docs-authz.js
# La table des redirections entre les deux langues, générée par npm run build.
COPY --from=build /app/.generated/locale-redirects.conf /etc/nginx/snippets/locale-redirects.conf
# Les locations des sections protégées (ADR-018), générées par npm run build à partir de
# protected/sections.json. Le dépôt d'images est privé : l'image contient la documentation protégée.
COPY --from=build /app/.generated/protected-locations.conf /etc/nginx/snippets/protected-locations.conf
# La liste des sections, avec leur règle d'accès, pour le menu d'accès de l'en-tête (/_elite/session) :
# à côté du script njs, hors du site public.
COPY --from=build /app/.generated/protected-sections.json /etc/nginx/njs/protected-sections.json

EXPOSE 8080
