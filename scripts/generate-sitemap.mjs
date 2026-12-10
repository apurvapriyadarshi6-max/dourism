import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { DESTINATIONS } from "../src/data/destinations.js";
import { BLOG_POSTS } from "../src/data/blogs.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_URL = "https://www.dourism.com";
const TODAY = new Date().toISOString().split("T")[0];

// XML-escape special characters (&, <, >, ", ') per sitemaps.org protocol
const escapeXml = (str) =>
  String(str).replace(/[<>&'"]/g, (ch) => {
    switch (ch) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case '"':
        return "&quot;";
      case "'":
        return "&apos;";
      default:
        return ch;
    }
  });

const staticRoutes = [
  { path: "/", lastmod: TODAY, priority: "1.0" },
  { path: "/blog", lastmod: TODAY, priority: "0.9" },
  { path: "/join-guide", lastmod: TODAY, priority: "0.7" },
  { path: "/list-homestay", lastmod: TODAY, priority: "0.7" },
  { path: "/contact", lastmod: TODAY, priority: "0.7" },
  { path: "/about", lastmod: TODAY, priority: "0.6" },
  { path: "/privacy-policy", lastmod: TODAY, priority: "0.5" },
  { path: "/terms", lastmod: TODAY, priority: "0.5" },
];

const destinationRoutes = DESTINATIONS.map((place) => ({
  path: `/place/${place.id}`,
  lastmod: TODAY,
  priority: "0.9",
}));

const blogRoutes = BLOG_POSTS.map((post) => ({
  path: `/blog/${post.slug}`,
  lastmod: post.publishedDate || TODAY,
  priority: "0.85",
}));

const allRoutes = [...staticRoutes, ...destinationRoutes, ...blogRoutes];

const xmlEntries = allRoutes
  .map(
    (route) =>
      `  <url>\n` +
      `    <loc>${escapeXml(`${SITE_URL}${route.path}`)}</loc>\n` +
      `    <lastmod>${escapeXml(route.lastmod)}</lastmod>\n` +
      `    <priority>${escapeXml(route.priority)}</priority>\n` +
      `  </url>`
  )
  .join("\n");

const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `${xmlEntries}\n` +
  `</urlset>\n`;

const outputPath = resolve(__dirname, "../public/sitemap.xml");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sitemapXml, "utf8");

console.log(
  `✓ Generated public/sitemap.xml with ${allRoutes.length} canonical URLs (${destinationRoutes.length} destinations, ${blogRoutes.length} blog posts).`
);