# Ubaid Ahmad | Developer portfolio

[![Ubaid Ahmad, Full-Stack MERN Developer and UI/UX Designer](public/assets/images/ubaid-ahmad-social.jpg)](https://stackiid.github.io/portfolio/)

[View the portfolio](https://stackiid.github.io/portfolio/) · [Deployment](DEPLOYMENT.md) · [Privacy](PRIVACY.md) · [Security](SECURITY.md) · [Changes](CHANGELOG.md)

A single-page React portfolio with 11 interactive project cards, a CV viewer, filterable credentials, collaboration documents, testimonials and a contact form. The primary action is Download CV. Visitors can preview the PDF before saving it.

## Run locally

Use Node.js 22.12 or newer on a supported release line and npm. The existing GitHub workflow uses Node.js 20 and requires at least 20.19 on that line.

Open a terminal in the folder that contains `package.json` and run these commands.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:5173/portfolio/) or follow the URL Vite prints if that port is busy. No environment file or account is needed to preview the site. Fonts, icons, the CV and images are local. Sending the form and visiting external links require internet access.

## Check a release

```sh
npm run lint
npm test
npm run build
npm run preview
```

The preview normally runs at [localhost on port 4173](http://localhost:4173/portfolio/). Open a missing path under `/portfolio/` to see the custom 404. A root-hosted site uses `npm run build:root` and `npm run preview:root`. Both build modes write to `dist/`, so preview the mode you built most recently.

## Edit the portfolio

| What to change | Source |
| --- | --- |
| Introduction, role, biography and CV path | `src/data/profile.js` |
| Years of experience | `src/data/counters.js` |
| Skills, jobs and education | `src/data/skills.js`, `experience.js` and `education.js` |
| Project descriptions, demo URLs and repositories | `src/data/projects.js` |
| Credentials, providers, dates and image dimensions | `src/data/certifications.js` |
| Collaboration documents, feedback and social links | `src/data/collaborations.js`, `testimonials.js` and `socialLinks.js` |
| Public contact destinations | `src/data/contact.js` |
| Analytics website ID and event names | `src/utils/analytics.js` |
| Social card and page metadata | `public/assets/images/ubaid-ahmad-social.jpg` and `index.html` |
| Typography, spacing and colors | `src/fonts.css`, `src/index.css` and `tailwind.config.js` |

Use `specialization` or `course` for a credential. Specializations appear first. Set the image to `null` while a document is pending. The category counts and provider filters update from the data. Keep public images under `public/assets/images/`. Keep the original editable images in `source-images/`, outside the published build.

## How it works

React 19 renders the ten sections. Vite 8 builds the homepage and a separate error page. Tailwind CSS 3 provides the layout. Anime.js handles scroll reveals. The same carousel hook supports touch, keyboard and arrow controls.

The portrait uses responsive WebP sources at 320, 480 and 640 pixels. The loader closes when the portrait settles, with a three-second fallback for a stalled request. Other images load lazily. Credential documents load when opened.

The email form posts to Formspree. The WhatsApp action prepares a draft. Visitors choose whether to send it in WhatsApp. Analytics starts only after the owner supplies a public Umami website ID. See [deployment settings](DEPLOYMENT.md).

## Credits and use

The site bundles Space Grotesk, Plus Jakarta Sans and Caveat from Fontsource, and a subset of Font Awesome Free 6.5.2. Their licenses are in `public/assets/fonts/`. The icon files contain only glyphs used by this project. Add the matching glyph and CSS mapping before introducing a new icon.

Copyright 2026 Ubaid Ahmad. The [license](LICENSE) permits personal study and reference. Copying, modifying, redistributing or republishing the work requires prior written permission. Third-party assets retain their own licenses.
