# Deployment guide

## Select the correct build

| Destination | Command | URL base | Publish directory |
| --- | --- | --- | --- |
| GitHub Pages | `npm run build` | `/portfolio/` | `dist` |
| Netlify | `npm run build:root` | `/` | `dist` |
| Vercel | `npm run build:root` | `/` | `dist` |

The site uses hash links for sections. Keep the real `404.html` in the build output. A catch-all rewrite to the homepage would hide missing pages.

## GitHub Pages

The existing [deployment workflow](.github/workflows/deploy.yml) runs on pushes to `main`. It installs the lockfile and publishes the standard build. No new workflow variables are required.

1. Review the unpacked project locally. When updating an existing checkout, preserve its `.git` directory and replace the project files at the repository root. Review deletions as well as additions, particularly the unused offer letter formerly under `public/assets/images/collaboration-credentials/`.
2. Confirm [Pages settings](https://github.com/stackiid/portfolio/settings/pages) uses GitHub Actions and HTTPS enforcement.
3. After publishing, open [the homepage](https://stackiid.github.io/portfolio/), [the image](https://stackiid.github.io/portfolio/assets/images/ubaid-ahmad-social.jpg) and [the sitemap](https://stackiid.github.io/portfolio/sitemap.xml).
4. The project publishes `/portfolio/robots.txt`. Crawlers look for this file at the origin root. If you manage the separate `stackiid.github.io` site, add the following sitemap directive to its existing root robots file without replacing other rules. Otherwise submit the sitemap directly in Search Console.

```text
Sitemap: https://stackiid.github.io/portfolio/sitemap.xml
```

## Set the repository preview

The website includes Open Graph and X card metadata in the initial HTML. GitHub maintains a separate repository preview.

1. Open [repository settings](https://github.com/stackiid/portfolio/settings).
2. Find Social preview. Choose Edit, then Upload an image.
3. Select [ubaid-ahmad-social.jpg](public/assets/images/ubaid-ahmad-social.jpg). The image is 1280 × 640 pixels and under 1 MB.

## Netlify and Vercel

Import the repository with its root as the project directory. Use `netlify.toml` or `vercel.json` as provided. Select a supported Node.js version, preferably 22.12 or later on the 22 line. Check that the host redirects HTTP requests to HTTPS.

The root build reads Netlify’s production URL or Vercel’s production project domain. Set `SITE_URL` to the final HTTPS origin when using a custom domain or when automatic host variables are unavailable. Omit paths, query strings and fragments. For example, use `https://portfolio.example`.

The build writes the canonical link, social image URLs, structured data, robots file and sitemap for that origin. A local root build without a configured origin retains GitHub Pages as the canonical address. Use `npm run preview:root` after a root build.

## Analytics

The shipped site makes no analytics requests. To enable tracking, add the production website to Umami Cloud and copy its public website ID.

- On GitHub Pages, set `publicWebsiteId` in `src/utils/analytics.js` to that ID. This works with the existing workflow.
- On Netlify or Vercel, set `VITE_UMAMI_WEBSITE_ID` in the build environment and rebuild. The environment value takes precedence.

Tracking runs only in a production build on the canonical HTTPS origin, subject to browser privacy signals. Confirm a page view and the `cv-open` event in your dashboard. The other event names are `cv-download`, `contact-accepted` and `whatsapp-open`. The final event records a click. It cannot confirm delivery in WhatsApp.

## Verify the release

- Open the CV, download it, then test the contact form against an authorized test destination.
- Open Specializations, switch to Courses, filter by issuer and view a document.
- Confirm a nonexistent nested path returns HTTP 404 and that Back to portfolio works.
- Check both phone and desktop layouts. Run Lighthouse on the published URL, since network and cache behavior vary by host.

[GitHub preview instructions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) · [Robots file placement](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt) · [Umami configuration](https://docs.umami.is/docs/tracker-configuration)
