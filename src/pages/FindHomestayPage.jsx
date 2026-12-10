import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { VERIFIED_HOMESTAYS } from "../data/homestays";
import {
  Home,
  MapPin,
  Users,
  Star,
  CheckCircle2,
  MessageCircle,
  Search,
  PlusCircle,
} from "lucide-react";
import Layout, { SacredMandalaSVG, WHATSAPP_NUMBER } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function FindHomestayPage() {
  const [cityFilter, setCityFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const cities = useMemo(
    () => ["All", ...new Set(VERIFIED_HOMESTAYS.map((h) => h.city))],
    []
  );

  const filteredHomestays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VERIFIED_HOMESTAYS.filter((stay) => {
      const matchesCity = cityFilter === "All" || stay.city === cityFilter;
      if (!matchesCity) return false;
      if (!q) return true;
      return (
        stay.name.toLowerCase().includes(q) ||
        stay.city.toLowerCase().includes(q) ||
        stay.distanceFromTemple.toLowerCase().includes(q) ||
        stay.description.toLowerCase().includes(q)
      );
    });
  }, [cityFilter, searchQuery]);

  const homestaySchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "DOURISM Verified Family Homestays in Bihar & Uttar Pradesh",
      url: "https://www.dourism.com/homestays",
      itemListElement: VERIFIED_HOMESTAYS.map((stay, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "LodgingBusiness",
          name: stay.name,
          description: stay.description,
          image: `https://www.dourism.com${stay.coverImage}`,
          priceRange: `${stay.pricePerNight} / night`,
          address: {
            "@type": "PostalAddress",
            addressLocality: stay.city,
            addressRegion: stay.state,
            addressCountry: "IN",
          },
        },
      })),
    }),
    []
  );

  usePageSEO({
    title: "Find Verified Family Homestays Near Temples in Bihar & UP | DOURISM",
    description:
      "Browse clean, peaceful, and verified family homestays walking distance from temples in Gaya Ji, Bodh Gaya, Varanasi, Ayodhya, Prayagraj, and Vrindavan.",
    keywords:
      "family homestay Gaya Ji Vishnupad, Bodh Gaya homestay, Varanasi homestay near Assi Ghat, Ayodhya homestay near Ram Mandir, Vrindavan family stay, Prayagraj Sangam homestay",
    canonicalPath: "/homestays",
    ogImage: "https://www.dourism.com/images/logo.png",
    schema: homestaySchema,
  });

  return (
    <Layout>
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-8">
        {/* Hero Header */}
        <section className="relative overflow-hidden glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-5">
          <SacredMandalaSVG className="w-72 h-72 text-white/35 absolute -top-20 -right-20 animate-mandala pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest px-3.5 py-1 rounded-full bg-white/60">
              <Home className="w-3.5 h-3.5" /> Verified Pilgrim Stays
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Peaceful Family Homestays Near Sacred Temples
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base opacity-90">
              Clean, senior-friendly family homes with satvik meals and local hospitality across Gaya Ji, Bodh Gaya, Kashi, Ayodhya, Prayagraj & Vrindavan.
            </p>
          </div>

          {/* Search & City Filter */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-3 pt-1">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search by temple, ghat, or city (e.g. Vishnupad, Assi Ghat, Ram Mandir)..."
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

        {/* Results Count */}
        <div className="flex items-center justify-between px-2">
          <h2 className="text-lg sm:text-xl font-bold">
            {cityFilter === "All"
              ? "All Verified Family Homestays"
              : `Homestays in ${cityFilter}`}
          </h2>
          <span className="text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            {filteredHomestays.length}{" "}
            {filteredHomestays.length === 1 ? "Homestay" : "Homestays"}
          </span>
        </div>

        {/* Homestays Grid */}
        {filteredHomestays.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center space-y-3">
            <p className="text-lg font-bold">No matching homestay found</p>
            <button
              type="button"
              onClick={() => {
                setCityFilter("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl bg-white/85 text-sm font-semibold cursor-pointer"
            >
              Show All Homestays
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredHomestays.map((stay) => (
              <article
                key={stay.id}
                className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="h-56 overflow-hidden relative">
                    <img
                      src={stay.coverImage}
                      alt={stay.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {stay.city}, {stay.state}
                    </span>
                    <span className="absolute top-3 right-3 glass-panel-strong text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#4A4A4A]" /> {stay.rating}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold">{stay.name}</h3>
                      <p className="text-xs font-semibold opacity-75 pt-0.5">
                        {stay.distanceFromTemple}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed opacity-90">
                      {stay.description}
                    </p>

                    <div className="flex flex-wrap gap-2 text-xs font-semibold">
                      <span className="px-3 py-1 rounded-full bg-white/65 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> {stay.capacity}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/65">
                        Hosted by {stay.hostName}
                      </span>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {stay.amenities.map((item, idx) => (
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
                  <div>
                    <span className="text-xl font-extrabold">
                      {stay.pricePerNight}
                    </span>
                    <span className="text-xs opacity-75"> / night</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/place/${stay.placeId}`}
                      className="px-3.5 py-2.5 rounded-xl text-xs font-semibold glass-panel-strong hover:bg-white/85 transition"
                    >
                      Explore {stay.city}
                    </Link>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Namaste DOURISM! I want to check availability for "${stay.name}" in ${stay.city} (${stay.pricePerNight}/night).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center gap-1.5 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Host CTA Banner */}
        <section className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold">
              Own a Clean Family Home Near a Sacred Temple?
            </h3>
            <p className="text-xs sm:text-sm opacity-85">
              Partner with DOURISM to host respectful pilgrim families with zero listing fee.
            </p>
          </div>
          <Link
            to="/list-homestay"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white/90 hover:bg-white transition shadow-sm shrink-0"
          >
            <PlusCircle className="w-4 h-4" /> List Your Homestay
          </Link>
        </section>
      </main>
    </Layout>
  );
}