import { useState, useEffect, useMemo } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { BLOG_POSTS } from "../data/blogs";
import { VERIFIED_HOMESTAYS } from "../data/homestays";
import { VERIFIED_GUIDES } from "../data/guides";
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Home,
  Compass,
  Star,
  Award,
  Languages,
} from "lucide-react";
import Layout, { WHATSAPP_NUMBER, COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function PlacePage() {
  const { placeId } = useParams();
  const cleanId = placeId?.toLowerCase().trim();

  // 1. Exact match first, then partial match (e.g., "vrindavan" -> "mathura-vrindavan")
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

  const matchingHomestays = useMemo(() => {
    if (!place) return [];
    return VERIFIED_HOMESTAYS.filter((h) => h.placeId === place.id);
  }, [place]);

  const matchingGuides = useMemo(() => {
    if (!place) return [];
    return VERIFIED_GUIDES.filter((g) => g.placeId === place.id);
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
      image: `https://www.dourism.com${place.defaultBg}`,
      url: `https://www.dourism.com/place/${place.id}`,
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
      ? `https://www.dourism.com${place.defaultBg}`
      : "https://www.dourism.com/images/logo.png",
    schema: placeSchema,
    noIndex: !place,
  });

  // 2. Redirect partial/case-mismatched slugs to the canonical URL
  if (place && place.id !== placeId) {
    return <Navigate to={`/place/${place.id}`} replace />;
  }

  // 3. Render 404 glass panel if no destination matches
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

        {/* Curated Spiritual Packages */}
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
                  type="button"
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

        {/* Verified Family Homestay & Local Guide for This Destination */}
        {(matchingHomestays.length > 0 || matchingGuides.length > 0) && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
              <div className="space-y-1">
                <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/60">
                  Trusted Local Hospitality
                </span>
                <h2 className="text-2xl font-bold">
                  Verified Stay & Local Guide in {place.name}
                </h2>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <Link to="/homestays" className="hover:underline">
                  All Homestays →
                </Link>
                <span>•</span>
                <Link to="/guides" className="hover:underline">
                  All Guides →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {matchingHomestays.map((stay) => (
                <div
                  key={stay.id}
                  className="glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/70">
                        <Home className="w-3.5 h-3.5" /> Verified Family Homestay
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-white/70">
                        <Star className="w-3.5 h-3.5 fill-[#4A4A4A]" /> {stay.rating}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{stay.name}</h3>
                      <p className="text-xs font-semibold opacity-75 pt-0.5">
                        {stay.distanceFromTemple}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
                      {stay.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {stay.amenities.slice(0, 3).map((amenity, idx) => (
                        <li
                          key={idx}
                          className="text-xs flex items-start gap-2 opacity-90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/50 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-lg font-extrabold">
                        {stay.pricePerNight}
                      </span>
                      <span className="text-xs opacity-75"> / night</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to="/homestays"
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold glass-panel-strong hover:bg-white/85 transition flex items-center gap-1"
                      >
                        Details <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsApp(
                            `Namaste DOURISM! I want to book "${stay.name}" during my ${place.name} yatra.`
                          )
                        }
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Book Stay
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {matchingGuides.map((guide) => (
                <div
                  key={guide.id}
                  className="glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/70">
                        <Compass className="w-3.5 h-3.5" /> Verified Local Guide
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/70">
                        <Award className="w-3.5 h-3.5" /> {guide.experience}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{guide.name}</h3>
                      <p className="text-xs font-semibold opacity-75 pt-0.5">
                        {guide.specialty}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/65">
                      <Languages className="w-3.5 h-3.5" />
                      <span>{guide.languages.join(" • ")}</span>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {guide.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs flex items-start gap-2 opacity-90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/50 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      <span className="text-base font-extrabold">
                        {guide.halfDayFee}
                      </span>{" "}
                      <span className="opacity-75">Half-Day</span> •{" "}
                      <span className="font-bold">{guide.fullDayFee}</span>{" "}
                      <span className="opacity-75">Full-Day</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to="/guides"
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold glass-panel-strong hover:bg-white/85 transition flex items-center gap-1"
                      >
                        All Guides <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsApp(
                            `Namaste DOURISM! I want to book local guide "${guide.name}" for my ${place.name} yatra.`
                          )
                        }
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Book Guide
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Package & Travel Query */}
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
              type="button"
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
              type="button"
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