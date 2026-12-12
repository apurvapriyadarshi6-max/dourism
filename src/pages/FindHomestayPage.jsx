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
  Mail,
  Search,
  PlusCircle,
  X,
} from "lucide-react";
import Layout, {
  SacredMandalaSVG,
  WHATSAPP_NUMBER,
  COMPANY_EMAIL,
} from "../components/Layout";
import { usePageSEO } from "../utils/seo";
import { formatDualPrice, useLiveUsdRate } from "../utils/currency";

export default function FindHomestayPage() {
  const usdRate = useLiveUsdRate();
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
      "Browse clean, peaceful, and verified family homestays walking distance from temples in Gaya Ji, Bodh Gaya, Varanasi, Ayodhya, Prayagraj, and Vrindavan with transparent INR & USD pricing.",
    keywords:
      "family homestay Gaya Ji Vishnupad, Bodh Gaya homestay, Varanasi homestay near Assi Ghat, Ayodhya homestay near Ram Mandir, Vrindavan family stay, Prayagraj Sangam homestay",
    canonicalPath: "/homestays",
    ogImage: "https://www.dourism.com/images/logo.png",
    schema: homestaySchema,
  });

  return (
    <Layout>
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-8">
        {/* Hero Header */}
        <section className="relative overflow-hidden glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 text-center space-y-3 sm:space-y-5">
          <SacredMandalaSVG className="w-52 h-52 sm:w-72 sm:h-72 text-white/35 absolute -top-16 -right-16 sm:-top-20 sm:-right-20 animate-mandala pointer-events-none" />

          <div className="relative z-10 space-y-1.5 sm:space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-white/60">
              <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Verified Pilgrim Stays
            </span>
            <h1 className="text-2xl sm:text-5xl font-bold tracking-tight leading-tight">
              Peaceful Family Homestays Near Sacred Temples
            </h1>
            <p className="max-w-2xl mx-auto text-xs sm:text-base opacity-90">
              Clean, senior-friendly family homes with satvik meals and local hospitality across Gaya Ji, Bodh Gaya, Kashi, Ayodhya, Prayagraj & Vrindavan.
            </p>
          </div>

          {/* Search & Horizontal City Filter */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-2.5 sm:space-y-3 pt-1">
            <div className="relative">
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-3 sm:left-3.5 top-2.5 sm:top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search temple, ghat, or city (Vishnupad, Assi Ghat, Ayodhya)..."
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

        {/* Results Count */}
        <div className="flex items-center justify-between px-1 sm:px-2">
          <h2 className="text-base sm:text-xl font-bold">
            {cityFilter === "All"
              ? "All Verified Family Homestays"
              : `Homestays in ${cityFilter}`}
          </h2>
          <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full glass-panel">
            {filteredHomestays.length}{" "}
            {filteredHomestays.length === 1 ? "Homestay" : "Homestays"}
          </span>
        </div>

        {/* Homestays Grid (1-Col on Mobile so nothing cuts off with ..., 2-Col on Tablet/Desktop) */}
        {filteredHomestays.length === 0 ? (
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-8 sm:p-10 text-center space-y-2.5 sm:space-y-3">
            <p className="text-base sm:text-lg font-bold">No matching homestay found</p>
            <button
              type="button"
              onClick={() => {
                setCityFilter("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white/85 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Show All Homestays
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {filteredHomestays.map((stay) => {
              const dualNightPrice = formatDualPrice(stay.pricePerNight, {
                compact: true,
                rate: usdRate,
              });
              const whatsappMsg = `Namaste DOURISM! I want to check availability and book "${stay.name}" in ${stay.city} (${dualNightPrice}/night).`;
              const mailSubject = `Homestay Booking: ${stay.name} (${stay.city})`;
              const mailBody = `Namaste DOURISM!\n\nI want to check availability and book "${stay.name}" in ${stay.city} (${dualNightPrice}/night).\n\nCheck-in Date:\nNumber of Guests:\nContact Number:`;

              return (
                <article
                  key={stay.id}
                  className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
                >
                  <div>
                    <div className="h-44 sm:h-56 overflow-hidden relative bg-white/40">
                      <img
                        src={stay.coverImage || "/images/bodh-gaya.jpg"}
                        alt={`${stay.name} in ${stay.city}`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/bodh-gaya.jpg";
                        }}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{stay.city}</span>
                      </span>
                      <span className="absolute top-3 right-3 glass-panel-strong text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#4A4A4A] shrink-0" />{" "}
                        {stay.rating}
                      </span>
                    </div>

                    <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                      <div>
                        <h3 className="text-lg sm:text-2xl font-bold leading-snug">
                          {stay.name}
                        </h3>
                        <p className="text-xs font-semibold opacity-75 pt-0.5">
                          {stay.distanceFromTemple}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                        {stay.description}
                      </p>

                      <div className="flex flex-wrap gap-2 text-xs font-semibold">
                        <span className="px-3 py-1 rounded-full bg-white/65 inline-flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 shrink-0" />{" "}
                          {stay.capacity}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/65">
                          Hosted by {stay.hostName}
                        </span>
                      </div>

                      <ul className="space-y-1.5 pt-0.5">
                        {stay.amenities.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm flex items-start gap-2 opacity-90 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Dual Booking Footer: Book through WhatsApp & Book through Mail */}
                  <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-3 border-t border-white/50 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-base sm:text-xl font-extrabold">
                          {dualNightPrice}
                        </span>
                        <span className="text-xs opacity-75"> / night</span>
                      </div>
                      <Link
                        to={`/place/${stay.placeId}`}
                        className="text-xs font-semibold hover:underline"
                      >
                        Explore {stay.city} →
                      </Link>
                    </div>

                    <div className="text-xs font-semibold opacity-75">
                      Book Stay Through:
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          whatsappMsg
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
                          mailSubject
                        )}&body=${encodeURIComponent(mailBody)}`}
                        className="px-3 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-white/85 hover:bg-white transition flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>Mail</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Host CTA Banner */}
        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-xl font-bold leading-snug">
              Own a Clean Family Home Near a Sacred Temple?
            </h3>
            <p className="text-xs sm:text-sm opacity-85">
              Partner with DOURISM to host respectful pilgrim families with zero listing fee.
            </p>
          </div>
          <Link
            to="/list-homestay"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm bg-white/90 hover:bg-white transition shadow-sm shrink-0"
          >
            <PlusCircle className="w-4 h-4" /> List Your Homestay
          </Link>
        </section>
      </main>
    </Layout>
  );
}