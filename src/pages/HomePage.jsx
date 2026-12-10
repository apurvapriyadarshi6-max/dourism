import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import {
  Search,
  MapPin,
  Compass,
  Home,
  Sparkles,
  MessageCircle,
  Star,
  Quote,
  Calculator,
} from "lucide-react";
import Layout, {
  SacredMandalaSVG,
  WHATSAPP_NUMBER,
  COMPANY_EMAIL,
} from "../components/Layout";
import YatraEstimator from "../components/YatraEstimator";
import { usePageSEO } from "../utils/seo";

const WHY_DOURISM_FEATURES = [
  {
    icon: Compass,
    title: "Verified Local Guides",
    description:
      "Knowledgeable local storytellers who explain the sacred history, legends, and rituals of every temple and ghat.",
  },
  {
    icon: Home,
    title: "Family Homestays",
    description:
      "Clean, peaceful, and verified family homes near temples—ideal for families, solo seekers, and senior citizens.",
  },
  {
    icon: Sparkles,
    title: "Custom Yatra Plans",
    description:
      "No rushed group buses—flexible dates, private cabs, and spiritual itineraries tailored to your family's pace.",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp Support",
    description:
      "Transparent pricing with personal 1-on-1 human assistance from yatra planning to peaceful darshan.",
  },
];

const PILGRIM_TESTIMONIALS = [
  {
    name: "Rajeshwar Sharma & Family",
    origin: "Patna, Bihar",
    yatra: "Kashi & Ayodhya Circuit",
    quote:
      "Traveling with elderly parents was effortless. Our local guide arranged smooth morning darshan at Kashi Vishwanath and our homestay felt just like a clean family home.",
  },
  {
    name: "Ananya Deshmukh",
    origin: "Pune, Maharashtra",
    yatra: "Bodh Gaya & Rajgir Retreat",
    quote:
      "Unlike rushed group tours, DOURISM gave us quiet time at Mahabodhi Temple and Vulture Peak. Every historical story shared by our guide made the journey deeply meaningful.",
  },
  {
    name: "Dr. Subhash Verma",
    origin: "Lucknow, Uttar Pradesh",
    yatra: "Gaya Ji & Vishnupad Pind Daan",
    quote:
      "From airport pickup to connecting us with an experienced local pandit and peaceful accommodation near Falgu river, everything was transparent and handled over WhatsApp.",
  },
];

