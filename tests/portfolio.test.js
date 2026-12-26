import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { createServer } from "vite";

const pages = "https://stackiid.github.io/portfolio/";
const read = (file) => readFileSync(file, "utf8");

test("canonical, social metadata and sitemap use the Pages URL", () => {
  const html = read("index.html");
  const image = "assets/images/ubaid-ahmad-social.jpg";
  assert.ok(html.includes('rel="canonical" href="' + pages + '"'));
  for (const name of ["og:image", "twitter:image"]) {
    assert.ok(html.includes('"' + name + '" content="' + pages + image + '"'));
    assert.ok(html.includes('"' + name + ':alt"'));
  }
  assert.ok(statSync("public/" + image).size < 1000000);
  assert.ok(
    read("public/robots.txt").includes("Sitemap: " + pages + "sitemap.xml"),
  );
  assert.ok(read("public/sitemap.xml").includes("<loc>" + pages + "</loc>"));
  assert.ok(read("404.html").includes("noindex"));
  const manifest = JSON.parse(read("public/site.webmanifest"));
  assert.equal(manifest.start_url, "./");
  for (const icon of manifest.icons)
    assert.ok(statSync("public/" + icon.src).isFile());
});

test("all content files resolve and active external links use HTTPS", async () => {
  const server = await createServer({
    base: "/portfolio/",
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const load = async (name) =>
      (await server.ssrLoadModule("/src/data/" + name + ".js")).default;
    const [
      profile,
      projects,
      certifications,
      collaborations,
      testimonials,
      social,
      contact,
    ] = await Promise.all(
      [
        "profile",
        "projects",
        "certifications",
        "collaborations",
        "testimonials",
        "socialLinks",
        "contact",
      ].map(load),
    );
    const assets = [
      profile.resumeFile,
      profile.profileImage,
      ...profile.profileImageSrcSet
        .split(",")
        .map((s) => s.trim().split(" ")[0]),
      ...projects.map((p) => p.image),
      ...certifications.map((c) => c.image).filter(Boolean),
      ...collaborations
        .flatMap((c) => [c.companyLogo, c.documentImage])
        .filter(Boolean),
      ...testimonials.map((t) => t.avatar),
    ];
    for (const src of assets) {
      assert.ok(src.startsWith("/portfolio/assets/"), src);
      assert.ok(statSync(src.replace("/portfolio/", "public/")).isFile(), src);
    }
    const links = [
      contact.formspreeEndpoint,
      ...social.map((s) => s.url),
      ...testimonials
        .filter((t) => t.linkedinEnabled === true && t.linkedinUrl)
        .map((t) => t.linkedinUrl),
      ...projects.filter((p) => p.liveEnabled).map((p) => p.liveUrl),
      ...projects.filter((p) => p.repoEnabled).map((p) => p.repoUrl),
      ...collaborations
        .filter((c) => c.clientLink)
        .map((c) => c.clientLink.url),
    ];
    for (const link of links)
      assert.equal(new URL(link).protocol, "https:", link);
  } finally {
    await server.close();
  }
});
