// Runs after `vite build`. Opens every route in headless Chrome, takes the
// rendered #root markup and head tags, and writes them into a static HTML file
// per route (dist/_pages/services.html, dist/_pages/blog/<slug>.html, ...),
// which .htaccess serves at /services and /blog/<slug>. Crawlers that do
// not run JavaScript (GPTBot, ClaudeBot, PerplexityBot) then get real content.
// Also writes dist/sitemap.xml and dist/404.html (the bare app shell).
//
// Chrome: CHROME_PATH, else the usual macOS / Linux install. GitHub's
// ubuntu-latest runners ship Google Chrome, so CI needs no download.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { loadEnv, preview } from "vite";
import puppeteer from "puppeteer-core";

const SITE = "https://airbridgedevs.com";
const STATIC_ROUTES = [
  "/",
  "/services",
  "/services/ai-driven-engineering-and-consulting",
  "/services/staff-augmentation",
  "/ai-expertise",
  "/about-us",
  "/contact-us",
  "/bookademo",
  "/case-studies",
  ...JSON.parse(readFileSync("src/lib/case-studies.json", "utf8")).map((c) => `/case-studies/${c.slug}`),
  "/blog",
  "/terms",
];

const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const chrome =
  env.CHROME_PATH ||
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium-browser",
    "/usr/bin/chromium",
  ].find(existsSync);
if (!chrome) throw new Error("prerender: no Chrome found, set CHROME_PATH");

// Blog slugs and dates straight from Supabase's REST API with the public anon key
const res = await fetch(
  `${env.VITE_SUPABASE_URL}/rest/v1/blog_posts?select=slug,updated_at,created_at&order=created_at.desc`,
  { headers: { apikey: env.VITE_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}` } },
);
if (!res.ok) throw new Error(`prerender: blog list failed, ${res.status} ${await res.text()}`);
const posts = await res.json();
const routes = [...STATIC_ROUTES, ...posts.map((p) => `/blog/${p.slug}`)];

// Off-topic posts stay published and keep working, but are kept out of search
// results and the sitemap. Same file the app reads, so the two cannot drift.
const noindexSlugs = new Set(
  JSON.parse(readFileSync("src/lib/noindex-posts.json", "utf8")),
);
const isNoindex = (route) => noindexSlugs.has(route.replace("/blog/", ""));

const template = readFileSync("dist/index.html", "utf8");
// Vite moves to the next free port if 4173 is taken; read back the one it used
const server = await preview({ logLevel: "warn" });
const origin = new URL(server.resolvedUrls.local[0]).origin;
const browser = await puppeteer.launch({ executablePath: chrome, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
// No analytics hits or pixel fires from the build
// Blog images are skipped too: only their URLs reach the HTML, and slow downloads time the build out
await page.setRequestInterception(true);
page.on("request", (r) =>
  /storage\/v1\/object|googletagmanager|google-analytics|facebook|calendly/.test(r.url()) ? r.abort() : r.continue(),
);

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const pages = [];
try {
  for (const route of routes) {
    await page.goto(`${origin}${route}`, { waitUntil: "networkidle0", timeout: 60000 });
    const out = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]').content,
      canonical: document.querySelector('link[rel="canonical"]').href,
      h1: document.querySelector("h1")?.textContent,
      root: document.getElementById("root").innerHTML,
    }));
    // A route that rendered the 404 page, a loading state or the homepage tags
    // would ship wrong HTML, so stop the build instead
    if (!out.h1 || out.h1 === "404" || out.h1 === "Post not found" || !out.canonical.endsWith(route.replace(/^\/$/, "")))
      throw new Error(`prerender: ${route} did not render (h1 "${out.h1}", canonical ${out.canonical})`);
    console.log(`prerender: ${route}  "${out.title}"`);
    pages.push({ route, ...out });
  }
} finally {
  await browser.close();
  server.httpServer.close();
}

// The untouched shell serves unknown URLs with a real 404 status (.htaccess),
// and still boots the app so a post published since the last build shows
writeFileSync(
  "dist/404.html",
  template
    .replace(/<title>.*?<\/title>/, "<title>Page not found | AirBridge Devs</title>")
    .replace(/\s*<link rel="canonical"[^>]*>/, ""),
);

for (const p of pages) {
  const t = escape(p.title);
  const d = escape(p.description);
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${p.canonical}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${p.canonical}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
    .replace('<div id="root"></div>', () => `<div id="root">${p.root}</div>`)
    .replace(
      "</head>",
      isNoindex(p.route) ? '  <meta name="robots" content="noindex, follow" />\n</head>' : "</head>",
    );
  // _pages/ keeps page files apart from real folders (Apache would otherwise
  // redirect /blog to /blog/ because dist/blog/ exists)
  const file = p.route === "/" ? "dist/index.html" : `dist/_pages${p.route}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const lastmod = Object.fromEntries(posts.map((p) => [`/blog/${p.slug}`, (p.updated_at || p.created_at).slice(0, 10)]));
lastmod["/blog"] = Object.values(lastmod).sort().at(-1);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => !isNoindex(r))
  .map((r) => `  <url><loc>${SITE}${r === "/" ? "/" : r}</loc>${lastmod[r] ? `<lastmod>${lastmod[r]}</lastmod>` : ""}</url>`)
  .join("\n")}
</urlset>
`,
);
console.log(
  `prerender: ${pages.length} pages, ${noindexSlugs.size} noindexed, ` +
    `${routes.filter((r) => !isNoindex(r)).length} in sitemap`,
);
