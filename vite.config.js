import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const pagesUrl = "https://stackiid.github.io/portfolio/";

function rootUrl(env) {
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  const origin =
    env.SITE_URL ||
    (env.NETLIFY && env.URL) ||
    (vercelHost && "https://" + vercelHost);
  if (!origin) return pagesUrl; // A local test of a root build has no public domain.
  const url = new URL(origin);
  if (url.protocol !== "https:" || url.href !== url.origin + "/") {
    throw new Error(
      "Set SITE_URL to a plain HTTPS origin without a path or credentials.",
    );
  }
  return url.href;
}

// The host handles the first request. This early fallback preserves paths, queries
// and fragments on public hosts. Local development and LAN testing stay on HTTP.
function preferHttps() {
  const local =
    /^(localhost|\[::1\]|(?:127|10)\.\d+\.\d+\.\d+|(?:192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+)$/;
  if (location.protocol === "http:" && !local.test(location.hostname)) {
    const url = new URL(location.href);
    url.protocol = "https:";
    location.replace(url.href);
  }
}
const redirect = "(" + preferHttps.toString() + ")()";
const digest = createHash("sha256").update(redirect).digest("base64");
const policy = [
  "default-src 'self'",
  "script-src 'self' 'sha256-" + digest + "' https://cloud.umami.is",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://formspree.io https://cloud.umami.is https://gateway.umami.is",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self' https://formspree.io",
].join("; ");

// MPA mode keeps unknown URLs from silently returning a successful homepage.
function local404(server) {
  return () => {
    server.middlewares.use(async (req, res, next) => {
      if (
        !["GET", "HEAD"].includes(req.method) ||
        !req.headers.accept?.includes("text/html")
      )
        return next();
      const path = req.url.split("?")[0];
      if (["/", "/index.html", "/404.html"].includes(path)) return next();
      try {
        const html = server.transformIndexHtml
          ? await server.transformIndexHtml(
              "/404.html",
              readFileSync("404.html", "utf8"),
            )
          : readFileSync(
              resolve(server.config.build.outDir, "404.html"),
              "utf8",
            );
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(html);
      } catch (error) {
        next(error);
      }
    });
  };
}

export default defineConfig(({ mode, command }) => {
  const root = mode === "root";
  const site = root
    ? rootUrl(
        loadEnv(mode, process.cwd(), ["SITE_URL", "NETLIFY", "URL", "VERCEL_"]),
      )
    : pagesUrl;
  return {
    base: root ? "/" : "/portfolio/",
    appType: "mpa",
    build: {
      rolldownOptions: {
        input: { index: resolve("index.html"), error: resolve("404.html") },
      },
    },
    plugins: [
      react(),
      {
        name: "portfolio-pages",
        configureServer: local404,
        configurePreviewServer: local404,
        transformIndexHtml(html) {
          const output = html.replaceAll(pagesUrl, site);
          if (command !== "build") return output;
          return output.replace(
            '<meta charset="UTF-8" />',
            `<meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="${policy}" />
    <script>${redirect}</script>`,
          );
        },
        writeBundle(options) {
          for (const file of ["sitemap.xml", "robots.txt"]) {
            const source = readFileSync(resolve("public", file), "utf8");
            writeFileSync(
              resolve(options.dir, file),
              source.replaceAll(pagesUrl, site),
            );
          }
        },
      },
    ],
  };
});
