import { useEffect } from "react";

export function usePageSEO({
  title,
  description,
  keywords = "",
  canonicalPath = "/",
  ogImage = "https://dourism.com/images/logo.png",
  schema = null,
}) {
  useEffect(() => {
    const fullUrl = `https://dourism.com${canonicalPath}`;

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
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", fullUrl);
    setMeta('meta[property="og:image"]', "property", "og:image", ogImage);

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
  }, [title, description, keywords, canonicalPath, ogImage, schema]);
}