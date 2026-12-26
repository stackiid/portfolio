# Security policy

## Report an issue

Send a private report to [Ubaid Ahmad](mailto:iubaidahmad303@gmail.com). Include the affected page, browser, steps to reproduce, expected behavior and impact. Remove personal details and credentials from screenshots or logs. Please keep sensitive findings out of public issues and use test data.

## What is public

This is a static site. Anyone can inspect the production bundle, all files in `public/`, the CV, visible credentials, the WhatsApp destination and the Formspree endpoint. The endpoint identifies a public form. It does not grant administrative access. A configured Umami website ID is also public.

Keep account tokens, signing keys, service credentials and private records out of frontend code, uploaded assets and every `VITE_` variable. Git ignores local environment files and common key formats. A public source repository can also expose files outside `dist/`. Review staged files before pushing.

If a credential is exposed, revoke or rotate it with the issuer first. Check repository history, logs and old builds. Remove the exposed value, rebuild and confirm the replacement is absent from public files.

## Protections and limits

- Configure the hosting provider to serve HTTPS. The production HTML includes an early browser redirect for public HTTP hosts. The redirect is a fallback. Only the host can protect the initial request.
- Both HTML pages apply a Content Security Policy. Scripts come from the site, the hashed HTTPS check and the allowed Umami origin. Connections permit the site, Formspree and the Umami endpoints. Local styles and animation styles are allowed. PDF frames stay on the same origin.
- Netlify and Vercel configurations include HSTS, MIME sniffing protection, same-origin framing, a referrer policy and restricted browser permissions. GitHub Pages manages its own response headers.
- The form validates input, checks a hidden honeypot, prevents overlapping submissions, times out stalled requests and applies a 30-second pause after success or an HTTP 429 response. Direct requests can bypass browser checks. Keep spam filtering enabled in Formspree and review its submission settings.
- Contact data never enters the analytics event payload. WhatsApp drafts are still part of a third-party URL.
- External links open with opener isolation. Keep the development server local and publish only `dist/`.

## Maintenance

Check the current branch using `npm ci`, `npm audit`, `npm run lint`, `npm test` and `npm run build`. Review dependency and lockfile changes together. Repeat the checks after upgrades. Use a private test form if delivery verification is necessary.
