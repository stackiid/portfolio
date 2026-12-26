# Contact and analytics

[Portfolio README](../README.md) · [Contact flow](../README.md#how-contact-works) · [Privacy](../PRIVACY.md) · [Security](../SECURITY.md)

The contact form starts in Email mode. Switching to WhatsApp keeps the name and message, clears the address or phone field and removes old errors. Values stay in React state for the current page. Reloading the page discards the draft.

## Where to make changes

- [contact.js](../src/data/contact.js) holds the public Formspree endpoint, WhatsApp destination and location.
- [Contact.jsx](../src/sections/Contact/Contact.jsx) controls the form, focus, status messages, timeouts and submission attempts.
- [Contact utilities](../src/utils/contact.js) define validation, the email cooldown and WhatsApp URL creation.
- [Analytics](../src/utils/analytics.js) decides whether Umami loads and which events the site can send.

## Validation

The validator trims each value before checking it. When several fields fail, the form shows the errors together and moves focus to the first invalid field. Each affected control points to its message with `aria-describedby`.

| Field | Accepted input |
| --- | --- |
| Name | Up to 80 characters, including at least one Unicode letter. Angle brackets and line breaks are rejected. |
| Email | Up to 254 characters, one `@`, a local part up to 64 characters and a dotted domain. The local part cannot start or end with a dot or contain consecutive dots. |
| WhatsApp number | Up to 24 typed characters. After removing spaces, parentheses and hyphens, the value must have 8 to 15 digits including the country code. An initial `+` is optional. The first digit must be nonzero. |
| Message | 10 to 2,000 characters after trimming. |

A hidden `_gotcha` field must stay empty. A pending email request blocks another submission. These browser checks supplement Formspree's spam controls. Direct requests can bypass the page.

## Email delivery

The browser posts `FormData` containing `name`, `email`, `message` and an empty `_gotcha` to `formspreeEndpoint`. It requests JSON and uses the HTTP status to decide what to show.

| Outcome | What the visitor sees | Draft and retry behavior |
| --- | --- | --- |
| HTTP 2xx | “Sent!” for up to four seconds | Clears the form and starts a 30-second email cooldown. |
| HTTP 429 | A message asking the visitor to wait | Keeps the draft and starts the same 30-second cooldown. |
| Other unsuccessful response or network failure | “Try Again” and a delivery warning | Keeps the draft. |
| Request still pending after 15 seconds | The browser aborts the request and shows the retry state. | Keeps the draft. Delivery remains unconfirmed. |

A successful response confirms Formspree accepted the request. To investigate a missing email, check the provider's submission history and delivery settings before resending.

## WhatsApp drafts

The browser builds a `wa.me` URL with one encoded `text` parameter containing the visitor's name, message and phone number. It requests a new tab and leaves the draft on the page. If the browser blocks the tab, allow pop-ups for the site and try again.

Opening the URL can share the draft with WhatsApp and place it in browser history. The visitor still needs to press Send in WhatsApp. The email cooldown applies only to Email mode.

## Optional analytics

Umami is off by default. For GitHub Pages, set `publicWebsiteId` in [analytics.js](../src/utils/analytics.js) to the public website UUID. On a host that supplies build variables, set `VITE_UMAMI_WEBSITE_ID` instead. A nonempty environment value takes precedence. Rebuild after changing either setting.

The script loads only in production with a valid UUID, HTTPS and an origin matching the canonical URL. A Do Not Track value of `1` or an enabled Global Privacy Control signal prevents loading. HTTP localhost previews therefore produce no events.

| Event | What it measures |
| --- | --- |
| Page view | The Umami script loaded and the site requested a page view. |
| `cv-open` | A visitor opened the CV options. |
| `cv-download` | A visitor requested a download. The browser controls the final save. |
| `contact-accepted` | Formspree returned a successful response. |
| `whatsapp-open` | The browser attempted to open a draft. A blocked tab can still count. |

The payload uses the website ID, hostname, path, page title, language and screen size. It excludes form values, destination links, query strings and fragments. The referrer field is empty. Keep private account tokens out of client code and `VITE_` variables.

## Check the form locally

1. Run `npm test` to check [validation and URL encoding](../tests/contact.test.js) without contacting either service.
2. Submit an empty form. Confirm three field errors appear, focus moves to Name and the browser sends no request.
3. Enter a name and a short message, then switch channels. The text should remain while the contact field clears.
4. For delivery testing, use a test form you control. Local development uses the configured public endpoint too. Check the draft after a simulated network failure before testing a successful submission.
