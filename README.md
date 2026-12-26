# Ubaid Ahmad - Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4)
![Anime.js](https://img.shields.io/badge/Anime.js-4-ED4E50)
![License](https://img.shields.io/badge/license-All%20rights%20reserved-lightgrey)

A single-page React portfolio with ten sections, a project gallery, filterable credentials and a contact form for email and WhatsApp. Most content lives in plain JavaScript files. Vite builds the site for static hosting, so it needs no backend or database.

## Live Demo

[https://stackiid.github.io/portfolio/](https://stackiid.github.io/portfolio/)

## Table of Contents

- [Features](#features) · [Page Sections](#page-sections) · [Tech Stack](#tech-stack)
- [Getting Started](#getting-started) · [Scripts](#scripts) · [Testing](#testing)
- [Project Structure](#project-structure) · [Updating Content](#updating-content) · [Architecture](#architecture)
- [How Contact Works](#how-contact-works) · [Privacy and Analytics](#privacy-and-analytics)
- [Design System](#design-system) · [Accessibility](#accessibility) · [Performance](#performance)
- [SEO](#seo) · [Deployment](#deployment) · [Known Limitations](#known-limitations)
- [Documentation](#documentation) · [License](#license) · [Acknowledgements](#acknowledgements)

## Features

- Fixed navigation, a mobile menu and scroll indicators that highlight the active section.
- Project cards that reveal details on hover, tap or keyboard focus. Each card has separate controls for its demo and repository links.
- Certification tabs with Specializations first, provider filters and a document viewer.
- A shared dialog for previewing or downloading the CV.
- Testimonial ratings calculated from the review data, with an optional LinkedIn link for each author.
- Contact form validation, spam controls and separate email and WhatsApp actions.
- A custom 404 page and build settings for GitHub Pages, Netlify and Vercel.

## Page Sections

| Order | Section | Content |
| --- | --- | --- |
| 1 | Hero | Main heading, social links, experience badge and average rating |
| 2 | About | Overview, working principles and CV options |
| 3 | Skills | Six categories with keyboard navigation |
| 4 | Experience | Timeline of three roles |
| 5 | Education | Three academic records |
| 6 | Projects | 11 project cards with descriptions, tags and links |
| 7 | Certifications | 4 specializations and 33 courses, with 36 documents available and one pending |
| 8 | Collaboration | Internship certificate and company link |
| 9 | Testimonials | Five reviews with individual ratings and author links |
| 10 | Contact | Email and WhatsApp modes with shared name and message fields |

## Tech Stack

| Area | Technology |
| --- | --- |
| Interface | React 19 and JavaScript with JSX |
| Build | Vite 8 and the React plugin |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer and custom CSS |
| Animation | Anime.js 4 |
| Fonts and icons | Local WOFF2 files and a subset of Font Awesome Free |
| Contact | Formspree and WhatsApp deep links |
| Analytics | Umami Cloud, disabled by default |
| Code checks | Oxlint and the Node.js test runner |

## Getting Started

### Prerequisites

Use npm with Node.js 22.12 or later. To match the GitHub Actions workflow, use Node.js 20.19 or later in the 20.x series. Local development needs no environment file or service account.

### Installation

If you downloaded the ZIP, extract it and open the `portfolio` directory containing [package.json](package.json). Skip the clone step.

To start from GitHub, clone the repository.

```bash
git clone https://github.com/stackiid/portfolio.git
cd portfolio
```

Install the dependencies from the lockfile and start the development server.

```bash
npm ci
npm run dev
```

Open [http://localhost:5173/portfolio/](http://localhost:5173/portfolio/) or the address Vite prints if the port is busy.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts Vite with hot reload |
| `npm run lint` | Checks source files, tests and configuration with Oxlint |
| `npm test` | Runs the Node.js test suite |
| `npm run build` | Builds for GitHub Pages under `/portfolio/` |
| `npm run preview` | Previews the Pages build at [localhost:4173/portfolio/](http://localhost:4173/portfolio/) |
| `npm run build:root` | Builds for a domain root at `/` |
| `npm run preview:root` | Previews the root build at [localhost:4173/](http://localhost:4173/) |

Both build commands replace `dist/`. Use the preview command that matches the most recent build.

## Testing

[Contact tests](tests/contact.test.js) cover field validation, input limits and WhatsApp URL encoding. [Portfolio tests](tests/portfolio.test.js) check metadata, manifest icons, local assets and the HTTPS scheme on active external links.

Run `npm run lint` and `npm test` before building. Open changed external links manually to confirm the destination still works. The [release checklist](docs/DEPLOYMENT.md#release-checks) covers browser checks.

## Project Structure

```text
portfolio/
  .github/workflows/deploy.yml   GitHub Pages deployment
  docs/                          Architecture, content, contact and deployment guides
  public/
    assets/                      Fonts, images and the CV PDF
    favicon/                     SVG and PNG icons
    robots.txt                   Crawler instructions
    sitemap.xml                  Homepage URL
    site.webmanifest             Site name, icons and start URL
  src/
    components/                  Cards, navigation, dialogs and shared controls
    data/                        Content and public contact settings
    hooks/                       Section tracking, carousels and responsive behavior
    sections/                    One directory per page section
    utils/                       Validation, analytics, images and motion
    App.jsx                      Section order and shared state
    main.jsx                     React entry point
    fonts.css                    Local font and icon definitions
    index.css                    Global styles and interactions
  tests/                         Contact and portfolio checks
  index.html                     Homepage and metadata
  404.html                       Standalone error page
  vite.config.js                 Build paths, security policy and 404 handling
  tailwind.config.js             Design tokens
  netlify.toml                   Netlify build and headers
  vercel.json                    Vercel build and headers
  package.json                   Dependencies and scripts
```

## Updating Content

Most content changes only require editing a file in [src/data](src/data/).

| File | Controls |
| --- | --- |
| [profile.js](src/data/profile.js) | Headings, text, portrait sources and CV path |
| [counters.js](src/data/counters.js) | Years of experience shown in the hero |
| [skills.js](src/data/skills.js) | Skill groups and their display order |
| [experience.js](src/data/experience.js) | Roles, dates and current role marker |
| [education.js](src/data/education.js) | Education records |
| [projects.js](src/data/projects.js) | Screenshots, descriptions, tags, live demos and repositories |
| [certifications.js](src/data/certifications.js) | Credential type, provider, date, document and dimensions |
| [collaborations.js](src/data/collaborations.js) | Company logos, documents and external links |
| [testimonials.js](src/data/testimonials.js) | Author details, quotes, ratings and LinkedIn settings |
| [socialLinks.js](src/data/socialLinks.js) | Social links in the hero, mobile menu and footer |
| [contact.js](src/data/contact.js) | Formspree endpoint, WhatsApp destination and location |

For a pending certificate, set `image` to `null`. The entry stays visible with a “Coming soon” label. Use `specialization` or `course` for its `type`.

For a clickable testimonial author, set `linkedinEnabled` to `true` and supply a valid HTTPS LinkedIn profile in `linkedinUrl`. Set the flag to `false` to keep the author static without removing the URL.

## Architecture

[App.jsx](src/App.jsx) renders the ten sections inside `main` and manages the loader and CV dialog. Navigation uses fragments such as `#projects`. When a visitor opens a direct link, React scrolls to the matching section after mounting.

- [useActiveSection](src/hooks/useActiveSection.js) tracks visible sections with `IntersectionObserver`.
- [useCarousel](src/hooks/useCarousel.js) handles arrow controls, keyboard input and scroll position across four sections.
- [useScrollReveal](src/hooks/useScrollReveal.js) plays each entrance animation once.
- [useLockBodyScroll](src/hooks/useLockBodyScroll.js) manages background scrolling and Tab navigation while a dialog is open.

## How Contact Works

The form checks the name, message and either an email address or international phone number. Switching channels preserves the name and message and clears the contact field.

```mermaid
flowchart LR
    fields{"Valid input?"} -->|No| fix["Focus first error"]
    fields -->|Yes| mode{"Channel"}
    mode -->|Email| post["Formspree"]
    post -->|Accepted| clear["Clear form"]
    post -->|Error| keep["Keep draft"]
    mode -->|WhatsApp| draft["Open draft"]
    draft --> send["Send in WhatsApp"]
    classDef decision fill:#FBF3E6,stroke:#94530A,color:#241F17
    classDef action fill:#DCE9E6,stroke:#146661,color:#0D423F
    classDef complete fill:#146661,stroke:#4C8B85,color:#FFFFFF
    class fields,mode decision
    class fix,post,keep,draft action
    class clear,send complete
```

Email submissions use a hidden honeypot, a guard against duplicate requests and a 15-second timeout. A successful response or HTTP 429 starts a 30-second email cooldown. WhatsApp opens a draft for the visitor to review and send.

## Privacy and Analytics

The site keeps form drafts in memory. Umami stays off by default. To enable it, set the public website ID in [analytics.js](src/utils/analytics.js) or supply `VITE_UMAMI_WEBSITE_ID` at build time.

Analytics runs only on the canonical HTTPS origin in production and respects Do Not Track and Global Privacy Control. Events exclude form values, query strings and URL fragments. See the [privacy policy](PRIVACY.md) and [security policy](SECURITY.md).

## Design System

[tailwind.config.js](tailwind.config.js) defines the cream, teal, mango and ink colors, corner radii and shadows. [fonts.css](src/fonts.css) loads Space Grotesk for headings, Plus Jakarta Sans for body text and Caveat for accents.

Project cards display one, two or three at a time as the viewport widens. Certifications use two cards per page below 640 pixels, a grid at intermediate widths and up to eight cards per page from 1280 pixels.

## Accessibility

- Skills and certification tabs support arrow keys. Certification tabs also support Home and End.
- Dialogs move focus to the close control, respond to Escape and return focus when closed.
- Form errors identify invalid fields, link each message to its input and focus the first error.
- Visible focus styles, alternative text and labels support keyboard and screen reader navigation.
- Reduced motion preferences shorten transitions and skip scroll reveals.

## Performance

The homepage preloads two fonts and a responsive WebP portrait. The loader closes when the portrait loads or fails, with a three-second fallback. Project screenshots and avatars load lazily. The viewer requests a certificate image only when someone opens it.

## SEO

[index.html](index.html) defines the page title, description, canonical URL, Open Graph tags, Twitter Card tags and Person structured data. A dedicated 1280 by 640 social card supplies the website preview.

The [sitemap](public/sitemap.xml) lists the homepage. Section links share that URL. The [404 page](404.html) uses `noindex` and links back to the portfolio.

## Deployment

| Host | Configuration | Build | Base path |
| --- | --- | --- | --- |
| GitHub Pages | [deploy.yml](.github/workflows/deploy.yml) | `npm run build` | `/portfolio/` |
| Netlify | [netlify.toml](netlify.toml) | `npm run build:root` | `/` |
| Vercel | [vercel.json](vercel.json) | `npm run build:root` | `/` |

The GitHub Actions workflow runs `npm ci` and builds on pushes to `main`, then publishes `dist/`. Run lint and tests locally because the workflow skips those checks.

For a custom domain on a root build, set `SITE_URL` to the final HTTPS origin. The build uses it for canonical links, social metadata, the sitemap and crawler instructions.

## Known Limitations

- GitHub Pages publishes [robots.txt](public/robots.txt) under `/portfolio/`. Crawlers look for it at the domain root. The [deployment guide](docs/DEPLOYMENT.md#search-and-sharing) explains how to advertise the sitemap.
- Formspree acceptance confirms a submission reached the service. Final inbox delivery depends on the provider.
- When analytics is enabled, the WhatsApp event records an attempt to open a draft. The site cannot confirm whether the visitor sent the message.

## Documentation

| Guide | Topics |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Rendering, navigation, shared hooks and responsive layouts |
| [Content Guide](docs/CONTENT_GUIDE.md) | Adding projects, replacing documents and managing author links |
| [Contact and Analytics](docs/CONTACT_AND_ANALYTICS.md) | Validation rules, error states, delivery and Umami events |
| [Deployment](docs/DEPLOYMENT.md) | Hosting options, environment variables, release checks and troubleshooting |

## License

Copyright 2026 Ubaid Ahmad. All rights reserved.

The [license](LICENSE) permits personal study and reference. Copying, modifying, redistributing, republishing or using the work in a commercial or client project requires prior written permission.

## Acknowledgements

The repository includes the [font and icon licenses](public/assets/fonts/) for Space Grotesk, Plus Jakarta Sans, Caveat and Font Awesome Free. Thanks to the collaborators who provided testimonials.
