# AGETIC — Site institutionnel

Site statique Astro de l'Agence des Technologies de l'Information et de la Communication (République du Mali).

## Commandes

| Commande          | Action                                            |
| :---------------- | :------------------------------------------------ |
| `npm install`     | Installe les dépendances                          |
| `npm run dev`     | Serveur de développement sur `localhost:4321`     |
| `npm run build`   | Génère le site de production dans `./dist/`       |
| `npm run preview` | Prévisualise le build en local                    |
| `npm run og:image`| Régénère `public/og-image.png` depuis `scripts/og-image.svg` |

## Configuration

- **Domaine canonique** : `site` dans `astro.config.mjs` (utilisé pour le sitemap, les URLs canoniques et les balises Open Graph).
- **Mesure d'audience** : variables `PUBLIC_ANALYTICS_SRC` et `PUBLIC_ANALYTICS_DOMAIN` (voir `.env.example`). Le script n'est injecté qu'après consentement via le bandeau cookies. Ne jamais commiter de vraies clés — les variables `PUBLIC_*` sont embarquées dans le bundle client ; les secrets n'ont pas leur place dans ce dépôt.

## Sécurité et conformité

- `public/_headers` : HSTS + en-têtes de sécurité (Netlify / Cloudflare Pages).
- `public/.htaccess` : redirection HTTP → HTTPS et mêmes en-têtes pour Apache.
- Sur d'autres hébergeurs : activer la redirection HTTPS et HSTS côté serveur/console. Un script de repli redirige aussi `http:` → `https:` côté client.
- Consentement cookies : `src/components/CookieConsent.astro` (localStorage, 12 mois, événement `agetic:analytics-consent`).
- Formulaires (`/contact`) : validation client, pot de miel (`website`) et délai minimal de saisie. Si un backend est ajouté, brancher un captcha (ex. Cloudflare Turnstile) côté serveur.
