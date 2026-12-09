import { useState } from "react";
import { DESTINATIONS } from "./data/destinations";
import {
  Search,
  MapPin,
  ArrowLeft,
  MessageCircle,
  Mail,
  CheckCircle2,
  Compass,
  Home,
  Phone,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "919234949178";
const DISPLAY_PHONE = "+91 92349 49178";
const COMPANY_EMAIL = "dourism.contact@gmail.com";

function SacredMandalaSVG({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="75" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="28" stroke="currentColor" strokeWidth="1.5" />

      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`outer-${i}`} transform={`rotate(${i * 30} 200 200)`}>
          <path
            d="M200 12 C218 48 218 82 200 118 C182 82 182 48 200 12 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="200" cy="25" r="3" fill="currentColor" />
        </g>
      ))}

      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`inner-${i}`} transform={`rotate(${i * 45} 200 200)`}>
          <path
            d="M200 82 C222 115 222 145 200 172 C178 145 178 115 200 82 Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </g>
      ))}
    </svg>
  );
}

export default function App() {
  const [country, setCountry] = useState("India");
  const [stateFilter, setStateFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlace, setSelectedPlace] = useState(null);

  // Place page custom package query state
  const [queryText, setQueryText] = useState("");
  const [travelerName, setTravelerName] = useState("");

  // Footer modal state: null | "guide" | "homestay" | "contact"
  const [activeModal, setActiveModal] = useState(null);
  const [modalForm, setModalForm] = useState({
    name: "",
    phone: "",
    city: "",
    details: "",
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

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const openEmail = (subject, body) => {
    const url = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  const openFooterModal = (type) => {
    setModalForm({ name: "", phone: "", city: "", details: "" });
    setActiveModal(type);
  };

  const handleModalSubmit = (channel) => {
    let subject = "";
    let message = "";

    if (activeModal === "guide") {
      subject = `DOURISM Local / Part-Time Guide Application - ${modalForm.name || "Applicant"}`;
      message = `Namaste DOURISM!\nI want to join as a Local / Part-Time Guide.\n\nName: ${modalForm.name}\nPhone: ${modalForm.phone}\nCity / State: ${modalForm.city}\nExperience & Languages: ${modalForm.details}`;
    } else if (activeModal === "homestay") {
      subject = `DOURISM Homestay Partner Request - ${modalForm.city || "Property"}`;
      message = `Namaste DOURISM!\nI want to rent my home as a Homestay.\n\nOwner Name: ${modalForm.name}\nPhone: ${modalForm.phone}\nLocation / City: ${modalForm.city}\nProperty Details (Rooms, Facilities): ${modalForm.details}`;
    } else {
      subject = `DOURISM Contact Inquiry - ${modalForm.name || "Visitor"}`;
      message = `Namaste DOURISM!\n\nName: ${modalForm.name}\nPhone: ${modalForm.phone}\nCity: ${modalForm.city}\nMessage: ${modalForm.details}`;
    }

    if (channel === "whatsapp") {
      openWhatsApp(message);
    } else {
      openEmail(subject, message);
    }
    setActiveModal(null);
  };

  const getPlaceImage = (place) => place.defaultBg;

  const activeBg = selectedPlace
    ? selectedPlace.secondaryBg || selectedPlace.defaultBg
    : null;

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden text-[#4A4A4A]">
      {/* Fixed Indian Spiritual Sacred Mandala Background Watermarks */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <SacredMandalaSVG className="w-[540px] h-[540px] text-white/45 absolute -top-32 -left-32 animate-mandala" />
        <SacredMandalaSVG className="w-[620px] h-[620px] text-white/35 absolute -bottom-40 -right-40 animate-mandala-reverse" />
      </div>

      {/* Dynamic Spiritual Place Background + Pastel Translucent Veil */}
      {activeBg && (
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url("${activeBg}")` }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,232,243,0.72), rgba(194,245,249,0.76), rgba(158,229,181,0.72), rgba(245,247,220,0.82))",
              backdropFilter: "blur(6px)",
            }}
          />
          <SacredMandalaSVG className="w-[460px] h-[460px] text-white/30 absolute top-12 right-8 animate-mandala pointer-events-none" />
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-30 glass-panel px-6 py-3 flex items-center justify-between">
        <div
          onClick={() => setSelectedPlace(null)}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src="/images/logo.png"
            alt="DOURISM Logo"
            className="h-11 w-auto object-contain rounded-lg"
          />
          <span className="text-2xl font-bold tracking-widest text-[#4A4A4A]">
            DOURISM
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full bg-white/55">
            Sacred Journeys • UP & Bihar
          </span>
          <button
            onClick={() => openFooterModal("contact")}
            className="text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full bg-white/80 hover:bg-white transition cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="flex-grow">
        {!selectedPlace ? (
          /* VIEW 1: HOME & DESTINATION SEARCH */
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

              {/* Search Controls */}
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
                          src={getPlaceImage(place)}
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
                      <button
                        onClick={() => {
                          setSelectedPlace(place);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-white/80 hover:bg-white transition shadow-sm cursor-pointer"
                      >
                        Know About This Place →
                      </button>
                    </div>
                  </div>
                ))}
              </section>
            )}
          </main>
        ) : (
          /* VIEW 2: DEDICATED PLACE DETAIL PAGE */
          <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedPlace(null)}
                className="glass-panel-strong px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 cursor-pointer hover:bg-white/85 transition"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Destinations
              </button>
              <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full glass-panel-strong">
                {selectedPlace.state} • {selectedPlace.country}
              </span>
            </div>

            <section className="glass-panel rounded-3xl p-6 sm:p-10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/65">
                  {selectedPlace.state}, {selectedPlace.country}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/45">
                  Best Season: {selectedPlace.bestTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold">{selectedPlace.name}</h1>
              <p className="text-base font-medium opacity-80">{selectedPlace.tagline}</p>
              <p className="text-sm sm:text-base leading-relaxed">{selectedPlace.fullDetails}</p>

              <div className="pt-2 flex flex-wrap gap-2">
                {selectedPlace.highlights.map((item, idx) => (
                  <span
                    key={idx}
                    className="glass-panel-strong text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> {item}
                  </span>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold px-1">Curated Spiritual Packages</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedPlace.packages.map((pkg, idx) => (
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
                          `Namaste DOURISM! I want to book the package "${pkg.title}" (${pkg.price}) for ${selectedPlace.name}.`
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
                Need custom dates, group pricing, or hotel preferences for {selectedPlace.name}? Send your query directly:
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
                placeholder={`Write your query for ${selectedPlace.name} (travel dates, number of people, budget)...`}
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                className="w-full glass-panel-strong rounded-xl p-4 outline-none"
              />

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() =>
                    openWhatsApp(
                      `Namaste DOURISM!\nName: ${travelerName || "Traveler"}\nDestination: ${selectedPlace.name}\nQuery: ${queryText || "Please share package details."}`
                    )
                  }
                  className="flex-1 min-w-[200px] py-3 px-5 rounded-xl font-semibold bg-[#8AE4D0]/85 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" /> Send Query on WhatsApp
                </button>

                <button
                  onClick={() =>
                    openEmail(
                      `DOURISM Package Query - ${selectedPlace.name}`,
                      `Name: ${travelerName || "Traveler"}\nDestination: ${selectedPlace.name}\n\nQuery:\n${queryText || "Please share package details."}`
                    )
                  }
                  className="flex-1 min-w-[200px] py-3 px-5 rounded-xl font-semibold bg-white/85 hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4" /> Send Query on Mail
                </button>
              </div>
            </section>
          </main>
        )}
      </div>

      {/* GLASSMORPHISM FOOTER */}
      <footer className="mt-16 glass-panel border-t border-white/70">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Direct Contact */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo.png"
                alt="DOURISM Logo"
                className="h-9 w-auto object-contain rounded-md"
              />
              <span className="text-xl font-bold tracking-widest">DOURISM</span>
            </div>
            <p className="text-sm opacity-85 leading-relaxed">
              Curating soulful spiritual journeys across Bihar and Uttar Pradesh with trusted local hospitality.
            </p>
            <div className="space-y-1.5 pt-1 text-sm font-medium">
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Mail className="w-4 h-4" /> {COMPANY_EMAIL}
              </a>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Phone className="w-4 h-4" /> {DISPLAY_PHONE}
              </a>
            </div>
          </div>

          {/* Partner With DOURISM (Local Guide & Homestay) */}
          <div className="space-y-3">
            <h3 className="text-base font-bold uppercase tracking-wider">
              Partner With Us
            </h3>
            <p className="text-xs opacity-80">
              Earn by sharing your local heritage or welcoming travelers to your home.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                onClick={() => openFooterModal("guide")}
                className="glass-panel-strong px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition cursor-pointer text-left"
              >
                <Compass className="w-4 h-4 shrink-0" />
                Join as a Local / Part-Time Guide
              </button>

              <button
                onClick={() => openFooterModal("homestay")}
                className="glass-panel-strong px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition cursor-pointer text-left"
              >
                <Home className="w-4 h-4 shrink-0" />
                Rent Your Home as a Homestay
              </button>
            </div>
          </div>

          {/* Quick Support & Contact Us */}
          <div className="space-y-3">
            <h3 className="text-base font-bold uppercase tracking-wider">
              Need Assistance?
            </h3>
            <p className="text-xs opacity-80">
              Reach our travel desk directly via Mail, WhatsApp, or quick inquiry form.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                onClick={() => openFooterModal("contact")}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/85 hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4" /> Contact Us
              </button>

              <button
                onClick={() =>
                  openWhatsApp("Namaste DOURISM! I have a travel inquiry.")
                }
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#9EE5B5]/85 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp ({DISPLAY_PHONE})
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/50 py-4 text-center text-xs opacity-75">
          © {new Date().getFullYear()} DOURISM • Bihar & Uttar Pradesh Spiritual Tourism
        </div>
      </footer>

      {/* INTERACTIVE MODAL FOR LOCAL GUIDE / HOMESTAY / CONTACT US */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/25 backdrop-blur-sm">
          <div className="glass-panel-strong rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 relative shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/70 hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-2xl font-bold">
              {activeModal === "guide" && "Join as a Local / Part-Time Guide"}
              {activeModal === "homestay" && "Rent Your Home as a Homestay"}
              {activeModal === "contact" && "Contact DOURISM"}
            </h3>

            <p className="text-xs sm:text-sm opacity-85">
              {activeModal === "guide" &&
                "Share your city, languages spoken, and guiding availability. Your application goes straight to dourism.contact@gmail.com or WhatsApp."}
              {activeModal === "homestay" &&
                "List your spare rooms or house for spiritual travelers in Bihar & UP. Send your property details below."}
              {activeModal === "contact" &&
                `Reach us anytime at ${COMPANY_EMAIL} or ${DISPLAY_PHONE}.`}
            </p>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your Full Name"
                value={modalForm.name}
                onChange={(e) => setModalForm({ ...modalForm, name: e.target.value })}
                className="w-full bg-white/75 rounded-xl px-4 py-2.5 outline-none text-sm"
              />
              <input
                type="tel"
                placeholder="Your Phone / WhatsApp Number"
                value={modalForm.phone}
                onChange={(e) => setModalForm({ ...modalForm, phone: e.target.value })}
                className="w-full bg-white/75 rounded-xl px-4 py-2.5 outline-none text-sm"
              />
              <input
                type="text"
                placeholder={
                  activeModal === "homestay"
                    ? "Property City / Locality (e.g. Gaya, Varanasi, Ayodhya)"
                    : "Your City & State"
                }
                value={modalForm.city}
                onChange={(e) => setModalForm({ ...modalForm, city: e.target.value })}
                className="w-full bg-white/75 rounded-xl px-4 py-2.5 outline-none text-sm"
              />
              <textarea
                rows="3"
                placeholder={
                  activeModal === "guide"
                    ? "Tell us about your local knowledge, languages, and part-time/full-time availability..."
                    : activeModal === "homestay"
                    ? "Describe your homestay (number of rooms, distance from temple/station, amenities)..."
                    : "Write your message or query..."
                }
                value={modalForm.details}
                onChange={(e) => setModalForm({ ...modalForm, details: e.target.value })}
                className="w-full bg-white/75 rounded-xl p-3.5 outline-none text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => handleModalSubmit("mail")}
                className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm bg-white hover:bg-white/90 transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4" /> Send via Mail
              </button>
              <button
                onClick={() => handleModalSubmit("whatsapp")}
                className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm bg-[#8AE4D0] hover:bg-[#8AE4D0]/90 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" /> Send via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}