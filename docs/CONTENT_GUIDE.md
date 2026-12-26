# Updating portfolio content

[Portfolio README](../README.md) · [Architecture](ARCHITECTURE.md) · [Release checks](DEPLOYMENT.md#release-checks)

Most edits belong in [src/data](../src/data/). Start `npm run dev` from the project root, change the relevant record and check the result in the browser. Use the [license](../LICENSE) to check permissions before reusing the work.

## Find the right file

| Change | Edit | Check on the page |
| --- | --- | --- |
| Name, titles, introduction, portrait and biography | [profile.js](../src/data/profile.js) | Hero, About and footer |
| Experience badge | [counters.js](../src/data/counters.js) | `yearsExperience` in the hero |
| Skill categories and items | [skills.js](../src/data/skills.js) | Tab order and skill names |
| Work and study history | [experience.js](../src/data/experience.js) and [education.js](../src/data/education.js) | Timeline order, dates and current role |
| Social profiles | [socialLinks.js](../src/data/socialLinks.js) | Hero and footer icons |
| Displayed location and contact destinations | [contact.js](../src/data/contact.js) | Contact and footer |
| Search and sharing copy | [index.html](../index.html) | Title, description, social cards and Person data |

If you change a title or public profile, also review `jobTitle` and `sameAs` in the JSON-LD block. That metadata lives in the HTML independently of the React data.

## Add a project

1. Put a WebP screenshot in [images/projects](../public/assets/images/projects/). The existing images are 1000 by 658 pixels.
2. Add a record to [projects.js](../src/data/projects.js) in the order you want it to appear. Give it a unique `id`, a `title`, a short `description` and an array of `tags`.
3. Use the existing `img()` helper with the filename for `image`. The helper adds the correct path for GitHub Pages and root hosting.
4. Pair `liveEnabled` with `liveUrl` and `repoEnabled` with `repoUrl`. Use complete HTTPS URLs. For a private repository, set `repoEnabled` to `false` and leave the demo enabled if it is public.
5. Open the card with a mouse, a tap and keyboard focus. Check the link destinations. A disabled or blank destination renders a disabled icon.

When adding or removing a project, update the count in the [page sections table](../README.md#page-sections). The site renders the array directly, while the README lists a fixed count.

## Update a testimonial

Each record in [testimonials.js](../src/data/testimonials.js) supplies `name`, `role`, `avatar`, `text` and `stars`. The author link has its own switch. These two fields come from Muhammad Dawood's entry.

```json
{
  "linkedinEnabled": true,
  "linkedinUrl": "https://www.linkedin.com/in/idavidkhan/"
}
```

Use the fields inside the existing author object. Set `linkedinEnabled` to the boolean `false` to keep the author static while retaining the URL. If someone has no profile, omit both fields.

[TestimonialCard.jsx](../src/sections/Testimonials/TestimonialCard.jsx) checks for the boolean `true` and an HTTPS LinkedIn personal profile under `/in/`. A missing URL, a company page or the string `"true"` leaves the author static. Only the portrait, name and role open a new tab. The quote and stars stay outside the link.

Use whole star ratings from 1 to 5. The hero and testimonial section each calculate the mean to one decimal place. With the current five entries, 23 stars divided by 5 gives 4.6.

## Publish a certificate

In [certifications.js](../src/data/certifications.js), each record has a `name`, `institute`, `type`, `date` and `image`. Keep provider spelling consistent because the filter groups by the exact `institute` value.

- Use `specialization` or `course`. [CATEGORY_DEFS](../src/sections/Certifications/Certifications.jsx) puts Specializations first, regardless of record order.
- For a pending document, set `image` to `null`. The entry still counts toward its category and opens the “Document coming soon” message.
- For an issued document, save the WebP in [images/credentials](../public/assets/images/credentials/), set the issue date, use the same base path as adjacent records and set `imageSize` to `[width, height]` in pixels.

For example, when the Front-End Development Libraries document arrives, update its existing record. Adding another record would count the same course twice. Check Courses, select freeCodeCamp and open the document.

Company credentials live separately in [collaborations.js](../src/data/collaborations.js). Set `documentImage` and `documentImageSize` for the viewer. The `clientLink` object controls the external company link independently.

## Images and CV

- Replace the [CV PDF](../public/assets/resume/ubaid-ahmad-resume.pdf) in place to keep existing links working. If the filename changes, update `resumeFile` in `profile.js`, the `noscript` link in `index.html` and any Markdown links to the PDF.
- For a new portrait, update the [three WebP sizes](../public/assets/images/profile/). Keep `profileImage`, `profileImageSrcSet`, the image preload and the Person image URL in sync.
- The [social image](../public/assets/images/ubaid-ahmad-social.jpg) supplies the Open Graph and Twitter Card previews. See [social previews](DEPLOYMENT.md#social-previews) when replacing it.
- Check [fonts.css](../src/fonts.css) before using a new Font Awesome class. The local fonts contain a subset of icons. A new icon may need both a glyph and a CSS mapping.

Vite copies the contents of `public/` into the build. Keep private paperwork outside that folder and out of Git. Files outside the build can still be visible in a public repository.

After editing, run `npm run lint` and `npm test`. Open changed external links yourself. The automated tests check HTTPS syntax and local file existence, while the destination page determines whether a link still works.
