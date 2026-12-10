import { useEffect, useMemo } from "react";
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
} from "lucide-react";
import Layout, { WHATSAPP_NUMBER } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const relatedPlace = post
    ? DESTINATIONS.find((d) => d.id === post.relatedPlaceId)
    : null;

  const seoSchema = useMemo(() => {
    if (!post) return null;
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: `https://www.dourism.com${post.coverImage}`,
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
      ? `https://www.dourism.com${post.coverImage}`
      : "https://www.dourism.com/images/logo.png",
    schema: seoSchema,
    noIndex: !post,
  });

  if (!post) {
    return (
      <Layout>
        <main className="max-w-3xl mx-auto px-4 py-16 text-center">
          <div className="glass-panel rounded-3xl p-10 space-y-4">
            <h1 className="text-2xl font-bold">Guide Not Found</h1>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/85 font-semibold text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Guides
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <Layout backgroundImage={post.coverImage}>
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10 space-y-8">
        <div className="flex items-center justify-between">
          <Link
            to="/blog"
            className="glass-panel-strong px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-4 h-4" /> All Travel Guides
          </Link>
          <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full glass-panel-strong">
            {post.category}
          </span>
        </div>

        {/* Main Article Container */}
        <article className="glass-panel rounded-3xl overflow-hidden">
          <div className="h-64 sm:h-80 overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold opacity-80">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {post.publishedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg font-medium opacity-90 leading-relaxed border-l-4 border-[#4A4A4A]/50 pl-4">
              {post.excerpt}
            </p>

            {/* Article Sections (Safely supports both `sections` and `content`) */}
            <div className="space-y-8 pt-2">
              {Array.isArray(post.sections) && post.sections.length > 0
                ? post.sections.map((sec, idx) => (
                    <section key={idx} className="space-y-3">
                      <h2 className="text-xl sm:text-2xl font-bold">
                        {sec.heading}
                      </h2>
                      {Array.isArray(sec.paragraphs) &&
                        sec.paragraphs.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-sm sm:text-base leading-relaxed opacity-90"
                          >
                            {para}
                          </p>
                        ))}
                      {Array.isArray(sec.bullets) && (
                        <ul className="space-y-2 pt-1">
                          {sec.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="glass-panel-strong rounded-xl p-3.5 text-sm flex items-start gap-2.5"
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))
                : Array.isArray(post.content) &&
                  post.content.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base leading-relaxed opacity-90"
                    >
                      {para}
                    </p>
                  ))}
            </div>

            {/* FAQ Section (Boosts Google Rich Results) */}
            {Array.isArray(post.faqs) && post.faqs.length > 0 && (
              <section className="pt-6 border-t border-white/60 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" /> Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {post.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="glass-panel-strong rounded-2xl p-4 sm:p-5 space-y-1.5"
                    >
                      <h3 className="font-bold text-base">{faq.question}</h3>
                      <p className="text-sm opacity-85 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Internal Link Card to Destination Package, Homestays & Guides (SEO + Conversion) */}
        {relatedPlace && (
          <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/65">
                  <MapPin className="w-3.5 h-3.5" /> Plan This Yatra
                </span>
                <h3 className="text-xl sm:text-2xl font-bold">
                  {relatedPlace.name} Packages (
                  {relatedPlace.packages?.[0]?.price || "Custom"} onwards)
                </h3>
                <p className="text-xs sm:text-sm opacity-85">
                  Includes verified local guide, clean family stay, and custom
                  itinerary.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                <Link
                  to={`/place/${relatedPlace.id}`}
                  className="flex-1 sm:flex-initial text-center px-5 py-3 rounded-xl font-semibold text-sm bg-white/90 hover:bg-white transition shadow-sm"
                >
                  View Packages →
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Namaste DOURISM! I read your guide "${post.title}" and want to plan a trip to ${relatedPlace.name}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 sm:flex-initial text-center px-5 py-3 rounded-xl font-semibold text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-white/50 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <Link
                to="/homestays"
                className="px-3.5 py-2 rounded-xl glass-panel-strong hover:bg-white/85 transition flex items-center gap-1.5"
              >
                <Home className="w-3.5 h-3.5" /> Browse Family Homestays
              </Link>
              <Link
                to="/guides"
                className="px-3.5 py-2 rounded-xl glass-panel-strong hover:bg-white/85 transition flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5" /> Book Verified Local Guides
              </Link>
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}