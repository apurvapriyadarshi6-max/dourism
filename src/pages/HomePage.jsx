import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { BLOG_POSTS } from "../data/blogs";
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
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Clock,
} from "lucide-react";
import Layout, {
  SacredMandalaSVG,
  WHATSAPP_NUMBER,
  COMPANY_EMAIL,
} from "../components/Layout";
import YatraEstimator from "../components/YatraEstimator";
import { usePageSEO } from "../utils/seo";
import { formatDualPrice, useLiveUsdRate } from "../utils/currency";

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
  {
    name: "Meenakshi & Suresh Iyer",
    origin: "Bengaluru, Karnataka",
    yatra: "Prayagraj & Varanasi Yatra",
    quote:
      "Having a verified local guide at Triveni Sangam and Dashashwamedh Ghat made all the difference. Zero confusion, honest pricing, and peaceful rooms.",
  },
];

export default function HomePage() {
  const usdRate = useLiveUsdRate();
  const [country, setCountry] = useState("India");
  const [stateFilter, setStateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Latest 6 blog posts for the sliding strip
  const latestBlogs = useMemo(() => BLOG_POSTS.slice(0, 6), []);

  const homeSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: "DOURISM",
      alternateName: [
        "Dourism",
        "DOURISM India",
        "DOURISM Spiritual Yatra",
        "dourism.com",
      ],
      url: "https://www.dourism.com/",
      logo: "https://www.dourism.com/images/logo.png",
      image: "https://www.dourism.com/images/logo.png",
      description:
        "DOURISM is a spiritual and cultural tourism platform offering custom yatra packages, verified local guides, and family homestays across Bihar and Uttar Pradesh.",
      founder: {
        "@type": "Person",
        name: "Apurva Priyadarshi",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gaya",
        addressRegion: "Bihar",
        postalCode: "823003",
        addressCountry: "IN",
      },
      telephone: `+${WHATSAPP_NUMBER}`,
      email: COMPANY_EMAIL,
      areaServed: [
        "Gaya Ji",
        "Bodh Gaya",
        "Rajgir",
        "Nalanda",
        "Vaishali",
        "Varanasi",
        "Ayodhya",
        "Prayagraj",
        "Mathura-Vrindavan",
        "Bihar",
        "Uttar Pradesh",
        "India",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "DOURISM Spiritual Yatra Destinations",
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
      "DOURISM, Dourism India, dourism.com, Bihar spiritual tourism, UP pilgrimage packages, Bodh Gaya tour, Kashi Varanasi guide, Ayodhya Ram Mandir package, Gaya Ji Pind Daan, family homestay Bihar UP",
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
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-5 sm:space-y-12">
        {/* Hero Search Section (Compact on Mobile, Spacious on Desktop) */}
        <section className="relative overflow-hidden glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 text-center space-y-3.5 sm:space-y-6">
          <SacredMandalaSVG className="w-52 h-52 sm:w-72 sm:h-72 text-white/35 absolute -top-16 -right-16 sm:-top-20 sm:-right-20 animate-mandala pointer-events-none" />

          <div className="relative z-10 space-y-1.5 sm:space-y-3">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/55">
              DOURISM • Spiritual & Cultural Expeditions
            </span>
            <h1 className="text-2xl sm:text-5xl font-bold tracking-tight leading-tight">
              Discover Sacred & Timeless India
            </h1>
            <p className="max-w-2xl mx-auto text-xs sm:text-base opacity-90 line-clamp-2 sm:line-clamp-none">
              Explore ancient temples, sacred rivers, and spiritual heritage across Bihar and Uttar Pradesh with verified guides & family homestays.
            </p>
          </div>

          {/* Filter Inputs: Side-by-side dropdowns on mobile to save vertical height */}
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 pt-1">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="glass-panel-strong rounded-xl px-2.5 py-2 sm:px-4 sm:py-3 text-xs sm:text-base outline-none font-medium"
            >
              <option value="India">India (Default)</option>
            </select>

            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="glass-panel-strong rounded-xl px-2.5 py-2 sm:px-4 sm:py-3 text-xs sm:text-base outline-none font-medium"
            >
              <option value="">All States (UP & Bihar)</option>
              <option value="Bihar">Bihar</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
            </select>

            <div className="relative col-span-2 md:col-span-1">
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-3 sm:left-3.5 top-2.5 sm:top-3.5 opacity-60" />
              <input
                type="text"
                placeholder="Search Bodh Gaya, Kashi, Ayodhya..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-panel-strong rounded-xl pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-xs sm:text-base outline-none placeholder:text-[#4A4A4A]/60"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 pt-0.5">
            <button
              type="button"
              onClick={scrollToEstimator}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-[11px] sm:text-sm bg-white/85 hover:bg-white transition shadow-sm cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Instant Yatra Estimator</span>
            </button>
            <Link
              to="/blog"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-[11px] sm:text-sm glass-panel-strong hover:bg-white/80 transition"
            >
              <span>Pilgrim Guides</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </section>

        {/* Continuous Left-to-Right Sliding Sacred Circuits Strip */}
        <section className="marquee-wrapper overflow-hidden glass-panel rounded-2xl py-2.5 sm:py-3 px-2">
          <div className="animate-marquee-right gap-2.5 sm:gap-3 items-center">
            {[...DESTINATIONS, ...DESTINATIONS].map((place, idx) => (
              <Link
                key={`${place.id}-${idx}`}
                to={`/place/${place.id}`}
                className="shrink-0 glass-panel-strong hover:bg-white transition rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2.5"
              >
                <img
                  src={place.defaultBg}
                  alt={place.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover shrink-0"
                />
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold leading-tight">
                    {place.name}
                  </div>
                  <div className="text-[10px] sm:text-xs opacity-75">
                    {place.state} • From{" "}
                    {formatDualPrice(place.packages[0].price, {
                      compact: true,
                      rate: usdRate,
                    })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Why Choose DOURISM Section (2x2 Grid on Mobile) */}
        <section className="space-y-2.5 sm:space-y-4">
          <div className="flex items-center justify-between px-1 sm:px-2">
            <h2 className="text-base sm:text-xl font-bold">
              Why Travel With DOURISM?
            </h2>
            <span className="hidden sm:inline text-xs font-medium opacity-75">
              Authentic local hospitality across Bihar & Uttar Pradesh
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {WHY_DOURISM_FEATURES.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-panel rounded-xl sm:rounded-2xl p-3 sm:p-5 flex flex-col justify-between space-y-2 sm:space-y-3 transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-2 sm:block sm:space-y-3">
                    <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl glass-panel-strong flex items-center justify-center shrink-0">
                      <IconComponent className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#4A4A4A]" />
                    </div>
                    <h3 className="text-xs sm:text-base font-bold leading-snug">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs opacity-85 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Destinations Header */}
        <div className="flex items-center justify-between px-1 sm:px-2">
          <h2 className="text-base sm:text-xl font-bold">
            {stateFilter ? `${stateFilter} Destinations` : "Featured UP & Bihar Destinations"}
          </h2>
          <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full glass-panel">
            {filteredPlaces.length} {filteredPlaces.length === 1 ? "Place" : "Places"}
          </span>
        </div>

        {/* Destinations Grid (2-Column Compact Cards on Mobile -> 4 Places Visible at Once!) */}
        {filteredPlaces.length === 0 ? (
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-8 sm:p-10 text-center space-y-2">
            <p className="text-base sm:text-lg font-semibold">No matching destination found</p>
            <p className="text-xs sm:text-sm opacity-80">
              Try clearing your search filter or selecting "All States (UP & Bihar)".
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-2 gap-3 sm:gap-6">
            {filteredPlaces.map((place) => (
              <Link
                key={place.id}
                to={`/place/${place.id}`}
                className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1 group"
              >
                <div>
                  <div className="h-28 sm:h-56 overflow-hidden relative">
                    <img
                      src={place.defaultBg}
                      alt={place.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 glass-panel-strong text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span className="truncate max-w-[90px] sm:max-w-none">
                        {place.state}
                      </span>
                    </span>
                  </div>
                  <div className="p-3 sm:p-6 space-y-1 sm:space-y-2">
                    <h3 className="text-sm sm:text-2xl font-bold leading-snug line-clamp-1">
                      {place.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider opacity-75 line-clamp-1">
                      {place.tagline}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed pt-0.5 sm:pt-1 line-clamp-2 sm:line-clamp-none opacity-90">
                      {place.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="px-3 pb-3 sm:px-6 sm:pb-6 pt-1 sm:pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold sm:font-semibold">
                    From{" "}
                    {formatDualPrice(place.packages[0].price, {
                      compact: true,
                      rate: usdRate,
                    })}
                  </span>
                  <span className="w-full sm:w-auto text-center px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl font-semibold text-[11px] sm:text-sm bg-white/85 group-hover:bg-white transition shadow-sm">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </section>
        )}

        {/* Interactive Instant Yatra Cost & Day Estimator */}
        <YatraEstimator />

        {/* Sliding Latest Pilgrim Blogs Section + "See More" Option */}
        <section className="space-y-3 sm:space-y-5 pt-1 sm:pt-2">
          <div className="flex items-center justify-between gap-2 px-1 sm:px-2">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/55">
                <BookOpen className="w-3 h-3" /> Latest Travel Guides
              </span>
              <h2 className="text-lg sm:text-2xl font-bold">
                Pilgrim Tips, Costs & Darshan Rules
              </h2>
            </div>

            <Link
              to="/blog"
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white/85 hover:bg-white transition shadow-sm"
            >
              <span>See More</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          <div className="marquee-wrapper overflow-hidden py-1">
            <div className="animate-marquee-right gap-3 sm:gap-5 items-stretch">
              {[...latestBlogs, ...latestBlogs].map((post, idx) => (
                <Link
                  key={`${post.slug}-${idx}`}
                  to={`/blog/${post.slug}`}
                  className="w-[260px] sm:w-[340px] shrink-0 glass-panel rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between group hover:-translate-y-0.5 transition-transform"
                >
                  <div>
                    <div className="h-32 sm:h-40 overflow-hidden relative">
                      <img
                        src={post.coverImage || "/images/logo.png"}
                        alt={post.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/logo.png";
                          e.currentTarget.className =
                            "w-full h-full object-contain p-6 bg-white/50";
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 glass-panel-strong text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-3.5 sm:p-5 space-y-1.5">
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs font-semibold opacity-70">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {post.readTime}
                        </span>
                        <span>•</span>
                        <span>{post.publishedDate}</span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold leading-snug line-clamp-2 group-hover:underline">
                        {post.title}
                      </h3>

                      <p className="text-xs opacity-85 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-4 pt-1 flex items-center justify-between text-xs font-bold">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="text-center pt-1">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm glass-panel-strong hover:bg-white transition"
            >
              <span>See All {BLOG_POSTS.length} Spiritual Travel Guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Pilgrim Testimonials Section (Continuous Auto-Sliding Marquee) */}
        <section className="space-y-3 sm:space-y-5 pt-1 sm:pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 px-1 sm:px-2">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/55">
                <ShieldCheck className="w-3 h-3" /> Pilgrim Voices
              </span>
              <h2 className="text-lg sm:text-2xl font-bold">
                Stories From Sacred Journeys
              </h2>
            </div>
            <p className="text-xs sm:text-sm opacity-80">
              Verified experiences shared by families & seekers across India
            </p>
          </div>

          <div className="marquee-wrapper overflow-hidden py-1">
            <div className="animate-marquee-left gap-3 sm:gap-5">
              {[...PILGRIM_TESTIMONIALS, ...PILGRIM_TESTIMONIALS].map((item, idx) => (
                <div
                  key={idx}
                  className="w-[270px] sm:w-[360px] shrink-0 glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between space-y-3 sm:space-y-4"
                >
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#4A4A4A]">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#4A4A4A] text-[#4A4A4A]"
                          />
                        ))}
                      </div>
                      <Quote className="w-4 h-4 sm:w-5 sm:h-5 opacity-40" />
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                      "{item.quote}"
                    </p>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-white/60 space-y-0.5">
                    <div className="text-xs sm:text-sm font-bold">{item.name}</div>
                    <div className="text-[11px] sm:text-xs opacity-75">
                      {item.origin} • {item.yatra}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}