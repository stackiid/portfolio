# Portfolio architecture

[Portfolio README](../README.md) · [Content guide](CONTENT_GUIDE.md) · [Deployment](DEPLOYMENT.md)

The homepage has one React root and ten sections. The browser handles navigation, filters and dialogs. Vite also builds a standalone [404 page](../404.html), so a missing URL can return an actual 404 response.

## From HTML to the first screen

1. [index.html](../index.html) provides the page title, search description, canonical URL, social metadata and Person structured data. It preloads the portrait and two fonts. Visitors with JavaScript disabled get a direct CV link.
2. [main.jsx](../src/main.jsx) loads the styles, mounts React in `StrictMode` and calls `startAnalytics()`. The [analytics checks](CONTACT_AND_ANALYTICS.md#optional-analytics) run before the script can load.
3. [App.jsx](../src/App.jsx) renders the sections in order and owns two pieces of shared state, `heroSettled` and `cvModalOpen`. Other interactions live in the section or component that uses them.
4. [Hero.jsx](../src/sections/Hero/Hero.jsx) watches the actual portrait element. [whenImageReady](../src/utils/image.js) handles cached images and decoding. Loading ends on success or failure, with a three-second fallback in `App` for a stalled request.

## Find a section

A fragment such as `#certifications` points to an element in the homepage. When a visitor follows a deep link, `App` checks the fragment after mounting and scrolls to the matching section. The path `/portfolio/certifications` has no matching page.

| Page order | Section IDs |
| --- | --- |
| Introduction | `hero`, `about`, `skills` |
| Background | `experience`, `education` |
| Work and credentials | `projects`, `certifications`, `collaboration` |
| Feedback and enquiries | `testimonials`, `contact` |

The [navbar](../src/components/navigation/Navbar.jsx) has separate lists for desktop and mobile. Desktop shows a shorter selection. [Scroll dots](../src/components/navigation/ScrollDots.jsx) and the [footer](../src/components/common/Footer.jsx) have their own lists. When adding or renaming a section, update its ID, its position in `App` and the relevant lists together.

[useActiveSection](../src/hooks/useActiveSection.js) uses `IntersectionObserver` to detect sections in a band near the middle of the viewport. If two sections overlap the band, the last matching ID in the supplied list wins.

## Follow a project card

The project gallery shows how content and interactions fit together.

1. [projects.js](../src/data/projects.js) supplies the screenshot, description, tags and independent demo and repository settings.
2. [ProjectCarousel.jsx](../src/sections/Projects/ProjectCarousel.jsx) renders one card per record. [useCarousel](../src/hooks/useCarousel.js) measures the first item, moves the track and updates the arrow states after scrolling or resizing.
3. [ProjectCard.jsx](../src/components/cards/ProjectCard.jsx) handles tap state and outside taps. [index.css](../src/index.css) reveals the back on mouse hover or visible keyboard focus on a link.
4. [LazyImage.jsx](../src/components/common/LazyImage.jsx) reserves space from the supplied dimensions. Its placeholder changes when the image finishes decoding or fails to load.

### Layout by viewport width

| Width in CSS pixels | Projects in view | Certifications |
| --- | --- | --- |
| Below 640 | 1 | Two stacked cards per carousel page |
| 640 to 767 | 1 | Two-column grid |
| 768 to 1023 | 2 | Two-column grid |
| 1024 to 1279 | 2 | Three-column grid |
| 1280 and above | 3 | Up to eight cards per page in four columns |

[Certifications](../src/sections/Certifications/Certifications.jsx) derives category and provider counts from the records. Switching category resets the provider to All. Changing either filter remounts the carousel at its first page. Certification pages advance manually.

## Dialogs and keyboard controls

- The navigation and About section open the same [CV dialog](../src/components/common/CvModal.jsx). The viewer creates the PDF iframe only after the visitor selects “View the CV”.
- Certifications and Collaboration use [DocumentModal](../src/components/common/DocumentModal.jsx) for image previews. The document title and subtitle supply alternative text. A missing certificate image produces a text fallback.
- [useLockBodyScroll](../src/hooks/useLockBodyScroll.js) locks background scrolling and handles Tab at the first and last modal controls. The dialogs focus their close button, listen for Escape and restore focus when closed.
- Left and Right move between Skills or Certifications tabs. The certification tabs also support Home and End. On a focused carousel, Left and Right scroll the track.
- [useScrollReveal](../src/hooks/useScrollReveal.js) animates an element once with Anime.js. With reduced motion enabled, the element appears immediately. The hook also handles newly mounted elements after a filter change.

## Styles and media

[Tailwind configuration](../tailwind.config.js) defines cream, teal, mango and ink colors. [fonts.css](../src/fonts.css) maps local WOFF2 files to Space Grotesk, Plus Jakarta Sans, Caveat and the icon fonts. [PostCSS](../postcss.config.js) applies Tailwind and Autoprefixer.

The portrait uses 320, 480 and 640 pixel WebP sources. Project images and avatars use native lazy loading. Credential images load when opened. See [updating images and the CV](CONTENT_GUIDE.md#images-and-cv) before changing filenames or dimensions.
