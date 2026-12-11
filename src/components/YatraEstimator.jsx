import { useState, useMemo } from "react";
import { DESTINATIONS } from "../data/destinations";
import { WHATSAPP_NUMBER, COMPANY_EMAIL } from "./Layout";
import {
  formatDualPrice,
  parseINR,
  useLiveUsdRate,
} from "../utils/currency";
import {
  Calculator,
  Check,
  Users,
  Home,
  Calendar,
  MapPin,
  MessageCircle,
  Mail,
  Sparkles,
  RotateCcw,
} from "lucide-react";

const STAY_TIERS = [
  {
    id: "homestay",
    label: "Family Homestay",
    shortLabel: "Homestay",
    sub: "Clean home stay • Ideal for families",
    multiplier: 1.0,
    badge: "Most Loved",
  },
  {
    id: "comfort",
    label: "Comfort Hotel (3★)",
    shortLabel: "3★ Hotel",
    sub: "AC rooms • Near temple corridor",
    multiplier: 1.35,
    badge: null,
  },
  {
    id: "premium",
    label: "Premium Heritage",
    shortLabel: "Premium",
    sub: "Boutique stay • Priority VIP assistance",
    multiplier: 1.8,
    badge: null,
  },
];

// Recommended base days per destination
const DESTINATION_DAYS = {
  "bodh-gaya": 1.5,
  "gaya-ji": 1,
  "rajgir-nalanda": 1,
  "vaishali-kesaria": 1,
  varanasi: 2,
  ayodhya: 1.5,
  prayagraj: 1,
  "mathura-vrindavan": 2,
};

