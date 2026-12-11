import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { VERIFIED_GUIDES } from "../data/guides";
import {
  Compass,
  MapPin,
  Languages,
  Award,
  CheckCircle2,
  MessageCircle,
  Mail,
  Search,
  UserPlus,
  X,
} from "lucide-react";
import Layout, {
  SacredMandalaSVG,
  WHATSAPP_NUMBER,
  COMPANY_EMAIL,
} from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function FindGuidePage() {
  const [cityFilter, setCityFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const cities = useMemo(
    () => ["All", ...new Set(VERIFIED_GUIDES.map((g) => g.city))],
    []
  );

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VERIFIED_GUIDES.filter((guide) => {
      const matchesCity = cityFilter === "All" || guide.city === cityFilter;
      if (!matchesCity) return false;
      if (!q) return true;
      return (
        guide.name.toLowerCase().includes(q) ||
        guide.city.toLowerCase().includes(q) ||
        guide.specialty.toLowerCase().includes(q) ||
        guide.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [cityFilter, searchQuery]);

  const guideSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "DOURISM Verified Local Pilgrimage & Heritage Guides",
      url: "https://www.dourism.com/guides",
      itemListElement: VERIFIED_GUIDES.map((guide, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Person",
          name: guide.name,
          jobTitle: "Verified Local Spiritual & Heritage Guide",
          description: guide.specialty,
          knowsLanguage: guide.languages,
          workLocation: {
            "@type": "Place",
            name: `${guide.city}, ${guide.state}`,
          },
        },
      })),
    }),
    []
  );

  usePageSEO({
    title: "Hire Verified Local Travel & Temple Guides in Bihar & UP | DOURISM",
    description:
      "Book trusted local storytellers and ritual guides in Varanasi, Gaya Ji, Bodh Gaya, Rajgir, Ayodhya, Prayagraj, and Mathura-Vrindavan with transparent half-day and full-day fees.",
    keywords:
      "hire local guide Varanasi, Gaya Ji Pind Daan guide, Bodh Gaya Buddhist guide, Ayodhya Ram Mandir tour guide, Mathura Vrindavan local guide, Prayagraj Sangam guide",
    canonicalPath: "/guides",
    ogImage: "https://www.dourism.com/images/logo.png",
    schema: guideSchema,
  });

  return (
    <Layout>
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-8">
        {/* Hero Header */}
        <section className="relative overflow-hidden glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 text-center space-y-3 sm:space-y-5">
          <SacredMandalaSVG className="w-52 h-52 sm:w-72 sm:h-72 text-white/35 absolute -top-16 -right-16 sm:-top-20 sm:-right-20 animate-mandala pointer-events-none" />

          <div className="relative z-10 space-y-1.5 sm:space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-white/60">
              <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Local Storytellers & Ritual Experts
            </span>
            <h1 className="text-2xl sm:text-5xl font-bold tracking-tight leading-tight">
              Book Verified Local Temple & Heritage Guides
            </h1>
            <p className="max-w-2xl mx-auto text-xs sm:text-base opacity-90 line-clamp-2 sm:line-clamp-none">
              Skip touts and rushed tours—walk with knowledgeable local guides who explain sacred history, darshan timings, and authentic rituals with transparent pricing.
            </p>
          </div>

          {/* Search & Horizontal City Filter */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-2.5 sm:space-y-3 pt-1">
            <div className="relative">
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-3 sm:left-3.5 top-2.5 sm:top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search city, language, or specialty (Pind Daan, English, Kashi)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-panel-strong rounded-xl pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm outline-none placeholder:text-[#4A4A4A]/60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-2 sm:top-3 p-0.5 rounded-full hover:bg-white/60 transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70" />
                </button>
              )}
            </div>

            <div className="flex sm:flex-wrap sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`shrink-0 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
                    cityFilter === city
                      ? "bg-white shadow-sm"
                      : "bg-white/55 hover:bg-white/85"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results Header */}
        <div className="flex items-center justify-between px-1 sm:px-2">
          <h2 className="text-base sm:text-xl font-bold">
            {cityFilter === "All"
              ? "All Verified Local Guides"
              : `Local Guides in ${cityFilter}`}
          </h2>
          <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full glass-panel">
            {filteredGuides.length}{" "}
            {filteredGuides.length === 1 ? "Guide" : "Guides"}
          </span>
        </div>

        {/* Guides Grid (2-Column Compact on Mobile -> 4 Guides Visible at Once!) */}
        {filteredGuides.length === 0 ? (
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-8 sm:p-10 text-center space-y-2.5 sm:space-y-3">
            <p className="text-base sm:text-lg font-bold">No matching local guide found</p>
            <button
              type="button"
              onClick={() => {
                setCityFilter("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white/85 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Show All Local Guides
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-2 gap-3 sm:gap-6">
            {filteredGuides.map((guide) => {
              const whatsappMsg = `Namaste DOURISM! I would like to book local guide "${guide.name}" in ${guide.city} (${guide.halfDayFee} Half-Day / ${guide.fullDayFee} Full-Day).`;
              const mailSubject = `Local Guide Booking: ${guide.name} (${guide.city})`;
              const mailBody = `Namaste DOURISM!\n\nI would like to book local guide "${guide.name}" in ${guide.city} (${guide.halfDayFee} Half-Day / ${guide.fullDayFee} Full-Day).\n\nYatra Date:\nDuration (Half-Day / Full-Day):\nNumber of Pilgrims:\nContact Number:`;

              return (
                <article
                  key={guide.id}
                  className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
                >
                  <div>
                    <div className="h-28 sm:h-48 overflow-hidden relative">
                      <img
                        src={guide.coverImage}
                        alt={`${guide.name} - ${guide.city} Guide`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 glass-panel-strong text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
                        <span className="truncate max-w-[75px] sm:max-w-none">
                          {guide.city}
                        </span>
                      </span>
                      <span className="hidden sm:flex absolute top-3 right-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> {guide.experience}
                      </span>
                    </div>

                    <div className="p-3 sm:p-6 space-y-2 sm:space-y-4">
                      <div>
                        <h3 className="text-sm sm:text-2xl font-bold leading-snug line-clamp-1">
                          {guide.name}
                        </h3>
                        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider opacity-75 pt-0.5 line-clamp-1">
                          {guide.specialty}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold">
                        <span className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/70 flex items-center gap-1 sm:gap-1.5 max-w-full">
                          <Languages className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          <span className="truncate">
                            {guide.languages.join(" • ")}
                          </span>
                        </span>
                        <span className="sm:hidden px-2 py-0.5 rounded-full bg-white/60 flex items-center gap-1">
                          <Award className="w-2.5 h-2.5 shrink-0" /> {guide.experience}
                        </span>
                      </div>

                      <ul className="space-y-1 sm:space-y-1.5">
                        {guide.highlights.slice(0, 2).map((item, idx) => (
                          <li
                            key={idx}
                            className="text-[11px] sm:text-sm flex items-start gap-1.5 sm:gap-2 opacity-90"
                          >
                            <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 shrink-0 mt-0.5" />
                            <span className="line-clamp-1 sm:line-clamp-none">
                              {item}
                            </span>
                          </li>
                        ))}
                        {guide.highlights.slice(2).map((item, idx) => (
                          <li
                            key={`extra-${idx}`}
                            className="hidden sm:flex text-sm items-start gap-2 opacity-90"
                          >
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Dual Booking Footer: Book through WhatsApp & Book through Mail */}
                  <div className="px-3 pb-3 sm:px-6 sm:pb-6 pt-2 sm:pt-3 border-t border-white/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] sm:text-xs flex items-baseline gap-2">
                        <div>
                          <span className="text-sm sm:text-base font-extrabold">
                            {guide.halfDayFee}
                          </span>{" "}
                          <span className="opacity-75">Half</span>
                        </div>
                        <div>
                          <span className="font-bold">{guide.fullDayFee}</span>{" "}
                          <span className="opacity-75">Full</span>
                        </div>
                      </div>
                      <Link
                        to={`/place/${guide.placeId}`}
                        className="hidden sm:inline-block text-xs font-semibold hover:underline"
                      >
                        {guide.city} Packages →
                      </Link>
                    </div>

                    <div className="text-[10px] sm:text-xs font-semibold opacity-75">
                      Book Guide Through:
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          whatsappMsg
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg sm:rounded-xl font-semibold text-[11px] sm:text-xs bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1 sm:gap-1.5 shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
                          mailSubject
                        )}&body=${encodeURIComponent(mailBody)}`}
                        className="px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg sm:rounded-xl font-semibold text-[11px] sm:text-xs bg-white/85 hover:bg-white transition flex items-center justify-center gap-1 sm:gap-1.5 shadow-xs"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>Mail</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Guide Onboarding CTA Banner */}
        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-xl font-bold leading-snug">
              Are You a Knowledgeable Local Storyteller or Student?
            </h3>
            <p className="text-xs sm:text-sm opacity-85">
              Join DOURISM as a verified full-time or part-time heritage guide in your city.
            </p>
          </div>
          <Link
            to="/join-guide"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm bg-white/90 hover:bg-white transition shadow-sm shrink-0"
          >
            <UserPlus className="w-4 h-4" /> Apply as a Guide
          </Link>
        </section>
      </main>
    </Layout>
  );
}