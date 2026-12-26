// A website ID is public. Leave this empty to make no analytics requests.
// GitHub Pages can use this setting without changing the deployment workflow.
const publicWebsiteId = "";
const siteId = import.meta.env.VITE_UMAMI_WEBSITE_ID || publicWebsiteId;
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const events = new Set([
  "cv-open",
  "cv-download",
  "contact-accepted",
  "whatsapp-open",
]);
let enabled = false;

export function startAnalytics() {
  if (
    !import.meta.env.PROD ||
    !uuid.test(siteId) ||
    location.protocol !== "https:" ||
    location.origin !==
      new URL(document.querySelector('link[rel="canonical"]').href).origin ||
    navigator.doNotTrack === "1" ||
    navigator.globalPrivacyControl ||
    enabled
  )
    return;

  enabled = true;
  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.dataset.websiteId = siteId;
  script.dataset.autoTrack = "false";
  script.dataset.excludeSearch = "true";
  script.dataset.excludeHash = "true";
  script.addEventListener("load", () => send());
  document.head.append(script);
}

function send(name) {
  // Keep query parameters, the referrer, contact values and external URLs out.
  window.umami?.track((props) => ({
    website: props.website,
    hostname: location.hostname,
    url: location.pathname,
    title: document.title,
    language: props.language,
    screen: props.screen,
    referrer: "",
    ...(name ? { name } : {}),
  }));
}

export function trackEvent(name) {
  if (enabled && events.has(name)) send(name);
}
