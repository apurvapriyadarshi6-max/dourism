import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogs";
import { BookOpen, Clock, ArrowRight, Search, X } from "lucide-react";
import Layout from "../components/Layout";
import { usePageSEO } from "../utils/seo";

function resolveImageUrl(path) {
  if (!path) return "https://www.dourism.com/images/logo.png";
  if (/^https?:\/\//i.test(path)) return path;
  return `https://www.dourism.com${path.startsWith("/") ? path : `/${path}`}`;
}

export default function BlogListPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const blogSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "DOURISM Spiritual & India Travel Blog",
      description:
        "Authentic pilgrimage guides, slow travel retreats, solo budgets, darshan timings, and local travel tips across India.",
      url: "https://www.dourism.com/blog",
      publisher: {
        "@type": "Organization",
        name: "DOURISM",
        logo: {
          "@type": "ImageObject",
          url: "https://www.dourism.com/images/logo.png",
        },
      },
      blogPost: BLOG_POSTS.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedDate,
        image: resolveImageUrl(post.coverImage),
        url: `https://www.dourism.com/blog/${post.slug}`,
      })),
    }),
    []
  );

  usePageSEO({
    title: "DOURISM Travel Blog • Pilgrimage, Slow Travel & India Yatra Guides",
    description:
      "Read authentic pilgrimage guides, wellness retreats, solo travel budgets, darshan timings, and itineraries across Bihar, Uttar Pradesh, and India.",
    keywords:
      "Bihar spiritual travel blog, UP yatra guide, India solo travel cost, slow travel homestays India, Gaya Ji Pind Daan vidhi, Kashi itinerary, Ayodhya darshan guide",
    canonicalPath: "/blog",
    ogImage: "https://www.dourism.com/images/logo.png",
    schema: blogSchema,
  });

  const categories = useMemo(() => {
    const counts = BLOG_POSTS.reduce((acc, post) => {
      acc[post.category] = (acc[post.category] || 0) + 1;
      return acc;
    }, {});

    return [
      { name: "All", count: BLOG_POSTS.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;

      if (!matchesCat) return false;
      if (!query) return true;

      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        (post.keywords && post.keywords.toLowerCase().includes(query))
      );
    });
  }, [search, selectedCategory]);

  return (
    <Layout>
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-8">
        {/* Compact Header & Search */}
        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 text-center space-y-3 sm:space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/60">
            <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> DOURISM Yatra Journal
          </span>
          <h1 className="text-2xl sm:text-5xl font-bold tracking-tight leading-tight">
            Sacred Travel Guides & Local Wisdom
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-base opacity-85">
            Practical temple timings, slow-travel retreats, solo budgets, and peaceful itineraries across Bihar, Uttar Pradesh, and India.
          </p>

          {/* Search & Horizontal Category Pills */}
          <div className="max-w-2xl mx-auto pt-1 sm:pt-2 space-y-2.5 sm:space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-3 sm:left-3.5 top-2.5 sm:top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search Pind Daan, Kashi, Coorg, Solo Cost, Ram Mandir..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full glass-panel-strong rounded-xl pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-base outline-none placeholder:text-[#4A4A4A]/60"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-2 sm:top-3 p-0.5 rounded-full hover:bg-white/60 transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70" />
                </button>
              )}
            </div>

            <div className="flex sm:flex-wrap sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`shrink-0 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === cat.name
                      ? "bg-white shadow-sm"
                      : "bg-white/55 hover:bg-white/80"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Cards Grid (1-Column on Mobile for clean readability, 2-Column on Tablet/Desktop) */}
        {filteredPosts.length === 0 ? (
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-8 sm:p-10 text-center space-y-2.5 sm:space-y-3">
            <p className="text-base sm:text-lg font-bold">
              No matching travel guides found
            </p>
            <p className="text-xs sm:text-sm opacity-80">
              Try another destination name or reset your search and category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white/85 hover:bg-white transition cursor-pointer"
            >
              Show All {BLOG_POSTS.length} Guides
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1 group"
              >
                <div>
                  <div className="h-44 sm:h-56 overflow-hidden relative bg-white/40">
                    <img
                      src={post.coverImage || "/images/logo.png"}
                      alt={post.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/logo.png";
                        e.currentTarget.className =
                          "w-full h-full object-contain p-8 bg-white/50";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-2.5 text-xs opacity-75 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 shrink-0" />{" "}
                        {post.readTime}
                      </span>
                      <span>•</span>
                      <span>{post.publishedDate}</span>
                    </div>

                    <h2 className="text-base sm:text-2xl font-bold leading-snug group-hover:underline">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-sm opacity-85 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-2 flex items-center justify-between">
                  <span className="text-xs font-medium opacity-75">
                    {post.author || "Apurva Priyadarshi"}
                  </span>
                  <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/85 group-hover:bg-white transition shadow-sm">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </section>
        )}
      </main>
    </Layout>
  );
}