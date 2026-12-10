import { useState, useEffect, useMemo } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { BLOG_POSTS } from "../data/blogs";
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  CheckCircle2,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import Layout, { WHATSAPP_NUMBER, COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function PlacePage() {
  const { placeId } = useParams();
  const cleanId = placeId?.toLowerCase().trim();

  // 1. Pehle exact match check karein, nahi mila toh partial match (e.g. "vrindavan" -> "mathura-vrindavan")
  const place = useMemo(() => {
    if (!cleanId) return null;
    return (
      DESTINATIONS.find((p) => p.id.toLowerCase() === cleanId) ||
      DESTINATIONS.find(
        (p) =>
          p.id.toLowerCase().includes(cleanId) ||
          p.name.toLowerCase().includes(cleanId)
      )
    );
  }, [cleanId]);

  const relatedBlog = useMemo(() => {
    if (!place) return null;
    return BLOG_POSTS.find((b) => b.relatedPlaceId === place.id);
  }, [place]);

  const [travelerName, setTravelerName] = useState("");
  const [queryText, setQueryText] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [placeId]);

  const placeSchema = useMemo(() => {
    if (!place) return null;
    return {
      "@context": "https://schema.org",
      "@type": "TouristAttraction",
      name: `${place.name} Spiritual Tour & Packages`,
      description: place.fullDetails,
      image: `https://dourism.com${place.defaultBg}`,
      url: `https://dourism.com/place/${place.id}`,
      address: {
        "@type": "PostalAddress",
        addressRegion: place.state,
        addressCountry: "IN",
      },
      offers: place.packages.map((pkg) => ({
        "@type": "Offer",
        name: pkg.title,
        price: pkg.price.replace(/[^\d]/g, ""),
        priceCurrency: "INR",
        description: pkg.includes,
      })),
    };
  }, [place]);

  usePageSEO({
    title: place
      ? `${place.name} Yatra Packages, Local Guides & Homestays | DOURISM`
      : "Destination Not Found | DOURISM",
    description: place
      ? `Book ${place.name} spiritual tour packages starting at ${place.packages[0].price}. Explore ${place.highlights.join(", ")} with verified local guides & family homestays.`
      : "Explore spiritual destinations across Bihar and Uttar Pradesh with DOURISM.",
    keywords: place
      ? `${place.name} tour package, ${place.name} local guide, ${place.name} homestay, ${place.state} spiritual tourism, ${place.highlights.join(", ")}`
      : "",
    canonicalPath: place ? `/place/${place.id}` : "/",
    ogImage: place
      ? `https://dourism.com${place.defaultBg}`
      : "https://dourism.com/images/logo.png",
    schema: placeSchema,
  });

  // 2. Agar partial match mila hai (e.g., /place/vrindavan), toh canonical URL (/place/mathura-vrindavan) par redirect karein
  if (place && place.id !== placeId) {
    return <Navigate to={`/place/${place.id}`} replace />;
  }

  // 3. Agar koi bhi match nahi mila tabhi Not Found dikhayein
  if (!place) {
    return (
      <Layout>
        <main className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
          <div className="glass-panel rounded-3xl p-10 space-y-4">
            <h1 className="text-2xl font-bold">Destination Not Found</h1>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/85 font-semibold text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Destinations
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  const activeBg = place.secondaryBg || place.defaultBg;

  const openWhatsApp = (message) => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const openEmail = (subject, body) => {
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Layout backgroundImage={activeBg}>
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="glass-panel-strong px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Destinations
          </Link>
          <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full glass-panel-strong">
            {place.state} • {place.country}
          </span>
        </div>

        <section className="glass-panel rounded-3xl p-6 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/65">
              {place.state}, {place.country}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/45">
              Best Season: {place.bestTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold">{place.name}</h1>
          <p className="text-base font-medium opacity-80">{place.tagline}</p>
          <p className="text-sm sm:text-base leading-relaxed">{place.fullDetails}</p>

          <div className="pt-2 flex flex-wrap gap-2">
            {place.highlights.map((item, idx) => (
              <span
                key={idx}
                className="glass-panel-strong text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> {item}
              </span>
            ))}
          </div>
        </section>

        {/* Related Travel Guide Banner (Internal SEO Link) */}
        {relatedBlog && (
          <section className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/65">
                <BookOpen className="w-3.5 h-3.5" /> Pilgrim Travel Guide
              </span>
              <h2 className="text-lg sm:text-xl font-bold">{relatedBlog.title}</h2>
              <p className="text-xs sm:text-sm opacity-85">{relatedBlog.excerpt}</p>
            </div>
            <Link
              to={`/blog/${relatedBlog.slug}`}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/85 hover:bg-white transition shadow-sm"
            >
              Read Guide <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-2xl font-bold px-1">Curated Spiritual Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {place.packages.map((pkg, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{pkg.title}</h3>
                  <p className="text-2xl font-extrabold">
                    {pkg.price} <span className="text-xs font-normal">/ person</span>
                  </p>
                  <p className="text-sm opacity-85">Includes: {pkg.includes}</p>
                </div>
                <button
                  onClick={() =>
                    openWhatsApp(
                      `Namaste DOURISM! I want to book the package "${pkg.title}" (${pkg.price}) for ${place.name}.`
                    )
                  }
                  className="w-full py-3 rounded-xl font-semibold bg-[#9EE5B5]/85 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" /> Book Package on WhatsApp
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold">Custom Package & Travel Query</h2>
          <p className="text-sm opacity-85">
            Need custom dates, group pricing, or hotel preferences for {place.name}? Send your query directly:
          </p>

          <input
            type="text"
            placeholder="Your Name"
            value={travelerName}
            onChange={(e) => setTravelerName(e.target.value)}
            className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
          />

          <textarea
            rows="3"
            placeholder={`Write your query for ${place.name} (travel dates, number of people, budget)...`}
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            className="w-full glass-panel-strong rounded-xl p-4 outline-none"
          />

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() =>
                openWhatsApp(
                  `Namaste DOURISM!\nName: ${travelerName || "Traveler"}\nDestination: ${place.name}\nQuery: ${queryText || "Please share package details."}`
                )
              }
              className="flex-1 min-w-[200px] py-3 px-5 rounded-xl font-semibold bg-[#8AE4D0]/85 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" /> Send Query on WhatsApp
            </button>

            <button
              onClick={() =>
                openEmail(
                  `DOURISM Package Query - ${place.name}`,
                  `Name: ${travelerName || "Traveler"}\nDestination: ${place.name}\n\nQuery:\n${queryText || "Please share package details."}`
                )
              }
              className="flex-1 min-w-[200px] py-3 px-5 rounded-xl font-semibold bg-white/85 hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" /> Send Query on Mail
            </button>
          </div>
        </section>
      </main>
    </Layout>
  );
}