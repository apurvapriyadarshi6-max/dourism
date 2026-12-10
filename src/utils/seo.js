import { useEffect } from "react";

const SITE_URL = "https://www.dourism.com";

export function usePageSEO({
  title,
  description,
  keywords = "",
  canonicalPath = "/",
  ogImage = `${SITE_URL}/images/logo.png`,
  schema = null,
  noIndex = false,
}) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith("/")
      ? canonicalPath
      : `/${canonicalPath}`;
    const fullUrl = `${SITE_URL}${normalizedPath}`;
    const normalizedOgImage = ogImage.startsWith("http")
      ? ogImage.replace("https://dourism.com", SITE_URL)
      : `${SITE_URL}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;

    // 1. Update Document Title
    if (title) {
      document.title = title;
    }

    // Helper to update or create <meta> tags
    const setMeta = (selector, attrName, attrValue, content) => {
      if (!content) return;
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="keywords"]', "name", "keywords", keywords);
    setMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow"
    );

    // Open Graph Tags
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", fullUrl);
    setMeta('meta[property="og:image"]', "property", "og:image", normalizedOgImage);

    // Twitter Card Tags
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", normalizedOgImage);

    // 2. Update Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", fullUrl);

    // 3. Inject Page-Specific JSON-LD Schema (Article / FAQ / TouristAttraction)
    const existingScript = document.getElementById("dynamic-seo-schema");
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement("script");
      script.id = "dynamic-seo-schema";
      script.type = "application/ld+json";
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToClean = document.getElementById("dynamic-seo-schema");
      if (scriptToClean) scriptToClean.remove();
    };
  }, [title, description, keywords, canonicalPath, ogImage, schema, noIndex]);
}