export default function YatraEstimator() {
  const usdRate = useLiveUsdRate();
  const [selectedIds, setSelectedIds] = useState(["varanasi", "ayodhya"]);
  const [travelers, setTravelers] = useState(4);
  const [stayTierId, setStayTierId] = useState("homestay");
  const [includeCab, setIncludeCab] = useState(true);
  const [includeGuide, setIncludeGuide] = useState(true);

  const toggleDestination = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedPlaces = useMemo(
    () => DESTINATIONS.filter((d) => selectedIds.includes(d.id)),
    [selectedIds]
  );

  const activeStay = useMemo(
    () => STAY_TIERS.find((t) => t.id === stayTierId) || STAY_TIERS[0],
    [stayTierId]
  );

  const estimate = useMemo(() => {
    if (selectedPlaces.length === 0) {
      return {
        days: 0,
        nights: 0,
        perPerson: 0,
        total: 0,
        groupDiscountPercent: 0,
        hasInterstate: false,
      };
    }

    const basePerPersonSum = selectedPlaces.reduce((sum, place) => {
      const numericPrice = parseINR(place.packages?.[0]?.price || 2500);
      return sum + (numericPrice || 2500);
    }, 0);

    const statesCovered = new Set(selectedPlaces.map((p) => p.state));
    const hasInterstate = statesCovered.size > 1;
    const rawDays = selectedPlaces.reduce(
      (sum, place) => sum + (DESTINATION_DAYS[place.id] || 1.5),
      0
    );
    const days = Math.max(1, Math.ceil(rawDays + (hasInterstate ? 0.5 : 0)));
    const nights = Math.max(0, days - 1);

    let adjustedPerPerson = basePerPersonSum * activeStay.multiplier;

    if (!includeCab) {
      adjustedPerPerson *= 0.78;
    }
    if (!includeGuide) {
      adjustedPerPerson *= 0.88;
    }

    let groupDiscountPercent = 0;
    if (travelers >= 6) groupDiscountPercent = 12;
    else if (travelers >= 4) groupDiscountPercent = 7;

    const discountedPerPerson =
      Math.round(
        (adjustedPerPerson * (1 - groupDiscountPercent / 100)) / 50
      ) * 50;

    const total = discountedPerPerson * travelers;

    return {
      days,
      nights,
      perPerson: discountedPerPerson,
      total,
      groupDiscountPercent,
      hasInterstate,
    };
  }, [selectedPlaces, activeStay, includeCab, includeGuide, travelers]);

  const buildQuoteMessage = () => {
    const placeNames = selectedPlaces.map((p) => p.name).join(" → ");
    return [
      "Namaste DOURISM! 🙏",
      "I used the Yatra Cost Estimator on dourism.com. Please share a custom quote and booking details:",
      "",
      `• Destinations: ${placeNames}`,
      `• Duration: ${estimate.days} Days / ${estimate.nights} Nights`,
      `• Travelers: ${travelers} ${travelers === 1 ? "Person" : "People"}`,
      `• Stay Preference: ${activeStay.label}`,
      `• Private AC Cab: ${includeCab ? "Yes" : "No"}`,
      `• Verified Local Guide: ${includeGuide ? "Yes" : "No"}`,
      `• Estimated Budget: ~${formatDualPrice(estimate.perPerson, { rate: usdRate })} / person (Total ~${formatDualPrice(estimate.total, { rate: usdRate })})`,
    ].join("\n");
  };

  const handleSendWhatsAppQuote = () => {
    if (selectedPlaces.length === 0) return;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        buildQuoteMessage()
      )}`,
      "_blank"
    );
  };

  const handleSendMailQuote = () => {
    if (selectedPlaces.length === 0) return;
    const placeNames = selectedPlaces.map((p) => p.name).join(", ");
    const subject = `Custom Yatra Quote Request: ${placeNames} (${estimate.days}D/${estimate.nights}N)`;
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildQuoteMessage())}`;
  };

  return (
    <section
      id="yatra-estimator"
      className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 space-y-4 sm:space-y-6"
    >
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-2">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/60">
            <Calculator className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Instant Yatra Planner (₹ & $)
          </span>
          <h2 className="text-lg sm:text-3xl font-bold leading-snug">
            Custom Yatra Cost & Day Estimator
          </h2>
          <p className="text-xs sm:text-sm opacity-85 line-clamp-2 sm:line-clamp-none">
            Tap sacred destinations across Bihar & UP for an instant duration and budget estimate in INR (₹) & live USD ($).
          </p>
        </div>

        {selectedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            className="shrink-0 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl glass-panel-strong hover:bg-white/80 transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          {/* Step 1: Compact 2-Column Multi-Select Destinations on Mobile */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> 1. Sacred Destinations
              </label>
              <span className="text-[11px] sm:text-xs font-semibold opacity-75">
                {selectedIds.length} selected
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {DESTINATIONS.map((place) => {
                const isSelected = selectedIds.includes(place.id);
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => toggleDestination(place.id)}
                    className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-left transition flex items-center justify-between gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-white shadow-sm ring-2 ring-[#4A4A4A]/30"
                        : "glass-panel-strong hover:bg-white/75 opacity-90"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold truncate">
                        {place.name}
                      </div>
                      <div className="text-[10px] sm:text-[11px] opacity-75 truncate">
                        {place.state} •{" "}
                        {formatDualPrice(place.packages?.[0]?.price, {
                          compact: true,
                          rate: usdRate,
                        })}
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full shrink-0 flex items-center justify-center transition ${
                        isSelected
                          ? "bg-[#9EE5B5] text-[#222222]"
                          : "bg-white/60 text-transparent"
                      }`}
                    >
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Group Size */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="traveler-slider"
                className="text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> 2. Pilgrims
              </label>
              <span className="text-[11px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/75">
                {travelers} {travelers === 1 ? "Pilgrim" : "Pilgrims"}
                {estimate.groupDiscountPercent > 0 &&
                  ` • ${estimate.groupDiscountPercent}% Off`}
              </span>
            </div>

            <div className="glass-panel-strong rounded-xl sm:rounded-2xl p-3 sm:p-4 space-y-2">
              <input
                id="traveler-slider"
                type="range"
                min="1"
                max="15"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full accent-[#4A4A4A] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] sm:text-[11px] font-medium opacity-70">
                <span>1 Solo</span>
                <span>4 Family</span>
                <span>8 Joint</span>
                <span>15 Group</span>
              </div>
            </div>
          </div>

          {/* Step 3: Compact 3-Column Stay Preference & Toggles */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> 3. Stay & Inclusions
            </label>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
              {STAY_TIERS.map((tier) => {
                const isSelected = stayTierId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setStayTierId(tier.id)}
                    className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-left transition flex flex-col justify-between space-y-1 cursor-pointer ${
                      isSelected
                        ? "bg-white shadow-sm ring-2 ring-[#4A4A4A]/30"
                        : "glass-panel-strong hover:bg-white/75 opacity-90"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="text-[11px] sm:text-xs font-bold leading-tight">
                        <span className="sm:hidden">{tier.shortLabel}</span>
                        <span className="hidden sm:inline">{tier.label}</span>
                      </span>
                      {tier.badge && (
                        <span className="self-start text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#9EE5B5]/75">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] sm:text-[11px] opacity-75 leading-snug line-clamp-2">
                      {tier.sub}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Side-by-side Cab & Guide Toggles on Mobile */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => setIncludeCab((v) => !v)}
                className={`px-2.5 py-2 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 cursor-pointer ${
                  includeCab
                    ? "bg-white shadow-sm"
                    : "glass-panel-strong opacity-75"
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded shrink-0 flex items-center justify-center ${
                    includeCab ? "bg-[#9EE5B5]" : "bg-white/60"
                  }`}
                >
                  {includeCab && <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                </span>
                <span>Private AC Cab</span>
              </button>

              <button
                type="button"
                onClick={() => setIncludeGuide((v) => !v)}
                className={`px-2.5 py-2 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 cursor-pointer ${
                  includeGuide
                    ? "bg-white shadow-sm"
                    : "glass-panel-strong opacity-75"
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded shrink-0 flex items-center justify-center ${
                    includeGuide ? "bg-[#9EE5B5]" : "bg-white/60"
                  }`}
                >
                  {includeGuide && <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                </span>
                <span>Local Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Estimate Card (5 Cols) */}
        <div className="lg:col-span-5 glass-panel-strong rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-3.5 sm:space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider opacity-75 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Live Yatra Summary
            </span>
            {estimate.hasInterstate && (
              <span className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 sm:px-2.5 rounded-full bg-[#8AE4D0]/70">
                Bihar + UP Circuit
              </span>
            )}
          </div>

          {selectedPlaces.length === 0 ? (
            <div className="py-6 sm:py-10 text-center space-y-1.5">
              <p className="text-sm sm:text-base font-bold">No destinations selected yet</p>
              <p className="text-xs opacity-80">
                Tap one or more sacred places above to calculate days and estimated cost.
              </p>
            </div>
          ) : (
            <>
              {/* Route Pills */}
              <div className="flex flex-wrap gap-1.5">
                {selectedPlaces.map((place) => (
                  <span
                    key={place.id}
                    className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/80"
                  >
                    {place.name}
                  </span>
                ))}
              </div>

              {/* Duration & Price Metrics */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="rounded-xl sm:rounded-2xl bg-white/70 p-3 sm:p-3.5 space-y-0.5 sm:space-y-1">
                  <div className="text-[10px] sm:text-[11px] font-semibold opacity-75 flex items-center gap-1">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Duration
                  </div>
                  <div className="text-base sm:text-xl font-extrabold">
                    {estimate.days} {estimate.days === 1 ? "Day" : "Days"}
                  </div>
                  <div className="text-[10px] sm:text-[11px] opacity-75">
                    {estimate.nights} {estimate.nights === 1 ? "Night" : "Nights"} Stay
                  </div>
                </div>

                <div className="rounded-xl sm:rounded-2xl bg-white/70 p-3 sm:p-3.5 space-y-0.5 sm:space-y-1">
                  <div className="text-[10px] sm:text-[11px] font-semibold opacity-75">
                    Per Person
                  </div>
                  <div className="text-sm sm:text-lg font-extrabold leading-tight">
                    {formatDualPrice(estimate.perPerson, {
                      compact: true,
                      rate: usdRate,
                    })}
                  </div>
                  <div className="text-[10px] sm:text-[11px] opacity-75 truncate">
                    {activeStay.label}
                  </div>
                </div>
              </div>

              {/* Total Group Estimate */}
              <div className="rounded-xl sm:rounded-2xl bg-white/85 p-3.5 sm:p-4 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] sm:text-xs font-semibold opacity-75">
                    Estimated Total ({travelers}{" "}
                    {travelers === 1 ? "Traveler" : "Travelers"})
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold">
                    {formatDualPrice(estimate.total, {
                      compact: true,
                      rate: usdRate,
                    })}
                  </div>
                </div>
                {estimate.groupDiscountPercent > 0 && (
                  <span className="shrink-0 text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-[#9EE5B5]">
                    Saved {estimate.groupDiscountPercent}%
                  </span>
                )}
              </div>

              <p className="text-[10px] sm:text-[11px] opacity-75 leading-relaxed">
                *Indicative package estimate in INR (₹) & live USD ($) at 1 USD ≈ ₹{usdRate}, including stay, temple coordination, and selected add-ons.
              </p>

              {/* Dual Booking Actions: WhatsApp & Mail */}
              <div className="space-y-1.5">
                <div className="text-[10px] sm:text-xs font-semibold opacity-75">
                  Book & Get Exact Quote Through:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleSendWhatsAppQuote}
                    className="py-2.5 sm:py-3.5 px-3 rounded-xl font-bold text-xs sm:text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendMailQuote}
                    className="py-2.5 sm:py-3.5 px-3 rounded-xl font-bold text-xs sm:text-sm bg-white/85 hover:bg-white transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Mail</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}