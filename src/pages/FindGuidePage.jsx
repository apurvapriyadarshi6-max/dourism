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
  Search,
  UserPlus,
} from "lucide-react";
import Layout, { SacredMandalaSVG, WHATSAPP_NUMBER } from "../components/Layout";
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
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-8">
        {/* Hero Header */}
        <section className="relative overflow-hidden glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-5">
          <SacredMandalaSVG className="w-72 h-72 text-white/35 absolute -top-20 -right-20 animate-mandala pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest px-3.5 py-1 rounded-full bg-white/60">
              <Compass className="w-3.5 h-3.5" /> Local Storytellers & Ritual Experts
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Book Verified Local Temple & Heritage Guides
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base opacity-90">
              Skip touts and rushed tours—walk with knowledgeable local guides who explain sacred history, darshan timings, and authentic rituals with transparent pricing.
            </p>
          </div>

          {/* Search & City Filter */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-3 pt-1">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search by city, language, or specialty (e.g. Pind Daan, English, Buddhist, Kashi)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-panel-strong rounded-xl pl-10 pr-4 py-3 text-sm outline-none placeholder:text-[#4A4A4A]/60"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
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
        <div className="flex items-center justify-between px-2">
          <h2 className="text-lg sm:text-xl font-bold">
            {cityFilter === "All"
              ? "All Verified Local Guides"
              : `Local Guides in ${cityFilter}`}
          </h2>
          <span className="text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            {filteredGuides.length}{" "}
            {filteredGuides.length === 1 ? "Guide" : "Guides"}
          </span>
        </div>

        {/* Guides Grid */}
        {filteredGuides.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center space-y-3">
            <p className="text-lg font-bold">No matching local guide found</p>
            <button
              type="button"
              onClick={() => {
                setCityFilter("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl bg-white/85 text-sm font-semibold cursor-pointer"
            >
              Show All Local Guides
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGuides.map((guide) => (
              <article
                key={guide.id}
                className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={guide.coverImage}
                      alt={`${guide.name} - ${guide.city} Guide`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {guide.city}, {guide.state}
                    </span>
                    <span className="absolute top-3 right-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> {guide.experience}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold">{guide.name}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wider opacity-75 pt-0.5">
                        {guide.specialty}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="px-3 py-1 rounded-full bg-white/70 flex items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5" />
                        {guide.languages.join(" • ")}
                      </span>
                    </div>

                    <ul className="space-y-1.5">
                      {guide.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-sm flex items-start gap-2 opacity-90"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-white/50 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs space-y-0.5">
                    <div>
                      <span className="text-base font-extrabold">
                        {guide.halfDayFee}
                      </span>{" "}
                      <span className="opacity-75">Half-Day</span>
                    </div>
                    <div>
                      <span className="font-bold">{guide.fullDayFee}</span>{" "}
                      <span className="opacity-75">Full-Day</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/place/${guide.placeId}`}
                      className="px-3.5 py-2.5 rounded-xl text-xs font-semibold glass-panel-strong hover:bg-white/85 transition"
                    >
                      {guide.city} Packages
                    </Link>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Namaste DOURISM! I would like to book local guide "${guide.name}" in ${guide.city}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center gap-1.5 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" /> Book Guide
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Guide Onboarding CTA Banner */}
        <section className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold">
              Are You a Knowledgeable Local Storyteller or Student?
            </h3>
            <p className="text-xs sm:text-sm opacity-85">
              Join DOURISM as a verified full-time or part-time heritage guide in your city.
            </p>
          </div>
          <Link
            to="/join-guide"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white/90 hover:bg-white transition shadow-sm shrink-0"
          >
            <UserPlus className="w-4 h-4" /> Apply as a Guide
          </Link>
        </section>
      </main>
    </Layout>
  );
}