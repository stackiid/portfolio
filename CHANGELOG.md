# Changelog

## 26 December 2026 | Portfolio update

### Navigation and accessibility

- Made Specializations the first and selected category, followed by Courses. Preserved all 37 entries, including one pending course.
- Kept Download CV as the main action and made it available in the phone header. Added the missing Education link to mobile navigation.
- Adjusted low-contrast captions, dates, form errors, placeholders and project hints. Improved small-screen spacing and prevented closed dialogs from receiving keyboard focus.
- Added descriptive text for document images and testimonial portraits. Decorative images retain empty alternatives.

### Search and sharing

- Added a 1280 × 640 JPEG social preview based on the supplied portrait.
- Corrected the canonical URL, Open Graph and X card metadata, structured data, manifest paths, robots file and sitemap.
- Added a standalone 404 page, a link back to the portfolio and root deployment configurations for Netlify and Vercel.
- Fixed the HerDev company link. Retained the existing GitHub Pages workflow without edits.

### Performance, privacy and reliability

- Removed the two-second minimum loader delay. Retained the portrait readiness check and a timeout.
- Self-hosted the typefaces and icon glyphs. Added an intermediate responsive portrait size and compressed oversized certificates and avatars.
- Reduced the public image collection from 23.24 MB to 4.87 MB, including the new preview. The measurements cover all image files on disk. They do not describe a single page load.
- Kept unused originals, including the offer letter, outside the published build.
- Added HTTPS fallback handling, a Content Security Policy and host-specific security headers. Updated the dependency lockfile.
- Added email and phone checks, field limits, a honeypot, duplicate prevention, timeout handling, retry feedback and a short email cooldown.
- Added optional Umami page views and four events. Analytics remains off until configured.

### Local verification

Lighthouse 13.9.1 ran against the production build on the local preview server with analytics disabled. Mobile figures are the medians of three runs. Desktop figures come from one run. Hosting, network conditions and hardware can change these results.

| Check | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 96 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 0.9 s | 0.2 s |
| Largest contentful paint | 1.8 s | 0.4 s |
| Total blocking time | 210 ms | 0 ms |
| Cumulative layout shift | 0 | 0 |

A clean install, lint, eight automated tests and the production build passed with Node.js 20.20.2. The dependency audit returned zero known vulnerabilities at the time of testing.

Chromium checks covered the Pages and domain-root builds, deep links, keyboard navigation, the mobile menu, all 36 issued credential images, the collaboration document, CV download and nested missing URLs. All 11 project demos and 11 repository URLs responded with HTTP 200. LinkedIn blocked direct automated link checks.

Form submissions, WhatsApp navigation and analytics collection were intercepted in local tests. No test messages were delivered. Publishing, analytics account activation and repository settings remain separate from the code release.