export default function HomePage() {
  const [country, setCountry] = useState("India");
  const [stateFilter, setStateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const homeSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: "DOURISM",
      url: "https://www.dourism.com/",
      logo: "https://www.dourism.com/images/logo.png",
      image: "https://www.dourism.com/images/logo.png",
      description:
        "Spiritual and cultural tourism platform offering custom yatra packages, verified local guides, and family homestays across Bihar and Uttar Pradesh.",
      telephone: `+${WHATSAPP_NUMBER}`,
      email: COMPANY_EMAIL,
      areaServed: ["Bihar", "Uttar Pradesh", "India"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Spiritual Yatra Destinations",
        itemListElement: DESTINATIONS.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: place.name,
          url: `https://www.dourism.com/place/${place.id}`,
        })),
      },
    }),
    []
  );

  usePageSEO({
    title: "DOURISM • Sacred Journeys, Local Guides & Homestays in Bihar & UP",
    description:
      "Book customized spiritual yatra packages, verified local guides, and family homestays across Bodh Gaya, Gaya Ji, Rajgir, Varanasi, Ayodhya, Prayagraj, and Vrindavan with DOURISM.",
    keywords:
      "DOURISM, Bihar spiritual tourism, UP pilgrimage packages, Bodh Gaya tour, Kashi Varanasi guide, Ayodhya Ram Mandir package, Gaya Ji Pind Daan, family homestay Bihar UP",
    canonicalPath: "/",
    ogImage: "https://www.dourism.com/images/logo.png",
    schema: homeSchema,
  });

  const filteredPlaces = DESTINATIONS.filter((place) => {
    const matchesCountry = place.country.toLowerCase() === country.toLowerCase();
    const matchesState =
      stateFilter === "" || place.state.toLowerCase() === stateFilter.toLowerCase();
    const matchesText =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCountry && matchesState && matchesText;
  });

  const scrollToEstimator = () => {
    const el = document.getElementById("yatra-estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout>
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-8 sm:space-y-12">
        {/* Hero Search Section */}
        <section className="relative overflow-hidden glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-6">
          <SacredMandalaSVG className="w-72 h-72 text-white/35 absolute -top-20 -right-20 animate-mandala pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/55">
              Spiritual & Cultural Expeditions
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Discover Sacred & Timeless India
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base opacity-90">
              Explore ancient temples, sacred rivers, and spiritual heritage across Bihar and Uttar Pradesh with transparent glassmorphism serenity.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="glass-panel-strong rounded-xl px-4 py-3 outline-none font-medium"
            >
              <option value="India">Country: India (Default)</option>
            </select>

            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="glass-panel-strong rounded-xl px-4 py-3 outline-none font-medium"
            >
              <option value="">All States (UP & Bihar)</option>
              <option value="Bihar">Bihar</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
            </select>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Type place (e.g. Bodh Gaya, Kashi, Ayodhya)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-panel-strong rounded-xl pl-10 pr-4 py-3 outline-none placeholder:text-[#4A4A4A]/60"
              />
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={scrollToEstimator}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-white/85 hover:bg-white transition shadow-sm cursor-pointer"
            >
              <Calculator className="w-4 h-4" /> Estimate Custom Yatra Cost & Days
            </button>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm glass-panel-strong hover:bg-white/80 transition"
            >
              Read Pilgrim Travel Guides →
            </Link>
          </div>
        </section>

        {/* Why Choose DOURISM Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-2">
            <h2 className="text-lg sm:text-xl font-bold">
              Why Travel With DOURISM?
            </h2>
            <span className="text-xs font-medium opacity-75">
              Authentic local hospitality across Bihar & Uttar Pradesh
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_DOURISM_FEATURES.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-3 transition-transform hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-xl glass-panel-strong flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#4A4A4A]" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold">{feature.title}</h3>
                    <p className="text-xs opacity-85 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Destinations Header */}
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold">
            {stateFilter ? `${stateFilter} Destinations` : "Featured UP & Bihar Destinations"}
          </h2>
          <span className="text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            {filteredPlaces.length} Sacred {filteredPlaces.length === 1 ? "Place" : "Places"}
          </span>
        </div>

        {/* Destinations Grid */}
        {filteredPlaces.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center space-y-2">
            <p className="text-lg font-semibold">No matching destination found</p>
            <p className="text-sm opacity-80">
              Try clearing your search filter or selecting "All States (UP & Bihar)".
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredPlaces.map((place) => (
              <div
                key={place.id}
                className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="h-56 overflow-hidden relative">
                    <img
                      src={place.defaultBg}
                      alt={place.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 glass-panel-strong text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {place.state}, {place.country}
                    </span>
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="text-2xl font-bold">{place.name}</h3>
                    <p className="text-xs font-semibold uppercase tracking-wider opacity-75">
                      {place.tagline}
                    </p>
                    <p className="text-sm leading-relaxed pt-1">{place.shortDesc}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold">
                    Starts at {place.packages[0].price}
                  </span>
                  <Link
                    to={`/place/${place.id}`}
                    className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-white/80 hover:bg-white transition shadow-sm"
                  >
                    Know About This Place →
                  </Link>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Interactive Yatra Cost & Day Estimator */}
        <YatraEstimator />

        {/* Pilgrim Testimonials Section */}
        <section className="space-y-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-2">
            <div className="space-y-1">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/55">
                Pilgrim Voices
              </span>
              <h2 className="text-2xl font-bold">
                Stories From Sacred Journeys
              </h2>
            </div>
            <p className="text-xs sm:text-sm opacity-80">
              Experiences shared by families & seekers across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILGRIM_TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-5 transition-transform hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#4A4A4A]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#4A4A4A] text-[#4A4A4A]"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 opacity-40" />
                  </div>

                  <p className="text-sm leading-relaxed opacity-90">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/60 space-y-1">
                  <div className="text-sm font-bold">{item.name}</div>
                  <div className="text-xs opacity-75">
                    {item.origin} • {item.yatra}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}