# Building and deploying the portfolio

[Portfolio README](../README.md) · [Content guide](CONTENT_GUIDE.md) · [Security policy](../SECURITY.md)

Choose the build from the URL where the homepage will live. GitHub Pages serves this project under `/portfolio/`. The Netlify and Vercel configurations serve it at the domain root. Every build replaces the same `dist/` directory.

## Choose a build

| Target | Build | Local preview | Default address |
| --- | --- | --- | --- |
| GitHub Pages | `npm run build` | `npm run preview` | [localhost:4173/portfolio/](http://localhost:4173/portfolio/) |
| Netlify, Vercel or another root host | `npm run build:root` | `npm run preview:root` | [localhost:4173/](http://localhost:4173/) |

Use the address Vite prints if the default port is busy. Stop the preview before switching builds. Publish only `dist/`.

### GitHub Pages

The existing [workflow](../.github/workflows/deploy.yml) runs on pushes to `main`. Its build job sets up Node.js 20 with npm caching, runs `npm ci` and `npm run build`, then uploads `dist/`. The deployment job publishes that artifact to the `github-pages` environment. The workflow skips lint and tests, so run the [release checks](#release-checks) before pushing.

The Pages build fixes the canonical site to [https://stackiid.github.io/portfolio/](https://stackiid.github.io/portfolio/). A different project path requires corresponding changes in [Vite configuration](../vite.config.js), [HTML metadata](../index.html), [robots.txt](../public/robots.txt), [sitemap.xml](../public/sitemap.xml) and the [portfolio tests](../tests/portfolio.test.js).

### Netlify and Vercel

[netlify.toml](../netlify.toml) selects Node.js 22. [vercel.json](../vercel.json) selects Vite and installs with `npm ci`. Both configurations build in root mode, publish `dist/` and set response headers for HTTPS, framing, content types, referrers and browser permissions. They cache fonts for seven days and images for one day.

## Build settings

No environment file is needed to preview either layout. For a root deployment, [vite.config.js](../vite.config.js) chooses the public URL in this order.

1. `SITE_URL`, if provided. Use the final HTTPS origin, without credentials, a subdirectory, a query or a fragment.
2. `URL` when `NETLIFY` is set.
3. `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`. The build adds the HTTPS scheme to these hostnames.
4. The GitHub Pages URL when no public origin is available, such as a local root preview.

The root build updates absolute site URLs in the HTML, sitemap and robots file. The asset base remains `/` even when a local preview uses the Pages fallback for metadata. Vite supplies `import.meta.env.BASE_URL` for asset paths and `import.meta.env.PROD` for production checks.

`VITE_UMAMI_WEBSITE_ID` is optional and public. See [analytics setup](CONTACT_AND_ANALYTICS.md#optional-analytics) for precedence, allowed events and privacy signals.

## Search and sharing

The homepage includes a title, description, canonical URL, Open Graph and Twitter card tags, plus Person JSON-LD. The sitemap lists one homepage because each section is a fragment of the same document. The [404 page](../404.html) requests `noindex` and links back to the correct base path.

On GitHub Pages, this project publishes `/portfolio/robots.txt`. Crawlers look for `/robots.txt` at the domain root. If you control that file, include the project's sitemap line there. You can also submit the sitemap separately through Search Console.

```text
Sitemap: https://stackiid.github.io/portfolio/sitemap.xml
```

### Social previews

The [1280 by 640 JPEG](../public/assets/images/ubaid-ahmad-social.jpg) supplies the website's Open Graph and Twitter Card previews. If you replace it, keep the image dimensions and alt text in [index.html](../index.html) accurate. Check the absolute `og:image` and `twitter:image` URLs in the generated HTML.

GitHub's repository preview is a separate setting. Open the repository's Settings, find Social preview, choose Edit and upload that JPEG. Pushing the image file alone updates the site asset.

## Release checks

From the project root, start with the locked dependencies.

```sh
npm ci
npm run lint
npm test
```

[Contact tests](../tests/contact.test.js) cover input rules and WhatsApp encoding. [Portfolio tests](../tests/portfolio.test.js) check source metadata, manifest icons, asset paths and HTTPS URLs. Run the build and matching preview from the table above to check the generated files too.

- [ ] Open the homepage and reload it with `#projects`. Check one demo and its repository.
- [ ] Check a narrow viewport, a tablet width and a desktop width. Try keyboard navigation, reduced motion and a touch interaction.
- [ ] Open the CV viewer and the download option. Filter certificates by provider and open an issued document.
- [ ] Submit an empty contact form and verify focus moves to Name. Avoid sending a real enquiry during this check.
- [ ] Visit a missing path under the chosen base. Confirm HTTP 404 and follow “Back to portfolio”.
- [ ] Inspect `dist/index.html`, `dist/sitemap.xml` and `dist/robots.txt` for the intended public URL. Check the social image loads.
- [ ] Review staged files for private originals and old public documents. Confirm the hosting provider enforces HTTPS after deployment.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The page loads without styles or images | Compare asset requests with the build path. Rebuild for the correct target and restart its matching preview. |
| A root preview still mentions GitHub Pages | Set `SITE_URL` for the root build when testing public metadata. Restarting preview alone cannot rewrite built files. |
| An unknown URL shows the homepage with status 200 | Remove any host rule that rewrites all requests to `index.html`. This site uses fragments and a separate `404.html`. |
| The CV works locally but fails after deployment | Check the filename and letter case under `dist/assets/resume/`, then verify the requested path starts with the correct base. |
| Analytics stays quiet on a deployment preview | Check the canonical origin, public UUID, HTTPS and browser privacy signals before changing any code. |
