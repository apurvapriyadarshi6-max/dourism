import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogs";
import { DESTINATIONS } from "../data/destinations";
import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  CheckCircle2,
  MapPin,
  MessageCircle,
  HelpCircle,
  Home,
  Compass,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import Layout, { WHATSAPP_NUMBER } from "../components/Layout";
import { usePageSEO } from "../utils/seo";
import { formatDualPrice, useLiveUsdRate } from "../utils/currency";

function resolveImageUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `https://www.dourism.com${path.startsWith("/") ? path : `/${path}`}`;
}

function AdSenseSlot({ adSlot = "YOUR_AD_SLOT_ID", className = "" }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded or blocked in local/preview environment
    }
  }, []);

  return (
    <div
      aria-label="Sponsored Advertisement"
      className={`glass-panel-strong rounded-2xl p-3 sm:p-4 text-center space-y-1.5 ${className}`}
    >
      <span className="block text-[10px] font-semibold uppercase tracking-widest opacity-60">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}

export default function BlogPostPage() {
  const usdRate = useLiveUsdRate();
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpenFaqIdx(0);
  }, [slug]);

  const relatedPlace = post
    ? DESTINATIONS.find((d) => d.id === post.relatedPlaceId)
    : null;

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 4);
  }, [post]);

  const seoSchema = useMemo(() => {
    if (!post) return null;
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: resolveImageUrl(post.coverImage),
        url: `https://www.dourism.com/blog/${post.slug}`,
        datePublished: post.publishedDate,
        author: {
          "@type": "Person",
          name: post.author || "Apurva Priyadarshi",
        },
        publisher: {
          "@type": "Organization",
          name: "DOURISM",
          logo: {
            "@type": "ImageObject",
            url: "https://www.dourism.com/images/logo.png",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://www.dourism.com/blog/${post.slug}`,
        },
      },
    ];

    if (Array.isArray(post.faqs) && post.faqs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }

    return schemas;
  }, [post]);

  usePageSEO({
    title: post ? `${post.title} | DOURISM` : "Article Not Found | DOURISM",
    description: post
      ? post.metaDescription || post.excerpt
      : "DOURISM spiritual travel blog.",
    keywords: post ? post.keywords || "" : "",
    canonicalPath: post ? `/blog/${post.slug}` : "/blog",
    ogImage: post
      ? resolveImageUrl(post.coverImage)
      : "https://www.dourism.com/images/logo.png",
    schema: seoSchema,
    noIndex: !post,
  });

  if (!post) {
    return (
      <Layout>
        <main className="max-w-3xl mx-auto px-3 sm:px-4 py-12 sm:py-16 text-center">
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-10 space-y-4">
            <h1 className="text-xl sm:text-2xl font-bold">Guide Not Found</h1>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white/85 font-semibold text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Guides
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  const hasSections = Array.isArray(post.sections) && post.sections.length > 0;
  const contentLength = hasSections
    ? post.sections.length
    : Array.isArray(post.content)
    ? post.content.length
    : 0;
  const midAdIndex = contentLength >= 2 ? 1 : -1;

  return (
    <Layout backgroundImage={post.coverImage}>
      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/blog"
            className="glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> All Guides
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full glass-panel-strong truncate max-w-[60%]">
            {post.category}
          </span>
        </div>

        {/* Main Article Container */}
        <article className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden">
          {post.coverImage && (
            <div className="h-44 sm:h-80 overflow-hidden bg-white/40">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-4 sm:p-10 space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs font-semibold opacity-80">
              <span className="flex items-center gap-1">
                <User className="w-3 h-3 sm:w-3.5 sm:h-3.5" />{" "}
                {post.author || "Apurva Priyadarshi"}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {post.publishedDate}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {post.readTime}
              </span>
            </div>

            <h1 className="text-xl sm:text-4xl font-bold leading-snug sm:leading-tight">
              {post.title}
            </h1>

            <p className="text-xs sm:text-lg font-medium opacity-90 leading-relaxed border-l-3 sm:border-l-4 border-[#4A4A4A]/50 pl-3 sm:pl-4">
              {post.excerpt}
            </p>

            {/* Article Sections (Supports both `sections` and `{ heading, body }` `content` structures) */}
            <div className="space-y-5 sm:space-y-8 pt-1 sm:pt-2">
              {hasSections
                ? post.sections.map((sec, idx) => (
                    <div key={idx} className="space-y-5 sm:space-y-8">
                      <section className="space-y-2 sm:space-y-3">
                        <h2 className="text-base sm:text-2xl font-bold">
                          {sec.heading}
                        </h2>
                        {Array.isArray(sec.paragraphs) &&
                          sec.paragraphs.map((para, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-xs sm:text-base leading-relaxed opacity-90"
                            >
                              {para}
                            </p>
                          ))}
                        {Array.isArray(sec.bullets) && (
                          <ul className="space-y-1.5 sm:space-y-2 pt-0.5">
                            {sec.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="glass-panel-strong rounded-xl p-2.5 sm:p-3.5 text-xs sm:text-sm flex items-start gap-2 sm:gap-2.5"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 mt-0.5" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                      {idx === midAdIndex && <AdSenseSlot />}
                    </div>
                  ))
                : Array.isArray(post.content) &&
                  post.content.map((item, idx) => {
                    const node =
                      typeof item === "string" ? (
                        <p className="text-xs sm:text-base leading-relaxed opacity-90">
                          {item}
                        </p>
                      ) : (
                        <section className="space-y-2 sm:space-y-3">
                          {item.heading && (
                            <h2 className="text-base sm:text-2xl font-bold">
                              {item.heading}
                            </h2>
                          )}
                          {item.body && (
                            <p className="text-xs sm:text-base leading-relaxed opacity-90 whitespace-pre-line">
                              {item.body}
                            </p>
                          )}
                        </section>
                      );

                    return (
                      <div key={idx} className="space-y-5 sm:space-y-8">
                        {node}
                        {idx === midAdIndex && <AdSenseSlot />}
                      </div>
                    );
                  })}
            </div>

            {/* Compact Accordion FAQ Section */}
            {Array.isArray(post.faqs) && post.faqs.length > 0 && (
              <section className="pt-4 sm:pt-6 border-t border-white/60 space-y-2.5 sm:space-y-4">
                <h2 className="text-base sm:text-2xl font-bold flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" /> Frequently Asked Questions
                </h2>
                <div className="space-y-2 sm:space-y-3">
                  {post.faqs.map((faq, fIdx) => {
                    const isOpen = openFaqIdx === fIdx;
                    return (
                      <div
                        key={fIdx}
                        className="glass-panel-strong rounded-xl sm:rounded-2xl overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : fIdx)}
                          className="w-full p-3 sm:p-4 text-left flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <h3 className="font-bold text-xs sm:text-base leading-snug">
                            {faq.question}
                          </h3>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-3 pb-3 sm:px-4 sm:pb-4 pt-0 text-xs sm:text-sm opacity-85 leading-relaxed border-t border-white/40">
                            <p className="pt-2">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Internal Link Card to Destination Package, Homestays & Guides */}
        {relatedPlace && (
          <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-3.5 sm:space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65">
                  <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Plan This Yatra
                </span>
                <h3 className="text-base sm:text-2xl font-bold leading-snug">
                  {relatedPlace.name} Packages (
                  {relatedPlace.packages?.[0]?.price
                    ? formatDualPrice(relatedPlace.packages[0].price, {
                        compact: true,
                        rate: usdRate,
                      })
                    : "Custom"}{" "}
                  onwards)
                </h3>
                <p className="text-xs sm:text-sm opacity-85">
                  Includes verified local guide, clean family stay, and custom itinerary.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
                <Link
                  to={`/place/${relatedPlace.id}`}
                  className="text-center px-3 py-2.5 sm:px-5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm bg-white/90 hover:bg-white transition shadow-sm"
                >
                  View Packages →
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Namaste DOURISM! I read your guide "${post.title}" and want to plan a trip to ${relatedPlace.name}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-center px-3 py-2.5 sm:px-5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1.5 sm:gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Ask WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="pt-2.5 sm:pt-3 border-t border-white/50 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-semibold">
              <Link
                to="/homestays"
                className="px-3 py-2 sm:px-3.5 rounded-xl glass-panel-strong hover:bg-white/85 transition flex items-center justify-center sm:justify-start gap-1.5"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span>Family Homestays</span>
              </Link>
              <Link
                to="/guides"
                className="px-3 py-2 sm:px-3.5 rounded-xl glass-panel-strong hover:bg-white/85 transition flex items-center justify-center sm:justify-start gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>Local Guides</span>
              </Link>
            </div>
          </section>
        )}

        {/* More Related Pilgrim Guides (1-Col on Mobile, 2-Col on Tablet/Desktop) */}
        {relatedPosts.length > 0 && (
          <section className="space-y-2.5 sm:space-y-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-base sm:text-xl font-bold">More Pilgrim Guides</h2>
              <Link
                to="/blog"
                className="text-xs font-bold inline-flex items-center gap-1 hover:underline"
              >
                See All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  to={`/blog/${rPost.slug}`}
                  className="glass-panel rounded-xl sm:rounded-2xl p-3 sm:p-4 flex flex-col justify-between space-y-2 hover:bg-white/55 transition"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold opacity-70">
                      {rPost.category}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold leading-snug">
                      {rPost.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold inline-flex items-center gap-1">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}