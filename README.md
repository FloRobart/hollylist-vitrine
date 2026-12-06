# HollyList — site vitrine

Site vitrine de [HollyList](https://hollylist.florobart.fr), l'application gratuite pour les cadeaux et les événements de ses proches.
Construit avec [Astro](https://astro.build) : 100 % statique, quasiment sans JavaScript (seule la démonstration de la liste d'envies en utilise), sans cookie ni traceur.

C'est la même base que `econoris-vitrine` : même structure, même SEO, même image Docker durcie.

## Développement

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # génère dist/ (SITE_URL obligatoire, voir plus bas)
npm run preview   # sert dist/ en local
npm run og        # régénère public/og-image.png et les icônes (si le logo ou le slogan change)
```

## Docker

En production, `hollylist-wrapper` déploie l'image publiée (nginx durci non-root, conteneur en lecture seule) : rien n'est compilé sur le serveur, aucun port n'est publié, et le site passe uniquement par Traefik, sur le réseau interne `hollylist-vitrine-net`.

```bash
# Construire l'image de production en local : build Astro puis nginx durci
docker login dhi.io # une fois, avec un compte Docker Hub : les images dhi.io exigent une authentification
docker build -t florobart/hollylist-vitrine .
```

`SITE_URL` est utilisée **au build** de l'image (argument `SITE_URL` du `Dockerfile`) : changer de domaine impose de reconstruire et republier l'image.
La configuration nginx est dans `nginx/http-overrides.conf` (ajouts à la configuration de base de l'image), `nginx.conf` (cache, compression, 404) et `nginx/security-headers.conf` (CSP et en-têtes de sécurité).

## Structure

| Chemin | Rôle |
| --- | --- |
| `src/config/site.ts` | **Toute la configuration** : URL de l'app, liens GitHub, APK Android, hébergeur |
| `src/pages/` | Pages (accueil, fonctionnalités, installer, FAQ, guides, à propos, légal) |
| `src/content/guides/*.md` | Guides SEO en Markdown (ajouter un fichier = nouvelle page) |
| `src/data/faq.ts` | FAQ réutilisée sur l'accueil, la page FAQ, le JSON-LD et `llms.txt` |
| `src/components/AppMockup.astro` | Reproduction HTML de l'écran « À venir », avec une notification de rappel |
| `src/components/WishlistDemo.astro` | Démonstration interactive d'une liste d'envies partagée (vue du proche / vue du destinataire) |
| `src/lib/screenshots.ts` | Captures d'écran de l'application (`src/assets/screenshots/`) |
| `src/lib/schema.ts` | Données structurées schema.org (SoftwareApplication, FAQPage, Article…) |
| `src/lib/llms.ts` | Génère `/llms.txt` et `/llms-full.txt` pour les moteurs IA |
| `src/pages/robots.txt.ts` | `robots.txt` (autorise explicitement les robots IA) |

## Captures d'écran

Les captures viennent du dossier `captures/` de l'écosystème. Pour en ajouter une, déposer l'image dans `src/assets/screenshots/` sous le nom indiqué dans `src/lib/screenshots.ts` : tant que le fichier n'existe pas, la capture n'est simplement pas affichée.

## Déploiement

L'URL publique du site **doit** être fournie au build (canonical, sitemap, Open Graph) :

```bash
SITE_URL=https://www.mon-domaine.fr npm run build
```

Sans variable, le build s'arrête (le serveur de développement utilise `http://localhost:4321`). Le dossier `dist/` se déploie tel quel sur n'importe quel hébergement statique.

En production, le site fait partie de l'écosystème :

- `hollylist-wrapper` l'inclut dans son `docker-compose.yml` et branche Traefik sur `hollylist-vitrine-net` ;
- `hollylist-proxy` sert `https://decouvrir.hollylist.florobart.fr` depuis `http://hollylist-vitrine:8080` (`dynamic/routes.yml`) ;
- en essai local du wrapper, il répond sur <http://localhost:26008>.

Changer de domaine demande de modifier ensemble l'argument `SITE_URL` du `Dockerfile` (puis publier une release) et la route de `hollylist-proxy`. Le domaine doit pointer vers le serveur avant le premier démarrage, pour que Let's Encrypt délivre son certificat.

## SEO : ce qui est en place

- Balises title/description uniques par page, canonical, Open Graph, Twitter Card, `lang="fr"`.
- Sitemap automatique, `robots.txt`, `llms.txt` + `llms-full.txt`.
- JSON-LD : `Organization`, `WebSite`, `SoftwareApplication` (prix 0 €), `FAQPage`, `HowTo`, `Article`, `BreadcrumbList`.
- Contenu éditorial ciblant les recherches cadeaux (« liste de Noël à partager », « éviter les cadeaux en double », « ne plus oublier un anniversaire », « budget cadeaux de Noël »), avec maillage interne vers l'app.
- Réponses rédigées pour être citées telles quelles par les IA (phrase complète, « HollyList est… »).
- Performance : HTML statique, polices auto-hébergées, images optimisées, CSS minimal.

## SEO : à faire après la mise en ligne

1. **Google Search Console** et **Bing Webmaster Tools** : ajouter le domaine, soumettre `sitemap-index.xml`.
2. **Liens entrants** : ajouter le lien du site dans les README GitHub, sur l'application (page de connexion, page d'une liste partagée), sur florobart.github.io.
3. **Annuaires et communautés** : AlternativeTo, Framalibre, Product Hunt, forums famille et fêtes.
4. **Publier régulièrement** un nouveau guide dans `src/content/guides/` (un fichier Markdown suffit), surtout avant Noël et la fête des mères.
