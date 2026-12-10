import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogs";
import { BookOpen, Clock, ArrowRight, Search, X } from "lucide-react";
import Layout from "../components/Layout";
import { usePageSEO } from "../utils/seo";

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
      name: "DOURISM Spiritual Travel Blog",
      description:
        "Authentic pilgrimage guides, darshan timings, itineraries, and local travel tips for Gaya Ji, Bodh Gaya, Rajgir, Varanasi, Ayodhya, Prayagraj, and Vrindavan.",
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
        image: `https://www.dourism.com${post.coverImage}`,
        url: `https://www.dourism.com/blog/${post.slug}`,
      })),
    }),
    []
  );

  usePageSEO({
    title: "DOURISM Spiritual Travel Blog • Bihar & UP Pilgrimage Guides",
    description:
      "Read authentic pilgrimage guides, darshan timings, itineraries, and local travel tips for Gaya Ji, Bodh Gaya, Rajgir, Varanasi, Ayodhya, Prayagraj, and Vrindavan.",
    keywords:
      "Bihar spiritual travel blog, UP yatra guide, Gaya Ji Pind Daan vidhi, Kashi itinerary, Ayodhya darshan guide, Mathura Vrindavan guide, Prayagraj Sangam guide, Vaishali Kesaria guide",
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
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-8">
        <section className="glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/60">
            <BookOpen className="w-3.5 h-3.5" /> DOURISM Yatra Journal
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Sacred Travel Guides & Local Wisdom
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base opacity-85">
            Practical temple timings, ritual guides, and peaceful itineraries written to help families plan stress-free yatras across Bihar and Uttar Pradesh.
          </p>

          {/* Search & Category Filter */}
          <div className="max-w-2xl mx-auto pt-2 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search guides (e.g. Pind Daan, Kashi, Ram Mandir, Vrindavan, Sangam)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full glass-panel-strong rounded-xl pl-10 pr-10 py-3 outline-none placeholder:text-[#4A4A4A]/60"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-3 p-0.5 rounded-full hover:bg-white/60 transition cursor-pointer"
                >
                  <X className="w-4 h-4 opacity-70" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === cat.name
                      ? "bg-white shadow-sm"
                      : "bg-white/50 hover:bg-white/80"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Cards Grid */}
        {filteredPosts.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center space-y-3">
            <p className="text-lg font-bold">No matching travel guides found</p>
            <p className="text-sm opacity-80">
              Try another temple name or reset your search and category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/85 hover:bg-white transition cursor-pointer"
            >
              Show All {BLOG_POSTS.length} Guides
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="h-56 overflow-hidden relative">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs opacity-75 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                      <span>•</span>
                      <span>{post.publishedDate}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold leading-snug">
                      <Link to={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-sm opacity-85 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                  <span className="text-xs font-medium opacity-75">{post.author}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-white/85 hover:bg-white transition shadow-sm"
                  >
                    Read Guide <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </Layout>
  );
}