import { useState } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import { Search, MapPin } from "lucide-react";
import Layout, { SacredMandalaSVG } from "../components/Layout";

export default function HomePage() {
  const [country, setCountry] = useState("India");
  const [stateFilter, setStateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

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

  return (
    <Layout>
      <main className="max-w-6xl mx-auto px-4 py-10 space-y-10">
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
        </section>

        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold">
            {stateFilter ? `${stateFilter} Destinations` : "Featured UP & Bihar Destinations"}
          </h2>
          <span className="text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            {filteredPlaces.length} Sacred {filteredPlaces.length === 1 ? "Place" : "Places"}
          </span>
        </div>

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
      </main>
    </Layout>
  );
}