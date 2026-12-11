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
import { formatDualPrice, useLiveUsdRate } from "../utils/currency";

export default function PlacePage() {
  const usdRate = useLiveUsdRate();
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
        <main className="max-w-3xl mx-auto px-3 sm:px-4 py-12 sm:py-16 text-center space-y-4">
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-10 space-y-4">
            <h1 className="text-xl sm:text-2xl font-bold">Destination Not Found</h1>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white/85 font-semibold text-xs sm:text-sm"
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
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Layout backgroundImage={activeBg}>
      <main className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-8 space-y-4 sm:space-y-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Destinations
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full glass-panel-strong">
            {place.state} • {place.country}
          </span>
        </div>

        {/* Hero Overview Card */}
        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 space-y-3 sm:space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-white/65">
              {place.state}, {place.country}
            </span>
            <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/45">
              Best: {place.bestTime}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-5xl font-bold leading-tight">
              {place.name}
            </h1>
            <p className="text-xs sm:text-base font-medium opacity-80">
              {place.tagline}
            </p>
          </div>

          <p className="text-xs sm:text-base leading-relaxed opacity-95">
            {place.fullDetails}
          </p>

          {/* Horizontal Highlight Pills on Mobile, Wrapped on Desktop */}
          <div className="pt-1 flex sm:flex-wrap gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {place.highlights.map((item, idx) => (
              <span
                key={idx}
                className="shrink-0 glass-panel-strong text-[11px] sm:text-xs font-semibold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full flex items-center gap-1 sm:gap-1.5"
              >
                <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" /> {item}
              </span>
            ))}
          </div>
        </section>

        {/* Related Travel Guide Banner (Internal SEO Link) */}
        {relatedBlog && (
          <section className="glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65">
                <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Pilgrim Travel Guide
              </span>
              <h2 className="text-sm sm:text-xl font-bold leading-snug">
                {relatedBlog.title}
              </h2>
              <p className="text-xs sm:text-sm opacity-85 line-clamp-2 sm:line-clamp-none">
                {relatedBlog.excerpt}
              </p>
            </div>
            <Link
              to={`/blog/${relatedBlog.slug}`}
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white/85 hover:bg-white transition shadow-sm"
            >
              <span>Read Guide</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </section>
        )}

        {/* Curated Spiritual Packages (Dual INR + USD & WhatsApp + Mail) */}
        <section className="space-y-2.5 sm:space-y-4">
          <h2 className="text-base sm:text-2xl font-bold px-1">
            Curated Spiritual Packages
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
            {place.packages.map((pkg, idx) => {
              const dualPrice = formatDualPrice(pkg.price, {
                compact: true,
                rate: usdRate,
              });
              const bookingMsg = `Namaste DOURISM! I want to book the package "${pkg.title}" (${dualPrice}) for ${place.name}.`;
              return (
                <div
                  key={idx}
                  className="glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex flex-col justify-between space-y-3 sm:space-y-4"
                >
                  <div className="space-y-1 sm:space-y-2">
                    <h3 className="text-sm sm:text-xl font-bold leading-snug">
                      {pkg.title}
                    </h3>
                    <p className="text-sm sm:text-xl font-extrabold leading-tight">
                      {dualPrice}{" "}
                      <span className="text-[10px] sm:text-xs font-normal opacity-80">
                        / person
                      </span>
                    </p>
                    <p className="text-[11px] sm:text-sm opacity-85 leading-relaxed">
                      Includes: {pkg.includes}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[10px] sm:text-xs font-semibold opacity-75">
                      Book Package Through:
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={() => openWhatsApp(bookingMsg)}
                        className="py-2 sm:py-2.5 px-2 rounded-xl font-semibold text-[11px] sm:text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span>WhatsApp</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openEmail(
                            `Package Booking: ${pkg.title} - ${place.name}`,
                            bookingMsg
                          )
                        }
                        className="py-2 sm:py-2.5 px-2 rounded-xl font-semibold text-[11px] sm:text-sm bg-white/85 hover:bg-white transition flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span>Mail</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Verified Family Homestay & Local Guide (Dual INR + USD & WhatsApp + Mail) */}
        {(matchingHomestays.length > 0 || matchingGuides.length > 0) && (
          <section className="space-y-2.5 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 px-1">
              <div className="space-y-1">
                <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/60">
                  Trusted Local Hospitality
                </span>
                <h2 className="text-base sm:text-2xl font-bold">
                  Stay & Local Guide in {place.name}
                </h2>
              </div>
              <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-semibold">
                <Link to="/homestays" className="hover:underline">
                  All Homestays →
                </Link>
                <span>•</span>
                <Link to="/guides" className="hover:underline">
                  All Guides →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
              {matchingHomestays.map((stay) => {
                const dualNightPrice = formatDualPrice(stay.pricePerNight, {
                  compact: true,
                  rate: usdRate,
                });
                const stayMsg = `Namaste DOURISM! I want to book "${stay.name}" in ${place.name} (${dualNightPrice}/night).`;
                return (
                  <div
                    key={stay.id}
                    className="glass-panel rounded-2xl sm:rounded-3xl p-3 sm:p-6 flex flex-col justify-between space-y-3 sm:space-y-5"
                  >
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/70">
                          <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span className="truncate">Homestay</span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/70 shrink-0">
                          <Star className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-[#4A4A4A]" />{" "}
                          {stay.rating}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xs sm:text-xl font-bold leading-snug line-clamp-1">
                          {stay.name}
                        </h3>
                        <p className="text-[10px] sm:text-xs font-semibold opacity-75 pt-0.5 line-clamp-1">
                          {stay.distanceFromTemple}
                        </p>
                      </div>

                      <p className="text-[11px] sm:text-sm opacity-90 leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {stay.description}
                      </p>

                      <ul className="space-y-1 sm:space-y-1.5 pt-0.5">
                        {stay.amenities.slice(0, 2).map((amenity, idx) => (
                          <li
                            key={idx}
                            className="text-[10px] sm:text-xs flex items-start gap-1.5 sm:gap-2 opacity-90"
                          >
                            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 mt-0.5" />
                            <span className="line-clamp-1 sm:line-clamp-none">
                              {amenity}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 sm:pt-3 border-t border-white/50 space-y-2">
                      <div className="flex items-center justify-between gap-1">
                        <div>
                          <span className="text-xs sm:text-base font-extrabold">
                            {dualNightPrice}
                          </span>
                          <span className="text-[10px] sm:text-xs opacity-75"> / night</span>
                        </div>
                        <Link
                          to="/homestays"
                          className="hidden sm:inline-flex text-xs font-semibold hover:underline items-center gap-1 shrink-0"
                        >
                          Details <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="text-[10px] sm:text-xs font-semibold opacity-75">
                        Book Stay Through:
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onClick={() => openWhatsApp(stayMsg)}
                          className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>WhatsApp</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openEmail(
                              `Homestay Booking: ${stay.name} - ${place.name}`,
                              stayMsg
                            )
                          }
                          className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold bg-white/85 hover:bg-white transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>Mail</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {matchingGuides.map((guide) => {
                const dualHalfFee = formatDualPrice(guide.halfDayFee, {
                  compact: true,
                  rate: usdRate,
                });
                const dualFullFee = formatDualPrice(guide.fullDayFee, {
                  compact: true,
                  rate: usdRate,
                });
                const guideMsg = `Namaste DOURISM! I want to book local guide "${guide.name}" (${dualHalfFee} Half-Day / ${dualFullFee} Full-Day) for my ${place.name} yatra.`;
                return (
                  <div
                    key={guide.id}
                    className="glass-panel rounded-2xl sm:rounded-3xl p-3 sm:p-6 flex flex-col justify-between space-y-3 sm:space-y-5"
                  >
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/70">
                          <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span className="truncate">Local Guide</span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/70 shrink-0">
                          <Award className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />{" "}
                          {guide.experience}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xs sm:text-xl font-bold leading-snug line-clamp-1">
                          {guide.name}
                        </h3>
                        <p className="text-[10px] sm:text-xs font-semibold opacity-75 pt-0.5 line-clamp-1">
                          {guide.specialty}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65 max-w-full">
                        <Languages className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                        <span className="truncate">
                          {guide.languages.join(" • ")}
                        </span>
                      </div>

                      <ul className="space-y-1 sm:space-y-1.5 pt-0.5">
                        {guide.highlights.slice(0, 2).map((item, idx) => (
                          <li
                            key={idx}
                            className="text-[10px] sm:text-xs flex items-start gap-1.5 sm:gap-2 opacity-90"
                          >
                            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 mt-0.5" />
                            <span className="line-clamp-1 sm:line-clamp-none">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 sm:pt-3 border-t border-white/50 space-y-2">
                      <div className="flex items-center justify-between gap-1">
                        <div className="text-[10px] sm:text-xs leading-snug">
                          <span className="text-xs sm:text-sm font-extrabold">
                            {dualHalfFee}
                          </span>{" "}
                          <span className="opacity-75">Half</span>
                          <span className="block sm:inline">
                            <span className="hidden sm:inline"> • </span>
                            <span className="font-bold">{dualFullFee}</span>{" "}
                            <span className="opacity-75">Full</span>
                          </span>
                        </div>
                        <Link
                          to="/guides"
                          className="hidden sm:inline-flex text-xs font-semibold hover:underline items-center gap-1 shrink-0"
                        >
                          All Guides <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="text-[10px] sm:text-xs font-semibold opacity-75">
                        Book Guide Through:
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onClick={() => openWhatsApp(guideMsg)}
                          className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>WhatsApp</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openEmail(
                              `Local Guide Booking: ${guide.name} - ${place.name}`,
                              guideMsg
                            )
                          }
                          className="px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-semibold bg-white/85 hover:bg-white transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span>Mail</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Custom Package & Travel Query */}
        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-3 sm:space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-2xl font-bold">
              Custom Package & Travel Query
            </h2>
            <p className="text-xs sm:text-sm opacity-85">
              Need custom dates, group pricing, or hotel preferences for {place.name}? Send your query directly:
            </p>
          </div>

          <input
            type="text"
            placeholder="Your Name"
            value={travelerName}
            onChange={(e) => setTravelerName(e.target.value)}
            className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
          />

          <textarea
            rows="3"
            placeholder={`Write your query for ${place.name} (travel dates, number of people, budget in INR/USD)...`}
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            className="w-full glass-panel-strong rounded-xl p-3.5 sm:p-4 text-xs sm:text-base outline-none"
          />

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4 pt-1">
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  `Namaste DOURISM!\nName: ${travelerName || "Traveler"}\nDestination: ${place.name}\nQuery: ${queryText || "Please share package details."}`
                )
              }
              className="py-2.5 sm:py-3 px-3 sm:px-5 rounded-xl font-semibold text-xs sm:text-base bg-[#8AE4D0]/85 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer sm:flex-1"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>WhatsApp Query</span>
            </button>

            <button
              type="button"
              onClick={() =>
                openEmail(
                  `DOURISM Package Query - ${place.name}`,
                  `Name: ${travelerName || "Traveler"}\nDestination: ${place.name}\n\nQuery:\n${queryText || "Please share package details."}`
                )
              }
              className="py-2.5 sm:py-3 px-3 sm:px-5 rounded-xl font-semibold text-xs sm:text-base bg-white/85 hover:bg-white transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer sm:flex-1"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Email Query</span>
            </button>
          </div>
        </section>
      </main>
    </Layout>
  );
}